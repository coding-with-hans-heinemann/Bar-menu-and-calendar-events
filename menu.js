/* ===========================
   Axis — menu data + rendering
   Single source of truth for all three menu tabs.
   To change a price or description, edit MENU_ITEMS below.
   Items shared between tabs (e.g. Caesar, Mimosa) are defined
   once and referenced from every section that lists them.
   =========================== */

const MENU_ITEMS = {
  /* --- Cocktails --- */
  caesar:          { name: 'Caesar', desc: '2oz vodka, Clamato, hot sauce, celery salt, rim', price: '$13' },
  margarita:       { name: 'Margarita', desc: '2oz tequila, 1/2oz triple sec', price: '$14' },
  longIsland:      { name: 'Long Island Iced Tea', desc: '2oz LIIT mix', price: '$13' },
  mimosa:          { name: 'Mimosa', desc: '2.5oz champagne, fresh orange juice', price: '$9' },
  oldFashioned:    { name: 'Old Fashioned', desc: '2oz whiskey', price: '$13' },
  screwdriver:     { name: 'Screwdriver', desc: '2oz vodka', price: '$13' },
  martini:         { name: 'Martini', desc: '2oz vodka or gin, 1/2oz dry vermouth', price: '$14' },
  cosmopolitan:    { name: 'Cosmopolitan', desc: '2oz vodka', price: '$13' },
  midnightBloom:   { name: 'Midnight Bloom', desc: 'St-Germain elderflower liqueur, gin, lavender syrup, fresh lemon, sparkling water, dehydrated lemon wheel', price: '$17' },

  /* --- Sangria --- */
  sangriaGlass:    { name: 'Glass Sangria', desc: 'Red or white — 3oz wine, 1oz rum', price: '$15' },
  sangriaPitcher:  { name: 'Pitcher Sangria', desc: 'Red or white — 9oz wine, 2oz rum', price: '$27' },

  /* --- Wine --- */
  wineHouse:       { name: 'House Red / White', price: '$9 / $13 / $24 / $30' },
  wineOther:       { name: 'Other Red / White', price: '$11 / $15 / $26 / $34' },
  wineProsecco:    { name: 'Prosecco', price: '$11 / $35' },

  /* --- Draught beer --- */
  stella:          { name: 'Stella Artois', price: '$10 / $28' },
  keiths:          { name: "Alexander Keith's", price: '$8 / $24' },
  juicyAfIpa:      { name: 'Juicy AF IPA', price: '$9 / $24' },
  spaceInvaders:   { name: 'Space Invaders IPA', price: '$9 / $24' },
  amsterdamBlonde: { name: 'Amsterdam Blonde', price: '$9 / $24' },
  steamWhistle:    { name: 'Steam Whistle', price: '$8 / $23' },
  mooseheadDraught:{ name: 'Moosehead', price: '$8 / $23' },
  beausLugTread:   { name: "Beau's Lug Tread", price: '$8 / $23' },
  highParkAle:     { name: 'High Park Ale', price: '$8 / $23' },
  highParkLager:   { name: 'High Park Lager', price: '$8 / $23' },
  guinness:        { name: 'Guinness', price: '$10 / $28' },
  ciderDraught:    { name: 'Cider', price: '$10 / $28' },

  /* --- Cans --- */
  mooseheadCan:    { name: 'Moosehead', desc: '473ml', price: '$7' },
  sapporo:         { name: 'Sapporo', desc: '500ml', price: '$8' },
  tuborg:          { name: 'Tuborg', desc: '473ml', price: '$8' },
  threeSpeed:      { name: '3 Speed Tall Can', desc: '568ml', price: '$8' },
  brickworksCider: { name: 'Brickworks Cider', desc: '473ml', price: '$8' },
  stiegl:          { name: 'Stiegl', desc: '500ml', price: '$8' },
  whiteClaw:       { name: 'White Claw', desc: '473ml', price: '$5' },
  stieglRadler:    { name: 'Stiegl Radler', desc: '500ml', price: '$9' },
  pbr:             { name: 'PBR', desc: '473ml', price: '$6' },

  /* --- Bottles --- */
  bottleDomestic:  { name: 'Budweiser, Canadian, Coors Light, or Labatt Blue', desc: '341ml', price: '$6' },
  bottleMgd:       { name: 'MGD', desc: '341ml–355ml', price: '$6' },
  bottleImport:    { name: 'Smirnoff Ice, Stella, Heineken, or Corona', desc: '330ml', price: '$8' },

  /* --- Non-alcoholic --- */
  redBull:         { name: 'Red Bull', price: '$5' },
  perrier:         { name: 'Perrier', price: '$4' },
  guinnessZero:    { name: '0% Guinness', price: '$6' },
  beerZero:        { name: '0% Beer', price: '$5' },

  /* --- Food: small plates & shareables --- */
  truffleFries:    { name: 'Truffle Fries', desc: 'Hand-cut fries, black truffle oil, parmesan, fresh thyme, aioli', price: '$14' },
  charcuterie:     { name: 'Charcuterie Board', desc: 'Cured meats, aged cheeses, cornichons, grainy mustard, crostini', price: '$22' },
  lambSkewers:     { name: 'Spiced Lamb Skewers', desc: 'Harissa-marinated lamb, tzatziki, sumac onions, grilled pita', price: '$18' },
  burrata:         { name: 'Burrata & Heirloom Tomato', desc: 'Creamy burrata, heirloom tomatoes, basil oil, fleur de sel, balsamic', price: '$16' },
  calamari:        { name: 'Crispy Calamari', desc: 'Lightly breaded, served with lemon aioli & smoked paprika dipping sauce', price: '$15' },
  bbqWings:        { name: 'Korean BBQ Wings', desc: 'Gochujang glaze, sesame, scallions, pickled daikon — 8 wings', price: '$17' },

  /* --- Food: mains --- */
  axisBurger:      { name: 'Axis Burger', desc: 'Double smash patty, aged cheddar, caramelized onion, house sauce, brioche', price: '$20' },
  salmon:          { name: 'Pan-Seared Salmon', desc: 'Miso-glazed salmon, jasmine rice, bok choy, yuzu beurre blanc', price: '$28' },
  steakFrites:     { name: 'Steak Frites', desc: '8 oz hanger steak, chimichurri, pomme frites, watercress salad', price: '$34' },
  risotto:         { name: 'Wild Mushroom Risotto', desc: 'Porcini & cremini, aged parmesan, truffle oil, crispy sage (v)', price: '$24' },

  /* --- Food: desserts --- */
  lavaCake:        { name: 'Chocolate Lava Cake', desc: 'Warm dark chocolate, vanilla bean ice cream, gold dust', price: '$12' },
  cremeBrulee:     { name: 'Crème Brûlée', desc: 'Classic vanilla custard, caramelized sugar crust, fresh berries', price: '$11' },
  affogato:        { name: 'Affogato', desc: 'Double espresso over vanilla gelato, optional Frangelico shot', price: '$10' },

  /* --- Brunch: food --- */
  eggsBenedict:    { name: 'Eggs Benedict', desc: 'Poached eggs, Canadian back bacon, hollandaise, English muffin', price: '$16' },
  breakfastPoutine:{ name: 'Axis Breakfast Poutine', desc: 'Hand-cut fries, cheese curds, house gravy, fried egg', price: '$17' },
  avocadoToast:    { name: 'Avocado Toast', desc: 'Smashed avocado, sourdough, chili flakes, poached egg, microgreens', price: '$15' },
  pancakes:        { name: 'Buttermilk Pancakes', desc: 'Stack of three, maple syrup, whipped butter, seasonal fruit', price: '$14' },
  breakfastBurger: { name: 'Breakfast Burger', desc: 'Smash patty, fried egg, cheddar, bacon, house sauce, brioche bun', price: '$18' },
  frenchToast:     { name: 'French Toast', desc: 'Thick-cut brioche, vanilla custard, powdered sugar, berry compote', price: '$14' },

  /* --- Brunch: drinks --- */
  coffeeTea:       { name: 'Coffee or Tea', desc: 'Drip coffee or steeped tea, free refills', price: '$4' },
  orangeJuice:     { name: 'Fresh Orange Juice', desc: 'Freshly squeezed', price: '$5' },
};

/* Tab definitions. `note` renders under the tab's section title;
   section `note` renders next to the subtitle (e.g. pour sizes). */
const MENU_TABS = [
  {
    id: 'bar',
    label: 'Bar Menu',
    sections: [
      { title: 'Cocktails', items: ['caesar', 'margarita', 'longIsland', 'mimosa', 'oldFashioned', 'screwdriver', 'martini', 'cosmopolitan', 'midnightBloom'] },
      { title: 'Sangria', items: ['sangriaGlass', 'sangriaPitcher'] },
      { title: 'Wine', note: '(6oz / 9oz / ½ litre / bottle)', items: ['wineHouse', 'wineOther', 'wineProsecco'] },
      { title: 'Draught Beer', note: '(pint / pitcher)', items: ['stella', 'keiths', 'juicyAfIpa', 'spaceInvaders', 'amsterdamBlonde', 'steamWhistle', 'mooseheadDraught', 'beausLugTread', 'highParkAle', 'highParkLager', 'guinness', 'ciderDraught'] },
      { title: 'Cans', items: ['mooseheadCan', 'sapporo', 'tuborg', 'threeSpeed', 'brickworksCider', 'stiegl', 'whiteClaw', 'stieglRadler', 'pbr'] },
      { title: 'Bottles', items: ['bottleDomestic', 'bottleMgd', 'bottleImport'] },
      { title: 'Non-Alcoholic', items: ['redBull', 'perrier', 'guinnessZero', 'beerZero'] },
    ],
  },
  {
    id: 'food',
    label: 'Food Menu',
    sections: [
      { title: 'Small Plates & Shareables', items: ['truffleFries', 'charcuterie', 'lambSkewers', 'burrata', 'calamari', 'bbqWings'] },
      { title: 'Mains', items: ['axisBurger', 'salmon', 'steakFrites', 'risotto'] },
      { title: 'Desserts', items: ['lavaCake', 'cremeBrulee', 'affogato'] },
    ],
  },
  {
    id: 'brunch',
    label: 'Brunch',
    note: 'Served Thursday–Sunday · 9am–3pm',
    sections: [
      { title: 'Food', items: ['eggsBenedict', 'breakfastPoutine', 'avocadoToast', 'pancakes', 'breakfastBurger', 'frenchToast'] },
      { title: 'Drinks', items: ['mimosa', 'caesar', 'coffeeTea', 'orangeJuice'] },
    ],
  },
];

/* ---- Rendering ---- */
(function () {
  function renderMenuItem(key) {
    const item = MENU_ITEMS[key];
    if (!item) return '';
    const desc = item.desc
      ? '<div class="menu-item__desc">' + escHtml(item.desc) + '</div>'
      : '';
    return (
      '<div class="menu-item">' +
        '<div class="menu-item__info">' +
          '<div class="menu-item__name">' + escHtml(item.name) + '</div>' +
          desc +
        '</div>' +
        '<div class="menu-item__price">' + escHtml(item.price) + '</div>' +
      '</div>'
    );
  }

  function renderSection(section) {
    const note = section.note ? ' <small>' + escHtml(section.note) + '</small>' : '';
    return (
      '<p class="section-subtitle">' + escHtml(section.title) + note + '</p>' +
      '<div class="menu-grid">' +
        section.items.map(renderMenuItem).join('') +
      '</div>'
    );
  }

  MENU_TABS.forEach(function (tab) {
    const panel = document.getElementById('tab-' + tab.id);
    if (!panel) return;
    const noteHtml = tab.note
      ? '<p class="brunch-hours-note">' + escHtml(tab.note) + '</p>'
      : '';
    panel.innerHTML =
      '<section class="menu-section">' +
        '<h2 class="section-title">' + escHtml(tab.label) + '</h2>' +
        noteHtml +
        tab.sections.map(renderSection).join('') +
      '</section>';
  });

  /* ---- Accessible tab switching (ARIA tabs pattern) ---- */
  const tabButtons = Array.prototype.slice.call(
    document.querySelectorAll('.menu-tab[role="tab"]')
  );

  function activateTab(btn, setFocus) {
    tabButtons.forEach(function (b) {
      const selected = b === btn;
      b.classList.toggle('active', selected);
      b.setAttribute('aria-selected', String(selected));
      b.tabIndex = selected ? 0 : -1;
      const panel = document.getElementById('tab-' + b.dataset.tab);
      if (panel) panel.hidden = !selected;
    });
    if (setFocus) btn.focus();
  }

  tabButtons.forEach(function (btn, i) {
    btn.addEventListener('click', function () { activateTab(btn, false); });
    btn.addEventListener('keydown', function (e) {
      let target = null;
      if (e.key === 'ArrowRight') target = tabButtons[(i + 1) % tabButtons.length];
      else if (e.key === 'ArrowLeft') target = tabButtons[(i - 1 + tabButtons.length) % tabButtons.length];
      else if (e.key === 'Home') target = tabButtons[0];
      else if (e.key === 'End') target = tabButtons[tabButtons.length - 1];
      if (target) {
        e.preventDefault();
        activateTab(target, true);
      }
    });
  });

  /* Initialise first tab */
  if (tabButtons.length) activateTab(tabButtons[0], false);

  /* ---- Print ---- */
  const printBtn = document.getElementById('menu-print');
  if (printBtn) printBtn.addEventListener('click', function () { window.print(); });
})();