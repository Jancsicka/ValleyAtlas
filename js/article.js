// Valley Atlas • article

function field(r, k) {
  if (k === 'Fish') return t('Fishing spot', 'Horgászhely');
  if (k === 'Price' && r.c === 'Seeds') return t('Seed sell price', 'Mag eladási ára');
  if (k === 'Price') return t('Base sell price', 'Eladási alapár');
  if (k === 'Seed shop' && r.c === 'Fruit') return t('Sapling offer', 'Facsemete vásárlása');
  if (k === 'Seed shop') return t('Seed / sapling price', 'Mag / csemete ára');
  if (k === 'Shop') return t('Buy / trade', 'Vétel / csere');
  if (r.c === 'Crops' && ['Drop', 'Buried', 'ArtifactSpots'].includes(k)) return t('Seed · ', 'Mag · ') + lab(k);
  return lab(k);
}

function priceBar(r) {
  const get = k => r.f.find(([key, v]) => key === k && /\d[\d,]*g\b/.test(v));
  const offer = get('Shop') || get('Seed shop');
  const buy = offer ? offer[1].match(/\d[\d,]*g\b/)[0] : dictOf(r).PurchasePrice ? dictOf(r).PurchasePrice + 'g' : null;
  const sell = dictOf(r).Price;
  if (!buy && !sell) return r.unsellable ? '<div class="sub">' + t('Cannot be sold', 'Nem eladható') + '</div>' : '';
  return '<div class="prices">' + (buy ? '<span>' + t(offer?.[0] === 'Seed shop' ? 'Seed' : 'Buy', offer?.[0] === 'Seed shop' ? 'Mag' : 'Vétel') + ' <b>' + esc(buy) + '</b></span>' : '') + (sell ? '<span>' + t('Sell', 'Eladás') + ' <b>' + esc(sell) + 'g</b></span>' : '') + '</div>';
}

function href(r) { return '#item/' + encodeURIComponent(r.k) }
function go(r) { location.hash = href(r) }
function giftList(keys) {
  return '<div class="gifts">' + keys.map(k => itemByKey.get(k)).filter(Boolean).map(r =>
    '<a href="' + href(r) + '">' + (icon(r, 24)) + esc(nm(r)) + '</a>').join('') + '</div>';
}

// Index explicit preferences in both directions. Category rules stay separate.
const recipients = new Map();
for (const person of data.filter(r => r.c === 'People')) {
  for (const [key, values] of person.f) {
    if (!['Likes', 'Loves'].includes(key) || !Array.isArray(values)) continue;
    for (const k of values) {
      if (!recipients.has(k)) recipients.set(k, { Likes: [], Loves: [] });
      recipients.get(k)[key].push(person.k);
    }
  }
}
function giftRecipients(r) {
  const found = recipients.get(r.k);
  if (!found) return '';
  return '<h2>' + t('Gifting', 'Ajándékozás') + '</h2>' +
    (found.Loves.length ? '<h3>' + t('Loved by', 'Imádják') + '</h3>' + giftList(found.Loves) : '') +
    (found.Likes.length ? '<h3>' + t('Liked by', 'Kedvelik') + '</h3>' + giftList(found.Likes) : '');
}

function related(r, key, value) {
  const tokens = value.split(/( \+ | → |, | × | ← | \(\d+\)| · | • )/);
  return tokens.map(x => {
    const target = data.find(z => z.n === x && z.m === r.m && z.k !== r.k) || data.find(z => z.n === x && z.m === 'V' && z.k !== r.k);
    if (!target || !['Catches', 'Splice', 'Pair', 'Harvest', 'Plant', 'Cook', 'Craft', 'Used in', 'Loves', 'Likes', 'Machine', 'Requester', 'Home', 'Animal', 'Material', 'Fish', 'Forage', 'Loot'].includes(key)) return esc(x);
    return '<a href="' + href(target) + '">' + esc(nm(target)) + '</a>';
  }).join('');
}

function details(r) {
  if (r.c === "People") return profile(r);
  document.title = nm(r) + ' • Valley Atlas';
  const entry = $('entry');
  entry.hidden = false;
  $('catalogue').hidden = true;
  const original = r.d && hu ? '<details><summary>Eredeti leírás (EN)</summary><p>' + esc(r.d) + '</p></details>' : '';
  let facts = r.f.slice().sort((x, y) => {
    const rank = k => best.includes(k) ? best.indexOf(k) : k === 'Condition' ? 25 : 40;
    return rank(x[0]) - rank(y[0])
  });
  const body = facts.map(([k, v]) => '<div class="fact"><b>' + field(r, k) + '</b><div>' + (Array.isArray(v) ? giftList(v) : related(r, k, format(k, v))) + '</div></div>').join('');
  const text = t(r.d, r.b) || summaryText(r);
  const blank = !['Produce', 'Scenery'].includes(r.c) && !r.k.startsWith('group.') && !indexRoutes.has(r.n) && !routes.has(r.k) && !r.main && !['Traits', 'Guide', 'People', 'Places', 'Orders', 'Quests', 'Irrigation', 'Powers'].includes(r.c);
  entry.innerHTML = '<a href="#home">← ' + t('Encyclopedia', 'Enciklopédia') + '</a><div class="article"><div><div class="eyebrow">' + esc(mn(r)) + ' &nbsp; / &nbsp; ' + lab(r.c) + '</div><h1>' + esc(nm(r)) + '</h1><p class="muted">' + esc(hu && nm(r) !== r.n ? r.n : '') + '</p><p class="intro">' + esc(text) + '</p>' + original + locate(r) + geography(r) + farmProducts(r) + applications(r) + giftRecipients(r) +
    (optional(r) ? '<div class="note">' + t('Legacy reference only. Add-on files were not supplied.', 'Korábbi adat. A kiegészítő fájljai nem szerepeltek a csomagban.') + '</div>' : '') +
    (r.c === 'Traits' ? '<div class="note">' + t('Values in ‹brackets› depend on the running mod. See Field Notes for the exact value at each tier. Pairing is a chance, not a guarantee.', 'A ‹zárójeles› értékeket a mod futás közben tölti ki. Szintenként a Field Notes mutatja őket. A keresztezés eredménye véletlenszerű.') + '</div>' : '') +
    (blank ? '<div class="note">' + t('Acquisition not confirmed in these files.', 'A megszerzés módját a fájlok alapján nem tudtam igazolni.') + '</div>' : '') +
    '<h2>' + t('Details', 'Részletek') + '</h2>' + (r.s.length && r.c !== 'People' ? '<div class="fact"><b>' + t('Season', 'Évszak') + '</b>' + seasonText(r) + '</div>' : '') + body +
    '</div><div class="infobox"><div class="line"><strong>' + lab(r.c) + '</strong><span class="push"></span>' + star(r) + '</div><div class="art">' + icon(r, 114) + '</div><div class="sub">' + esc(mn(r)) + ' ' + (ver[r.m] || '') + '</div>' + priceBar(r) +
    '<p class="sub">' + t('Missing price = unknown or not applicable. Shop conditions and professions may change prices.', 'Hiányzó ár esetén nincs igazolt adat, vagy az ár nem értelmezhető. A bolti feltételek és szakmák befolyásolhatják az összegeket.') + '</p>' +
    (r.c === 'Guide' || r.c === 'Traits' ? '<a href="#traits">' + t('Read Crop Traits guide', 'Crop Traits útmutató') + '</a>' : '') + '</div></div>';
}

function summaryText(r) {
  if (r.c === 'Places') return t('Map record in ', 'Térképbejegyzés • ') + mn(r) + '. ' + t('Event maps may only be accessible during a scene.', 'Az eseménytérképek csak egy-egy jelenetben lehetnek elérhetők.');
  if (r.c === 'People') return [r.n, dictOf(r).Home, dictOf(r).BirthSeason && lab(dictOf(r).BirthSeason.toLowerCase()) + ' ' + (dictOf(r).BirthDay || '')].filter(Boolean).join(' · ');
  return r.main ? field(r, r.main[0]) + ' · ' + format(...r.main) : lab(r.c) + ' · ' + mn(r);
}

function info() {
  $('detail').innerHTML = '<div class="line"><h2>' + t('About the atlas', 'Az adatbázisról') + '</h2><button class="push" id="close">✕</button></div><p>' + t('Six uploaded mod packages plus a selection from the base game. A record is a data definition, including event maps, variants and conditional content. It does not prove availability in your save.', 'Hat feltöltött modcsomag és az alapjáték válogatott tartalma. A bejegyzések között eseménytérképek, változatok és feltételes tartalmak is vannak. Az adatlap nem igazolja, hogy az adott mentésben már elérhető a tartalom.') + '</p>' +
    Object.entries(mods).map(([m, n]) => '<div class="fact"><b>' + esc(n) + '</b>' + ver[m] + ' · ' + data.filter(r => r.m === m).length + '</div>').join('') +
    '<p>' + t('Hungarian names are descriptive translations. Some proper names, original descriptions and condition codes remain in English. A diamond marks an illustration. Some online images may require a connection.', 'A magyar nevek saját fordítások. Néhány név, eredeti leírás és feltételkód angol. A rombusz szemléltető képet jelöl. Egyes képekhez internetkapcsolat szükséges.') + '</p><p>' + t('Prices use regular quality before professions. Seed offers refer to planting material. Some recipes use numeric game IDs. Hydraulics had 34 SMAPI errors.', 'Az eladási ár normál minőségre, szakmai szorzók nélkül értendő. A mag ára az ültetés költsége. A # jel után játékazonosító állhat. A Hydraulicsnál a SMAPI 34 hibát jelzett.') + '</p>';
  $('close').onclick = () => $('detail').close();
  $('detail').showModal()
}
