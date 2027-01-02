const terrain = {
  town: ['Settlement', 'Település'], river: ['River', 'Folyó'], lake: ['Lake', 'Tó'], mine: ['Mine', 'Bánya'],
  cave: ['Cave', 'Barlang'], farm: ['Farm', 'Gazdaság'], coast: ['Coast', 'Tengerpart'], forest: ['Forest', 'Erdő'],
  island: ['Island', 'Sziget'], rail: ['Transport', 'Közlekedés'], desert: ['Desert', 'Sivatag'], mountain: ['Mountain', 'Hegyvidék']
};
const modRows = m => mainRows.filter(r => r.m === m);
const destination = m => m === 'C' ? '#traits' : '#mod/' + m;
function tabs() {
  const keys = ['V', 'S', 'R', 'E', 'L', 'C'];
  $('tabs').innerHTML = [['#home', t('All entries', 'Főoldal')], ['#npcs', t('NPCs', 'NPC-k')], ...keys.map(m => [destination(m), mods[m]])].map(([url, label]) =>
    '<a href="' + routeURL(url) + '" ' + ((currentRoute() || '#home').split('/').slice(0, 2).join('/') === url ? 'aria-current="page"' : '') + '>' + label + '</a>').join('');
}
function parseArea(line) {
  const [point, name, type, keys = '', people = '', photo] = line.split('|');
  const [x, y] = point.split(' ').map(Number);
  return { x, y, name, type, keys: keys.split(';'), people: people.split(';'), photo };
}
const mapSets = Object.fromEntries(Object.entries(regionMaps).map(([m, list]) => [m, list.map(([name, src, w, h, body]) => ({
  name, src, w, h, areas: body.trim().split('\n').map(parseArea)
}))]));
const isMap = () => /^#mod\/[VSREL](?:\/|$)/.test(currentRoute() || '');
const mapPath = (m, p, i) => '#mod/' + m + '/' + p + '/' + i;
function areaMatches(m, z) {
  const allowed = m === 'S' ? ['S', 'V'] : m === 'L' ? ['L'] : m === 'E' ? ['E', 'L'] : [m];
  const groups = new Map();
  function add(label, r) {
    if (!groups.has(label)) groups.set(label, new Set());
    if (r.c === 'People' && [...groups.get(label)].some(x => x.n === r.n)) return;
    groups.get(label).add(r);
  }
  for (const r of mainRows) {
    if (!allowed.includes(r.m) && !(z.people.includes(r.n) && r.c === 'People' && r.m === 'V')) continue;
    if (r.c === 'People' && z.people.includes(r.n) && !(r.m === 'V' && data.some(other => other.m === m && other.m !== 'V' && other.n === r.n && other.c === 'People'))) add(t('People & visitors', 'Lakók és látogatók'), r);
    if (r.c === 'Places' && z.keys.includes(r.n)) add(t('Locations', 'Helyszínek'), r);
    for (const [k, v] of r.f) {
      if (typeof v !== 'string') continue;
      const places = v.split(' · ')[k === 'Drop' ? 1 : 0]?.split(', ') || [];
      if (['Fish', 'Forage', 'Area', 'Drop', 'Buried', 'ArtifactSpots'].includes(k) && places.some(p => z.keys.some(a => p === a || p.startsWith(a + ' (') || p.startsWith(a + ' • ') || p.startsWith(a + ' (Floor') || p.startsWith(a + ' and ')))) {
        if (z.name === 'Highlands' && v.includes(' • ')) continue;
        if (z.name === 'East Scarp' && v.includes('ESTidepools')) continue;
        add(k === 'Fish' ? lab('Fish') : k === 'Area' ? lab('Monsters') : k === 'Forage' ? lab('Forage') : lab(r.c), r);
      }
      if (['Shop', 'Seed shop'].includes(k)) {
        const vendor = { 'Pelican Town': /^(Pierre|Seed Shop|JojaMart)/, 'Aideen’s flowers': /^Aideen/, 'Jessie’s seeds': /^Jessie/, 'Blue Moon Vineyard': /^Sophia/, 'Ridgeside Village': /^RSV(Pika|Faye)/, 'The Ridge': /^RSVJio/, 'Calico Desert': /^(Oasis|Desert)/, 'The Beach': /^Willy/ }[z.name];
        if (vendor?.test(v)) add(k === 'Seed shop' || r.c === 'Seeds' ? t('Crops & planting stock', 'Termények és ültetőanyagok') : t('Shop offers', 'Bolti kínálat'), r);
      }
    }
    if (m === 'L' && r.c !== 'People') add(t('Related entries', 'Kapcsolódó adatlapok'), r);
    if (z.name === 'The Farm' && ['Crops', 'Animals'].includes(r.c)) add(lab(r.c), r);
  }
  return groups;
}
function regionPanel(m, p, i) {
  const page = mapSets[m][p], z = page.areas[i], groups = areaMatches(m, z);
  const place = modRows(m).find(r => r.c === 'Places' && z.keys.includes(r.n) && webImages[r.k] && !webImages[r.k][1]);
  const photo = z.photo ? 'assets/atlas/' + z.photo : place ? webAsset(webImages[place.k][0]) : '';
  const sub = page.areas.length === 1;
  const tips = {
    Railroad: t('North of the Mountain. Visit the spa to recover energy or look for items when a train passes.', 'A hegytől északra találod. A fürdőben energiát tölthetsz vissza, az elhaladó vonatok mellett pedig tárgyakat találhatsz.'),
    'The Ridge Forest': t('Enter from The Ridge with a steel axe or better. Check clearings after rain begins.', 'A The Ridge felől acél- vagy jobb fejszével juthatsz be. Esőben érdemes átnézni a tisztásokat.'),
    'Underground Cave': t('The map marks the research facility. Access to the cave and forage depends on Aguar’s story.', 'A jelölő a kutatóállomást mutatja. A barlang és az ott gyűjthető tárgyak Aguar történetéhez kötődnek.'),
    'Ginger Island': t('The marker represents the boat connection.', 'A jelölő a hajós összeköttetést szemlélteti.')
  };
  const preview = photo ? '<img class="areaPhoto" src="' + photo + '" alt="' + esc(z.name) + '">' : sub ? '' : '<div class="areaCrop" style="background-image:url(assets/atlas/' + page.src + ');background-size:230% auto;background-position:' + 100 * z.x / page.w + '% ' + 100 * z.y / page.h + '%"></div>';
  return '<div class="eyebrow">' + t(...terrain[z.type]) + '</div><h2>' + esc(z.name) + '</h2>' + preview + (tips[z.name] ? '<p>' + tips[z.name] + '</p>' : '') +
    (groups.size ? [...groups].map(([label, rs]) => '<details open><summary>' + label + ' (' + rs.size + ')</summary>' + giftList([...rs].map(r => r.k)) + '</details>').join('') : tips[z.name] ? '' : '<p>' + t('No confirmed finds in this area.', 'Erről a területről nincs igazolt találat.') + '</p>');
}
function showMod() {
  const [, m, pp, id] = currentRoute().split('/');
  const list = mapSets[m], p = list[+pp] ? +pp : 0, world = list[p], shops = markets[m]?.[p] || [];
  const shop = shops[id?.slice(1)] && id.startsWith('s') ? shops[id.slice(1)] : null;
  const zone = world.areas[+id], open = !!(shop || zone);
  const base = '#mod/' + m + '/' + p;
  const link = (key, label) => '<a href="' + routeURL(base + '/' + key) + '" class="' + (id === String(key) ? 'selected' : '') + '">' + esc(label) + '</a>';
  const pin = (x, y, key, label, isStore) => {
    // Keep the place accessible when a shop shares its map coordinates.
    const shift = isStore && world.areas.some(a => a.x === x && a.y === y) ? (x > world.w / 2 ? -24 : 24) : 0;
    return '<a href="' + routeURL(base + '/' + key) + '" class="marker ' + (isStore ? 'store' : 'spot') + (id === String(key) ? ' selected' : '') + '" style="left:calc(' + 100 * x / world.w + '% + ' + shift + 'px);top:' + 100 * y / world.h + '%" title="' + esc(label) + '" aria-label="' + esc(label) + '">' + (isStore ? storefront : '') + '</a>';
  };
  document.title = world.name + ' • Valley Atlas';
  $('modPage').innerHTML = '<div class="eyebrow">Valley Atlas · ' + ver[m] + '</div><h1>' + mods[m] + '</h1>' +
    (list.length === 1 ? '' : '<div class="sheets">' + list.map((s, j) => '<a class="' + (p === j ? 'selected' : '') + '" href="' + routeURL('#mod/' + m + '/' + j) + '">' + esc(j === 0 ? t('Overview', 'Áttekintés') : s.name) + '</a>').join('') + '</div>') +
    '<div class="legend"><span>● ' + t('Places', 'Helyszínek') + '</span>' + (shops.length ? '<span>' + storefront + ' ' + t('Shops', 'Üzletek') + '</span>' : '') + '<span>' + t('Approximate districts · ↗ off map', 'Hozzávetőleges körzetek · ↗ térképen kívül') + '</span></div>' +
    '<div style="--map-ratio:' + world.w / world.h + '" class="expedition ' + (open ? '' : 'overview') + '"><div><div id="land" style="aspect-ratio:' + world.w + '/' + world.h + '"><img alt="' + esc(world.name) + '" src="assets/atlas/' + world.src + '">' +
    world.areas.map((a, j) => pin(a.x, a.y, j, a.name, false)).join('') + shops.map(([x, y, name], j) => pin(x, y, 's' + j, name, true)).join('') + '</div></div>' +
    (open ? '<div id="finds" aria-live="polite"><a class="backMap" href="' + routeURL(base) + '">← ' + t('Overview', 'Áttekintés') + '</a>' + (shop ? '<div id="shopView"></div>' : regionPanel(m, p, +id)) + '</div>' : '') + '</div>' +
    '<div class="eyebrow">' + t('Places', 'Helyszínek') + '</div><div class="sheets">' + world.areas.map((z, j) => link(j, z.name)).join('') + '</div>' +
    (shops.length ? '<div class="eyebrow">' + t('Shops & stalls', 'Üzletek és standok') + '</div><div class="sheets stores">' + shops.map((s, j) => link('s' + j, s[2])).join('') + '</div>' : '');
  if (shop) shopView(shop);
  $('land').onclick = e => {
    if (e.target.closest('a')) return;
    const rect = $('land').getBoundingClientRect();
    const x = (e.clientX - rect.left) * world.w / rect.width, y = (e.clientY - rect.top) * world.h / rect.height;
    const d = world.areas.map(a => Math.hypot(a.x - x, a.y - y));
    visit(base + '/' + d.indexOf(Math.min(...d)));
  };
}
// Reverse navigation from locations named by a map area.
function locate(r) {
  if (r.c !== 'Places') return '';
  for (const [p, map] of (mapSets[r.m] || []).entries()) {
    const i = map.areas.findIndex(z => z.name === r.n || z.keys.includes(r.n));
    if (i >= 0) return '<a class="onMap" href="' + routeURL(mapPath(r.m, p, i)) + '">' + t('Show on map', 'Mutasd a térképen') + ' →</a>';
  }
  return '<a class="onMap" href="' + routeURL(destination(r.m)) + '">' + t('Open region guide', 'Területi útmutató') + ' →</a>';
}
