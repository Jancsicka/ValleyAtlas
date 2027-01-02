// Links from actual recipe definitions, separate from the machine rules.
const recipesByInput = new Map();
const basePrice = r => r && hasPrice(r) ? Number(dictOf(r).Price) : null;
function valueText(r, qty = 1) {
  const price = basePrice(r);
  if (r?.unsellable) return t('Cannot be sold', 'Nem eladható');
  if (price == null) return t('Price unknown', 'Nincs áradat');
  return price + 'g' + (qty > 1 ? ' × ' + qty + ' = ' + (qty * price) + 'g' : '');
}
function addUse(input, output, kind, amount, ingredients) {
  if (!input || !output || input === output) return;
  if (!recipesByInput.has(input.k)) recipesByInput.set(input.k, new Map());
  recipesByInput.get(input.k).set(output.k, { output, kind, amount, ingredients });
}
const stripCount = name => name.replace(/ \(\d+\)$/, '');
const byIngredient = new Map();
for (const r of items.values()) {
  if (!['Groups', 'Props', 'Scenery', 'Monsters'].includes(r.c)) byIngredient.set(norm(stripCount(r.n)), r);
}
function ingredient(name) {
  const n = norm(name);
  if (n === 'wild seeds any') return mainRows.filter(r => r.n.startsWith('Wild Seeds ('));
  if (['any fish', 'fish'].includes(n)) return mainRows.filter(r => r.c === 'Fish' && (r.type === -4 || r.pond));
  if (['egg', 'any egg'].includes(n)) return mainRows.filter(r => r.c === 'Produce' && ['Egg', 'Large Egg', 'Duck Egg', 'Void Egg', 'Dinosaur Egg', 'Golden Egg', 'Ostrich Egg'].includes(r.n));
  if (['milk', 'any milk'].includes(n)) return mainRows.filter(r => r.c === 'Produce' && ['Milk', 'Large Milk', 'Goat Milk', 'Large Goat Milk'].includes(r.n));
  return [byIngredient.get(n)];
}
for (const output of mainRows) {
  for (const [kind, text] of output.f) {
    if (!['Craft', 'Cook', 'Trapper'].includes(kind)) continue;
    const [recipe, total] = text.split(' → ');
    const amount = output.n.startsWith('Wild Seeds (') ? 10 : Number(total) || Number(output.n.match(/\((\d+)\)$/)?.[1]) || 1;
    for (const part of recipe.split(' + ')) {
      const name = stripCount(part.replace(/^\d+ × /, '').trim());
      for (const input of ingredient(name)) addUse(input, output, kind, amount, recipe);
    }
  }
}
for (const r of mainRows) {
  for (const [k, v] of r.f) {
    if (k === 'Used in') {
      const output = byIngredient.get(norm(v));
      if (output && !recipesByInput.get(r.k)?.has(output.k)) addUse(r, output, 'Used in', 1, '');
    }
    if (k === 'Harvest' && (r.c === 'Seeds' || r.k === '797')) {
      const crop = byIngredient.get(norm(r.k === 'EastScarp_Moonflower_Seed' ? 'Pearl' : v));
      if (crop) {
        addUse(r, crop, 'Harvest', 1, '');
        if (crop.c === 'Crops' && !/Sapling/.test(r.n) && !routes.get(crop.k)?.some(x => x.machine === 'Seed Maker'))
          route(crop, 'Seed Maker', r.n, 20, 1, basePrice(r), '', '1–3');
      }
    }
  }
}
function usesList(r, short = false) {
  const links = Array.from(recipesByInput.get(r.k)?.values() || []);
  if (!links.length) return '';
  const rows = links.map(({ output, kind, amount, ingredients }) => {
    const label = kind === 'Cook' ? t('Kitchen', 'Konyha') : kind === 'Craft' ? t('Craft', 'Barkácsolás') : lab(kind);
    return '<li><div><small>' + label + ' · </small>' + itemLink(output, stripCount(nm(output))) +
      (ingredients ? '<small class="mix">' + esc(ingredients) + '</small>' : '') + '</div><strong>' + valueText(output, amount) + '</strong></li>';
  }).join('');
  return '<details class="uses" ' + (!short && links.length <= 8 ? 'open' : '') + '><summary>' + t('Recipes & uses', 'Receptek és felhasználás') + ' (' + links.length + ')</summary><ul>' + rows + '</ul></details>';
}
const husbandry = {
  'Void Chicken': [1, 'Void Egg'], 'Golden Chicken': [1, 'Golden Egg'], Chicken: [1, 'Egg', 'Large Egg'], Cow: [1, 'Milk', 'Large Milk'], Duck: [2, 'Duck Egg', 'Duck Feather'],
  Rabbit: [4, 'Wool', "Rabbit's Foot"], Sheep: [3, 'Wool'], Pig: [0, 'Truffle'], Goat: [2, 'Goat Milk', 'Large Goat Milk'],
  Dinosaur: [7, 'Dinosaur Egg'], Ostrich: [7, 'Ostrich Egg'], Camel: [2, 'Camel Wool'], Bear: [0, 'Honey Jar'],
  Goose: [2, 'Goose Egg', 'Golden Goose Egg'], 'Golden Pheasant cock': [2, 'Golden Pheasant Feather'],
  'Golden Pheasant hen': [2, 'Golden Pheasant Egg'], 'Void Billy Goat': [3, 'Void Goat Wool'],
  'Void Nanny Goat': [2, 'Void Goat Milk', 'Large Void Goat Milk']
};
function farmProducts(r) {
  if (r.c === 'Scenery') return '<div class="note">' + t('This is a character or scenery variant. No farm product is defined.', 'Szereplő vagy háttérben megjelenő állat. Nincs hozzá farmtermék megadva.') + '</div>';
  if (r.c !== 'Animals' || !husbandry[r.n]) return '';
  const [days, ...products] = husbandry[r.n];
  const cadence = days === 1 ? t('Daily', 'Naponta') : days ? t('Every ' + days + ' days', days + ' naponta') : r.n === 'Pig' ? t('Outdoors on dry days outside winter. Leave open ground for truffles.', 'Télen kívül, száraz napokon a szabadban. Hagyj üres területet a szarvasgombának.') : t('Occasional find, no fixed interval.', 'Alkalmi találat, nincs rögzített időköz.');
  const chicken = r.n === 'Chicken' ? t(' Special breeds only: Void Chicken → Void Egg, Golden Chicken → Golden Egg.', ' Különleges fajtáknál az árnyéktyúk árnyéktojást, az aranytyúk aranytojást ad.') : '';
  const variant = r.n === 'Goose' ? t(' The golden egg has a 1% random condition.', ' Az aranytojás feltételében 1%-os véletlenszerű próba szerepel.') : '';
  const breeds = chicken ? giftList(['base3.Void Chicken', 'base3.Golden Chicken']) : '';
  return '<h2>' + t('Animal products', 'Állati termékek') + '</h2><p>' + cadence + ' · ' + t('Base interval for adults. Care and friendship affect the result. Products are alternatives.', 'Kifejlett állatra vonatkozó alapidő. A gondozás és a barátság befolyásolja, melyik terméket kapod.') + chicken + variant + '</p>' + breeds +
    products.map(name => {
      const input = items.get(name); if (!input) return '';
      const processes = routes.get(input.k) || [], uses = usesList(input, true);
      return '<div class="yield"><div class="yieldTitle">' + icon(input, 38) + itemLink(input) + '<b>' + valueText(input) + '</b></div>' +
        (processes.length ? '<ul class="process">' + processes.map(machineRow).join('') + '</ul>' : '') + uses +
        (!processes.length && !uses ? '<p>' + t('Sell directly or check gifting preferences. No processing recipe recorded.', 'Közvetlenül eladható. Az ajándékozást a termék lapján találod. Nincs rögzített feldolgozási recept.') + '</p>' : '') + '</div>';
    }).join('');
}
function applications(r) {
  const body = processing(r) + usesList(r);
  if (body) return body;
  if (['Crops', 'Seeds', 'Fruit', 'Produce', 'Goods', 'Fish', 'Forage', 'Materials', 'Food', 'Minerals', 'Loot'].includes(r.c))
    return '<p class="note">' + t('No further conversion is recorded for this entry.', 'Ehhez a tételhez nincs további átalakítás rögzítve.') + '</p>';
  return '';
}
