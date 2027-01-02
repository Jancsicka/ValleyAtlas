// Stable English URLs. Internal keys also handle bookmarks from older versions.
const hosted = /^https?:$/.test(location.protocol);
const rootPath = hosted ? new URL(document.baseURI).pathname : '';
const paths = new Map(), routeKeys = new Map();
const itemKey = r => '#item/' + encodeURIComponent(r.k);
const currentRoute = () => hosted ? routeKeys.get(location.pathname.replace(/\/+$/, '') || '/') || '#home' : location.hash || '#home';
function slug(name) {
  return String(name).normalize('NFKD').replace(/[\u0300-\u036f'’]/g, '')
    .replace(/\bRSV(?=[A-Z]|\b)/g, 'Ridgeside Village ').replace(/\bSVE\b/g, 'Stardew Valley Expanded')
    .replace(/\bESMine/g, 'East Scarp Mine').replace(/([a-z])([A-Z])/g, '$1-$2')
    .toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'mystery';
}
function registerRoute(key, relative) {
  const start = rootPath + relative;
  let url = start;
  for (let variant = 2; routeKeys.has(url.replace(/\/+$/, '') || '/'); variant++)url = start + '-' + variant;
  paths.set(key, url);
  routeKeys.set(url.replace(/\/+$/, '') || '/', key);
  return url.slice(rootPath.length);
}
function routeURL(key) {
  return hosted ? (paths.get(key) || rootPath) : key;
}
function buildRoutes() {
  registerRoute('#home', '');
  registerRoute('#npcs', 'residents');
  registerRoute('#traits', 'crop-traits');
  for (const [m, maps] of Object.entries(mapSets)) {
    const pack = 'maps/' + slug(mods[m]);
    maps.forEach((world, p) => {
      const key = '#mod/' + m + '/' + p;
      const path = registerRoute(key, pack + (p ? '/' + slug(world.name) : ''));
      if (!p) paths.set('#mod/' + m, paths.get(key));
      world.areas.forEach((area, i) => registerRoute(key + '/' + i, path + '/places/' + slug(area.name)));
      markets[m]?.[p]?.forEach((shop, i) => registerRoute(key + '/s' + i, path + '/shops/' + slug(shop[2])));
    });
  }
  // Prefer the main record over alternate character records.
  const records = [...villagers, ...data.filter(r => !villagers.includes(r))];
  for (const r of records) {
    const key = itemKey(r);
    const section = r.c === 'People' ? 'residents' : r.m === 'C' ? 'crop-traits' : r.c === 'Places' ? 'locations' : 'items';
    let path = section + '/' + slug(r.n);
    if (routeKeys.has(rootPath + path)) path += '-' + slug(mn(r));
    path = registerRoute(key, path);
    if (r.c !== 'People') continue;
    const panels = { bio: 'profile', loves: 'loved-gifts', likes: 'liked-gifts', daily: 'daily-routine', other: 'other-gifts', places: 'map-and-shops' };
    for (const [tab, title] of Object.entries(panels)) registerRoute(key + '/' + tab, path + '/' + title);
    routines[r.k]?.forEach(([name, tags], i) => {
      const label = [name, ...tags].map(planLabel).join(' ');
      registerRoute(key + '/daily/' + i, path + '/daily-routine/' + slug(label));
    });
  }
}
function visit(key) {
  if (!hosted) { location.hash = key; return }
  const url = routeURL(key);
  if (location.pathname !== url) history.pushState(null, '', url);
  navigate();
}
function startRoutes() {
  const params = new URLSearchParams(location.search);
  let old = location.hash;
  if (!old && params.has('id')) old = itemKey({ k: params.get('id') });
  if (!old && params.has('guide')) old = '#traits';
  if (!hosted) {
    window.addEventListener('hashchange', navigate);
    if (old && !location.hash) location.hash = old;
    navigate();
    return;
  }
  // Build once in English, regardless of the saved interface language.
  const previous = hu;
  hu = false;
  buildRoutes();
  hu = previous;
  const incoming = params.get('atlas-path') || location.pathname;
  const key = paths.has(old) ? old : routeKeys.get(incoming.replace(/\/+$/, '') || '/') || '#home';
  const canonical = routeURL(key);
  if (location.pathname !== canonical || old || params.has('atlas-path')) history.replaceState(null, '', canonical);
  document.querySelector('.brand').href = rootPath;
  document.addEventListener('click', e => {
    if (e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest('a[href]');
    if (!a || a.origin !== location.origin || a.target || a.hasAttribute('download')) return;
    const target = routeKeys.get(a.pathname.replace(/\/+$/, '') || '/');
    if (target) { e.preventDefault(); visit(target) }
  });
  window.addEventListener('popstate', navigate);
  window.addEventListener('hashchange', () => {
    if (paths.has(location.hash)) {
      history.replaceState(null, '', routeURL(location.hash));
      navigate();
    }
  });
  navigate();
}
