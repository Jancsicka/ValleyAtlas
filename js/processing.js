// Machine times use in-game minutes. Special clocks are rendered separately.
const itemByKey = new Map(data.map(r => [r.k, r]));
const items = new Map(data.filter(r => !['Guide', 'People', 'Quests', 'Places', 'Orders', 'Traits', 'Groups', 'Scenery', 'Props', 'Monsters', 'Furniture'].includes(r.c)).map(r => [r.n, r]));
const routes = new Map();
const indexRoutes = new Map();

function route(r, machine, product, time, count = 1, price = null, other = '', amount = 1) {
  if (!r) return;
  const output = items.get(product);
  if (machine === 'Fish Pond' && price == null) price = ({ 'Explosive Ammo': 20, 'Strawberry Seeds': 0, 'Wild Bait': 15, 'Banana Sapling': 850, 'Mango Sapling': 850 })[product] ?? null;
  const gold = (machine === 'Cheese Press' && r.n.startsWith('Large ')) ||
    (machine === 'Mayonnaise Machine' && ['Large Egg', 'Golden Egg', 'Golden Pheasant Egg'].includes(r.n));
  if (!Number.isFinite(price) && output && hasPrice(output)) price = Number(dictOf(output).Price);
  if (gold && price) price = Math.floor(price * 1.5);
  if (machine === 'Cask' && price) price *= 2;
  const estimates = machine === 'Fish Pond' ? pondThresholds[r.k]?.[product] : null;
  if (estimates) {
    const lo = Math.min(...estimates.map(t => t[1])), hi = Math.max(...estimates.map(t => t[2]));
    amount = hi === lo ? lo : lo + '–' + hi;
  }
  const row = { input: r.k, machine, product, time, count, price, other, amount, gold, estimates };
  if (!routes.has(r.k)) routes.set(r.k, []);
  routes.get(r.k).push(row);
  for (const name of [machine, product]) {
    if (!indexRoutes.has(name)) indexRoutes.set(name, []);
    indexRoutes.get(name).push(row);
  }
}
for (const r of data) {
  const price = Number(dictOf(r).Price);
  if (r.type === -79) {
    route(r, 'Keg', 'Wine', 10000, 1, price * 3);
    route(r, 'Preserves Jar', 'Jelly', 4000, 1, price * 2 + 50);
    route(r, 'Dehydrator', r.n === 'Grape' ? 'Raisins' : 'Dried Fruit', 'morning', 5,
      r.n === 'Grape' ? 600 : Math.floor(price * 7.5 + 25));
  }
  if (r.type === -75) {
    route(r, 'Keg', 'Juice', 6000, 1, Math.floor(price * 2.25));
    route(r, 'Preserves Jar', 'Pickles', 4000, 1, price * 2 + 50);
  }
  if (['Common Mushroom', 'Purple Mushroom', 'Morel', 'Magma Cap', 'Chanterelle', 'Red Mushroom'].includes(r.n)) {
    route(r, 'Preserves Jar', 'Pickles', 4000, 1, price * 2 + 50);
    if (r.n !== 'Red Mushroom') route(r, 'Dehydrator', 'Dried Mushrooms', 'morning', 5, Math.floor(price * 7.5 + 25));
  }
  if (r.pond) {
    for (const result of r.pond) {
      const roe = result === 'Roe';
      const value = Math.floor(price / 2) + 30;
      route(r, 'Fish Pond', result, 'daily', 1, roe ? value : null);
      if (roe) {
        const caviar = r.n === 'Sturgeon';
        route(r, 'Preserves Jar', caviar ? 'Caviar' : 'Aged Roe', caviar ? 6000 : 4000, 1, caviar ? 500 : value * 2, 'roe');
      }
    }
  }
  if (r.c === 'Fish' && (r.pond || ['Deep Ridge Angler', 'Sockeye Salmon', 'Waterfall Snakehead'].includes(r.n))) {
    route(r, 'Fish Smoker', 'Smoked Fish', 50, 1, price * 2, 'Coal');
  }
}
// Input, machine, output, duration, input quantity, extra ingredient, output quantity.
const recipes = [
  ['Wood', 'Charcoal Kiln', 'Coal', 30, 10],
  ['Driftwood', 'Wood Chipper', 'Wood', 180, 1, '', '5–10'],
  ['Hardwood', 'Wood Chipper', 'Wood', 180, 1, '', '5–10'],
  ['Broken Glasses', 'Recycling Machine', 'Refined Quartz', 60],
  ['Fairy Honey', 'Keg', 'Mead', 600],
  ['Wheat', 'Keg', 'Beer', 1750], ['Hops', 'Keg', 'Pale Ale', 2250],
  ['Coffee Bean', 'Keg', 'Coffee', 120, 5], ['Tea Leaves', 'Keg', 'Green Tea', 180],
  ['Honey', 'Keg', 'Mead', 600], ['Rice', 'Keg', 'Vinegar', 600, 1, '', 2],
  ['Ginger', 'Keg', "Jessie's Ginger Tea", 180], ['Frost Berry', 'Keg', 'Frostberry Tea', 180, 5],
  ['Roe', 'Preserves Jar', 'Aged Roe', 4000], ['Roe', 'Preserves Jar', 'Caviar', 6000, 1, 'sturgeon'],
  ['Wool', 'Loom', 'Cloth', 240], ['Void Goat Wool', 'Loom', 'Void Goat Cloth', 240],
  ['Camel Wool', 'Yarn Spooler', 'Yarn', 120], ['Goose Egg', 'Mayonnaise Machine', 'Goose Mayonnaise', 180],
  ['Galdoran Gem', 'Crystalarium', 'Galdoran Gem', 4000],
  ['Void Goat Cheese', 'Cask', 'Aged Void Goat Cheese', '14d'],
  ['Corn', 'Oil Maker', 'Oil', 1000], ['Sunflower Seeds', 'Oil Maker', 'Oil', 3200],
  ['Sunflower', 'Oil Maker', 'Oil', 60], ['Truffle', 'Oil Maker', 'Truffle Oil', 360],
  ['Wheat', 'Mill', 'Wheat Flour', 'morning'], ['Unmilled Rice', 'Mill', 'Rice', 'morning'],
  ['Beet', 'Mill', 'Sugar', 'morning', 1, '', 3], ['Quartz', 'Furnace', 'Refined Quartz', 90, 1, 'Coal'],
  ['Fire Quartz', 'Furnace', 'Refined Quartz', 90, 1, 'Coal', 3],
  ['Glass Shards', 'Furnace', 'Deep Sea Glass', 30], ['Deep Sea Glass', 'Heavy Furnace', 'Refined Quartz', 300, 5, '', '5–6'],
  ['Wine', 'Cask', 'Wine', '56d'], ['Pale Ale', 'Cask', 'Pale Ale', '34d'],
  ['Beer', 'Cask', 'Beer', '28d'], ['Mead', 'Cask', 'Mead', '28d'],
  ['Cheese', 'Cask', 'Cheese', '14d'], ['Goat Cheese', 'Cask', 'Goat Cheese', '14d']
];
for (const egg of data.filter(r => r.n === 'Golden Pheasant Egg')) {
  route(egg, 'Mayonnaise Machine', 'Mayonnaise', 180, 1, null, '', 2);
}
for (const [input, machine, outputs, time] of [
  ['Cherry Pit', 'Recycling Machine', ['Cherry Bomb', 'Coal'], 60],
  ['Prismatic Jelly', 'Charcoal Kiln', ['Prismatic Slime Egg', 'Prismatic Shard'], 2000]
]) {
  for (const product of outputs) route(items.get(input), machine, product, time);
}
for (const milk of ['Milk', 'Large Milk', 'Goat Milk', 'Large Goat Milk', 'Void Goat Milk', 'Large Void Goat Milk']) {
  recipes.push([milk, 'Cheese Press', milk.replace('Large ', '').replace('Milk', 'Cheese'), 200]);
  if (!milk.includes('Goat')) recipes.push([milk, 'Butter Churner', 'Butter', 60]);
}
for (const egg of ['Egg', 'Large Egg', 'Golden Egg', 'Ostrich Egg', 'Duck Egg', 'Void Egg', 'Dinosaur Egg']) {
  recipes.push([egg, 'Mayonnaise Machine', /Duck|Void|Dinosaur/.test(egg) ? egg.replace('Egg', 'Mayonnaise') : 'Mayonnaise', 180, 1, '', egg === 'Golden Egg' ? 3 : egg === 'Ostrich Egg' ? 10 : 1]);
}
for (const [ore, min] of Object.entries({ Copper: 30, Iron: 120, Gold: 300, Iridium: 480, Radioactive: 600 })) {
  recipes.push([ore + ' Ore', 'Furnace', ore + ' Bar', min, 5, 'Coal']);
}
for (const [n, machine, out, time, qty, other, amount] of recipes) {
  const target = items.get(out);
  const price = target && !String(time).endsWith('d') && !['Large Egg', 'Large Milk', 'Large Goat Milk', 'Golden Egg'].includes(n) ? Number(dictOf(target).Price) : null;
  route(items.get(n), machine, out, time, qty, price, other, amount);
}
for (const r of data) {
  const list = routes.get(r.k) || [];
  r.search += ' ' + norm(list.map(o => [o.machine, o.product, items.get(o.product)?.h].join(' ')).join(' '));
}

function clockText(time) {
  if (time === 'morning') return t('Next morning', 'Másnap reggel');
  if (time === 'daily') return t('Daily chance', 'Naponta esély');
  if (typeof time === 'string') return time.slice(0, -1) + t(' days to iridium', ' nap irídiumig');
  const h = Math.floor(time / 60), m = time % 60;
  const units = [h ? h + t(' h', ' óra') : '', m ? m + t(' min', ' perc') : ''].filter(Boolean).join(' ');
  return time >= 1600 ? time + t(' min · ≈ ', ' perc · ≈ ') + (time / 1600).toFixed(2) + t(' days', ' nap') : units;
}
function itemLink(r, label) {
  return r ? '<a class="itemLink" href="' + href(r) + '">' + esc(label || nm(r)) + '</a>' : esc(label);
}
function machineRow(o) {
  const input = itemByKey.get(o.input);
  const link = n => {
    const ref = items.get(n) || byIngredient.get(norm(n));
    return itemLink(ref, ref ? stripCount(nm(ref)) : n);
  };
  let name = itemLink(input);
  if (o.other === 'roe') name += ' · ' + link('Roe');
  else if (o.other === 'sturgeon') name = link('Sturgeon') + ' · ' + link('Roe');
  else if (o.other) name += ' + ' + link(o.other);
  const quality = o.gold ? t(' · Gold', ' · Arany') : o.machine === 'Cask' ? t(' · Iridium', ' · Irídium') : '';
  const requirements = o.estimates ? '<small>' + o.estimates.map(([n, min, max]) =>
    Math.max(n, 1) + t('+ fish: ', '+ hal: ') + (min === max ? min : min + '–' + max) + t(' pcs', ' db')).join(' · ') + '</small>' : '';
  const unit = o.machine === 'Cask' && o.product === 'Wine' ? t('2 × base wine price', '2 × a bor alapára') : Number.isFinite(o.price) && o.price >= 0 ? o.price + 'g' : o.product === 'Wine' ? t('3 × fruit price', '3 × gyümölcsár') : o.product === 'Aged Roe' ? t('2 × roe price', '2 × ikraár') : valueText(items.get(o.product));
  const batch = o.amount > 1 && o.price > 0 ? ' = ' + o.price * o.amount + 'g' : o.amount !== 1 && o.price > 0 ? t(' each', ' / db') : '';
  const money = quality + ' · ' + unit + batch;
  return '<li class="machineRow"><span>' + (o.count > 1 ? o.count + ' × ' : '') + name + '</span><b>→</b><span>' + link(o.machine) + '<small>' + clockText(o.time) + '</small>' + requirements + '</span><b>→</b><span>' + (o.amount !== 1 ? o.amount + ' × ' : '') + link(o.product) + money + '</span></li>';
}
function processing(r) {
  const rows = routes.get(r.k) || [];
  const recipes = (items.get(r.n) === r ? indexRoutes.get(r.n) || [] : []).filter(o => o.input !== r.k);
  if (!rows.length && !recipes.length) return '';
  const group = list => '<ul class="process">' + list.map(machineRow).join('') + '</ul>';
  const notes = [];
  if (['Cherry Pit', 'Prismatic Jelly'].includes(r.n)) notes.push(t('The machine selects one of the listed outputs.', 'A gép a felsorolt eredmények egyikét adja.'));
  if (r.pond || r.n === 'Fish Pond') notes.push(t('Pond output is rolled each morning. Population and chance determine the result. No fixed wait guarantees roe.', 'A tó reggelenként sorsol. A halak száma és a véletlen dönti el, mit kapsz. Az ikrához nincs garantált várakozási idő.'));
  if (r.n === 'Roe') notes.push(t('Only Sturgeon roe becomes caviar. Other roe becomes aged roe.', 'Kizárólag a Sturgeon ikrájából lesz kaviár. A többi ikrából érlelt ikra készül.'));
  if (rows.some(o => o.machine === 'Dehydrator')) notes.push(t('Use five of the same kind and quality for drying.', 'Aszaláshoz öt azonos fajtájú és minőségű darab kell.'));
  if (rows.some(o => o.time >= 1600)) notes.push(t('At night machines run faster. Days are approximate.', 'Éjszaka gyorsabb a feldolgozás. A napokban megadott idő közelítő érték.'));
  if (rows.some(o => o.machine === 'Cask') || r.n === 'Cask') notes.push(t('Cellar only. Aging times start at normal quality.', 'Csak a pincében. Az érlelési idő normál minőségről indul.'));
  const wine = rows.find(o => o.product === 'Wine' && o.machine === 'Keg');
  if (wine) notes.push(t('Cellar aging in a cask takes 56 more days to reach iridium quality', 'Pincében, érlelőhordóban további 56 nap alatt lesz irídium minőségű a bor') + (wine.price ? ' · ' + wine.price * 2 + 'g' : '.'));
  if (rows.some(o => o.machine === 'Wood Chipper' && r.n === 'Hardwood')) notes.push(t('The common output is shown. Hardwood can also give other results.', 'A leggyakoribb eredmény látható. A keményfa más terméket is adhat.'));
  if (rows.some(o => o.machine === 'Seed Maker')) notes.push(t('The Seed Maker can also give Mixed Seeds or Ancient Seeds.', 'A maggyártó vegyes vagy ősi magot is adhat.'));

  return '<h2>' + t('Processing', 'Feldolgozás') + '</h2>' + group(rows) + notes.map(s => '<p class="sub">' + s + '</p>').join('') + (recipes.length ? '<details ' + (!rows.length ? 'open' : '') + '><summary>' + t('Related processes', 'Kapcsolódó feldolgozás') + ' (' + recipes.length + ')</summary>' + group(recipes) + '</details>' : '');
}
