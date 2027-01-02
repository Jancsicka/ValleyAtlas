// Normalize the original packs before building the catalogue and search index.
const sections = {
  Machines: 'Gépek', Sprinklers: 'Öntözők', Fertilizers: 'Trágyák és talajjavítók', Fences: 'Kerítések és kapuk',
  Flooring: 'Burkolatok', Tackle: 'Csalik és horgászfelszerelés', Lights: 'Világítás', Storage: 'Tárolók',
  Totems: 'Totemek', Explosives: 'Robbanószerek', Materials: 'Alapanyagok', Consumables: 'Fogyóeszközök',
  Produce: 'Állati termékek', Scenery: 'Háttérállatok', Groups: 'Ajándékcsoportok', Footwear: 'Lábbelik',
  Relics: 'Ereklyék', Documents: 'Iratok és kulcsok', Decor: 'Díszek és táblák', Supplies: 'Gazdasági kellékek'
};
Object.assign(dict, sections, { Equipment: 'Felszerelés', Goods: 'Feldolgozott termékek' });
const productive = new Set(['Goose', 'Bear', 'Camel', 'Void Billy Goat', 'Void Nanny Goat', 'Golden Pheasant cock', 'Golden Pheasant hen']);
function category(r) {
  const n = r.n, c = r.c;
  if (r.k.startsWith('group.')) return 'Groups';
  if (c === 'Animals') return r.m === 'V' || productive.has(n) ? c : 'Scenery';
  if (c === 'Quests' || c === 'Orders' || c === 'People' || c === 'Places' || c === 'Props' || r.m === 'C') return c;
  if (r.type === -96) return 'Rings';
  if (r.f.some(([k]) => k === 'Animal') || ['Duck Feather', 'Squid Ink', 'Rabbit\'s Foot'].includes(n)) return 'Produce';
  if (c === 'Clothing' && /Boots|Shoes|Sneakers|Walkers|Genie|Squires|Greaves/i.test(n)) return 'Footwear';
  if (c === 'Clothing' && /Hat$/.test(n)) return 'Hats';
  if (c === 'Items' && r.m === 'R' && !n.includes('Totem')) return 'Relics';
  if (n === 'Money Bag') return 'Items';
  if (['Tea Sapling', 'Starfruit Seeds', 'Rhubarb Seeds', 'Pine Cone'].includes(n)) return 'Seeds';
  if (c === 'Items' || c === 'Equipment') {
    if (/Bomb$|Explosive Ammo/.test(n)) return 'Explosives';
    if (/Totem/.test(n)) return 'Totems';
    if (/Fence|^Gate$/.test(n)) return 'Fences';
    if (/Sprinkler/.test(n)) return 'Sprinklers';
    if (/Retaining Soil|Fertilizer|Speed-Gro/.test(n)) return 'Fertilizers';
    if (/Seeds|Starter|Tree Seed/.test(n)) return 'Seeds';
    if (/Floor|Path|Glass Tile/.test(n)) return 'Flooring';
    if (/Bobber|Spinner|Hook|Magnet|Bait(?! Maker)|Crab Pot|Treasure Hunter/.test(n)) return 'Tackle';
    if (/Torch|Campfire|Brazier|Lamp-post|Lantern/.test(n)) return 'Lights';
    if (/^(Big )?(Stone )?Chest$/.test(n)) return 'Storage';
    if (/Sign$|Tub o' Flowers|Wicked Statue|Flute Block|Drum Block|Mini-Jukebox/.test(n)) return 'Decor';
    if (/Deed|Schedule|Golden Key/.test(n)) return 'Documents';
    if (/Elixir|Tonic|Musk|Oil of Garlic|Fairy Dust/.test(n)) return 'Consumables';
    if (/Field Snack|Bug Steak|Cola|Piña Colada|Seed Cookie|Grampleton Orange Chicken|Magic Rock Candy/.test(n)) return 'Food';
    if (/Transmute| Ore$| Bar$|Essence$|^(Stone|Coal|Hardwood|Wood|Moss|Fiber|Sap|Refined Quartz|Battery Pack|Fir Wax|Birch Water|Clay|Driftwood|Bug Meat|Bone Fragment|Slime|Hay)$/.test(n)) return 'Materials';
    if (n === 'Galdoran Gem') return 'Minerals';
    if (/Churner|Spooler|Machine|Bee House|Preserves Jar|Cheese Press|Loom|Keg|Oil Maker|Cask|Smoker|Dehydrator|Kiln|Crystalarium|Furnace|Lightning Rod|Solar Panel|Seed Maker|Incubator|Egg-Press|Tapper|Worm Bin|Bone Mill|Geode Crusher|Mushroom Log|Bait Maker|Mini-Forge|Anvil|Hopper/.test(n)) return 'Machines';
    if (c === 'Equipment') return 'Supplies';
  }
  return c;
}
for (const r of data) {
  r.c = category(r);
  if (r.k === 'Eyvinder') r.n = r.h = 'Eyvinder';
  if (r.c === 'Scenery') {
    r.f = r.f.filter(([k]) => !['House', 'PurchasePrice', 'Harvest'].includes(k));
    r.n = r.n.replaceAll('_', ' ').replace(/([a-z])([A-Z])/g, '$1 $2');
  }
  if (['Goose', 'Bear', 'Camel'].includes(r.n) && r.c === 'Animals') r.f.find(([k]) => k === 'House')[1] = r.n === 'Goose' ? 'Premium Coop' : 'Premium Barn';
  if (r.c === 'Animals') r.f = r.f.filter(([k]) => k !== 'Harvest');
  if (r.n === 'Truffle') r.f = r.f.map(([k, v]) => k === 'Animal' ? [k, 'Pig'] : [k, v]);
  if (r.n === 'Duck Feather') r.f.push(['Animal', 'Duck']);
  if (r.n === 'Butter') r.f = r.f.filter(([k]) => k !== 'Machine');
}
const mainRows = data.filter(r => r.m !== 'C');
cats.splice(0, cats.length, ...[...new Set([...cats, ...Object.keys(sections)])].filter(c => mainRows.some(r => r.c === c)));
for (const r of mainRows) {
  if (r.m === 'V' && Object.hasOwn(sellPrices, r.n) && !hasPrice(r)) {
    const value = sellPrices[r.n];
    if (value === null) r.unsellable = true;
    else r.f.push(['Price', String(value)]);
  }
  if (r.c === 'Crops' && ['Mango', 'Banana'].includes(r.n)) r.c = 'Fruit';
  if (r.c === 'Food' && ['Rice', 'Wheat Flour', 'Sugar', 'Vinegar'].includes(r.n)) r.c = 'Materials';
  if (r.n === 'Life Elixir') r.c = 'Consumables';
  if (r.n === 'Birch Syrup') r.c = 'Goods';
  if (r.n === 'Dulse Seaweed' || ['Green Algae', 'Seaweed', 'White Algae', 'River Jelly', 'Cave Jelly', 'Sea Jelly'].includes(r.n)) r.c = 'Forage';
  if (r.c === 'People' && r.k === 'Eyvinder') r.h = r.n = 'Eyvind';
}
function hasPrice(r) { return r.f.some(([k]) => k === 'Price') }
// Special recipe variants and links which aren't present in the original item fields.
const yieldsBySeed = {
  'Tea Sapling': 'Tea Leaves', 'Ancient Seeds': 'Ancient Fruit', 'Starfruit Seeds': 'Starfruit',
  'Rhubarb Seeds': 'Rhubarb', 'Cranberry Seeds': 'Cranberries', 'Fairy Seeds': 'Fairy Rose',
  'Fiber Seeds (4)': 'Fiber', 'Wild Plum Tree': 'Wild Plum', 'Mystic Tree Seed': 'Mystic Syrup'
};
for (const r of mainRows) {
  if (r.c === 'Seeds' && yieldsBySeed[r.n] && !r.f.some(([k]) => k === 'Harvest')) r.f.push(['Harvest', yieldsBySeed[r.n]]);
  if (r.n === 'Vinegar') r.f.find(([k]) => k === 'Price')[1] = '100';
  if (r.n === 'Crab Pot') {
    r.f = r.f.filter(([k]) => k !== 'Craft');
    r.f.push(['Craft', 'Wood (40) + Iron Bar (3)'], ['Trapper', 'Wood (25) + Copper Bar (2)']);
  }
  if (r.n === 'Tea Sapling') r.f = r.f.map(([k, v]) => [k, k === 'Craft' ? v.replace(' + (2)', ' (2)') : v]);
  if (r.n === 'Moonflower') r.f = r.f.filter(([k]) => k !== 'Harvest ID');
  if (r.c === 'Recipes' && r.n === 'Bouquet') r.c = 'Items';
}
Object.assign(dict, { Trapper: 'Csapdász szakmával' });
for (const r of mainRows) {
  if (r.c === 'Items') {
    if (['Void Cake', 'Void Salmon Cake', 'Void Cheesecake'].includes(r.n)) r.c = 'Food';
    if (r.n === 'Vintage Ruby Ring') r.c = 'Rings';
    if (r.n === "Tristan's Woolly Hat") r.c = 'Hats';
    if (r.n === 'Eggs') r.c = 'Groups';
    if (r.n === 'Cave Carrot') r.c = 'Forage';
    if (r.n === 'Dragon Tooth') r.c = 'Materials';
    if (r.n.startsWith('Strange Doll')) r.c = 'Artifacts';
  }
  if (r.n === 'Heirloom Cherry Sapling') r.f.push(['Harvest', 'Cherry']);
  if (r.n === 'Bouquet' && r.m === 'E') r.f.push(['Price', '100']);
  if (r.k === '797') {
    r.f.push(['Harvest', 'Pearl']);
    r.d = 'The bloom produces a Pearl. The price shown under uses is for the pearl.';
    r.b = 'A virág gyöngyöt ad. A felhasználásnál megjelenő ár a gyöngyre vonatkozik.';
  }
  if (r.n === 'Goose') r.h = 'Liba';
  if (r.n === 'Goose Egg') r.h = 'Libatojás';
  if (r.n === 'Golden Goose Egg') r.h = 'Arany libatojás';
  if (r.n === 'Camel') r.h = 'Teve';
  if (r.n === 'Bear' && r.c === 'Animals') r.h = 'Medve';
  if (r.n === 'Duck Feather') r.h = 'Kacsatoll';
  if (r.n === 'Golden Pheasant Egg') r.h = 'Aranyfácántojás';
  if (r.n === 'Golden Pheasant Feather') r.h = 'Aranyfácántoll';
  r.f = r.f.map(([k, v]) => [k, k === 'Loot' && lootLabels[v] ? lootLabels[v] : v]);
}
