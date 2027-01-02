// Page routes support browser Back without losing catalogue filters.
let current = null;
let lastScroll = 0;
function navigate() {
  const hash = currentRoute() || '#home';
  const inLab = hash === '#traits';
  const peopleView = hash === '#npcs';
  const inPack = isMap();
  $("npcPage").hidden = !peopleView;
  tabs();
  $('modPage').hidden = !inPack;
  current = hash.startsWith('#item/') ? itemByKey.get(decodeURIComponent(hash.slice(6).split('/')[0])) : null;
  if (!$('catalogue').hidden && (inLab || current || peopleView || inPack)) lastScroll = window.scrollY || 0;
  $('entry').hidden = !current;
  $('lab').hidden = !inLab;
  $('catalogue').hidden = !!current || inLab || peopleView || inPack;
  document.title = 'Valley Atlas • Stardew Valley';
  if (peopleView) directory();
  else if (inPack) showMod();
  else if (inLab) labView();
  else if (current) details(current);
  else render();
  window.scrollTo?.(0, current || inLab || peopleView || inPack ? 0 : lastScroll);
  if (inPack && window.matchMedia?.('(max-width:850px)').matches) $('finds')?.scrollIntoView?.({ block: 'start' });
}
function reset() {
  cat = ''; page = 0; only = combo = false;
  for (const id of ['q', 'season', 'mod', 'sort']) $(id).value = '';
  $('extra').checked = false; setup();
}
function changeLanguage(value) {
  hu = value;
  try { localStorage.valleyLang = hu ? 'hu' : 'en' } catch { }
  setup();
  if (current) details(current);
  tabs(); if (currentRoute() === '#npcs') directory(); if (isMap()) showMod(); if (currentRoute() === '#traits') labView();
}
$('en').onclick = () => changeLanguage(false);
$('hu').onclick = () => changeLanguage(true);
$('info').onclick = info;
$('book').onclick = () => { visit('#home'); setTimeout(() => { $('q').focus(); $('q').scrollIntoView({ block: 'center' }) }, 50) };
$('combo').onclick = () => { visit('#traits'); window.scrollTo(0, 0) };
$('extra').onchange = () => { page = 0; setup() };
$('fav').onclick = () => { only = !only; page = 0; render() };
$('reset').onclick = reset;
$('cat').onchange = () => { cat = $('cat').value; page = 0; render() };
for (const id of ['q', 'season', 'mod', 'sort']) $(id).oninput = () => { page = 0; render() };
document.addEventListener('keydown', e => {
  if (e.key === '/' && !$('detail').open && !$('catalogue').hidden) { e.preventDefault(); $('q').focus() }
});
document.addEventListener('click', e => {
  if (e.target.closest('a')) return;
  const target = e.target.closest('[data-star],[data-id],[data-step],[data-cat],[data-clear],[data-pair]');
  if (!target) return;
  const x = target.dataset;
  if ('pair' in x) {
    parents = dictOf(data[x.pair]).Splice.split(' + ');
    labView(); $('outcome').scrollIntoView({ block: 'center' });
  } else if ('star' in x) {
    const k = data[x.star].k;
    stars.has(k) ? stars.delete(k) : stars.add(k);
    try { localStorage.valleyStars = JSON.stringify([...stars]) } catch { }
    render(); if (current) details(current);
  } else if ('id' in x) go(data[x.id]);
  else if ('clear' in x) reset();
  else if ('cat' in x) {
    if (x.cat === 'Traits' || x.cat === 'Guide') { visit('#traits'); return }
    cat = x.cat; page = 0; render(); if (scrollY > 250) $('tools').scrollIntoView();
  } else if ('step' in x) { page += Number(x.step); render(); $('tools').scrollIntoView() }
});
setup();
startRoutes();
