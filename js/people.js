// NPC directory and individual records. Preserve the directory filters on Back.
const villagers = data.filter(r => r.c === 'People' && !['ScarlettFake', 'Marlon'].includes(r.k)).sort((a, b) => a.n.localeCompare(b.n));
const peopleFilters = { personName: '', personPack: '', personType: '' };
function birthday(r) {
    const f = dictOf(r);
    return f.BirthSeason ? format('BirthSeason', f.BirthSeason) + ' ' + (f.BirthDay || '') : t('Birthday unknown', 'Ismeretlen születésnap');
}
function directory() {
    document.title = 'NPCs • Valley Atlas';
    const selectField = (id, choices) => '<select id="' + id + '" aria-label="' + choices[0][1] + '">' + choices.map(([k, n]) => '<option value="' + k + '" ' + (peopleFilters[id] === k ? 'selected' : '') + '>' + n + '</option>').join('') + '</select>';
    $('npcPage').innerHTML = '<div class="eyebrow">Valley Atlas · NPC</div><h1>' + t('Meet the villagers', 'A völgy lakói') + '</h1><div class="personTools"><input id="personName" type="search" value="' + esc(peopleFilters.personName) + '" placeholder="' + t('Name or loved gift…', 'Név vagy imádott ajándék…') + '">' +
        selectField('personPack', [['', t('All regions', 'Minden terület')], ...[...new Set(villagers.map(r => r.m))].map(m => [m, mods[m] || m])]) +
        selectField('personType', [['', t('Everyone', 'Mindenki')], ['date', t('Romanceable', 'Randizható')], ['star', t('Favorites', 'Kedvencek')], ['day', t('Has schedule', 'Van napirend')]]) + '</div><div class="portraits" id="peopleList"></div>';
    function draw() {
        const { personName, personPack, personType } = peopleFilters;
        $('peopleList').innerHTML = villagers.filter(r => {
            const f = dictOf(r);
            if (personPack && r.m !== personPack) return false;
            if (personType === 'date' && !/^true$/i.test(f.CanBeRomanced) || personType === 'star' && !stars.has(r.k) || personType === 'day' && !routines[r.k]?.length) return false;
            return norm([nm(r), r.n, ...giftNames(r, 0).flatMap(n => [n, items.has(n) ? nm(items.get(n)) : ''])].join(' ')).includes(norm(personName));
        }).map(r => '<a href="' + href(r) + '">' + icon(r, 56) + '<div><small>' + esc(mn(r)) + '</small><b>' + esc(nm(r)) + '</b>' + esc(birthday(r)) + '</div></a>').join('') || t('No matches', 'Nincs találat');
    }
    for (const id in peopleFilters) $(id).oninput = e => { peopleFilters[id] = e.target.value; draw() };
    draw();
}
function giftNames(r, index) {
    const keys = dictOf(r)[['Loves', 'Likes'][index]];
    const named = Array.isArray(keys) ? keys.map(k => itemByKey.get(k)?.n) : [];
    return [...new Set([...named, ...(preferences[r.k]?.[index] || [])].filter(Boolean))].sort((a, b) => a.localeCompare(b));
}
function giftPanel(r, i) {
    const names = giftNames(r, i);
    const cards = names.map(n => {
        const item = items.get(n);
        return item ? '<a href="' + href(item) + '">' + icon(item, 30) + esc(nm(item)) + '</a>' : '<span>' + esc(n) + '</span>';
    }).join('');
    const groups = giftGroups[r.k]?.[i] || [];
    const rule = generalRules[r.k]?.[i];
    const ruleText = rule ? '<p class="note">' + [t('Universal loves', 'Általánosan imádott'), t('Universal likes', 'Általánosan kedvelt'), t('Universal dislikes', 'Általánosan nem kedvelt'), t('Universal hates', 'Általánosan utált'), t('Universal neutrals', 'Általánosan semleges')][i] + ' · ' + esc(hu ? rule.replaceAll('except', 'kivéve').replaceAll('All ', ' · Minden ').replaceAll('Vegetables', 'zöldség').replaceAll('Fruit', 'gyümölcs').replaceAll('Eggs', 'tojás').replaceAll('Fish', 'hal').replaceAll('Milk', 'tej').replaceAll('Flowers', 'virág').replaceAll('Books', 'könyv') : rule) + '</p>' : '';
    return ruleText + (groups.length ? '<p class="note">' + groups.map(x => esc(hu ? (giftHU[x] || x) : x)).join(' · ') + '</p>' : '') +
        (cards ? '<div class="gifts preference">' + cards + '</div>' : groups.length || rule ? '' : '<p>' + t('No confirmed gifts in this group.', 'Ehhez a csoporthoz nincs igazolt ajándék.') + '</p>') +
        '<p class="sub">' + t('Named gifts take priority over group rules. General preferences and changes from other mods may also apply.', 'A konkrét tárgy kivétel lehet a csoport szabálya alól. Az általános ízlés és más modok is befolyásolhatják a fogadtatást.') + '</p>';
}
const calendarHU = { spring: 'Tavasz', summer: 'Nyár', fall: 'Ősz', winter: 'Tél', monday: 'Hétfő', tuesday: 'Kedd', wednesday: 'Szerda', thursday: 'Csütörtök', friday: 'Péntek', saturday: 'Szombat', sunday: 'Vasárnap', regular: 'Szokásos', schedule: 'napirend', rain: 'Eső', rainy: 'Esős', days: 'napok', day: 'nap', marriage: 'Házasság', married: 'Házas', weather: 'Időjárás', random: 'Véletlen', seasonal: 'Évszakfüggő', story: 'Történetfüggő', mail: 'Levél', mods: 'Modfüggő', friendship: 'Barátság', before: 'előtt', cinema: 'Mozi', single: 'Egyedülálló', green: 'Zöld', option: 'Változat', and: 'és', town: 'Város', beach: 'Tengerpart', home: 'Otthon', kitchen: 'Konyha', bedroom: 'Hálószoba', saloon: 'Szalon', forest: 'Erdő', mountain: 'Hegy', outside: 'Kint', hospital: 'Rendelő', work: 'Munkahely', sewer: 'Csatorna', desert: 'Sivatag', mines: 'Bánya', bed: 'Ágy', library: 'Könyvtár', river: 'Folyó', lake: 'Tó', bridge: 'Híd', shop: 'Bolt', house: 'Ház', room: 'Szoba', square: 'Főtér', museum: 'Múzeum' };
function planLabel(value) {
    if (value === 'Unknown') return t('Stop unspecified', 'A pontos hely ismeretlen');
    if (['E', 'S', 'R', 'L'].includes(value)) return mods[value];
    const aliases = { SeedShop: "Pierre’s General Store", ScienceHouse: "Robin’s Carpenter Shop", AnimalShop: "Marnie’s Ranch", ManorHouse: "Mayor’s Manor", ArchaeologyHouse: t("Museum", "Múzeum"), Hospital: t("Harvey’s Clinic", "Harvey rendelője"), WizardHouse: t("Wizard’s Tower", "Varázsló tornya"), IslandSouth: t("Ginger Island · South", "Gyömbér-sziget · dél"), Saloon: "Stardrop Saloon", Town: "Pelican Town", SandyHouse: "Oasis", BusStop: t("Bus stop", "Buszmegálló") };
    if (aliases[value]) return aliases[value];
    const days = { Mon: 'Monday', Tue: 'Tuesday', Wed: 'Wednesday', Thu: 'Thursday', Fri: 'Friday', Sat: 'Saturday', Sun: 'Sunday' };
    const clean = String(value).replace(/FlashShifter\.StardewValleyExpandedCP_|Custom_Ridgeside_|Custom_|LemurKat\.EastScarp_|[{}]/gi, '').replace(/_/g, ' ').replace(/([a-z])([A-Z])/g, '$1 $2').trim();
    return clean.replace(/[a-z]+/gi, s => {
        const en = days[s] || s;
        return hu && calendarHU[en.toLowerCase()] || en;
    }).replace(/^./, s => s.toUpperCase());
}
function routinePanel(r) {
    const variants = routines[r.k] || [];
    if (!variants.length) return '<p>' + esc(dictOf(r).Home || '') + ' · ' + t('No timed schedule available.', 'Nincs elérhető időzített napirend.') + '</p>';
    const labels = variants.map(([title, tags]) => [title, ...tags].map(planLabel).join(' · '));
    const first = variants.findIndex(([title]) => /^(spring|(?:spring · )?regular( schedule)?)$/i.test(title));
    const selected = Number(currentRoute().split('/')[3]);
    const index = variants[selected] ? selected : Math.max(0, first);
    const options = labels.map((label, j) => '<option value="' + j + '" ' + (index === j ? 'selected' : '') + '>' + esc(label) + (labels.indexOf(label) !== j ? ' · ' + (labels.slice(0, j).filter(a => a === label).length + 1) : '') + '</option>').join('');
    const steps = variants[index][2].map(([time, place, x, y]) => {
        const clock = time === 'go' ? '→' : time === 0 ? t('Start', 'Kezdés') : String(Math.floor(time / 100) % 24).padStart(2, '0') + ':' + String(time % 100).padStart(2, '0') + (time >= 2400 ? ' +1' : '');
        return '<li><time>' + clock + '</time><b>' + esc(planLabel(place)) + '</b>' + (x != null ? '<small>' + esc(x) + ' / ' + esc(y) + '</small>' : '') + '</li>';
    }).join('');
    return '<div class="planTools"><label>' + t('Day or condition', 'Nap vagy feltétel') + '<select id="dailyPlan">' + options + '</select></label></div><p class="sub">' + t('Choose a variant for your save. Times are schedule points, not guaranteed arrival times. X / Y shows the destination tile when known.', 'Válassz a mentésedhez illő változatot. Az időpontok a napirend lépéseit jelölik, az érkezés eltérhet. Az X / Y a célmező koordinátája, ha ismert.') + '</p><ol class="timeline">' + steps + '</ol>';
}
function profile(r) {
    document.title = nm(r) + ' • NPC • Valley Atlas';
    const sections = { bio: t('Profile', 'Adatlap'), loves: t('Loved gifts', 'Imádott ajándékok'), likes: t('Liked gifts', 'Kedvelt ajándékok'), daily: t('Daily routine', 'Napirend'), other: t('Other gifts', 'Egyéb ajándékok'), places: t('Map & shops', 'Térkép és üzletek') };
    const key = currentRoute()?.split('/')[2] || 'bio';
    const facts = r.f.filter(([k, v]) => !['Loves', 'Likes'].includes(k) && !Array.isArray(v));
    let content = '';
    if (key === 'daily') content = routinePanel(r);
    else if (key === 'loves' || key === 'likes') content = giftPanel(r, key === 'loves' ? 0 : 1);
    else if (key === 'other') content = [t('Neutral', 'Semleges'), t('Disliked', 'Nem kedveli'), t('Hated', 'Utálja')].map((s, i) => '<h3>' + s + '</h3>' + giftPanel(r, [4, 2, 3][i])).join('');
    else if (key === 'places') {
        const links = [];
        for (const [m, maps] of Object.entries(mapSets)) maps.forEach((world, p) => {
            world.areas.forEach((z, i) => { if (z.people.includes(r.n)) links.push([mapPath(m, p, i), world.name + ' · ' + z.name]) });
            markets[m]?.[p]?.forEach((a, i) => { if (a[3].split(' · ').includes(r.n) || a[4].includes(r.n + 'Vendor')) links.push([mapPath(m, p, 's' + i), world.name + ' · ' + a[2]]) });
        });
        content = '<div class="sheets">' + links.map(([url, label]) => '<a href="' + routeURL(url) + '">' + esc(label) + '</a>').join('') + '</div>';
        if (!links.length) content = t('No confirmed map marker.', 'Nincs igazolt térképjelölő.');
    } else content = '<p>' + esc(t(r.d, r.b) || '') + '</p>' + facts.map(([k, v]) => '<div class="fact"><b>' + field(r, k) + '</b><div>' + related(r, k, format(k, v)) + '</div></div>').join('');
    $('entry').innerHTML = '<a href="' + routeURL('#npcs') + '">← ' + t('All NPCs', 'Összes NPC') + '</a><div class="personHead">' + icon(r, 88) + '<div><div class="eyebrow">' + esc(mn(r)) + '</div><h1>' + esc(nm(r)) + '</h1>' + esc(birthday(r)) + '</div>' + star(r) + '</div><div class="sheets personTabs">' + Object.entries(sections).map(([k, label]) => '<button data-profile="' + k + '" class="' + (key === k ? 'selected' : '') + '">' + label + '</button>').join('') + '</div><div class="profileBody">' + content + '</div>';
    if (key === 'daily' && $('dailyPlan')) $('dailyPlan').onchange = e => visit(itemKey(r) + '/daily/' + e.target.value);
}
document.addEventListener('click', e => {
    const button = e.target.closest('[data-profile]');
    if (button && current) visit(itemKey(current) + '/' + button.dataset.profile);
});
