// Look up an unordered pair from the installed Crop Traits definitions.
const traits = data.filter(r => r.c === 'Traits');
const pairs = new Map();
const pairKey = (a, b) => [a, b].sort().join('|');
for (const r of traits) {
  const sources = dictOf(r).Splice;
  if (sources) pairs.set(pairKey(...sources.split(' + ')), r);
}
let parents = ['Mimic', 'Tinted'];
function resultFor(a, b) { return pairs.get(pairKey(a, b)); }
function drawResult() {
  const [a, b] = parents;
  const r = resultFor(a, b);
  const title = r ? t('Possible mutation', 'Lehetséges mutáció') : t('No unique combination', 'Nincs külön kombináció');
  const help = a === b
    ? t('An equal tier can improve.', 'Azonos szint esetén erősödhet a tulajdonság.')
    : t('The two traits may still pass on independently.', 'A két tulajdonság külön-külön még öröklődhet.');
  $('outcome').innerHTML = '<div class="eyebrow">' + title + '</div>' +
    (r ? '<h2>' + itemLink(r) + '</h2><p>' + esc(t(r.d, r.b)) + '</p>' : '<p>' + help + '</p>');
}
function labView() {
  const sorted = [...traits].sort((a, b) => nm(a).localeCompare(nm(b), hu ? 'hu' : 'en'));
  const box = i => '<label>' + t('Parent ', 'Szülő ') + (i + 1) + '<select id="parent' + i + '">' + sorted.map(r =>
    '<option value="' + esc(r.n) + '" ' + (parents[i] === r.n ? 'selected' : '') + '>' + esc(nm(r)) + (hu ? ' · ' + esc(r.n) : '') + '</option>').join('') + '</select></label>';
  $('lab').innerHTML = '<a href="' + routeURL('#home') + '">← ' + t('Encyclopedia', 'Enciklopédia') + '</a>' +
    '<h1>Crop Traits</h1><p class="intro">' + t(
      'Crops can mutate as they sprout and carry up to three traits. To cross two strains of the same crop, place five of each in the Seed Splicer. Each parent supplies one part of a combination. The outcome is a possibility, not a guarantee.',
      'A növények csírázáskor mutálódhatnak, és legfeljebb három tulajdonságuk lehet. A Seed Splicer két rekeszébe tegyél 5–5 darabot ugyanazon növény két változatából. Mindkét szülő egy-egy tulajdonságot ad a kombinációhoz. Az eredmény lehetséges, de nem garantált.') + '</p>' +
    '<details><summary>' + t('Read the full guide', 'Részletes útmutató') + '</summary>' + data.filter(r => r.c === 'Guide').map(r => '<h3>' + esc(nm(r)) + '</h3><p>' + esc(t(r.d, r.b)) + '</p>').join('') + '</details>' +
    '<div class="breeding"><div class="selectors">' + box(0) + '<strong>+</strong>' + box(1) + '</div><div id="outcome" aria-live="polite"></div></div>' +
    '<div class="line"><h2>' + t('All traits', 'Minden tulajdonság') + ' · A–Z</h2><small>' + traits.length + '</small></div>' +
    '<input type="search" id="traitQuery" placeholder="' + t('Search traits…', 'Tulajdonság keresése…') + '"><div class="traitList">' + sorted.map(r => '<div class="trait"><h3>' + icon(r, 26) + itemLink(r) + '</h3><p>' + esc(t(r.d, r.b)) + '</p>' +
      (has(r, 'Splice') ? '<button data-pair="' + r.id + '">' + esc(dictOf(r).Splice.split(' + ').map(n => nm(traits.find(o => o.n === n))).join(' + ')) + ' ↗</button>' : '') + '</div>').join('') + '</div>';
  for (const i of [0, 1]) $('parent' + i).onchange = e => { parents[i] = e.target.value; drawResult() };
  const query = $('traitQuery');
  if (query) query.oninput = () => {
    const q = norm(query.value);
    const cards = $('lab').querySelectorAll('.trait');
    let count = 0;
    cards.forEach((card, j) => { card.hidden = !sorted[j].title.includes(q); if (!card.hidden) count++ });
    $('lab').querySelector('.line small').textContent = count;
  };
  drawResult();
}
