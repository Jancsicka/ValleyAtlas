// Field overlays from map terrain, occupied tiles and FTM spawn rectangles.
function geography(r) {
  const zones = fieldMaps[r.k];
  if (!zones) return '';
  const mist = r.n === 'Mountain Mistbloom';
  const route = mist || r.n === 'The Ridge Forest' ? t(
    'Walk north from Ridgeside Village to The Ridge. At the north exit, cut the large log with a steel axe or better. Enter Ridge Forest from the south. Watch for monsters beyond the barrier.',
    'Ridgeside faluból menj északra a The Ridge területére. Az északi kijáratnál acél- vagy jobb fejszével vágd szét a nagy farönköt. Délről érsz a Ridge Forestbe. A védőhatáron túl szörnyek támadhatnak.') : '';
  const help = mist ? t('Search grassy clearings on rainy or stormy days in any season. The 06:00 spawn rule requests 10–20 flowers across the forest. Try the marked north-central clearing first. The exact tiles change each day. Serperial can also drop the flower.',
    'Bármely évszakban, esőben vagy viharban nézd meg a füves tisztásokat. A 06:00-kor lefutó szabály 10–20 virágot próbál elhelyezni az erdőben. Kezdd az északi, középső részen jelölt tisztással. A pontos hely naponta változik. A Serperial is dobhat virágot.') : '';
  return '<h2>' + t('Where to look', 'Hol keresd?') + '</h2><p>' + route + ' ' + help + '</p><details open class="mapBox"><summary>' + t('Ridgeside overview', 'Ridgeside áttekintő térképe') + '</summary><figure class="region"><img src="assets/maps/region.png" alt="Ridgeside Village">' + (route ? '<i></i>' : '') + '</figure></details>' +
    zones.map(([id, n, w, h, x, y, weather], i) => {
      const zoom = Math.min(5, Math.max(1, w / 26)), cx = Math.max(0, Math.min(w - w / zoom, x - w / zoom / 2)), cy = Math.max(0, Math.min(h - h / zoom, y - h / zoom / 2));
      const picture = (box, point) => '<svg viewBox="' + box + '" role="img" aria-label="' + esc(n) + '"><image href="assets/maps/' + id + '.svg" width="' + w + '" height="' + h + '"/><circle cx="' + (x + .5) + '" cy="' + (y + .5) + '" r="' + point + '" stroke="#422609" stroke-width="' + point * .22 + '" fill="none"/><circle cx="' + (x + .5) + '" cy="' + (y + .5) + '" r="' + point * .76 + '" stroke="white" stroke-width="' + point * .19 + '" fill="none"/></svg>';
      return '<details class="mapBox" ' + (!i ? 'open' : '') + '><summary>' + esc(n) + (weather.length ? ' · ' + weather.map(s => hu ? ({ Storm: 'Vihar', Rain: 'Eső', Snow: 'Hó' })[s] || s : s).join(' / ') : '') + '</summary>' +
        (n === 'Underground Cave' ? '<p>' + t('Aguar’s cave is conditional. This is a separate spawn pool after a story choice, not a guaranteed daily find.', 'Aguar barlangjában a történetben hozott döntéstől függ a megjelenés. Több lehetséges tárgy közül sorsol a játék.') + '</p>' : '') +
        '<div class="mapViews"><figure>' + picture('0 0 ' + w + ' ' + h, Math.max(1, w / 34)) + '<figcaption>' + t('Terrain plan', 'Terepvázlat') + '</figcaption></figure><figure>' + picture([cx, cy, w / zoom, h / zoom].join(' '), 1) + '<figcaption>' + t('Search near ', 'Keresés itt: ') + x + ', ' + y + '</figcaption></figure></div>' + spotPhoto(r, id, n) + '<p class="sub">' + t('Orange = candidate tiles, blue = water, dark green = obstacles. Coordinates start at the upper left (0, 0). The ring is a suggested search point, not a confirmed spawn.', 'Narancs = lehetséges mezők, kék = víz, sötétzöld = akadályok. A bal felső sarok a (0, 0) pont. A kör javasolt kiindulópont, a tárgy helye változhat.') + '</p></details>';
    }).join('');
}
