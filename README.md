# Valley Atlas • Stardew Valley 1.6.15

## Megnyitás

Csomagold ki a teljes ZIP-et. Az index.html fájlt dupla kattintással megnyithatod Chrome-ban, Edge-ben vagy Firefoxban. A mappaszerkezet maradjon egyben. Visual Studio Code-ban a File → Open Folder paranccsal nyisd meg a ValleyAtlas mappát. A Live Server opcionális.

Az első megnyitás nyelve angol. A HU gomb magyarra vált. A böngésző helyi tárhelyén a kedvencek és a nyelv menthetők. A fájlból megnyitott oldalak tárolása böngészőfüggő.

## Használat

- A / billentyű a keresőre ugrik. Az ékezetek elhagyhatók. Próbáld ki a gyemantponty, pasztinak, SVE, copper ore és Chimera keresést.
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
| Stardew Valley | 1.6.15, válogatás | 978 |
| Stardew Valley Expanded | 1.15.11 | 567 |
| Ridgeside Village | 2.5.17 | 456 |
| East Scarp | 3.0.9 | 291 |
| Lurking in the Dark | 3.0.11 | 8 |
| Crop Traits | 1.0.2 | 135 |
| Hydraulics | 3.1.3 | 5 |

A 2440 tétel tartalmaz helyszín- és eseményváltozatokat, díszleteket, valamint feltételesen betöltődő adatokat. Egyes értékek több feltételes bejegyzést egyesítenek. A csak futás közben vagy eseménykódban eldőlő beszerzést, a teljes párbeszédanyagot és minden lehetséges módosítót a katalógus nem tartalmazza. A részleteknél a meghatározó fájl látható. Kapcsolt árak és feltételek más fájlokból is származnak. A feltételkódok azonosítók. Az angol eredeti szöveg és egyes technikai mezők magyar nézetben is angolul maradnak. A magyar tárgynevek tájékoztató fordítások.

Az East Scarp EnableAdditionalCrops beállítása aktív. A Hydraulics csomagban csak a beállítások, programfájl, nyelvi fájlok és verzióleírás volt. A napló 34 hibát jelez, ezek okát a modlista nem írja le. Az öntözési számok a konfigurációt mutatják. A Crop Traits párok a feltöltött programfájlban szereplő tulajdonságnevekből származnak. A változó számértékeket a Field Notes mutatja játék közben. A 27 opcionális tétel a korábbi oldalról származik, a kapcsolódó csomagok nélkül nem volt ellenőrizhető.

## Képek és forrásmegjelölés

A modok eredeti képlapjait a feltöltött ZIP-ekből vettük át, az egyes részleteket CSS jeleníti meg. A saját kép nélküli kártyákon üres képikon látszik. A helyszín, esemény, egyes állatok és tulajdonságok gyakran nem rendelkeznek önálló tárgyikonnal. Az alapjáték képeit az oldal a Stardew Valley Wiki kiszolgálójáról kéri le. Ha a letöltés sikertelen, az adatlap a kép helyén jelzést mutat.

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
| js/events.js | Gombok, billentyűk, kedvencek |
| data/*.js | Külön szerkeszthető adatlista csomagonként |
| assets/*.png | Helyi képlapok |
| tests/check.cjs | Ellenőrzés Node.js környezetben, külső csomag nélkül |

A data fájlok a közös data tömbhöz adnak hozzá JSON-formátumú rekordokat. Így helyi fájlként is betöltődnek. Másolj le egy hasonló rekordot, adj új k azonosítót, és figyelj a vesszőkre. Az m a csomagkód, a c a kategória, az n és h az angol és magyar név, a d és b a két leírás, az s az évszaklista, az f a mező–érték párok listája, a p a forrás. A Price csak számot tartalmazó szöveg, a Shop például „Pierre • 100g”. Az img külső kép címe. Az i képlapleírás röviden [fájlszám, lap szélessége, index, egység], ahol az egység alapértéke 16. A hosszú változat [fájlszám, lap szélessége, x, y, szélesség, magasság]. A rep értéke true, ha a grafika csak szemléltető.

Az ellenőrzéshez a projekt gyökerében futtasd a node tests/check.cjs parancsot. A teszt ellenőrzi a rekordokat és a JavaScript által generált tartalmat egy egyszerűsített dokumentummodellben. A valós böngésző megjelenítését és a hálózati képeket külön kell tesztelni.

## Képek pótlása az index.html-ben

1. Másold a képet az assets/custom mappába. Használj egyedi fájlnevet, például kodvirag-erdo.png.
2. Magyar nézetben a Kiegészítendő, angolul az Image needed alatt találod az azonosítót. Keresd meg Ctrl+F-fel az index.html fájlban. A névvel is kereshetsz.
3. Az adott img sorban a src="" helyére írd be, hogy src="assets/custom/kodvirag-erdo.png". Hagyd meg az azonosítót és a fájl tényleges kiterjesztését.
4. Mentsd a HTML-t, majd frissítsd az oldalt. Ha elírtad az útvonalat, a jelölés újra látszik.

A spot- kezdetű sorok a lelőhelyhez tartoznak. A ködvirág erdei és barlangi környezetéhez külön képet használhatsz. A további sorok a saját kép nélküli adatlapokhoz és az opcionálisan helyi képre cserélhető online képekhez tartoznak. Az online képek üres src esetén az eredeti címről töltődnek. Az ábrák megjelenítését a js/pictures.js kezeli.
