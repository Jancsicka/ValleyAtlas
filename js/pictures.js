// Image overrides are edited in the pictures template in index.html.
const pictureHints = {
  "Places": [
    "A wide view of the entrance and a nearby landmark",
    "A bejárat és egy közeli tájékozódási pont, széles képen"
  ],
  "People": [
    "A portrait of the character",
    "A karakter arcképe"
  ],
  "Monsters": [
    "The monster in full view",
    "A szörny teljes alakja"
  ],
  "Animals": [
    "A full view of the animal",
    "Az állat teljes alakja"
  ],
  "Buildings": [
    "The front of the building with its door",
    "Az épület homlokzata a bejárattal"
  ],
  "Orders": [
    "The order on the bulletin board, with its goal visible",
    "A megbízás a táblán, olvasható céllal"
  ],
  "Quests": [
    "The quest journal with the objective visible",
    "A küldetésnapló az olvasható feladattal"
  ],
  "Traits": [
    "The trait icon or its entry in Field Notes",
    "A tulajdonság ikonja vagy a hozzá tartozó Field Notes sor"
  ],
  "Guide": [
    "The described step in the mod interface",
    "A leírt lépés a mod kezelőfelületén"
  ],
  "Irrigation": [
    "The irrigation setup on the farm",
    "Az öntözési elrendezés a farmon"
  ],
  "Powers": [
    "The ability icon or its effect in use",
    "A képesség ikonja vagy hatása használat közben"
  ],
  "Clothing": [
    "The clothing on a character",
    "A ruhadarab egy karakteren"
  ],
  "Furniture": [
    "The furniture in a room",
    "A bútor elhelyezve egy szobában"
  ],
  "Recipes": [
    "The finished dish or crafted object",
    "Az elkészült étel vagy tárgy"
  ],
  "Crops": [
    "The ripe crop or harvested item",
    "Az érett növény vagy a leszedett termés"
  ],
  "default": [
    "A close-up of the item or its inventory icon",
    "A tárgy közelről vagy a hátizsákban látható ikonja"
  ],
  "group": [
    "A few representative items from this group",
    "Néhány tárgy a csoportból egy képen"
  ]
};
const pictures = new Map();
for (const el of $('pictures').content?.querySelectorAll('img[data-slot]') || []) {
  const src = el.getAttribute('src')?.trim();
  if (src) pictures.set(el.dataset.slot, src);
}

function pictureSlot(key, label, hint, src, size) {
  const title = t('Image needed', 'Kiegészítendő');
  const compact = size > 0 && size < 100;
  const message = title + ' · ' + label + ' — ' + hint;
  const placeholder = compact
    ? '<span class="missingSmall" role="img" aria-label="' + esc(message) + '" title="' + esc(message) + '">▧</span>'
    : '<span class="missing"><strong>' + title + '</strong><span>' + esc(label) + ' — ' + esc(hint) + '</span><code>' + esc(key) + '</code></span>';
  if (!src) return placeholder;
  const style = compact ? 'width:' + size + 'px;height:' + size + 'px' : '';
  return '<img class="userPicture" style="' + style + '" loading="lazy" referrerpolicy="no-referrer" alt="' + esc(label) + '" src="' + esc(src) + '" onerror="this.hidden=true;this.nextElementSibling.hidden=false"><span hidden>' + placeholder + '</span>';
}

// The user's own image wins. Online-only images have a local fallback.
function imageChoice(src, backup, label, size) {
  if (!src) return backup;
  const css = size && size < 100 ? 'width:' + size + 'px;height:' + size + 'px' : '';
  return '<img class="userPicture" referrerpolicy="no-referrer" loading="lazy" alt="' + esc(label) + '" src="' + esc(src) + '" style="' + css + '" onerror="this.hidden=true;this.nextElementSibling.hidden=false"><span hidden>' + backup + '</span>';
}
function webAsset(id) { return 'assets/web/' + id + '.png' }
function icon(r, size = 46) {
  const local = pictures.get(r.k);
  if (!local && r.i && !r.rep) return '<span class="spriteWrap">' + localSprite(r.i, size) + '</span>';
  const type = r.k.startsWith('group.') ? 'group' : r.c;
  const hint = pictureHints[type] || pictureHints.default;
  const [id, illustration, online] = webImages[r.k] || [];
  const label = nm(r);
  const note = t('Illustration', 'Szemléltető kép');
  let art = pictureSlot(r.k, illustration ? note : label, t(...hint), id ? webAsset(id) : '', size);
  if (illustration) {
    art = '<span class="illustration" title="' + note + '">' + art +
      (size >= 100 ? '<small>' + note + '</small>' : '<i aria-label="' + note + '">◆</i>') + '</span>';
  }
  return imageChoice(local, imageChoice(online, art, label, size), label, size);
}
function spotPhoto(r, id, name) {
  const key = 'spot-' + id + '-' + r.k;
  const hint = t('Show the item and a nearby landmark.', 'A tárgy és egy közeli tájékozódási pont.');
  const file = zoneImages[name];
  const note = file.endsWith('foragelocations')
    ? t('Foraging areas. The exact tile can change.', 'Gyűjtögetési területek. A pontos hely változhat.')
    : t('Area overview. The exact tile can change.', 'A helyszín áttekintése. A pontos hely változhat.');
  const main = pictureSlot(key, name, hint, webAsset(file), 0) + '<small>' + note + '</small>';
  return '<div class="spotPhoto">' + imageChoice(pictures.get(key), main, nm(r) + ' · ' + name, 0) + '</div>';
}
