// Each line: x y | area name | terrain | matching areas | related people | local photo.
// Coordinates use the map's original pixel grid. Linked areas include nearby interiors.
const regionMaps={
 V:[['Stardew Valley','../web/vmap.png',400,244,`
245 125|Pelican Town|town|Town;River;Town River|Abigail;Alex;Caroline;Clint;Emily;Evelyn;George;Gus;Haley;Harvey;Jodi;Kent;Lewis;Pam;Penny;Pierre;Sam;Vincent|Pelican_Town.png
285 64|Mountain Lake|lake|Mountain;Mountain Lake|Linus;Robin;Sebastian;Maru;Demetrius|The_Mountain.png
299 39|The Mines|mine|Mines;The Mines|Dwarf|The_Mines.png
214 26|Railroad|rail|Railroad||Railroad.png
123 111|The Farm|farm|Farm;Farm Cave;Farm Standard;Farm Hilltop;Farm Riverland;Farm Forest;Farm Four Corners;Farm Wilderness
174 92|Bus Stop|rail|Bus Stop|Pam
109 160|Cindersap Forest|forest|Forest;Cindersap Forest;Forest Pond;River|Leah;Wizard;Marnie;Jas;Shane
58 138|Secret Woods|forest|Secret Woods;Woods||Secret_Woods.png
264 200|The Beach|coast|Beach;Ocean;Night Market|Elliott;Willy|The_Beach.jpg
211 161|Sewers|cave|Sewer;Sewers|Krobus|The_Sewers.png
44 31|Calico Desert|desert|Desert;Oasis|Sandy
356 212|Ginger Island|island|Ginger Island;Volcano Caldera|Leo|Ginger_Island.png`]],
 S:[['Stardew Valley Expanded','spring_SVE_WorldMap.png',300,180,`
151 136|Blue Moon Vineyard|farm|Blue Moon Vineyard|Sophia;Scarlett
182 84|Pelican Town|town|Town;River;Morris Property|Victor;Olivia;Morris;Claire;Martin;Gunther|Pelican_Town.png
247 113|Old Community Garden|farm|Garden
270 95|Shearwater Bridge|river|Shearwater Bridge
220 55|Mountain Lake|lake|Mountain;Mountain Lake||The_Mountain.png
225 23|Adventurer Summit|mine|Adventurer Summit;Mines;The Mines|Marlon;Lance|The_Mines.png
169 20|Emerald Farm|farm|Railroad|Susan|Railroad.png
193 7|Summit|mountain|Summit
148 7|Forbidden Maze|forest|Forbidden Maze
94 32|Enchanted Grove|forest|Enchanted Grove
90 88|The Farm|farm|Farm Cave;Farm Standard;Farm Forest;Farm Wilderness;Farm Hilltop;Farm Four Corners;Farm Riverland
131 81|Grandpa's Shed|farm|Grandpa's Shed Outside;Grandpas Shed Greenhouse
98 112|Cindersap Forest|forest|Forest;River;Forest Pond|Andy;Morgan
57 105|Secret Woods|forest|Woods;Secret Woods;Junimo Woods||Secret_Woods.png
24 131|Western Cindersap Forest|forest|Western Cindersap Forest|Apples
25 159|Sprite Spring|lake|Sprite Spring
202 151|Beach & ferry|coast|Beach;Ocean||The_Beach.jpg
263 155|Ginger Island|island|Island South;Island South East;Island West;Ginger Island|Lance|Ginger_Island.png
27 10|Calico Desert|desert|Desert
144 60|Backwoods|forest|Backwoods;Bus Stop
186 116|Sewers|cave|Sewer;Sewers;Bug Land|Krobus|The_Sewers.png`],
 ['Highlands','spring_Highlands_WorldMap.png',300,180,`
75 72|Highlands|forest|Highlands|Lance
204 81|Highlands Pond|lake|Highlands • Pond
143 161|Highlands River|river|Highlands • River
93 18|Highlands Cavern|cave|Highlands Cavern;Diamond Cavern`],
 ['Crimson Badlands','CrimsonBadlands.png',300,180,`
165 91|Crimson Badlands|desert|Crimson Badlands
201 10|Castle Village Outpost|town|Castle Village Outpost|Camilla;Isaac;Alesia
30 83|Iridium Quarry|mine|Iridium Quarry`],
 ['Fable Reef','FableReef.png',300,180,`
151 98|Fable Reef|island|Fable Reef|Jolyne;Lance`],
 ['Grampleton','spring_GrampletonSuburbs_WorldMap.png',300,180,`
146 78|Grampleton Suburbs|town|Suburbs;Grampleton Outskirts;Go Goat Ranch;Go Goat Ranch Interior|Scarlett;Hank;Treyvon`]],
 R:[['Ridgeside Village','RSVWorldMap_spring.png',211,144,`
90 60|Ridgeside Village|town|Ridgeside Village;Village Office|Lenny;Pika;Blair;Carmen;Keahi;Torts
24 53|Blooming Hill Farm|farm|Blooming Hill Farm|Jeric
22 113|Nightingale Orchard|farm|Nightingale Orchard Farm;Nightingale Orchard Shop|Bert;Olga;Trinnie
26 16|Ridge Falls|river|Ridge Falls
79 22|The Ridge|mountain|The Ridge|Jio;Daia
65 8|The Ridge Forest|forest|The Ridge Forest||../web/theridgeforestentrance.png
45 30|Ridge Pond|lake|Ridge Pond
170 54|Cable Car Station|rail|Cable Car Station;Cable Car;Ridgeside Cliff|Kenneth
160 98|Hike Trail|forest|Hike Trail;Ridgeside's Abandoned House|Undreya
87 119|Underground Cave|cave|Underground Cave;Water Research Facility;Water Research Facility Basement|Mr. Aguar
94 43|Log Cabin Hotel|town|Log Cabin Hotel|Richard;Ysabelle;Flor;Philip;June
109 83|Amethyne Mansion|town|Amethyne Mansion|Maive;Irene;Sonny;Ariah;Louie;Zayne
82 94|Community Greenhouse|farm|Ridgeside Community Greenhouse|Faye
63 50|West village|town|Heaps Convenience Store;Daniels House;Odd Jobs Services|Ian;Sean;Corine;Ezekiel;Kiarra;Lorenzo;Anton;Shanice
109 58|Clinic & east village|town|Ridgeside Clinic;Kobayashi Residence|Paula;Shiro;Yuuma
25 78|Bladebane Residence|town|Bladebane Residence;Lola's Shed|Freddie;Lola
60 119|Liden Residence|town|Liden Residence;Liden Residence 2F|Alissa`],
 ['Ridge Forest','../web/theridgeforestmap.png',490,432,`
244 215|The Ridge Forest|forest|The Ridge Forest|Jio;Daia`],
 ['Summit Farm','../web/Rsummitfarm.png',500,430,`250 215|Summit Farm|farm|Summit Farm`],
 ['Spirit Realm','../web/Rspiritrealm.png',480,480,`240 240|Spirit Realm|forest|Spirit Realm`]],
 E:[['East Scarp','es_SVE_spring.png',304,222,`
144 78|East Scarp|town|East Scarp;Scarp Inn;Jasper's House|Josephine;Kataryna;Oliver;Rosa;Corwin;Edith;Ethan;Michael;Jasper;Dale
53 96|Scarp Crossing|river|Scarp Crossing
42 158|Lore's Cove|coast|Lore's Cove;Keanu House|Keanu
105 29|Veterinary clinic|farm|Vet House;Jacob's Barn;Jacob's Office|Jacob;Vivienne;Eloise;Pepper
110 63|Aideen’s flowers|farm|Aideen's House|Aideen;Tristan
127 63|Jessie’s seeds|farm|Jessie's Lodging House;Jessie's Basement|Jessie;Juliet;Gremlin
99 78|Slime Hutch|farm|Tori Slimebasement;Tori's Slime Hutch|Victoria;Happy
151 130|Tide pools|coast|East Scarp • ESTidepools
181 157|Lighthouse|coast|Lighthouse|Beatrice
144 111|UnderScarp|cave|UnderScarp;Deep Dark|Sen
259 65|Cherry Orchard|farm|Cherry Orchard;Abandoned Orchard House
247 120|Smuggler's Hideaway|cave|Smuggler's Hideaway;Smuggler's Shack
251 20|Fairy Pool|lake|Fairy Pool
286 23|Deep Mountains|mountain|Deep Mountains;Mountain Meadow;Deep Mountain Crossroads
202 22|Mount Evermore|mountain|Mount Evermore;Golden Apple Peak;Evermore Cabin
200 119|Sea Cave|cave|East Scarp's Sea Cave|Lexi`]],
 L:[['Lurking in the Dark','es_SVE_spring.png',304,222,`144 111|Deep Dark|cave|Deep Dark;UnderScarp|Sen`]]
};
