const storefront = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 9l2-6h14l2 6q0 5-6 2-3 3-6 0-6 3-6-2ZM5 13v8h14v-8M10 21v-6h4v6M9 10l1-7m5 7-1-7"/></svg>';
function counterName(key) {
    const labels = {
        Egg: 'Egg Festival', Winter: 'Winter Star', Eve: 'Spirit’s Eve', Moon: 'Moonlight Jellies',
        RSVPikaShop: t('Meals', 'Ételek'), RSVPikaRecipes: t('Recipes', 'Receptek'), RSVMalayaShop: t('Drinks', 'Italok'), RSVMalayaRecipes: t('Recipes', 'Receptek'),
        RSVFestGirls: t('Girls’ stall', 'Lányok standja'), RSVFestBoys: t('Boys’ stall', 'Fiúk standja'), RSVFestPika: 'Pika',
        InnShop: 'Scarp Inn', 'InnShop.spiritEve': 'Spirit’s Eve · Rosa', 'InnShop.spiritEve2': 'Spirit’s Eve · Michael', MorrisLedger: 'Morris'
    };
    return labels[key] || key.replace('RSV', '').replace('Vendor', ' ').replace(/([a-z])([A-Z0-9])/g, '$1 $2').trim();
}
function stockNote(note) {
    const source = note.match(/^([RSLE])(?: · |$)/);
    if (source) return mods[source[1]] + (source[0].length > 1 ? ' · ' + stockNote(note.slice(source[0].length)) : '');
    if (/^YEAR /.test(note)) return t('Year ', 'Év ') + note.slice(5);
    const label = readable('Shop', note).replace('rotation', t('Rotating stock', 'Változó kínálat')).replace('Y1 / Y2+', t('Year 1 / Year 2+', '1. év / 2. évtől'));
    if (/[_{}]|FlashShifter|\.RSV|\b[A-Z]{4,}\b/.test(label)) return t('Conditional stock', 'Feltételes kínálat');
    return label.replace(/Spring|Summer|Fall|Winter/g, s => hu ? lab(s.toLowerCase()) : s);
}
function displayStock(shop, counter, query) {
    const list = shop[4].split(' ');
    const names = shop[3].split(' · ').map(n => itemLink(data.find(r => r.c === 'People' && r.n === n), n)).join(' · ');
    const tables = list.filter(k => !counter || counter === k).map(k => {
        const rows = stock[k].map(([n, price, note]) => {
            const name = n.replace(/ \(Recipe\)$| Recipe$/, '');
            const r = items.get(name);
            const desc = stockNote(note);
            if (query && !norm([n, r && nm(r), price, desc, counterName(k)].join(' ')).includes(norm(query))) return '';
            const label = (r ? nm(r) : name) + (n !== name ? t(' (Recipe)', ' (Recept)') : '');
            return '<div class="offer">' + (r ? icon(r, 28) : '<span></span>') + '<div>' + itemLink(r, label) + (desc ? '<small>' + esc(desc) + '</small>' : '') + '</div><strong>' + esc(price === 'variable' ? t('Variable / unknown', 'Változó / ismeretlen') : price) + '</strong></div>';
        }).join('');
        return rows ? (list.length > 1 ? '<h3>' + esc(counterName(k)) + '</h3>' : '') + rows : '';
    }).join('');
    return '<div class="eyebrow">' + t('Seller', 'Eladó') + ' · ' + names + '</div><h2>' + esc(shop[2]) + '</h2>' +
        '<p class="sub">' + t('Purchase prices or trade costs. ≈ marks an estimate. Stock can depend on the date, friendship and story progress.', 'Vételárak vagy csereköltségek. A ≈ becslést jelöl. A kínálat a dátumtól, barátságtól és történettől függhet.') + '</p>' +
        (list.length > 1 ? '<select id="counter" aria-label="' + t('Counter', 'Pult') + '"><option value="">' + t('All counters', 'Összes pult') + '</option>' + list.map(k => '<option value="' + k + '" ' + (counter === k ? 'selected' : '') + '>' + esc(counterName(k)) + '</option>').join('') + '</select>' : '') +
        '<input type="search" id="goods" value="' + esc(query) + '" placeholder="' + t('Search stock…', 'Keresés a kínálatban…') + '"><div id="inventory">' + (tables || t('No matches', 'Nincs találat')) + '</div>';
}
function shopView(shop) {
    const box = $('shopView');
    function update(counter = '', q = '') {
        box.innerHTML = displayStock(shop, counter, q);
        if ($('counter')) $('counter').onchange = e => update(e.target.value, $('goods').value);
        $('goods').oninput = e => {
            const doc = document.createElement('div');
            doc.innerHTML = displayStock(shop, counter, e.target.value);
            $('inventory').replaceChildren(...doc.querySelector('#inventory').childNodes);
        };
    }
    update();
}
