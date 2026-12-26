/* ===========================
   Axis — events engine + events page
   Loaded by events.html (after script.js).

   Two sources of events, merged at runtime:

   1. AXIS_RULES below — recurring events generated
      algorithmically for any date (Trivia Tue, Live Music
      Mon/Fri, Board Games 2nd Thu, Brunch Thu–Sun).
   2. The #events-data JSON tag in events.html — one-off
      events. A JSON entry whose `name` matches a recurring
      event on the same date OVERRIDES it (its time/tag/
      description win); otherwise it's added as a one-off.

   Both the calendar widget and the "What's Coming Up" cards
   render from this merged result, so neither can go stale.
   =========================== */

/* --- Recurring rules ----------------------------------------
   weekdays: array of day-of-week indexes (0 = Sunday).
   nth:      optional — only the Nth such weekday of the month
             (used for the 2nd Thursday).                    */
const AXIS_RULES = [
  {
    name: 'Trivia Night',
    weekdays: [2],
    time: '8 PM – 10 PM',
    tag: 'Social',
    color: 'var(--gold)',
    description: 'Teams of up to 6. Prizes include bar tabs and Axis swag. Arrive early to grab a table.',
  },
  {
    name: 'Live Music',
    weekdays: [1, 5],
    time: '9 PM',
    tag: 'Live Music',
    color: '#e07020',
    description: 'Local and touring acts across folk, rock, soul, and jazz. No cover charge, ever.',
  },
  {
    name: 'Board Games & Chess Night',
    weekdays: [4],
    nth: 2,
    time: '7 PM',
    tag: 'Social',
    color: '#8844cc',
    description: 'Bring your A-game. Classic board games, chess sets, and cold drinks. All skill levels welcome.',
  },
];

/* Brunch is a weekly service, not a ticketed "event": it tints
   calendar cells and appears in day details, but not as a dot
   or an upcoming-events card. */
const AXIS_BRUNCH = {
  name: 'Brunch',
  weekdays: [0, 4, 5, 6],
  time: '9 AM – 3 PM',
  tag: 'Brunch',
  color: '#2a7a4a',
};

/* --- Date helpers ------------------------------------------- */
function axisPad(n) {
  return String(n).padStart(2, '0');
}

function axisKey(y, m, d) {
  return y + '-' + axisPad(m + 1) + '-' + axisPad(d);
}

function axisParseKey(key) {
  const parts = key.split('-').map(Number);
  return { y: parts[0], m: parts[1] - 1, d: parts[2] };
}

function axisStartOfToday() {
  const t = new Date();
  t.setHours(0, 0, 0, 0);
  return t;
}

/* --- Engine -------------------------------------------------- */

/* Does `rule` fire on this calendar date? */
function axisRuleMatches(rule, y, m, d) {
  const date = new Date(y, m, d);
  if (rule.weekdays.indexOf(date.getDay()) === -1) return false;
  if (rule.nth) {
    let count = 0;
    for (let i = 1; i <= d; i++) {
      if (new Date(y, m, i).getDay() === date.getDay()) count++;
    }
    if (count !== rule.nth) return false;
  }
  return true;
}

/* One-off events from the inline JSON in events.html. */
function axisJsonOneOffs() {
  const el = document.getElementById('events-data');
  if (!el) return [];
  try {
    return JSON.parse(el.textContent) || [];
  } catch (err) {
    console.warn('events.js: could not parse #events-data JSON', err);
    return [];
  }
}

/* All events for one date ("YYYY-MM-DD").
   Order: Brunch first (if a brunch day), then recurring rules,
   then one-offs. Same-name JSON entries override the recurring
   event in place; other JSON entries are appended. */
function axisEventsForDay(dateKey) {
  const p = axisParseKey(dateKey);
  const dow = new Date(p.y, p.m, p.d).getDay();
  const items = [];

  if (AXIS_BRUNCH.weekdays.indexOf(dow) !== -1) {
    items.push({
      name: AXIS_BRUNCH.name, time: AXIS_BRUNCH.time,
      tag: AXIS_BRUNCH.tag, color: AXIS_BRUNCH.color,
    });
  }

  AXIS_RULES.forEach(function (rule) {
    if (!axisRuleMatches(rule, p.y, p.m, p.d)) return;
    items.push({
      name: rule.name, time: rule.time, tag: rule.tag,
      color: rule.color, description: rule.description,
    });
  });

  axisJsonOneOffs().forEach(function (e) {
    if (e.date !== dateKey) return;
    const existing = items.find(function (i) { return i.name === e.name; });
    if (existing) {
      // JSON wins: override the recurring event's details.
      if (e.time) existing.time = e.time;
      if (e.tag) existing.tag = e.tag;
      if (e.description) existing.description = e.description;
    } else {
      items.push({
        name: e.name, time: e.time, tag: e.tag,
        description: e.description, color: '#c8922a',
      });
    }
  });

  return items;
}

/* Coloured dots for a calendar cell (Brunch excluded — it has
   its own background tint). */
function axisDotsForDay(dateKey) {
  return axisEventsForDay(dateKey)
    .filter(function (e) { return e.name !== AXIS_BRUNCH.name; })
    .map(function (e) { return { color: e.color, label: e.name }; });
}

/* The "What's Coming Up" card list: the next `perRule` upcoming
   occurrences of every recurring rule (with JSON overrides
   applied) plus every upcoming one-off JSON event, sorted by
   date. */
function axisUpcoming(perRule) {
  const limit = perRule || 2;
  const today = axisStartOfToday();
  const oneOffs = axisJsonOneOffs();
  const ruleNames = AXIS_RULES.map(function (r) { return r.name; });
  const cards = [];

  AXIS_RULES.forEach(function (rule) {
    let found = 0;
    const cursor = new Date(today);
    // Scan up to ~13 months so monthly rules (2nd Thursday) are covered.
    for (let i = 0; i < 400 && found < limit; i++, cursor.setDate(cursor.getDate() + 1)) {
      const y = cursor.getFullYear(), m = cursor.getMonth(), d = cursor.getDate();
      if (!axisRuleMatches(rule, y, m, d)) continue;
      const key = axisKey(y, m, d);
      const override = oneOffs.find(function (e) {
        return e.date === key && e.name === rule.name;
      });
      cards.push({
        name: rule.name,
        date: key,
        time: (override && override.time) || rule.time,
        description: (override && override.description) || rule.description,
        tag: (override && override.tag) || rule.tag,
      });
      found++;
    }
  });

  oneOffs.forEach(function (e) {
    const p = axisParseKey(e.date);
    const isFuture = new Date(p.y, p.m, p.d) >= today;
    // Entries that override a recurring event are already covered
    // by that rule's upcoming occurrences.
    const isOverride = ruleNames.indexOf(e.name) !== -1;
    if (isFuture && !isOverride) {
      cards.push({ name: e.name, date: e.date, time: e.time, description: e.description, tag: e.tag });
    }
  });

  cards.sort(function (a, b) {
    return a.date < b.date ? -1 : a.date > b.date ? 1 : 0;
  });
  return cards;
}

/* ============================================================
   Calendar widget
   ============================================================ */
(function () {
  const calEl = document.getElementById('cal-widget');
  const detailEl = document.getElementById('cal-day-detail');
  if (!calEl || !detailEl) return;

  const MONTH_NAMES = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const DAY_NAMES = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const today = new Date();
  let viewYear = today.getFullYear();
  let viewMonth = today.getMonth();
  let selectedKey = null;   // "YYYY-MM-DD" of the open day detail
  let pendingFocus = null;  // selector to focus after the next render()

  function cellSelector(key) {
    return '[data-datekey="' + key + '"]';
  }

  /* -- day detail panel -- */
  function showDayDetail(y, m, d) {
    const key = axisKey(y, m, d);

    // Toggle off if the same day is clicked again
    if (selectedKey === key) {
      selectedKey = null;
      detailEl.hidden = true;
      pendingFocus = cellSelector(key);
      render();
      return;
    }

    selectedKey = key;
    pendingFocus = cellSelector(key); // keep focus on the cell after re-render
    render();

    const items = axisEventsForDay(key);
    const label = DAY_NAMES[new Date(y, m, d).getDay()] + ', ' + MONTH_NAMES[m] + ' ' + d;

    let inner = '<div class="cal-detail-header">';
    inner += '<span class="cal-detail-title">' + escHtml(label) + '</span>';
    inner += '<button type="button" class="cal-detail-close" aria-label="Close day details">&times;</button>';
    inner += '</div>';

    if (items.length === 0) {
      inner += '<p class="cal-detail-empty">No events scheduled for this day.</p>';
    } else {
      inner += '<ul class="cal-detail-list">';
      items.forEach(function (item) {
        inner += '<li class="cal-detail-item">';
        inner += '<span class="cal-detail-dot" style="background:' + item.color + '"></span>';
        inner += '<div class="cal-detail-info">';
        inner += '<div class="cal-detail-name">' + escHtml(item.name) + '</div>';
        if (item.time) inner += '<div class="cal-detail-time">' + escHtml(item.time) + '</div>';
        if (item.description) inner += '<div class="cal-detail-desc">' + escHtml(item.description) + '</div>';
        inner += '</div></li>';
      });
      inner += '</ul>';
    }

    detailEl.innerHTML = inner;
    detailEl.hidden = false;
    detailEl.querySelector('.cal-detail-close').addEventListener('click', closeDayDetail);
    detailEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function closeDayDetail() {
    const key = selectedKey;
    selectedKey = null;
    detailEl.hidden = true;
    pendingFocus = key ? cellSelector(key) : null;
    render();
  }

  /* -- render calendar -- */
  function render() {
    const firstDow = new Date(viewYear, viewMonth, 1).getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

    let html = '<div class="cal-header">';
    html += '<button type="button" class="cal-nav-btn" id="cal-prev" aria-label="Previous month">&#8249;</button>';
    html += '<span class="cal-month-label">' + MONTH_NAMES[viewMonth] + ' ' + viewYear + '</span>';
    html += '<button type="button" class="cal-nav-btn" id="cal-next" aria-label="Next month">&#8250;</button>';
    html += '</div>';

    html += '<div class="cal-grid">';
    ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].forEach(function (d) {
      html += '<div class="cal-dow-header">' + d + '</div>';
    });

    for (let i = 0; i < firstDow; i++) {
      html += '<div class="cal-cell cal-cell--empty" aria-hidden="true"></div>';
    }

    for (let d = 1; d <= daysInMonth; d++) {
      const key = axisKey(viewYear, viewMonth, d);
      const dow = new Date(viewYear, viewMonth, d).getDay();
      const isToday = (today.getFullYear() === viewYear && today.getMonth() === viewMonth && today.getDate() === d);
      const isSelected = (selectedKey === key);
      const events = axisEventsForDay(key);
      const dots = events.filter(function (e) { return e.name !== AXIS_BRUNCH.name; });

      let cls = 'cal-cell cal-cell--clickable';
      if (AXIS_BRUNCH.weekdays.indexOf(dow) !== -1) cls += ' cal-cell--brunch';
      if (isToday) cls += ' cal-cell--today';
      if (isSelected) cls += ' cal-cell--selected';

      const ariaLabel = DAY_NAMES[dow] + ', ' + MONTH_NAMES[viewMonth] + ' ' + d + ', ' + viewYear +
        (events.length ? ' — ' + events.map(function (e) { return e.name; }).join(', ') : ' — no events');

      html += '<button type="button" class="' + cls + '" data-datekey="' + key + '" aria-label="' + escHtml(ariaLabel) + '">';
      html += '<span class="cal-day-num">' + d + '</span>';
      if (dots.length > 0) {
        html += '<div class="cal-dots">';
        dots.forEach(function (dot) {
          html += '<span class="cal-dot" style="background:' + dot.color + '" title="' + escHtml(dot.label) + '"></span>';
        });
        html += '</div>';
      }
      html += '</button>';
    }

    html += '</div>';

    html += '<div class="cal-legend">';
    html += '<span class="cal-legend-item"><span class="cal-dot" style="background:var(--gold)"></span> Trivia Night (Tue)</span>';
    html += '<span class="cal-legend-item"><span class="cal-dot" style="background:#e07020"></span> Live Music (Mon &amp; Fri)</span>';
    html += '<span class="cal-legend-item"><span class="cal-dot" style="background:#8844cc"></span> Board Games &amp; Chess (2nd Thu)</span>';
    html += '<span class="cal-legend-item"><span class="cal-legend-brunch-swatch"></span> Brunch (Thu–Sun)</span>';
    html += '</div>';

    calEl.innerHTML = html;

    document.getElementById('cal-prev').addEventListener('click', function () {
      viewMonth--;
      if (viewMonth < 0) { viewMonth = 11; viewYear--; }
      if (selectedKey) { selectedKey = null; detailEl.hidden = true; }
      pendingFocus = '#cal-prev';
      render();
    });
    document.getElementById('cal-next').addEventListener('click', function () {
      viewMonth++;
      if (viewMonth > 11) { viewMonth = 0; viewYear++; }
      if (selectedKey) { selectedKey = null; detailEl.hidden = true; }
      pendingFocus = '#cal-next';
      render();
    });

    // Restore focus after a re-render (clicked cell / nav button)
    if (pendingFocus) {
      const target = calEl.querySelector(pendingFocus);
      pendingFocus = null;
      if (target) target.focus();
    }
  }

  /* -- keyboard: arrow keys move between days -- */
  calEl.addEventListener('keydown', function (e) {
    const cell = e.target.closest ? e.target.closest('.cal-cell') : null;
    if (!cell || !cell.dataset.datekey) return;
    const deltas = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
    const delta = deltas[e.key];
    if (delta === undefined) return;
    e.preventDefault();
    const p = axisParseKey(cell.dataset.datekey);
    const next = new Date(p.y, p.m, p.d + delta);
    const target = calEl.querySelector(cellSelector(axisKey(next.getFullYear(), next.getMonth(), next.getDate())));
    if (target) target.focus();
  });

  calEl.addEventListener('click', function (e) {
    const cell = e.target.closest ? e.target.closest('.cal-cell') : null;
    if (!cell || !cell.dataset.datekey) return;
    const p = axisParseKey(cell.dataset.datekey);
    showDayDetail(p.y, p.m, p.d);
  });

  render();
})();

/* ============================================================
   "What's Coming Up" cards
   ============================================================ */
(function () {
  const container = document.getElementById('events-container');
  if (!container) return;

  const DAYS = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

  const upcoming = axisUpcoming(2);

  if (upcoming.length === 0) {
    container.innerHTML = '<p class="no-events">No upcoming events at this time.<br>Check back soon.</p>';
    return;
  }

  upcoming.forEach(function (event) {
    const p = axisParseKey(event.date);
    const dt = new Date(p.y, p.m, p.d);

    const tagHTML = event.tag
      ? '<span class="event-card__tag">' + escHtml(event.tag) + '</span>'
      : '';

    const card = document.createElement('article');
    card.className = 'event-card';
    card.innerHTML =
      '<div class="event-card__date-block">' +
        '<div class="event-card__cal">' +
          '<div class="event-card__cal-month">' + MONTHS[dt.getMonth()] + '</div>' +
          '<div class="event-card__cal-day">' + dt.getDate() + '</div>' +
        '</div>' +
        '<div class="event-card__datetime">' +
          '<div class="event-card__dow">' + DAYS[dt.getDay()] + '</div>' +
          '<div class="event-card__time">' + escHtml(event.time || '') + '</div>' +
        '</div>' +
      '</div>' +
      '<h2 class="event-card__name">' + escHtml(event.name) + '</h2>' +
      '<p class="event-card__desc">' + escHtml(event.description || '') + '</p>' +
      tagHTML;
    container.appendChild(card);
  });
})();
