// Valley Atlas • catalogue

function select(id, list, label) {
  let e = $(id), v = e.value;
  e.ariaLabel = label;
  e.innerHTML = list.map(([k, a]) => '<option value="' + esc(k) + '">' + esc(a) + '</option>').join('');
  e.value = list.some(x => x[0] == v) ? v : list[0][0]
}

function setup() {
  document.documentElement.lang = hu ? 'hu' : 'en';
  $('hu').className = hu ? 'on' : '';
  $('en').className = hu ? '' : 'on';
  $('title').textContent = t('Mod encyclopedia', 'Modenciklopédia');
  $('subtitle').textContent = t(all + ' entries from five packs and the base game. Search by name, location or ingredient.', all + ' bejegyzés az alapjátékból és a öt csomagból. Keress név, helyszín vagy hozzávaló alapján.');
  $('q').placeholder = t('Search items, villagers, locations…', 'Tárgy, karakter, helyszín…');
  $('q').ariaLabel = $('q').placeholder;
  $('book').textContent = t('Search', 'Keresés');
  $('browse').textContent = t('Browse', 'Kategóriák');
  $('reset').textContent = t('Reset', 'Alaphelyzet');
  $('extraText').textContent = t('Include 27 unverified add-on entries', '27 nem ellenőrzött kiegészítő tétel mutatása');
  $('combo').textContent = t('✦  Trait calculator', '✦  Mutációk kombinálása');
  $('bottom').textContent = t('Unofficial local guide • Select ⓘ for details.', 'Nem hivatalos helyi útmutató • További információ az ⓘ gombnál.');
  $('shelf').innerHTML = ['Cucumber', 'Fairy Betta', 'Mountain Mistbloom'].map(n => data[byName.get(n)]).map(r => '<button data-id="' + r.id + '" title="' + esc(nm(r)) + '">' + icon(r, 56) + '</button>').join('');
  select('mod', [['', t('All mods', 'Minden mod')], ...Object.entries(mods).filter(([m]) => m !== "C"), ...($('extra').checked ? ['Bear Family', 'Eli & Dylan', 'Sword and Sorcery'].map(x => [x, x]) : [])], 'Mod');
  select('season', [['', t('All seasons', 'Minden évszak')], ...seasons.map(x => [x, lab(x)])], t('Season', 'Évszak'));
  select('sort', [['', t('Featured', 'Kiemelt')], ['az', 'A–Z'], ['price', t('Price ↓', 'Ár ↓')]], t('Sort', 'Rendezés'));
  render()
}

function seasonText(r) { return r.s.length == 4 ? t('All year', 'Egész évben') : seasons.filter(x => r.s.includes(x)).map(lab).join(' · ') }

function star(r) { return '<button data-star="' + r.id + '" class="star ' + (stars.has(r.k) ? 'mark' : '') + '" aria-label="' + t('Favorite', 'Kedvenc') + '" aria-pressed="' + stars.has(r.k) + '">' + (stars.has(r.k) ? '★' : '☆') + '</button>' }

// One search result. Title links work with Ctrl+click and the keyboard.
function card(r) {
  const subtitle = hu && nm(r) !== r.n ? ' · ' + esc(r.n) : '';
  const badges = seasons.filter(x => r.s.includes(x))
    .map(x => '<i class="dot ' + x + '"></i>').join('');
  const season = r.c === 'People' && r.s.length
    ? t('Birthday · ', 'Születésnap · ') + seasonText(r) + ' ' + (dictOf(r).BirthDay || '')
    : seasonText(r);
  const footer = season || (has(r, 'Splice')
    ? t('Combination', 'Kombináció') : t('View details', 'Részletek'));
  let lead = r.main ? field(r, r.main[0]) + ' · ' + format(...r.main) : summaryText(r);
  if (r.c === 'Traits' || r.c === 'Guide' || r.c === 'Books') lead = t(r.d, r.b);
  return `<article data-id="${r.id}">
    <div class="line">
      <span class="chip m${r.m[0]}">${optional(r) ? '⚠ ' : ''}${esc(mn(r))}</span>
      <span class="push"></span>${star(r)}
    </div>
    <div class="row">
      <div class="icon ${r.c}">${icon(r)}</div>
      <div>
        <h3><a href="${href(r)}">${esc(nm(r))}</a></h3>
        <div class="sub">${lab(r.c)}${subtitle}</div>
      </div>
    </div>
    <p>${esc(lead)}</p>
    ${priceBar(r)}
    <footer>${badges}${esc(footer)}<span class="push">→</span></footer>
  </article>`;
}
const dictOf = r => Object.fromEntries(r.f);

function render() {
  let q = norm($('q').value), words = q.split(' '), m = $('mod').value, s = $('season').value;
  let base = mainRows.filter(r => (!optional(r) || $('extra').checked) && (!m || r.m == m) && (!only || stars.has(r.k)) && (!s || r.s.includes(s) || r.f.some(([k, v]) => k == 'Crab pot' && v.toLowerCase().includes(s))) && words.every(w => r.search.includes(w)));
  let list = base.filter(r => inCat(r, cat) && (!combo || has(r, 'Splice')));
  const score = r => !q ? 0 : norm(r.n) == q || norm(r.h) == q ? 0 : r.title.startsWith(q) ? 1 : r.title.includes(q) ? 2 : 3;
  const so = $('sort').value;
  list.sort((a, b) => score(a) - score(b) || (so == 'az' ? nm(a).localeCompare(nm(b), hu ? 'hu' : 'en') : so == 'price' ? Number(dictOf(b).Price ?? -1) - Number(dictOf(a).Price ?? -1) : a.rank - b.rank));
  const ns = ['', ...cats].map(c => [c, c ? lab(c) : t('All entries', 'Minden bejegyzés'), base.filter(r => inCat(r, c)).length]);
  $('nav').innerHTML = ns.map(([k, v, n]) => '<button data-cat="' + k + '" class="cat ' + (cat == k ? 'on' : '') + '">' + v + '<span>' + n + '</span></button>').join('');
  select('cat', ns, t('Category', 'Kategória'));
  $('cat').value = cat;
  $('heading').textContent = combo ? t('Combinations', 'Kombinációk') : cat ? lab(cat) : q ? t('Search results', 'Találatok') : ns[0][1];
  $('count').textContent = list.length;
  $('fav').textContent = '★ ' + t('Saved', 'Kedvencek') + ' ' + stars.size;
  $('fav').className = only ? 'active' : '';
  $('combo').className = 'push ' + (combo ? 'active' : '');
  let max = Math.max(1, Math.ceil(list.length / pageSize));
  page = Math.min(page, max - 1);
  $('grid').innerHTML = list.slice(page * pageSize, page * pageSize + pageSize).map(card).join('') || '<div class="blank">' + t('No matching entries.', 'Nincs találat.') + ' <button data-clear>' + t('Clear filters', 'Szűrők törlése') + '</button></div>';
  $('pager').innerHTML = max == 1 ? '' : '<button data-step="-1" ' + (!page ? 'disabled' : '') + '>←</button>' + (page + 1) + ' / ' + max + '<button data-step="1" ' + (page + 1 == max ? 'disabled' : '') + '>→</button>'
}
