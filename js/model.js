// Valley Atlas • model
let hu = false, stars = new Set(), cat = '', only = false, combo = false, page = 0, pageSize = 24;
try {
  hu = localStorage.valleyLang === 'hu';
  stars = new Set(JSON.parse(localStorage.valleyStars || '[]'))
} catch { }
const t = (a, b) => hu ? b : a, lab = x => hu && dict[x] ? dict[x] : ({ HomeRegion: 'Region', BirthDay: 'Birthday', BirthSeason: 'Birth season', CanBeRomanced: 'Romance', BuildCost: 'Build cost', PurchasePrice: 'Purchase price', MinDamage: 'Min damage', MaxDamage: 'Max damage', ArtifactSpots: 'Artifact spots', UnlockCondition: 'Unlock condition', Price: 'Base price', both: 'Any weather', Tiles: 'Max. tiles', Props: 'Decor & props', Guide: 'Field guide', Fruit: 'Tree harvests', Orders: 'Special orders', Recipes: 'All recipes' }[x] || x), mn = r => mods[r.m] || r.m, nm = r => hu && r.h ? r.h : r.n, optional = r => !mods[r.m], all = mainRows.filter(r => !optional(r)).length, has = (r, k) => r.f.some(f => f[0] == k), inCat = (r, c) => !c || r.c === c || (c == 'Recipes' && (has(r, 'Cook') || has(r, 'Craft')));
const byName = new Map(), best = ['Fish', 'Seed shop', 'Shop', 'Drop', 'Buried', 'ArtifactSpots', 'Forage', 'Splice', 'Cook', 'Craft', 'Machine', 'Animal', 'Home', 'Area', 'Event', 'Reference', 'Plant', 'Harvest', 'Goal', 'Requester', 'House', 'Method', 'Output', 'Build', 'UnlockCondition', 'Recipe shop', 'Mail', 'Source', 'Material', 'Unlock', 'Type', 'Condition'];
const featured = ['Fairy Betta', 'Cucumber', 'Sophia', 'Mountain Mistbloom', 'Blue Moon Wine', 'Sen', 'Parsnip', 'Ancient Fiber', 'Chimera', 'Bladetail Sturgeon', 'Chocofruit', 'Aegis Elixir', 'Gold Carrot'];

function format(k, v) {
  v = readable(k, v);
  if (['Growth', 'Regrowth'].includes(k)) return v + t(' days', ' nap');
  if (['Price', 'PurchasePrice', 'BuildCost'].includes(k)) return v + 'g';
  if (k === 'Unlock' && v === 'none') return t('No extra requirement', 'Nincs külön feltétel');
  if (k === 'Unlock' && /^f \S+ \d+$/.test(v)) return v.slice(2).replace(/ (\d+)$/, ' ♥$1');
  if (k == 'SMAPI') return t('34 errors in the log. Settings only, operation unconfirmed.', '34 hiba a naplóban. Csak beállítások, a működés nincs igazolva.');
  if (k == 'Weather' || k == 'Movement' || k == 'BirthSeason' || k == 'Method' || k == 'CanBeRomanced') return lab(v.toLowerCase() in dict ? v.toLowerCase() : v);
  if (hu && k === 'Time' && v === 'Any') return 'Egész nap';
  if (hu && k === 'Fish') {
    const spots = { 'Ocean': 'Óceán', 'River': 'Folyó', 'Mountain Lake': 'Hegyi tó', 'Forest Pond': 'Erdei tó', 'Secret Woods': 'Titkos erdő', 'Ginger Island': 'Gyömbér-sziget', 'Beach': 'Tengerpart', 'Sewers': 'Csatorna', 'Desert': 'Sivatag', 'Night Market': 'Éjszakai piac' };
    v = v.split(', ').map(x => spots[x] || x).join(', ');
  }
  return v.replace(/PLAYER_FRIENDSHIP_POINTS Current (\w+) (\d+)/gi, (_, npc, points) => npc + ' ♥' + Number(points) / 250).replace(/LOCATION_SEASON Here |\bSEASON /gi, '').replace(/PLAYER_HAS_SEEN_EVENT (Current|Host|Any) /gi, t('after event #', 'esemény után #')).replace(/\b(spring|summer|fall|winter)\b/gi, x => lab(x.toLowerCase())).replace(/\bWoods\b/g, x => v.startsWith('Woods') ? t('Secret Woods', 'Titkos erdő') : x).replace(/Seed Shop/g, x => v.startsWith('Seed Shop') ? t('Pierre’s shop', 'Pierre boltja') : x).replaceAll('{{AdditionalCrops}}', 'AdditionalCrops').replace(/\bCopper Ore\b/g, t('Copper Ore', 'rézérc'));
}
data.forEach((r, i) => {
  r.id = i;
  r.rank = featured.includes(r.n) ? featured.indexOf(r.n) : 100 + i;
  if (!byName.has(r.n) || r.c == 'Traits') byName.set(r.n, i);
  r.main = best.map(k => r.f.find(f => f[0] == k)).find(Boolean);
  r.title = norm(r.n + ' ' + r.h);
  r.search = norm([r.title, r.k, r.c, dict[r.c], mn(r), ({ S: 'SVE', R: 'RSV', E: 'ESR', L: 'LitD' })[r.m] || '', r.d, r.b, r.m === 'V' ? 'vanilla alapjáték Stardew Valley' : '', ...r.s, ...r.s.map(x => dict[x]), ...r.f.flatMap(([k, v]) => [k, v, dict[k], dict[v]])].join(' '));
});
// Display original PNG sheets using CSS coordinates. No external scripts.
function localSprite(sprite, size) {
  const [id, sheet, index, unit = 16, width, height] = sprite;
  const rect = width !== undefined;
  const x = rect ? index : index % (sheet / unit) * unit;
  const y = rect ? unit : Math.floor(index / (sheet / unit)) * unit;
  const scale = size / Math.max(width || unit, height || unit);
  return '<span class="sprite" style="width:' + Math.floor((width || unit) * scale) + 'px;height:' + Math.floor((height || unit) * scale) + 'px;background-image:url(assets/' + id + '.png);background-size:' + sheet * scale + 'px auto;background-position:-' + x * scale + 'px -' + y * scale + 'px"></span>';
}

