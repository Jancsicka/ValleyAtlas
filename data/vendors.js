// Map grid coordinates, location, seller, inventory keys.
// Nearby counters share a pin. Separate sellers have their own switchable inventories.
const villageStores=[
 [232,110,'General Store','Pierre','Pierre'],[214,109,'Clinic','Harvey','Clinic'],
 [233,137,'Stardrop Saloon','Gus','Saloon'],[294,110,'JojaMart','Morris · Joja','Joja'],
 [318,92,'Bookseller','Bookseller','Bookseller'],[292,141,'Blacksmith','Clint','Blacksmith'],
 [270,133,'Ice Cream Stand','Alex','IceCreamStand'],[270,211,'Fish Shop','Willy','Willy'],
 [132,151,'Ranch','Marnie','Marnie'],[255,62,'Carpenter’s Shop','Robin','Carpenter'],
 [283,39,'The Mines','Dwarf','Dwarf'],[314,42,'Adventurer’s Guild','Marlon','Guild'],
 [211,168,'Sewers','Krobus','Krobus'],[108,138,'Giant Stump','Raccoon family','Raccoon'],
 [58,154,'Wizard’s Tower','Wizard','Wizard'],[85,137,'Traveling Cart','Traveling Merchant','Traveler'],
 [94,201,'Hat Shop','Hat Mouse','Hats'],[34,31,'Oasis','Sandy','Sandy'],
 [57,32,'Desert Trader','Desert Trader','DesertTrade'],[34,14,'Casino','Mr. Qi','Casino'],
 [347,207,'Island Trader','Island Trader','IslandTrade'],[366,191,'Volcano Dungeon','Dwarf','Volcano'],
 [326,201,'Walnut Room','Mr. Qi','Qi'],
 [63,16,'Desert Festival','Calico merchant · villagers','Festival'],
 [251,108,'Town festivals','Pierre','Egg Winter Eve'],[255,156,'Valley Fair','Star Token booth','Fair'],
 [120,185,'Flower Dance','Pierre','Flower'],[143,179,'Festival of Ice','Traveling Merchant','Ice'],
 [290,191,'Beach festivals','Pierre','Luau Moon'],[244,205,'Night Market','Market boats','Night']
];
const markets={
 V:[villageStores],
 S:[[
 ...villageStores.map(([x,y,...rest])=>[x*.75,y*.75,...rest]),
 [151,136,'Blue Moon Vineyard','Sophia','SophiaLedger'],[206,88,'Town ledger','Lewis','LewisLedger'],
 [236,22,'Guild ledger','Marlon','AdventurerLedger'],[28,130,'Aurora Vineyard','Aurora Vineyard','AuroraLedger'],
 [19,111,'Bear’s Shop','Bear','BearVendor'],[47,118,'Junimo Woods','Junimos','OrangeJunimoVendor YellowJunimoVendor BlueJunimoVendor PurpleJunimoVendor GreyJunimoVendor RedJunimoVendor'],
 [219,66,'Joja Emporium','Joja','MorrisLedger AxelVendor1 AxelVendor2 ChloeVendor1 ChloeVendor2 ChloeVendor3 ChloeVendor4 BrooklynVendor ZoeyVendor JaceVendor']
 ],[[93,18,'Highlands Cavern','Highlands Dwarf','HighlandsDwarfShop']],
 [[198,11,'Castle Village Outpost','Camilla','CamillaVendor'],[213,12,'Outpost · weapons','Isaac','IsaacVendor'],[184,12,'Outpost · daggers','Alesia','AlesiaVendor']]],
 R:[[
 [20,50,'Blooming Hill Farm','Jeric','RSVJericShop'],[75,60,'Pika’s Restaurant','Pika · Faye','RSVPikaShop RSVPikaRecipes'],
 [12,69,'Lola’s Shed','Lola','RSVLolaShop'],[65,40,'Heaps Convenience Store','Lorenzo · Shanice','RSVHeapsStore'],
 [84,78,'Faye’s Shop','Faye','RSVFayeShop'],[89,14,'Ninja House','Jio','RSVJioShop'],
 [15,109,'Nightingale Orchard','Kimpoi','RSVKimpoiShop'],[95,40,'Log Cabin Hotel','Malaya','RSVMalayaShop RSVMalayaRecipes'],
 [22,14,'Mystic Falls','Ridge Falls','RSVMysticFalls1 RSVMysticFalls2 RSVMysticFalls3'],
 [87,58,'Ridgeside Gathering','Pika','RSVFestPika RSVFestGirls RSVFestBoys'],[169,57,'Egg Festival ↗ Pelican Town','Keahi · Trinnie','RSVEggFestKeahiTrinnie']
 ]],
 E:[[
 [145,81,'Scarp Inn','Rosa · Edith','InnShop InnShop.spiritEve InnShop.spiritEve2'],
 [127,59,'Seeds','Jessie','JessieSeedShop'],[109,62,'Flowers','Aideen','AideenFlowerShop'],
 [195,125,'Lexi’s trades','Lexi','LexiShop'],[54,89,'Coffee ↗ Pelican Town','Rosa','CoffeeShop'],
 [50,108,'Festival of Ice ↗','Michael','IceFest_CoffeeShop'],[274,81,'Thrift Store ↗ Zuzu','Zuzu','ZuzuThriftStore'],
 [274,97,'Joja Metro ↗ Zuzu','Joja','JojaMetroMart'],[163,66,'Community Greenhouse','East Scarp','CommunityGreenhouse'],
 [161,92,'Fundraiser','East Scarp','Fundraising']
 ]]
};

// The cart is reached outside the East Scarp map.
markets.L=[[[51,95,'Traveling Cart ↗ Cindersap Forest','Traveling Merchant','Traveler']]];
markets.E[0].push([38,94,'Traveling Cart ↗ Cindersap Forest','Traveling Merchant','Traveler']);
