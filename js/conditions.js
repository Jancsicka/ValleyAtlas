// Convert Content Patcher and game-state rules to player-facing phrases.
function explainRule(raw) {
  const s = raw.trim(), positive = !s.startsWith('!');
  if (/BUILDINGS_CONSTRUCTED/.test(s)) {
    const house = s.includes('PremiumCoop') ? 'Premium Coop' : 'Premium Barn';
    return t('Build a ' + house + '.', 'Építsd meg ezt az épületet: ' + house + '.');
  }
  if (s.startsWith('LocationName: IslandWest')) return t('West of Ginger Island after restoring the farmhouse, resort and bridge. Reach four hearts with Lance and advance his story.', 'A Gyömbér-sziget nyugati részén, a ház, az üdülő és a híd helyreállítása után. Érj el négy szívet Lance-nél, és haladj a történetében.');
  if (s.includes('8402751')) return t('Meet the bear from Secret Note 23, then visit Marnie’s ranch for the bear event.', 'Találkozz a medvével a 23. titkos jegyzet alapján, majd nézd meg a medvés jelenetet Marnie farmján.');
  if (s.includes('MarnieSellsVoidGoats')) return t('Wait for Marnie’s letter about void goats on the host farm.', 'Várd meg, amíg a házigazda megkapja Marnie levelét az árnyékkecskékről.');
  let x = s.match(/PLAYER_(HEARTS|FRIENDSHIP_POINTS) (?:Current|Any|Host) (\S+) (\d+)/i);
  if (x) return x[2].replace('SenS', 'Sen') + ' ≥ ' + Number(x[3]) / (x[1] === 'HEARTS' ? 1 : 250) + ' ♥';
  if (/PLAYER_HAS_SEEN_EVENT|HasSeenEvent/i.test(s)) return s.includes('14h') ? t('After Sen’s 14-heart event', 'Sen 14 szíves eseménye után') : positive ? t('Requires a story event. The event name is unavailable.', 'Történeti eseményhez kötött. A jelenet neve nem ismert.') : t('Before the related story event', 'A kapcsolódó esemény előtt');
  if (/PLAYER_HAS_MAIL/.test(s)) {
    const about = /Pika/.test(s) ? 'Pika' : /Faye/.test(s) ? 'Faye' : /Olga/.test(s) ? 'Olga' : /Viperial/.test(s) ? 'Viperial' : /MythFlower/.test(s) ? 'Myth Flower' : '';
    return (positive ? t('After receiving the related letter', 'A kapcsolódó levél megérkezése után') : t('Before receiving the related letter', 'A kapcsolódó levél előtt')) + (about ? ' (' + about + ')' : '');
  }
  if (/PLAYER_HAS_DIALOGUE/.test(s)) return t('Depends on a previous dialogue choice', 'Egy korábbi párbeszédben adott válaszodtól függ');
  if (/^RANDOM /.test(s)) return Number(s.split(' ')[1]) * 100 + '%';
  if (/WEATHER /.test(s)) return (/Storm/i.test(s) ? t('Thunderstorm', 'Zivatar') : t('Rain', 'Eső'));
  if (/DAY_OF_WEEK/.test(s)) return t('Day', 'Nap') + ' · ' + s.split(' ').slice(1).join(', ');
  if (/^(?:LOCATION_)?SEASON /i.test(s)) return s.replace(/^(LOCATION_)?SEASON (Here )?/i, '').split(' ').map(a => lab(a.toLowerCase())).join(', ');
  if (/AdditionalCrops/.test(s)) return t('Extra crops enabled', 'További termények bekapcsolva');
  if (s.includes('SpecialOrders')) return t('Enable special orders in the mod settings', 'Kapcsold be a különleges megbízásokat a mod beállításaiban');
  if (s.startsWith('LocationName:')) return s.split(',')[0].replace('LocationName: ', '').replace('Custom_', '').replace(/([a-z])([A-Z])/g, '$1 $2') + t(' · story progress required', ' · történeti előrehaladás szükséges');
  if (/HasMod/.test(s)) return (s.endsWith('false') ? t('Without ', 'Enélkül: ') : t('With ', 'Ezzel: ')) + (s.includes('Witch') ? 'Witch Swamp Overhaul' : 'Jade NPC');
  if (/Spouse:/.test(s)) return t('Married to Sophia', 'Sophia a házastársad');
  if (/ApplesHere/.test(s)) return t('Apples must still live here', 'Apples még itt él');
  if (/IsSVEInstalled/.test(s)) return t('Requires Stardew Valley Expanded', 'Stardew Valley Expanded szükséges');
  if (/GaldoranGem|ObeliskOptions/.test(s)) return t('Depends on mod settings', 'A mod beállításaitól függ');
  return s;
}
function readable(k, v) {
  if (typeof v !== 'string') return v;
  if (v === '}}') return t('Bring the orchard Junimo a gift.', 'Vigyél ajándékot a gyümölcsösben élő Junimónak.');
  if (k === 'Requester') return v.replace(/^SVE_/, '').replace('{{PlayerGender}}', '');
  if (k === 'CanBeRomanced' && v.includes('DitR')) return t('Depends on Sen’s romance setting', 'Sen romantikus beállításától függ');
  if (k === 'Event') return v.replace(/ · #\d+$/, '');
  if (k === 'Mail') return t('Letter from ', 'Levél innen: ') + (v.includes('Rosa') ? 'Rosa' : v.includes('Luma') ? 'Luma' : 'East Scarp');
  if (k === 'Material') return v.replace('#393', t('Coral', 'Korall'));
  if (k === 'Area') return v.replace(' · ? HP · ? DMG', '');
  if (k === 'Fish') v = v.replace('ESTidepools', t('Tide pools', 'Árapálymedencék')).replace('OrchardFresh', t('Fresh water', 'Édesvíz')).replace('DeepLake', t('Deep lake', 'Mély tó'));
  if (k === 'Condition' || k === 'UnlockCondition') return explainRule(v);
  if (k === 'Machine') return v.replace('#21', 'Crystalarium').replace('#13', 'Furnace').replace('#118', 'Glass Shards').replace('#114', 'Charcoal Kiln').replace('#876', 'Prismatic Jelly');
  return v.replace(/\{\{PlayerGender\}\}/g, '').replace(/\{\{[^}]*ShirtNameFromId[^}]*\}\}/g, t('requested shirt', 'kért ing')).split(' · ').map(s => /PLAYER_|SEASON |LOCATION_Season|WEATHER |DAY_OF_WEEK|AdditionalCrops|RANDOM /i.test(s) ? s.split(', ').map(explainRule).join(' · ') : s).join(' · ');
}
