# Valley Atlas • Stardew Valley 1.6.15

## 3.2 – Olvasható webcímek

Webkiszolgálón a lakók listája a `/residents`, Abigail napirendje a `/residents/abigail/daily-routine`, a tárgyak például az `/items/amethyst`, a térképek például a `/maps/ridgeside-village` címen érhetők el. A címek angolul maradnak nyelvváltáskor is. Az útvonalakat a js/routes.js kezeli. A korábbi könyvjelzőket is megnyithatod.

Közzétételkor a ValleyAtlas mappa teljes tartalmát másold a webhely publikált könyvtárába, a rejtett fájlokkal együtt. Az index.html és a 404.html egymás mellett legyen.

- GitHub Pages esetén a 404.html visszairányítja a közvetlen hivatkozásokat az alkalmazáshoz. A böngésző az eredeti olvasható címet állítja vissza. Az első kérés ilyenkor 404-es állapotkódot adhat.
- Netlify esetén a _redirects, Vercel esetén a vercel.json, Apache esetén az engedélyezett mod_rewrite és a .htaccess gondoskodik a közvetlen megnyitásról.
- Más tárhelyen a residents, maps, items, locations és crop-traits útvonalakra és az alattuk lévő címekre az index.html tartalmát kell visszaadni a cím átírása nélkül. Ezeket a szavakat ne használd a projekt saját gyökérmappájának neveként.
- Helyi teszteléshez futtasd a ValleyAtlas mappában a `node preview.cjs` parancsot, majd nyisd meg a http://127.0.0.1:4173 címet. A szerverhez csak Node.js kell. Egyszerű fájlmegnyitáskor a korábbi # alapú navigáció marad használatban.

## Megnyitás

Csomagold ki a teljes ZIP-et. Az index.html fájlt dupla kattintással megnyithatod Chrome-ban, Edge-ben vagy Firefoxban. A mappaszerkezet maradjon egyben. Visual Studio Code-ban a File → Open Folder paranccsal nyisd meg a ValleyAtlas mappát. A Live Server opcionális.

Az első megnyitás nyelve angol. A HU gomb magyarra vált. A böngésző helyi tárhelyén a kedvencek és a nyelv menthetők. A fájlból megnyitott oldalak tárolása böngészőfüggő.

## Újdonságok a 3.1 verzióban

A térképek áttekintéssel nyílnak meg. A zöld pont helyszínt jelöl, a barna boltikon kínálatot nyit. A térkép alatti nevekkel egymáshoz közeli célok is kiválaszthatók. A ↗ másik térképre utal. A Hydraulics fül szünetel, az adatai kereshetők maradtak.

A data/vendors.js fájl térképenként csoportosítja a jelölőket. A data/stock.js tárolja az árukat, az árakat és feltételeket. A ≈ jelű ár becslés a tárgy alapárának kétszereséből és az elérhető bolti szorzókból. Egyes árak, nevek, pultok és ünnepi ajánlatok hiányozhatnak. A feltételek rövidítettek. Az egy helyen működő pultok között a bolti listában válthatsz.

Az NPC-k keresője a név és az imádott tárgyak alapján keres. A data/preferences.js tartalmazza a kiegészítő ízlésadatokat, a data/schedules.js a napirendváltozatokat. A modok időpontjaihoz a célmező X / Y értéke tartozhat. Az alapjáték útvonalai a wiki leírásaiból automatikusan rövidített helyszínek, így egyes pontok tévesek vagy hiányosak lehetnek. Az időjárás, események, mentésállapot és modbeállítások módosíthatják a napot. Egyes feltételek, helynevek és tárgynevek magyar nézetben is angolul láthatók.

A bolti és napirendi adatokhoz az eredeti modcsomagok mellett a Stardew Valley Wiki, a Ridgeside Village Wiki és a Stardew Valley Expanded Wiki táblázatait is felhasználtuk.

## Katalógus

A főoldal 2315 bejegyzést keres. A Crop Traits 135 bejegyzése külön fülön érhető el. A 27 opcionális adatlapot a főoldali jelölőnégyzettel lehet bekapcsolni.

A fejléc alatti sorból válassz csomagot. Telefonon oldalra húzhatod a füleket. A világtérképeken összesen 79 terület választható ki. Két pont között kattintva a legközelebbi jelölő nyílik meg. Az SVE többek között a Highlands és a Crimson Badlands térképét is tartalmazza. A Lurking in the Dark az East Scarp térképét használja.

A térképek tájékoztató jellegűek, a pontok bejáratokat és térképen kívüli helyeket is képviselhetnek. A képek egy része a világtérkép nagyított részlete. Az NPC-listák lakókat és látogatókat mutatnak, a játékóra szerinti aktuális pozíciójuk nincs követve. Az elérhetőség évszak, küldetés, időjárás és beállítás szerint változik.

A 18 termelő állatnál a napi vagy többnapos alapidő és a nyers termékek értéke szerepel. A gépi átalakítások és a receptek eladási értékei bruttó összegek. A szükséges további hozzávalók költsége nincs levonva. A minőséget külön jelölés hiányában normálnak tekintjük. A modfájlokban szereplő vételár és a játékbeli bolti ár eltérhet. Egyes történeti jelenetek pontos neve, ritka tavi termékek értéke és futás közbeni átalakítások nem ismertek.

## Használat

- A / billentyű a keresőre ugrik. Az ékezetek elhagyhatók. Próbáld ki a gyemantponty, pasztinak, SVE, copper ore és Starfruit keresést.
- A kártyák és az ajándékok ugyanazon a lapon nyílnak meg. A böngésző Vissza gombja a korábbi nézethez visz. A csillag menti a bejegyzést.
- A Crop Traits oldal a kalkulátort és a 127 tulajdonságot tartalmazza. A 44 ismert párosítást mindkét sorrendben felismeri. A találat lehetséges eredmény.
- A feldolgozási sorokban a gép alatt látható az idő. A halastó naponta sorsol, a termékek a népességtől is függnek. A feldolgozási lista válogatás, a modbeállítások módosíthatják.
- A 39 térképes adatlap terepvázlata a mod térképadataiból készült. A kör keresési javaslat. A pontos helyek mentésenként és naponta változnak.
- Az ajándékok fordított listája csak a közvetlenül megadott kedvenceket és kedvelt tárgyakat veszi figyelembe. A csoportoknak külön lapjuk van. Egyes külső modokra mutató azonosítókat nem sikerült feloldani.
- Az évszak a halaknál a horgászatra, a karaktereknél a születésnapra, a gyümölcsfáknál a termőidőre vonatkozik. A csapdás alternatíva is megjelenhet a szezon szerinti keresésben. Egyes helyek saját korlátozásokkal működnek.
- A pirosas barna ármezőben a Mag az ültetési alapanyag, az Eladás a normál minőségű termés vagy az adott tárgy alapára. Az első számszerű ajánlat látható a kártyán. A részletek közt több ajánlat, receptár és csere is lehet. A boltban megjelenő végső ár függhet a beállításoktól, szakmáktól és az adott naptól. Az ár hiánya nem jelent ingyenességet. A tárgyadatban szereplő 0 sem garantálja az eladhatóságot.

## Források és korlátok

A hat csomag statikus állapotát dolgoztuk fel a feltöltött fájlokból. Azonos verziókat jelzett a mellékelt SMAPI-lista. A projekt nem futtat modokat és nem olvassa a játékmentést.

| Csomag | Verzió | Bejegyzés |
| --- | --- | ---: |
| Stardew Valley | 1.6.15, válogatás | 988 |
| Stardew Valley Expanded | 1.15.11 | 567 |
| Ridgeside Village | 2.5.17 | 456 |
| East Scarp | 3.0.9 | 291 |
| Lurking in the Dark | 3.0.11 | 8 |
| Crop Traits | 1.0.2 | 135 |
| Hydraulics | 3.1.3 | 5 |

A 2450 tétel tartalmaz helyszín- és eseményváltozatokat, díszleteket, valamint feltételesen betöltődő adatokat. Egyes értékek több feltételes bejegyzést egyesítenek. A csak futás közben vagy eseménykódban eldőlő beszerzést, a teljes párbeszédanyagot és minden lehetséges módosítót a katalógus nem tartalmazza. A részleteknél a meghatározó fájl látható. Kapcsolt árak és feltételek más fájlokból is származnak. A feltételkódok azonosítók. Az angol eredeti szöveg és egyes technikai mezők magyar nézetben is angolul maradnak. A magyar tárgynevek tájékoztató fordítások.

Az East Scarp EnableAdditionalCrops beállítása aktív. A Hydraulics csomagban csak a beállítások, programfájl, nyelvi fájlok és verzióleírás volt. A napló 34 hibát jelez, ezek okát a modlista nem írja le. Az öntözési számok a konfigurációt mutatják. A Crop Traits párok a feltöltött programfájlban szereplő tulajdonságnevekből származnak. A változó számértékeket a Field Notes mutatja játék közben. A 27 opcionális tétel a korábbi oldalról származik, a kapcsolódó csomagok nélkül nem volt ellenőrizhető.

## Képek és forrásmegjelölés

A modok eredeti képlapjait a feltöltött ZIP-ekből vettük át, az egyes részleteket CSS jeleníti meg. A webes képek a projekt assets/web mappájában találhatók. A fájlnevekhez tartozó forrásjegyzéket a CREDITS.txt, a párosításokat a data/web-images.js tartalmazza. A rombusz és a Szemléltető kép felirat illusztrációt jelöl. Ha van külön online kép, a böngésző azt is megpróbálja betölteni. A helyszínképek tájékozódáshoz használhatók, a pontos megjelenési mezők változnak.

- https://stardewvalleywiki.com/ • alapjáték, képek, receptek, boltok, felszerelés, karakterek, közösségi wiki. A wiki tartalmainak feltételei a wiki láblécében találhatók.
- https://stardewpricedb.com/selling-prices/ és https://stardewpricedb.com/fishing/ • alapárak és horgászati adatok.
- https://www.nexusmods.com/stardewvalley/mods/53759 • PeacefulEnd, Crop Traits. A gépnevekben a telepített Field Notes az irányadó.
- https://eastscarp.wiki.gg/ • a régi opcionális lista tájékoztató forrása.

## Szerkesztés

A projekt UTF-8 kódolású. Nincs fordítási lépés vagy kötelező külső programkönyvtár.

| Fájl | Szerep |
| --- | --- |
| index.html | Szerkezet, vezérlők, betöltési sorrend |
| css/theme.css | Meleg színek, kártyák, mobilnézet |
| js/config.js | Kategóriák, modok, szótár |
| js/model.js | Keresőindex, nyelv, képkoordináták |
| js/catalogue.js | Szűrők, eredménylista, lapozás |
| js/article.js | Adatlapok, árak, kapcsolódó bejegyzések |
| js/processing.js | Feldolgozási szabályok és gépidők |
| js/traits.js | Keresztezési kalkulátor |
| js/locations.js | Térképek, nagyítás és útvonalak |
| assets/maps | Régiótérkép és SVG terepvázlatok |
| data/regions.js | Térképlapok, koordináták és környékek |
| js/atlas.js | Csomagfülek, térképek és saját keresők |
| js/organize.js | Kategóriák és adatjavítások |
| js/conditions.js | Feloldási feltételek szövege |
| js/uses.js | Receptkapcsolatok és állati termékek |
| data/ponds.js | Modolt tavak népességi küszöbei és hozamai |
| data/sell.js | Alapárak és tárgyazonosítók |
| js/events.js | Gombok, billentyűk, kedvencek |
| data/*.js | Külön szerkeszthető adatlista csomagonként |
| assets/*.png | Helyi képlapok |
| tests/check.cjs | Ellenőrzés Node.js környezetben, külső csomag nélkül |

A data fájlok a közös data tömbhöz adnak hozzá JSON-formátumú rekordokat. Így helyi fájlként is betöltődnek. Másolj le egy hasonló rekordot, adj új k azonosítót, és figyelj a vesszőkre. Az m a csomagkód, a c a kategória, az n és h az angol és magyar név, a d és b a két leírás, az s az évszaklista, az f a mező–érték párok listája, a p a forrás. A Price csak számot tartalmazó szöveg, a Shop például „Pierre • 100g”. Az img külső kép címe. Az i képlapleírás röviden [fájlszám, lap szélessége, index, egység], ahol az egység alapértéke 16. A hosszú változat [fájlszám, lap szélessége, x, y, szélesség, magasság]. A rep értéke true, ha a grafika csak szemléltető.

Az ellenőrzéshez a projekt gyökerében futtasd a node tests/check.cjs parancsot. A teszt ellenőrzi a rekordokat és a JavaScript által generált tartalmat egy egyszerűsített dokumentummodellben. A valós böngésző megjelenítését és a hálózati képeket külön kell tesztelni.

## Képek pótlása az index.html-ben

1. Másold a képet az assets/custom mappába. Használj egyedi fájlnevet, például kodvirag-erdo.png.
2. Az index.html fájlban Ctrl+F-fel keresd a képhez tartozó angol nevet. A spot- kezdetű azonosítók a külön lelőhelyekhez tartoznak.
3. Az img sorban a src="" helyére írd be, hogy src="assets/custom/kodvirag-erdo.png". Hagyd meg az azonosítót és a fájl tényleges kiterjesztését.
4. Mentsd a HTML-t, majd frissítsd az oldalt. Az egyedi kép elsőbbséget élvez. Hibás vagy üres útvonalnál megjelenik az alapértelmezett kép.

A 2.2-es változat új bejegyzései a vanilla.js könyveinél találhatók. A háttér élességét a css/theme.css body::before szabályában a blur(3px) módosításával állíthatod.
