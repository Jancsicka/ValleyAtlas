// crop-traits • UTF-8
data.push(...[
  {
    "k": "trait.swift",
    "m": "C",
    "c": "Traits",
    "n": "Swift",
    "h": "Fürge",
    "d": "Grows faster.",
    "b": "Gyorsabban nő.",
    "f": [
      [
        "Pair",
        "Sluggish → Balanced"
      ],
      [
        "Pair",
        "Self-Seeding → Eager"
      ],
      [
        "Pair",
        "Greedy → Parasitic"
      ],
      [
        "Effect",
        "‹speed›% shorter growth time"
      ],
      [
        "Notes",
        "Rounded up to whole days, with each growth stage keeping at least one day."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.sluggish",
    "m": "C",
    "c": "Traits",
    "n": "Sluggish",
    "h": "Lomha",
    "d": "Grows slower.",
    "b": "Lassabban nő.",
    "f": [
      [
        "Pair",
        "Swift → Balanced"
      ],
      [
        "Pair",
        "Regal → Late Bloomer"
      ],
      [
        "Effect",
        "‹slowdown›% longer growth time"
      ],
      [
        "Notes",
        "Rounded up to whole days."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.prolific",
    "m": "C",
    "c": "Traits",
    "n": "Prolific",
    "h": "Bőtermő",
    "d": "Chance for an extra harvest.",
    "b": "Néha plusz termést ad.",
    "f": [
      [
        "Pair",
        "Small → Clustered"
      ],
      [
        "Pair",
        "Colossal → Titanic"
      ],
      [
        "Effect",
        "‹extraHarvestChance›% chance for an extra harvest"
      ],
      [
        "Notes",
        "The extra harvest keeps the same quality and traits."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.regal",
    "m": "C",
    "c": "Traits",
    "n": "Regal",
    "h": "Királyi",
    "d": "Chance for higher quality produce.",
    "b": "Nő a jobb minőség esélye.",
    "f": [
      [
        "Pair",
        "Withering → Ephemeral"
      ],
      [
        "Pair",
        "Nourishing → Hearty"
      ],
      [
        "Pair",
        "Sluggish → Late Bloomer"
      ],
      [
        "Effect",
        "Quality odds raised by 1 fertilizer level"
      ],
      [
        "Effect",
        "Quality odds raised by ‹levels› fertilizer levels"
      ],
      [
        "Notes",
        "Each level matches one step of fertilizer (Basic, Quality then Deluxe) and stacks with any fertilizer used."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.sweet",
    "m": "C",
    "c": "Traits",
    "n": "Sweet",
    "h": "Édes",
    "d": "Sells for more.",
    "b": "Drágábban adható el.",
    "f": [
      [
        "Pair",
        "Bitter → Bittersweet"
      ],
      [
        "Pair",
        "Sour → Tangy"
      ],
      [
        "Pair",
        "Aromatic → Vintage"
      ],
      [
        "Effect",
        "Sells for ‹priceBonus›% more"
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.bitter",
    "m": "C",
    "c": "Traits",
    "n": "Bitter",
    "h": "Keserű",
    "d": "Sells for less.",
    "b": "Kevesebbet ér.",
    "f": [
      [
        "Pair",
        "Sweet → Bittersweet"
      ],
      [
        "Effect",
        "Sells for ‹pricePenalty›% less"
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.small",
    "m": "C",
    "c": "Traits",
    "n": "Small",
    "h": "Apró",
    "d": "Smaller produce that sells for less.",
    "b": "Kisebb és olcsóbb termés.",
    "f": [
      [
        "Pair",
        "Prolific → Clustered"
      ],
      [
        "Pair",
        "Stunted → Dwarf"
      ],
      [
        "Effect",
        "‹sizeReduction›% smaller and sells for ‹pricePenalty›% less"
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.large",
    "m": "C",
    "c": "Traits",
    "n": "Large",
    "h": "Nagy",
    "d": "Bigger produce that sells for more.",
    "b": "Nagyobb és értékesebb termés.",
    "f": [
      [
        "Effect",
        "‹sizeIncrease›% bigger and sells for ‹priceBonus›% more"
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.stable",
    "m": "C",
    "c": "Traits",
    "n": "Stable",
    "h": "Stabil",
    "d": "Mutations can't replace or displace existing traits.",
    "b": "Mutáció nem cserélheti le a meglévő tulajdonságokat.",
    "f": [
      [
        "Pair",
        "Resilient → Heirloom"
      ],
      [
        "Effect",
        "Mutations can't replace or displace its traits"
      ],
      [
        "Notes",
        "Mutations can still add a trait (when the crop has fewer than ‹maxTraits›) or raise a tier. Splicing can still remove traits, including Stable."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.volatile",
    "m": "C",
    "c": "Traits",
    "n": "Volatile",
    "h": "Ingatag",
    "d": "More likely to mutate.",
    "b": "Gyakrabban mutálódik.",
    "f": [
      [
        "Pair",
        "Erratic → Chaotic"
      ],
      [
        "Pair",
        "Resprouting → Temperamental"
      ],
      [
        "Effect",
        "+‹mutationBonus›% mutation chance after planting"
      ],
      [
        "Notes",
        "Mutation chance starts at ‹baseMutationChance›%. Only the roll on the night after planting is affected, not the nightly rolls from Mutagenic Fertilizer."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.seedless",
    "m": "C",
    "c": "Traits",
    "n": "Seedless",
    "h": "Magtalan",
    "d": "Can't be turned into seeds, but sells for more.",
    "b": "Drágább, de nem készíthető belőle mag.",
    "f": [
      [
        "Effect",
        "Sells for ‹priceBonus›% more"
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.latebloomer",
    "m": "C",
    "c": "Traits",
    "n": "Late Bloomer",
    "h": "Későn érő",
    "d": "Grows slower, but with better quality odds.",
    "b": "Lassabb növekedés, jobb minőségi esély.",
    "f": [
      [
        "Splice",
        "Sluggish + Regal"
      ],
      [
        "Effect",
        "‹slowdown›% longer growth time and quality odds raised by ‹qualityLevels› fertilizer levels"
      ],
      [
        "Notes",
        "Growth time is rounded up to whole days. Each quality level matches one step of fertilizer (Basic, Quality then Deluxe) and stacks with any fertilizer used."
      ],
      [
        "Method",
        "Seed Splicer"
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json + CropTraits.dll",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.hardy",
    "m": "C",
    "c": "Traits",
    "n": "Hardy",
    "h": "Szívós",
    "d": "Keeps growing for a while after its season ends.",
    "b": "Az évszak után még egy ideig tovább nő.",
    "f": [
      [
        "Pair",
        "Resprouting → Adaptive"
      ],
      [
        "Pair",
        "Seasoned → Enduring"
      ],
      [
        "Pair",
        "Copper Roots → Iron Roots"
      ],
      [
        "Effect",
        "Keeps growing for ‹nights› days after its season ends"
      ],
      [
        "Notes",
        "Once the extra days run out, the crop dies as normal."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.droughttolerant",
    "m": "C",
    "c": "Traits",
    "n": "Drought Tolerant",
    "h": "Szárazságtűrő",
    "d": "Sometimes waters itself in the morning.",
    "b": "Néha reggel magát öntözi.",
    "f": [
      [
        "Pair",
        "Rain Loving → Deep Rooted"
      ],
      [
        "Effect",
        "‹wateredChance›% chance its soil is watered each morning"
      ],
      [
        "Notes",
        "A crop planted during the day can't water itself until the next morning."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.rainloving",
    "m": "C",
    "c": "Traits",
    "n": "Rain Loving",
    "h": "Esőkedvelő",
    "d": "Grows faster after rain, but slower in dry weather.",
    "b": "Eső után gyorsabban, szárazon lassabban nő.",
    "f": [
      [
        "Pair",
        "Drought Tolerant → Deep Rooted"
      ],
      [
        "Pair",
        "Waterside → Paddy"
      ],
      [
        "Effect",
        "Grows an extra day after rainy days, but has a ‹dryDaySkipChance›% chance to skip growing after days without rain"
      ],
      [
        "Notes",
        "Only applies outdoors."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.thirsty",
    "m": "C",
    "c": "Traits",
    "n": "Thirsty",
    "h": "Szomjas",
    "d": "Loses growth when left unwatered.",
    "b": "Víz nélkül visszafejlődik.",
    "f": [
      [
        "Pair",
        "Dewy → Wellspring"
      ],
      [
        "Effect",
        "Loses a day of growth when left unwatered"
      ],
      [
        "Notes",
        "Growth never goes back past the day it was planted. Crops ready to harvest aren't affected."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.withering",
    "m": "C",
    "c": "Traits",
    "n": "Withering",
    "h": "Hervadó",
    "d": "Withers if not harvested right away.",
    "b": "Azonnal szedd le, különben elhervad.",
    "f": [
      [
        "Pair",
        "Regal → Ephemeral"
      ],
      [
        "Effect",
        "Withers if not harvested on the day it's ready"
      ],
      [
        "Notes",
        "Regrowing crops wither the same way each time they're ready again."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.greedy",
    "m": "C",
    "c": "Traits",
    "n": "Greedy",
    "h": "Kapzsi",
    "d": "Slows the growth of nearby crops.",
    "b": "Lassítja a közeli növényeket.",
    "f": [
      [
        "Pair",
        "Depleting → Leeching"
      ],
      [
        "Pair",
        "Swift → Parasitic"
      ],
      [
        "Effect",
        "Each adjacent crop of another type has a ‹slowChance›% chance to skip growing each night"
      ],
      [
        "Notes",
        "Covers all eight surrounding tiles. Crops with Balanced aren't affected."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.invasive",
    "m": "C",
    "c": "Traits",
    "n": "Invasive",
    "h": "Invazív",
    "d": "Spreads weeds onto nearby ground.",
    "b": "Gyomot terjeszt a környéken.",
    "f": [
      [
        "Pair",
        "Thorny → Guardian"
      ],
      [
        "Effect",
        "‹spreadChance›% chance each night to spread a weed onto an empty adjacent tile"
      ],
      [
        "Notes",
        "Only spreads outdoors, onto open ground."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.fussy",
    "m": "C",
    "c": "Traits",
    "n": "Fussy",
    "h": "Válogatós",
    "d": "Ignores all fertilizer.",
    "b": "Nem hat rá a trágya.",
    "f": [
      [
        "Effect",
        "Ignores all fertilizer"
      ],
      [
        "Notes",
        "Impacts all fertilizer types. Fertilizer can still be applied, but it has no effect."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.deeprooted",
    "m": "C",
    "c": "Traits",
    "n": "Deep Rooted",
    "h": "Mély gyökerű",
    "d": "Never needs watering.",
    "b": "Nem kell öntözni.",
    "f": [
      [
        "Splice",
        "Drought Tolerant + Rain Loving"
      ],
      [
        "Pair",
        "Gold Roots → Iridium Roots"
      ],
      [
        "Effect",
        "Never needs watering"
      ],
      [
        "Notes",
        "Its soil is watered each morning."
      ],
      [
        "Method",
        "Seed Splicer"
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json + CropTraits.dll",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.parasitic",
    "m": "C",
    "c": "Traits",
    "n": "Parasitic",
    "h": "Élősködő",
    "d": "Feeds on nearby crops to grow faster.",
    "b": "A szomszédokból táplálkozva gyorsabban nő.",
    "f": [
      [
        "Splice",
        "Greedy + Swift"
      ],
      [
        "Effect",
        "Each adjacent crop of another type has a ‹slowChance›% chance to skip growing each night. Each neighbor it slows gives this crop a ‹feedChance›% chance to grow an extra day"
      ],
      [
        "Notes",
        "Covers all eight surrounding tiles. It grows at most one extra day a night, however many neighbors it slows. The extra day only counts on nights this crop grows (when it's watered). Crops with Balanced aren't affected."
      ],
      [
        "Method",
        "Seed Splicer"
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json + CropTraits.dll",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.ephemeral",
    "m": "C",
    "c": "Traits",
    "n": "Ephemeral",
    "h": "Tünékeny",
    "d": "Excellent quality, but withers if not harvested right away.",
    "b": "Kiváló minőségű, de éretten azonnal le kell szedni.",
    "f": [
      [
        "Splice",
        "Withering + Regal"
      ],
      [
        "Effect",
        "Quality odds raised by ‹qualityLevels› fertilizer levels, but withers if not harvested on the day it's ready"
      ],
      [
        "Notes",
        "Each quality level matches one step of fertilizer (Basic, Quality then Deluxe) and stacks with any fertilizer used."
      ],
      [
        "Method",
        "Seed Splicer"
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json + CropTraits.dll",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.balanced",
    "m": "C",
    "c": "Traits",
    "n": "Balanced",
    "h": "Kiegyensúlyozott",
    "d": "Grows at a steady pace that nothing can change.",
    "b": "Semmi sem változtat a növekedési ütemén.",
    "f": [
      [
        "Splice",
        "Swift + Sluggish"
      ],
      [
        "Effect",
        "Ignores every change to its growth speed"
      ],
      [
        "Notes",
        "All speed influences, including neighboring crops (such as Greedy), never change how fast it grows."
      ],
      [
        "Method",
        "Seed Splicer"
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json + CropTraits.dll",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.resprouting",
    "m": "C",
    "c": "Traits",
    "n": "Resprouting",
    "h": "Újrasarjadó",
    "d": "Grows back after being harvested.",
    "b": "Szedés után visszanő.",
    "f": [
      [
        "Pair",
        "Hardy → Adaptive"
      ],
      [
        "Pair",
        "Volatile → Temperamental"
      ],
      [
        "Effect",
        "Grows back once after harvest"
      ],
      [
        "Effect",
        "Grows back ‹count› times after harvest"
      ],
      [
        "Notes",
        "Only appears on crops that don't already regrow. Each time, it goes back to the growth stage halfway through, so growing back takes about half the original time."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.erratic",
    "m": "C",
    "c": "Traits",
    "n": "Erratic",
    "h": "Kiszámíthatatlan",
    "d": "Harvest quality varies more.",
    "b": "Változékonyabb a termés minősége.",
    "f": [
      [
        "Pair",
        "Volatile → Chaotic"
      ],
      [
        "Effect",
        "Harvest quality moves one step up or down at random"
      ],
      [
        "Notes",
        "Steps go normal, silver, gold then iridium. Quality never goes below normal or past the crop's own limits."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.chaotic",
    "m": "C",
    "c": "Traits",
    "n": "Chaotic",
    "h": "Kaotikus",
    "d": "Harvests are either the best or the worst quality.",
    "b": "Csak a legjobb vagy a legrosszabb minőséget adja.",
    "f": [
      [
        "Splice",
        "Erratic + Volatile"
      ],
      [
        "Effect",
        "Silver and gold harvests become iridium or normal (‹iridiumChance›% chance of iridium)"
      ],
      [
        "Notes",
        "Normal and iridium harvests stay as they are. Quality never goes past the crop's own limits."
      ],
      [
        "Method",
        "Seed Splicer"
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json + CropTraits.dll",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.temperamental",
    "m": "C",
    "c": "Traits",
    "n": "Temperamental",
    "h": "Szeszélyes",
    "d": "Much more likely to mutate.",
    "b": "Sokkal gyakrabban mutálódik.",
    "f": [
      [
        "Splice",
        "Volatile + Resprouting"
      ],
      [
        "Effect",
        "+‹mutationBonus›% mutation chance on every roll"
      ],
      [
        "Notes",
        "Mutation chance starts at ‹baseMutationChance›%. Applies to the roll the night after planting and to Mutagenic Fertilizer's nightly rolls."
      ],
      [
        "Method",
        "Seed Splicer"
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json + CropTraits.dll",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.adaptive",
    "m": "C",
    "c": "Traits",
    "n": "Adaptive",
    "h": "Alkalmazkodó",
    "d": "Grows in every season, even winter.",
    "b": "Télen is nő, minden évszakban.",
    "f": [
      [
        "Splice",
        "Hardy + Resprouting"
      ],
      [
        "Effect",
        "Can be planted and grows outdoors in every season (winter included)"
      ],
      [
        "Notes",
        "It never dies when a season ends."
      ],
      [
        "Method",
        "Seed Splicer"
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json + CropTraits.dll",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.thorny",
    "m": "C",
    "c": "Traits",
    "n": "Thorny",
    "h": "Tövises",
    "d": "Crows won't eat it.",
    "b": "Nem eszik meg a varjak.",
    "f": [
      [
        "Pair",
        "Slimy → Gelatinous"
      ],
      [
        "Pair",
        "Invasive → Guardian"
      ],
      [
        "Pair",
        "Roosting → Nesting"
      ],
      [
        "Effect",
        "Crows never eat it"
      ],
      [
        "Notes",
        "Crows skip it, so it's never eaten."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.crowmagnet",
    "m": "C",
    "c": "Traits",
    "n": "Crow Magnet",
    "h": "Varjúcsalogató",
    "d": "Scarecrows can't keep crows away from it.",
    "b": "A madárijesztő sem védi meg.",
    "f": [
      [
        "Effect",
        "Scarecrows don't protect it"
      ],
      [
        "Notes",
        "Crops with the Guardian trait can't protect it either."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.nourishing",
    "m": "C",
    "c": "Traits",
    "n": "Nourishing",
    "h": "Tápláló",
    "d": "Restores more energy and health when eaten.",
    "b": "Több energiát és életerőt ad.",
    "f": [
      [
        "Pair",
        "Regal → Hearty"
      ],
      [
        "Effect",
        "Restores ‹restorationBonus›% more energy and health when eaten"
      ],
      [
        "Notes",
        "Only appears on crops with edible produce."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.bland",
    "m": "C",
    "c": "Traits",
    "n": "Bland",
    "h": "Ízetlen",
    "d": "Restores less energy and health when eaten.",
    "b": "Kevesebb energiát és életerőt ad.",
    "f": [
      [
        "Effect",
        "Restores ‹restorationPenalty›% less energy and health when eaten"
      ],
      [
        "Notes",
        "Only appears on crops with edible produce."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.aromatic",
    "m": "C",
    "c": "Traits",
    "n": "Aromatic",
    "h": "Illatos",
    "d": "Artisan goods made from it sell for more.",
    "b": "A feldolgozott termék többet ér.",
    "f": [
      [
        "Pair",
        "Sweet → Vintage"
      ],
      [
        "Effect",
        "Artisan goods made from it sell for ‹artisanPriceBonus›% more"
      ],
      [
        "Notes",
        "The produce itself sells at its normal price. Only appears on fruit and vegetables."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.guardian",
    "m": "C",
    "c": "Traits",
    "n": "Guardian",
    "h": "Őrző",
    "d": "Keeps crows away from itself and nearby crops.",
    "b": "A szomszédait is védi a varjaktól.",
    "f": [
      [
        "Splice",
        "Thorny + Invasive"
      ],
      [
        "Effect",
        "Crows never eat it. It also protects the eight adjacent tiles around it like a scarecrow"
      ],
      [
        "Notes",
        "Crops with the Crow Magnet trait aren't protected."
      ],
      [
        "Method",
        "Seed Splicer"
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json + CropTraits.dll",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.hearty",
    "m": "C",
    "c": "Traits",
    "n": "Hearty",
    "h": "Laktató",
    "d": "A filling meal that boosts farming and speed.",
    "b": "Fogyasztva javítja a gazdálkodást és a sebességet.",
    "f": [
      [
        "Splice",
        "Nourishing + Regal"
      ],
      [
        "Effect",
        "Restores ‹restorationBonus›% more energy and health when eaten, plus +‹farmingBonus› Farming and +‹speedBonus› Speed for ‹hours› hours"
      ],
      [
        "Notes",
        "Eating more refreshes the buff."
      ],
      [
        "Method",
        "Seed Splicer"
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json + CropTraits.dll",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.vintage",
    "m": "C",
    "c": "Traits",
    "n": "Vintage",
    "h": "Évjáratos",
    "d": "Makes finer artisan goods.",
    "b": "Jobb minőségű feldolgozott terméket ad.",
    "f": [
      [
        "Splice",
        "Aromatic + Sweet"
      ],
      [
        "Pair",
        "Ripe → Aged"
      ],
      [
        "Effect",
        "Artisan goods made from it come out one quality level higher and sell for ‹artisanPriceBonus›% more"
      ],
      [
        "Notes",
        "The produce itself sells at its normal price. Wine that starts at a higher quality needs less time in a cask."
      ],
      [
        "Method",
        "Seed Splicer"
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json + CropTraits.dll",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.luminous",
    "m": "C",
    "c": "Traits",
    "n": "Luminous",
    "h": "Fénylő",
    "d": "Glows softly at night.",
    "b": "Éjjel halványan világít.",
    "f": [
      [
        "Pair",
        "Nocturnal → Moonbloom"
      ],
      [
        "Pair",
        "Tinted → Prismatic"
      ],
      [
        "Effect",
        "Glows softly at night"
      ],
      [
        "Notes",
        "Only the planted crop glows, not its produce."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.tinted",
    "m": "C",
    "c": "Traits",
    "n": "Tinted",
    "h": "Színezett",
    "d": "Unusually colored.",
    "b": "Szokatlan színű.",
    "f": [
      [
        "Pair",
        "Mimic → Chimera"
      ],
      [
        "Pair",
        "Geode Roots → Omni Roots"
      ],
      [
        "Pair",
        "Luminous → Prismatic"
      ],
      [
        "Effect",
        "The crop and its produce are tinted"
      ],
      [
        "Notes",
        "Each crop type has its own tint, so its produce still stacks. Flowers keep their own petal colors, both on the crop and as produce."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.colossal",
    "m": "C",
    "c": "Traits",
    "n": "Colossal",
    "h": "Hatalmas",
    "d": "More likely to become a giant crop.",
    "b": "Gyakrabban nő óriásira.",
    "f": [
      [
        "Pair",
        "Prolific → Titanic"
      ],
      [
        "Effect",
        "+‹giantCropChance›% chance each night to become a giant crop"
      ],
      [
        "Notes",
        "Vanilla giant crops have a 1% chance. Only one crop in the grid needs Colossal (the highest tier counts)."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.resilient",
    "m": "C",
    "c": "Traits",
    "n": "Resilient",
    "h": "Ellenálló",
    "d": "Diluting it removes one trait instead of risking them all.",
    "b": "Hígításkor csak egy tulajdonság vész el.",
    "f": [
      [
        "Pair",
        "Stable → Heirloom"
      ],
      [
        "Effect",
        "Diluting it in the Seed Splicer always splits off one trait instead of sometimes wiping them all"
      ],
      [
        "Notes",
        "The trait removed is still picked evenly, so Resilient itself can be the one removed. A crop with only one trait reverts to the baseline."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.prismatic",
    "m": "C",
    "c": "Traits",
    "n": "Prismatic",
    "h": "Szivárványos",
    "d": "Shimmers with every color.",
    "b": "Minden színben ragyog.",
    "f": [
      [
        "Splice",
        "Luminous + Tinted"
      ],
      [
        "Effect",
        "Cycles through rainbow colors, glows at night and sells for ‹priceBonus›% more"
      ],
      [
        "Notes",
        "Flowers keep their own petal colors. Its price bonus carries into artisan goods made from it."
      ],
      [
        "Method",
        "Seed Splicer"
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json + CropTraits.dll",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.titanic",
    "m": "C",
    "c": "Traits",
    "n": "Titanic",
    "h": "Titáni",
    "d": "Giant crops drop more produce.",
    "b": "Óriásként több termést ad.",
    "f": [
      [
        "Splice",
        "Colossal + Prolific"
      ],
      [
        "Effect",
        "+‹giantCropChance›% chance each night to become a giant crop, which drops ‹yieldBonus›% more produce"
      ],
      [
        "Notes",
        "A giant crop keeps up to three traits from the crops it formed from, so the extra produce needs Titanic to be one of them. Only the produce dropped when it breaks is boosted, not pieces knocked off with the Shaving enchantment."
      ],
      [
        "Method",
        "Seed Splicer"
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json + CropTraits.dll",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.heirloom",
    "m": "C",
    "c": "Traits",
    "n": "Heirloom",
    "h": "Örökség",
    "d": "Passes all its traits down when crossbred.",
    "b": "Keresztezéskor minden tulajdonságát átadja.",
    "f": [
      [
        "Splice",
        "Stable + Resilient"
      ],
      [
        "Effect",
        "Its traits always carry over when crossbred. Mutations can't replace them either"
      ],
      [
        "Notes",
        "The three trait limit and conflicts still apply when crossbreeding."
      ],
      [
        "Method",
        "Seed Splicer"
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json + CropTraits.dll",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.bittersweet",
    "m": "C",
    "c": "Traits",
    "n": "Bittersweet",
    "h": "Édeskeserű",
    "d": "Its price changes every day.",
    "b": "Naponta változik az ára.",
    "f": [
      [
        "Splice",
        "Bitter + Sweet"
      ],
      [
        "Effect",
        "Each day, sells for either ‹highPriceBonus›% more or ‹lowPricePenalty›% less"
      ],
      [
        "Notes",
        "Every Bittersweet item has the same price on a given day. The change also carries into artisan goods."
      ],
      [
        "Method",
        "Seed Splicer"
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json + CropTraits.dll",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.coarse",
    "m": "C",
    "c": "Traits",
    "n": "Coarse",
    "h": "Durva",
    "d": "Chance for lower quality produce.",
    "b": "Romolhat a minőség.",
    "f": [
      [
        "Effect",
        "‹stepDownChance›% chance for the harvest to drop one quality step"
      ],
      [
        "Notes",
        "Steps go normal, silver, gold then iridium. Quality never goes below normal or past the crop's own limits."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.musty",
    "m": "C",
    "c": "Traits",
    "n": "Musty",
    "h": "Dohos",
    "d": "Artisan goods made from it sell for less.",
    "b": "A feldolgozott termék kevesebbet ér.",
    "f": [
      [
        "Effect",
        "Artisan goods made from it sell for ‹artisanPricePenalty›% less"
      ],
      [
        "Notes",
        "The produce itself sells at its normal price. Only appears on fruit and vegetables."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.nurturing",
    "m": "C",
    "c": "Traits",
    "n": "Nurturing",
    "h": "Gondoskodó",
    "d": "Speeds up the growth of nearby crops.",
    "b": "Gyorsítja a közeli növények fejlődését.",
    "f": [
      [
        "Pair",
        "Composting → Enriching"
      ],
      [
        "Effect",
        "Each adjacent crop of another type has a ‹boostChance›% chance to grow an extra day each night"
      ],
      [
        "Notes",
        "Covers all eight adjacent tiles. A crop can only gain one extra day a night this way, regardless of how many Nurturing crops surround it. The extra day only counts on nights the neighbor grows (when it's watered). Crops with Balanced aren't affected."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.sunloving",
    "m": "C",
    "c": "Traits",
    "n": "Sun Loving",
    "h": "Napimádó",
    "d": "Grows faster in dry weather, but slower after rain.",
    "b": "Szárazon gyorsabb, eső után lassabb.",
    "f": [
      [
        "Pair",
        "Sheltered → Tropical"
      ],
      [
        "Effect",
        "Has a ‹dryDayBoostChance›% chance to grow an extra day after days without rain, but skips growing after rainy days"
      ],
      [
        "Notes",
        "Only applies outdoors. Storms count as rain. The extra day only counts on nights the crop grows (when it's watered)."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.sheltered",
    "m": "C",
    "c": "Traits",
    "n": "Sheltered",
    "h": "Védettségkedvelő",
    "d": "Grows faster indoors, but slower outdoors.",
    "b": "Bent gyorsabb, kint lassabb.",
    "f": [
      [
        "Pair",
        "Sun Loving → Tropical"
      ],
      [
        "Effect",
        "Has a ‹indoorBoostChance›% chance to grow an extra day each night indoors, but a ‹outdoorSkipChance›% chance to skip growing each night outdoors"
      ],
      [
        "Notes",
        "The extra day only counts on nights the crop grows (when it's watered)."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.nocturnal",
    "m": "C",
    "c": "Traits",
    "n": "Nocturnal",
    "h": "Éjjeli",
    "d": "Better quality when harvested at night, but worse during the day.",
    "b": "Éjjel szedve jobb, nappal gyengébb.",
    "f": [
      [
        "Pair",
        "Luminous → Moonbloom"
      ],
      [
        "Effect",
        "Harvests from 6 PM onward have a ‹nightStepUpChance›% chance to rise one quality step, while earlier harvests have a ‹dayStepDownChance›% chance to drop one"
      ],
      [
        "Notes",
        "Quality never goes below normal or past the crop's own limits."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.instructive",
    "m": "C",
    "c": "Traits",
    "n": "Instructive",
    "h": "Tanító",
    "d": "Gives more farming experience when harvested.",
    "b": "Több gazdálkodási tapasztalatot ad.",
    "f": [
      [
        "Pair",
        "Wild → Untamed"
      ],
      [
        "Effect",
        "Gives ‹experienceBonus›% more farming experience when harvested"
      ],
      [
        "Notes",
        "Always gives at least 1 extra experience. Junimo harvests give no experience."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.spent",
    "m": "C",
    "c": "Traits",
    "n": "Spent",
    "h": "Kimerült",
    "d": "Doesn't grow back after being harvested.",
    "b": "Szedés után nem nő vissza.",
    "f": [
      [
        "Effect",
        "Removed after its first harvest instead of growing back"
      ],
      [
        "Notes",
        "Only appears on crops that regrow."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.mulching",
    "m": "C",
    "c": "Traits",
    "n": "Mulching",
    "h": "Talajtakaró",
    "d": "Keeps weeds from growing around it.",
    "b": "Megakadályozza a közeli gyomosodást.",
    "f": [
      [
        "Effect",
        "Clears weeds from the eight surrounding tiles each morning"
      ],
      [
        "Notes",
        "Cleared weeds don't drop anything. Also clears weeds spread by nearby Invasive crops."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.tender",
    "m": "C",
    "c": "Traits",
    "n": "Tender",
    "h": "Zsenge",
    "d": "Can be flattened by storms.",
    "b": "Viharban lelapulhat.",
    "f": [
      [
        "Pair",
        "Conductive → Stormborn"
      ],
      [
        "Effect",
        "Has a ‹flattenChance›% chance to die overnight after a stormy day"
      ],
      [
        "Notes",
        "Only applies outdoors. Rain without lightning doesn't count."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.fragile",
    "m": "C",
    "c": "Traits",
    "n": "Fragile",
    "h": "Törékeny",
    "d": "Loses quality the longer it's left unharvested.",
    "b": "Éretten állva romlik a minősége.",
    "f": [
      [
        "Effect",
        "Harvest quality drops one step for each full day it's left ready"
      ],
      [
        "Notes",
        "Harvesting on the day it's ready loses nothing. Steps go iridium, gold, silver then normal. Quality never goes below normal."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.charming",
    "m": "C",
    "c": "Traits",
    "n": "Charming",
    "h": "Elbűvölő",
    "d": "Makes a better gift.",
    "b": "Jobb ajándék.",
    "f": [
      [
        "Pair",
        "Pungent → Acquired Taste"
      ],
      [
        "Pair",
        "Lucky → Beloved"
      ],
      [
        "Effect",
        "Gives ‹friendshipBonus›% more friendship when given as a gift"
      ],
      [
        "Notes",
        "Only applies to gifts the villager doesn't dislike or hate. Artisan goods made from it don't keep the bonus."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.pungent",
    "m": "C",
    "c": "Traits",
    "n": "Pungent",
    "h": "Átható",
    "d": "Makes a worse gift.",
    "b": "Rosszabb ajándék.",
    "f": [
      [
        "Pair",
        "Charming → Acquired Taste"
      ],
      [
        "Effect",
        "Gives ‹friendshipPenalty›% less friendship when given as a gift"
      ],
      [
        "Notes",
        "Only applies to gifts the villager doesn't dislike or hate, so it never makes a bad gift worse. Artisan goods made from it don't keep the bonus."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.seedy",
    "m": "C",
    "c": "Traits",
    "n": "Seedy",
    "h": "Magvas",
    "d": "The Seed Maker gets more seeds from it.",
    "b": "Több magot ad a Seed Makerben.",
    "f": [
      [
        "Pair",
        "Barren → Measured"
      ],
      [
        "Effect",
        "‹extraSeedChance›% chance for the Seed Maker to make one extra seed"
      ],
      [
        "Notes",
        "Only applies when the Seed Maker makes the crop's own seeds."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.conductive",
    "m": "C",
    "c": "Traits",
    "n": "Conductive",
    "h": "Vezető",
    "d": "Lightning makes it fully grown instead of killing it.",
    "b": "Villámcsapástól azonnal beér.",
    "f": [
      [
        "Pair",
        "Iron Roots → Gold Roots"
      ],
      [
        "Pair",
        "Tender → Stormborn"
      ],
      [
        "Effect",
        "Lightning makes it fully grown instead of killing it. Storms also have a ‹strikeChance›% chance every 10 minutes to strike it while it isn't ready yet"
      ],
      [
        "Notes",
        "Only on the farm. Lightning rods don't impact the extra strikes."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.dominant",
    "m": "C",
    "c": "Traits",
    "n": "Dominant",
    "h": "Uralkodó",
    "d": "Its traits can pull further on nearby mutations.",
    "b": "Messzebbről is befolyásolja a mutációkat.",
    "f": [
      [
        "Pair",
        "Contagious → Pollinating"
      ],
      [
        "Effect",
        "Its traits can pull up to ‹bonusCapMultiplier› times as far for which trait nearby crops of the same type mutate into"
      ],
      [
        "Notes",
        "Covers all eight surrounding tiles. Doesn't change how likely they are to mutate. Each neighbor still pulls as hard as normal, so the higher limit matters most when the nearby crops hold higher tier traits."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.latent",
    "m": "C",
    "c": "Traits",
    "n": "Latent",
    "h": "Lappangó",
    "d": "Does nothing until spliced, then awakens into something better.",
    "b": "Keresztezéskor jobb tulajdonsággá alakulhat.",
    "f": [
      [
        "Effect",
        "Does nothing on its own. When it comes out of the Seed Splicer, it turns into a random positive trait at tier I"
      ],
      [
        "Notes",
        "Picks from traits the crop can mutate into that it doesn't already have and wouldn't conflict with. If none fit, it stays Latent. Using the Seed Maker keeps it Latent."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.gilded",
    "m": "C",
    "c": "Traits",
    "n": "Gilded",
    "h": "Aranyozott",
    "d": "Sometimes turns its harvest into coins worth double.",
    "b": "Néha kétszeres értékű pénzt ad termés helyett.",
    "f": [
      [
        "Pair",
        "Fickle → Windfall"
      ],
      [
        "Effect",
        "Has a ‹gildedChance›% chance to turn the main harvest into coins worth ‹valueMultiplier›x its sale price"
      ],
      [
        "Notes",
        "Extra produce (from crops like blueberries or traits like Prolific) are never turned into coins. Junimo harvests are never turned into coins and produce converted to coins don't count as shipped. A crop that also has Windfall rolls Windfall first, then Gilded if that fails."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.waterside",
    "m": "C",
    "c": "Traits",
    "n": "Waterside",
    "h": "Vízparti",
    "d": "Grows faster near water, but slower away from it.",
    "b": "Víz mellett gyorsabb, távol lassabb.",
    "f": [
      [
        "Pair",
        "Dryland → Amphibious"
      ],
      [
        "Pair",
        "Rain Loving → Paddy"
      ],
      [
        "Effect",
        "Has a ‹nearWaterBoostChance›% chance to grow an extra day each night near water, but a ‹awayFromWaterSkipChance›% chance to skip growing each night away from it"
      ],
      [
        "Notes",
        "Only applies outdoors. Near water means within ‹waterRange› tiles of any water tile. Doesn't appear on paddy crops like rice. The extra day only counts on nights the crop grows (when it's watered)."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.dryland",
    "m": "C",
    "c": "Traits",
    "n": "Dryland",
    "h": "Szárazföldi",
    "d": "Grows faster away from water, but slower near it.",
    "b": "Víztől távol gyorsabb, mellette lassabb.",
    "f": [
      [
        "Pair",
        "Waterside → Amphibious"
      ],
      [
        "Effect",
        "Has a ‹awayFromWaterBoostChance›% chance to grow an extra day each night away from water, but a ‹nearWaterSkipChance›% chance to skip growing each night near it"
      ],
      [
        "Notes",
        "Only applies outdoors. Requires a water tile within ‹waterRange› tiles. The extra day only counts on nights the crop grows (when it's watered)."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.paddy",
    "m": "C",
    "c": "Traits",
    "n": "Paddy",
    "h": "Árasztásos",
    "d": "Thrives near water like rice, without needing to be watered.",
    "b": "Víz mellett öntözés nélkül is jól nő.",
    "f": [
      [
        "Splice",
        "Waterside + Rain Loving"
      ],
      [
        "Effect",
        "Near water, never needs watering and has a ‹nearWaterBoostChance›% chance to grow an extra day each night"
      ],
      [
        "Notes",
        "Only applies outdoors. Requires a water tile within ‹waterRange› tiles. Its soil is watered each morning while near water. It grows normally when not near a water tile."
      ],
      [
        "Method",
        "Seed Splicer"
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json + CropTraits.dll",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.solitary",
    "m": "C",
    "c": "Traits",
    "n": "Solitary",
    "h": "Magányos",
    "d": "Grows faster with few crops around it, but slower when crowded.",
    "b": "Ritkán ültetve gyorsabb, zsúfoltan lassabb.",
    "f": [
      [
        "Effect",
        "Has a ‹aloneBoostChance›% chance to grow an extra day each night with ‹maxAloneNeighbors› or fewer crops around it, but a ‹crowdedSkipChance›% chance to skip growing each night with ‹minCrowdedNeighbors› or more"
      ],
      [
        "Notes",
        "Covers all eight surrounding tiles, counting crops of any type. With ‹normalMin› to ‹normalMax› crops around it, it grows normally. The extra day only counts on nights the crop grows (when it's watered)."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.companion",
    "m": "C",
    "c": "Traits",
    "n": "Companion",
    "h": "Társas",
    "d": "Grows faster next to different crops.",
    "b": "Más fajok mellett gyorsabban nő.",
    "f": [
      [
        "Effect",
        "Has a ‹chancePerType›% chance to grow an extra day each night for every other crop type around it (up to ‹maxChance›%)"
      ],
      [
        "Notes",
        "Covers all eight surrounding tiles. Each different crop type counts once, up to ‹maxTypes› types. The extra day only counts on nights the crop grows (when it's watered)."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.selfseeding",
    "m": "C",
    "c": "Traits",
    "n": "Self-Seeding",
    "h": "Önvető",
    "d": "Sometimes plants a copy of itself in nearby tilled soil.",
    "b": "Néha másolatot ültet közeli kapált földbe.",
    "f": [
      [
        "Pair",
        "Swift → Eager"
      ],
      [
        "Effect",
        "Has a ‹spreadChance›% chance each night it's ready to harvest to plant a seedling in empty tilled soil around it"
      ],
      [
        "Notes",
        "Spreads at most once each time it's ready to harvest and only while in season. The seedling carries the same traits and skips its first mutation roll. Crops with Seedless never spread."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.slimy",
    "m": "C",
    "c": "Traits",
    "n": "Slimy",
    "h": "Nyálkás",
    "d": "Slimes sometimes crawl out of it once it's fully grown.",
    "b": "Éretten néha nyálkaszörny bújik elő belőle.",
    "f": [
      [
        "Pair",
        "Thorny → Gelatinous"
      ],
      [
        "Effect",
        "Has a ‹spawnChance›% chance each morning to spawn a Green Slime"
      ],
      [
        "Effect",
        "Has a ‹spawnChance›% chance each morning to spawn a Frost Jelly"
      ],
      [
        "Effect",
        "Has a ‹spawnChance›% chance each morning to spawn a Red Sludge"
      ],
      [
        "Notes",
        "‹monsterNotes› The slime takes on the crop's color when it has one."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.roosting",
    "m": "C",
    "c": "Traits",
    "n": "Roosting",
    "h": "Denevértanya",
    "d": "Bats sometimes roost in it once it's fully grown.",
    "b": "Éretten denevérek telepedhetnek meg rajta.",
    "f": [
      [
        "Pair",
        "Thorny → Nesting"
      ],
      [
        "Effect",
        "Has a ‹spawnChance›% chance each morning to spawn a Bat"
      ],
      [
        "Effect",
        "Has a ‹spawnChance›% chance each morning to spawn a Frost Bat"
      ],
      [
        "Effect",
        "Has a ‹spawnChance›% chance each morning to spawn a Lava Bat"
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.copperroots",
    "m": "C",
    "c": "Traits",
    "n": "Copper Roots",
    "h": "Rézgyökér",
    "d": "Drops copper ore when harvested.",
    "b": "Szedéskor rézércet ad.",
    "f": [
      [
        "Pair",
        "Hardy → Iron Roots"
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.ironroots",
    "m": "C",
    "c": "Traits",
    "n": "Iron Roots",
    "h": "Vasgyökér",
    "d": "Drops iron ore when harvested.",
    "b": "Szedéskor vasércet ad.",
    "f": [
      [
        "Splice",
        "Copper Roots + Hardy"
      ],
      [
        "Pair",
        "Conductive → Gold Roots"
      ],
      [
        "Method",
        "Seed Splicer"
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json + CropTraits.dll",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.goldroots",
    "m": "C",
    "c": "Traits",
    "n": "Gold Roots",
    "h": "Aranygyökér",
    "d": "Drops gold ore when harvested.",
    "b": "Szedéskor aranyércet ad.",
    "f": [
      [
        "Splice",
        "Iron Roots + Conductive"
      ],
      [
        "Pair",
        "Deep Rooted → Iridium Roots"
      ],
      [
        "Method",
        "Seed Splicer"
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json + CropTraits.dll",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.iridiumroots",
    "m": "C",
    "c": "Traits",
    "n": "Iridium Roots",
    "h": "Irídiumgyökér",
    "d": "Drops iridium ore when harvested.",
    "b": "Szedéskor irídiumércet ad.",
    "f": [
      [
        "Splice",
        "Gold Roots + Deep Rooted"
      ],
      [
        "Method",
        "Seed Splicer"
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json + CropTraits.dll",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.geoderoots",
    "m": "C",
    "c": "Traits",
    "n": "Geode Roots",
    "h": "Geódagyökér",
    "d": "Drops a geode when harvested.",
    "b": "Szedéskor geódát ad.",
    "f": [
      [
        "Pair",
        "Tinted → Omni Roots"
      ],
      [
        "Effect",
        "Drops a Geode when harvested"
      ],
      [
        "Effect",
        "Drops a Frozen Geode when harvested"
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.omniroots",
    "m": "C",
    "c": "Traits",
    "n": "Omni Roots",
    "h": "Omnigyökér",
    "d": "Drops an Omni Geode when harvested.",
    "b": "Szedéskor omnigeódát ad.",
    "f": [
      [
        "Splice",
        "Geode Roots + Tinted"
      ],
      [
        "Effect",
        "Drops an Omni Geode when harvested"
      ],
      [
        "Method",
        "Seed Splicer"
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json + CropTraits.dll",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.composting",
    "m": "C",
    "c": "Traits",
    "n": "Composting",
    "h": "Komposztáló",
    "d": "Leaves fertilizer in its soil once it's gone.",
    "b": "Trágyát hagy maga után.",
    "f": [
      [
        "Pair",
        "Nurturing → Enriching"
      ],
      [
        "Effect",
        "Leaves ‹fertilizer› in its soil once it's harvested for the last time"
      ],
      [
        "Notes",
        "Only upgrades soil with no fertilizer or a weaker quality fertilizer. Other fertilizers like Speed-Gro are left alone. A crop that grows back leaves fertilizer after its final harvest."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.contagious",
    "m": "C",
    "c": "Traits",
    "n": "Contagious",
    "h": "Fertőző",
    "d": "Passes one of its traits to a neighbor of the same type.",
    "b": "Egy tulajdonságát átadja egy azonos fajú szomszédnak.",
    "f": [
      [
        "Pair",
        "Dominant → Pollinating"
      ],
      [
        "Effect",
        "Once ready to harvest, copies one of its traits (at tier I) onto an adjacent crop of the same type"
      ],
      [
        "Notes",
        "Covers all eight surrounding tiles. Passes on one trait per planting, waiting until a neighbor has room. Never passes on itself or combination traits. A growing neighbor shows the new trait once it's fully grown, like a mutation."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.wild",
    "m": "C",
    "c": "Traits",
    "n": "Wild",
    "h": "Vad",
    "d": "Chance to find forage with the harvest.",
    "b": "Néha vadon gyűjthető tárgy is jár a terméshez.",
    "f": [
      [
        "Pair",
        "Instructive → Untamed"
      ],
      [
        "Effect",
        "‹forageChance›% chance to find a piece of seasonal forage when harvested"
      ],
      [
        "Notes",
        "The forage matches the season where the crop grows. It's dropped on top of the normal harvest. ‹paceNote›"
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.refreshing",
    "m": "C",
    "c": "Traits",
    "n": "Refreshing",
    "h": "Frissítő",
    "d": "Restores a little energy when harvested.",
    "b": "Szedéskor kevés energiát ad.",
    "f": [
      [
        "Pair",
        "Exhausting → Second Wind"
      ],
      [
        "Effect",
        "Restores ‹energy› energy each time it's harvested"
      ],
      [
        "Notes",
        "Restores up to ‹maxStaminaShare›% of your maximum energy. Junimo harvests don't restore anything."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.exhausting",
    "m": "C",
    "c": "Traits",
    "n": "Exhausting",
    "h": "Fárasztó",
    "d": "Costs extra energy to harvest.",
    "b": "Több energiába kerül a szedése.",
    "f": [
      [
        "Pair",
        "Refreshing → Second Wind"
      ],
      [
        "Effect",
        "Costs ‹energy› energy each time it's harvested"
      ],
      [
        "Notes",
        "Never reduces your energy below zero. Junimo harvests cost nothing."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.hollow",
    "m": "C",
    "c": "Traits",
    "n": "Hollow",
    "h": "Üreges",
    "d": "Sometimes crumbles into fiber when harvested.",
    "b": "Szedéskor néha rostokra hullik.",
    "f": [
      [
        "Effect",
        "‹crumbleChance›% chance for the main harvest to crumble into Fiber"
      ],
      [
        "Notes",
        "Extra produce (from crops like blueberries or traits like Prolific) never crumble. Junimo harvests never crumble."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.fickle",
    "m": "C",
    "c": "Traits",
    "n": "Fickle",
    "h": "Változékony",
    "d": "Its quality follows your luck for the day.",
    "b": "Minősége a napi szerencsét követi.",
    "f": [
      [
        "Pair",
        "Gilded → Windfall"
      ],
      [
        "Effect",
        "Harvests rise one quality step on lucky days and drop one on unlucky days"
      ],
      [
        "Notes",
        "Uses the harvesting player's luck for the day. A neutral day leaves the quality alone. Quality never goes below normal or past the crop's own limits."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.windfall",
    "m": "C",
    "c": "Traits",
    "n": "Windfall",
    "h": "Szerencsehozam",
    "d": "Luckier days turn more of its harvest into coins.",
    "b": "Szerencsés napokon több termésből lesz pénz.",
    "f": [
      [
        "Splice",
        "Fickle + Gilded"
      ],
      [
        "Effect",
        "Has a ‹minChance›% to ‹maxChance›% chance to turn the main harvest into coins worth ‹valueMultiplier›x its sale price, higher on luckier days"
      ],
      [
        "Notes",
        "A neutral luck day gives ‹baseChance›%, above Gilded's usual ‹gildedChance›%. A crop that also has Gilded rolls Windfall first, then Gilded if that fails. Extra produce is never turned into coins and produce turned into coins don't count as shipped. Junimo harvests are never turned into coins."
      ],
      [
        "Method",
        "Seed Splicer"
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json + CropTraits.dll",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.depleting",
    "m": "C",
    "c": "Traits",
    "n": "Depleting",
    "h": "Kizsigerelő",
    "d": "Strips the fertilizer from its soil once it's gone.",
    "b": "Eltávolítja maga alól a trágyát.",
    "f": [
      [
        "Pair",
        "Greedy → Leeching"
      ],
      [
        "Effect",
        "Strips the fertilizer from its soil once it's harvested for the last time"
      ],
      [
        "Notes",
        "Removes every kind of fertilizer after harvesting. A crop that grows back keeps it until its final harvest."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.trailing",
    "m": "C",
    "c": "Traits",
    "n": "Trailing",
    "h": "Kúszó",
    "d": "Can be walked through despite its trellis.",
    "b": "A támrendszerén is át lehet sétálni.",
    "f": [
      [
        "Effect",
        "Can be walked through, even though it grows on a trellis"
      ],
      [
        "Notes",
        "Only appears on trellis crops like hops, grapes and green beans. Takes effect once the trait shows on the crop."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.climbing",
    "m": "C",
    "c": "Traits",
    "n": "Climbing",
    "h": "Kapaszkodó",
    "d": "Blocks the way like a trellis crop.",
    "b": "Támrendszerként elállja az utat.",
    "f": [
      [
        "Effect",
        "Blocks movement like a trellis crop once it's past its first growth stage"
      ],
      [
        "Notes",
        "Takes effect once the trait shows on the crop, so a hidden mutation only blocks the way once it's fully grown. Junimos can still get through."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.ripe",
    "m": "C",
    "c": "Traits",
    "n": "Ripe",
    "h": "Érett",
    "d": "Machines finish sooner with it.",
    "b": "Gyorsabb gépi feldolgozás.",
    "f": [
      [
        "Pair",
        "Vintage → Aged"
      ],
      [
        "Pair",
        "Stubborn → Cured"
      ],
      [
        "Effect",
        "Machines finish ‹timeReduction›% sooner when it's put in"
      ],
      [
        "Notes",
        "Rounded up to the next 10 minutes. Casks aren't affected."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.stubborn",
    "m": "C",
    "c": "Traits",
    "n": "Stubborn",
    "h": "Makacs",
    "d": "Machines take longer with it.",
    "b": "Lassabb gépi feldolgozás.",
    "f": [
      [
        "Pair",
        "Ripe → Cured"
      ],
      [
        "Effect",
        "Machines take ‹timeIncrease›% longer when it's put in"
      ],
      [
        "Notes",
        "Rounded up to the next 10 minutes. Casks aren't affected."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.recessive",
    "m": "C",
    "c": "Traits",
    "n": "Recessive",
    "h": "Recesszív",
    "d": "Its traits pass on less often when crossbred.",
    "b": "Ritkábban örökíti tovább a tulajdonságait.",
    "f": [
      [
        "Effect",
        "Its own traits are ‹inheritReduction›% less likely to carry over when crossbred"
      ],
      [
        "Notes",
        "Traits both parents share always carry over as normal. Only this parent's own traits are affected, Recessive included."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.barren",
    "m": "C",
    "c": "Traits",
    "n": "Barren",
    "h": "Meddő",
    "d": "The Seed Maker gets fewer seeds from it.",
    "b": "Kevesebb magot ad a Seed Makerben.",
    "f": [
      [
        "Pair",
        "Seedy → Measured"
      ],
      [
        "Effect",
        "‹fewerSeedChance›% chance for the Seed Maker to make one fewer seed"
      ],
      [
        "Notes",
        "The Seed Maker always makes at least one seed. Only applies when it makes the crop's own seeds."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.fading",
    "m": "C",
    "c": "Traits",
    "n": "Fading",
    "h": "Halványuló",
    "d": "Seeds made from it can lose some of their traits.",
    "b": "A magok elveszíthetnek tulajdonságokat.",
    "f": [
      [
        "Effect",
        "‹fadeChance›% chance that seeds made from it lose one tier of a random trait"
      ],
      [
        "Notes",
        "Only applies to the Seed Maker. A trait at tier I fades away entirely. Fading applies to itself as well."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.mimic",
    "m": "C",
    "c": "Traits",
    "n": "Mimic",
    "h": "Utánzó",
    "d": "Copies a trait from a different crop nearby.",
    "b": "Más faj közeli példányától másol tulajdonságot.",
    "f": [
      [
        "Pair",
        "Tinted → Chimera"
      ],
      [
        "Effect",
        "Once ready to harvest, copies one trait (at tier I) from an adjacent crop of a different type"
      ],
      [
        "Notes",
        "Covers all eight surrounding tiles. Copies one trait per planting, waiting until a neighbor has one it can take. Never copies itself or combination traits. Only copies traits its own crop could roll."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.sour",
    "m": "C",
    "c": "Traits",
    "n": "Sour",
    "h": "Savanyú",
    "d": "Slows you down for a while when eaten.",
    "b": "Elfogyasztva átmenetileg lassít.",
    "f": [
      [
        "Pair",
        "Sweet → Tangy"
      ],
      [
        "Effect",
        "Eating it gives ‹speedPenalty› Speed for ‹minutes› minutes"
      ],
      [
        "Notes",
        "Eating more refreshes the slowdown instead of stacking it. Only appears on crops with edible produce."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.mellow",
    "m": "C",
    "c": "Traits",
    "n": "Mellow",
    "h": "Nemesedő",
    "d": "Gets better the longer it's left ready.",
    "b": "Éretten állva javul.",
    "f": [
      [
        "Effect",
        "Harvest quality rises one step once it's left ready for ‹days› full days"
      ],
      [
        "Effect",
        "Harvest quality rises one step for every ‹days› full days it's left ready (up to ‹steps› steps)"
      ],
      [
        "Notes",
        "Steps go normal, silver, gold then iridium. Quality never goes past the crop's own limits."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.seasoned",
    "m": "C",
    "c": "Traits",
    "n": "Seasoned",
    "h": "Szezonvégi",
    "d": "Better quality when harvested late in the season.",
    "b": "Az évszak végén szedve jobb.",
    "f": [
      [
        "Pair",
        "Hardy → Enduring"
      ],
      [
        "Effect",
        "Harvests in the last week of the season have a ‹stepUpChance›% chance to rise one quality step"
      ],
      [
        "Notes",
        "The last week runs from day ‹lastWeekStartDay› to the end of the month, wherever the crop grows. Quality never goes past the crop's own limits."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.dewy",
    "m": "C",
    "c": "Traits",
    "n": "Dewy",
    "h": "Harmatos",
    "d": "Waters the soil around it each morning.",
    "b": "Reggelente öntözi a környékét.",
    "f": [
      [
        "Pair",
        "Thirsty → Wellspring"
      ],
      [
        "Effect",
        "Waters the soil on its four sides each morning"
      ],
      [
        "Effect",
        "Waters all eight soil tiles around it each morning"
      ],
      [
        "Notes",
        "Doesn't water its own soil, other Dewy crops or garden pots."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.prickly",
    "m": "C",
    "c": "Traits",
    "n": "Prickly",
    "h": "Szúrós",
    "d": "Hurts a little to pick.",
    "b": "Szedéskor kissé megsebez.",
    "f": [
      [
        "Effect",
        "Picking it costs ‹damage› health"
      ],
      [
        "Notes",
        "Never takes you below 1 health. Junimos don't mind the thorns."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.stunted",
    "m": "C",
    "c": "Traits",
    "n": "Stunted",
    "h": "Csökött",
    "d": "Can never become a giant crop.",
    "b": "Soha nem lehet óriás.",
    "f": [
      [
        "Pair",
        "Small → Dwarf"
      ],
      [
        "Effect",
        "Can never become a giant crop"
      ],
      [
        "Notes",
        "One Stunted crop anywhere in the grid is enough to stop the whole giant crop. Only appears on crops with a giant form."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.lucky",
    "m": "C",
    "c": "Traits",
    "n": "Lucky",
    "h": "Szerencsés",
    "d": "Eating it brings a little luck.",
    "b": "Fogyasztva szerencsét ad.",
    "f": [
      [
        "Pair",
        "Charming → Beloved"
      ],
      [
        "Effect",
        "Eating it gives +‹skillBonus› Luck for ‹hours› hours"
      ],
      [
        "Notes",
        "Eating more refreshes the buff instead of stacking it. Only appears on crops with edible produce."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.briny",
    "m": "C",
    "c": "Traits",
    "n": "Briny",
    "h": "Sós",
    "d": "Eating it makes you better at fishing for a while.",
    "b": "Átmenetileg javítja a horgászatot.",
    "f": [
      [
        "Effect",
        "Eating it gives +‹skillBonus› Fishing for ‹hours› hours"
      ],
      [
        "Notes",
        "Eating more refreshes the buff instead of stacking it. Only appears on crops with edible produce."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.earthy",
    "m": "C",
    "c": "Traits",
    "n": "Earthy",
    "h": "Földes",
    "d": "Eating it makes you better at mining for a while.",
    "b": "Átmenetileg javítja a bányászatot.",
    "f": [
      [
        "Effect",
        "Eating it gives +‹skillBonus› Mining for ‹hours› hours"
      ],
      [
        "Notes",
        "Eating more refreshes the buff instead of stacking it. Only appears on crops with edible produce."
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.fodder",
    "m": "C",
    "c": "Traits",
    "n": "Fodder",
    "h": "Takarmány",
    "d": "Chance to find hay with the harvest.",
    "b": "Szedéskor néha szénát is ad.",
    "f": [
      [
        "Effect",
        "‹hayChance›% chance to find Hay when harvested"
      ],
      [
        "Notes",
        "Dropped on top of the normal harvest. Junimos carry it to their hut. ‹paceNote›"
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.gelatinous",
    "m": "C",
    "c": "Traits",
    "n": "Gelatinous",
    "h": "Kocsonyás",
    "d": "Drops slime instead of spawning slimes.",
    "b": "Szörny helyett nyálkát ad.",
    "f": [
      [
        "Splice",
        "Slimy + Thorny"
      ],
      [
        "Effect",
        "Has a ‹dropChance›% chance each morning to drop a Slime once fully grown"
      ],
      [
        "Notes",
        "The thorns catch what would have spawned, so nothing hostile appears."
      ],
      [
        "Method",
        "Seed Splicer"
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json + CropTraits.dll",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.nesting",
    "m": "C",
    "c": "Traits",
    "n": "Nesting",
    "h": "Fészkelő",
    "d": "Drops bat wings instead of spawning bats.",
    "b": "Denevér helyett denevérszárnyat ad.",
    "f": [
      [
        "Splice",
        "Roosting + Thorny"
      ],
      [
        "Effect",
        "Has a ‹dropChance›% chance each morning to drop a Bat Wing once fully grown"
      ],
      [
        "Notes",
        "The thorns catch what would have spawned, so nothing hostile appears."
      ],
      [
        "Method",
        "Seed Splicer"
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json + CropTraits.dll",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.tangy",
    "m": "C",
    "c": "Traits",
    "n": "Tangy",
    "h": "Pikáns",
    "d": "Sells for more and gives a burst of speed when eaten.",
    "b": "Többet ér és elfogyasztva gyorsít.",
    "f": [
      [
        "Splice",
        "Sour + Sweet"
      ],
      [
        "Effect",
        "Sells for ‹priceBonus›% more, plus +‹speedBonus› Speed for ‹hours› hour when eaten"
      ],
      [
        "Notes",
        "Its price bonus carries into artisan goods made from it, though only the produce itself gives the speed boost. Eating more refreshes the buff instead of stacking it."
      ],
      [
        "Method",
        "Seed Splicer"
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json + CropTraits.dll",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.amphibious",
    "m": "C",
    "c": "Traits",
    "n": "Amphibious",
    "h": "Kétéltű",
    "d": "Grows faster outdoors, near water or not.",
    "b": "Kint víztől függetlenül gyorsabb.",
    "f": [
      [
        "Splice",
        "Waterside + Dryland"
      ],
      [
        "Effect",
        "Has a ‹boostChance›% chance to grow an extra day each night outdoors, near water or not"
      ],
      [
        "Notes",
        "Only applies outdoors. The extra day only counts on nights the crop grows (when it's watered)."
      ],
      [
        "Method",
        "Seed Splicer"
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json + CropTraits.dll",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.secondwind",
    "m": "C",
    "c": "Traits",
    "n": "Second Wind",
    "h": "Második lendület",
    "d": "Costs energy to pick, but restores a lot when you're tired.",
    "b": "Energiába kerül leszedni, de fáradtan sokat visszaad.",
    "f": [
      [
        "Splice",
        "Refreshing + Exhausting"
      ],
      [
        "Effect",
        "Costs ‹energyCost› energy to harvest, but restores ‹energyRestored› when you're below ‹lowEnergyShare›% energy"
      ],
      [
        "Notes",
        "Never takes your energy below zero or past your maximum. Junimo harvests do nothing."
      ],
      [
        "Method",
        "Seed Splicer"
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json + CropTraits.dll",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.leeching",
    "m": "C",
    "c": "Traits",
    "n": "Leeching",
    "h": "Pióca",
    "d": "Steals fertilizer from the soil around it.",
    "b": "Trágyát lop a környező földből.",
    "f": [
      [
        "Splice",
        "Depleting + Greedy"
      ],
      [
        "Effect",
        "Each night, takes the strongest quality fertilizer from the soil around it into its own"
      ],
      [
        "Notes",
        "Only Basic, Quality and Deluxe Fertilizer are taken and only when they are better. The soil it takes from is left barren. Nothing is taken if the crop already has fertilizer."
      ],
      [
        "Method",
        "Seed Splicer"
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json + CropTraits.dll",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.enriching",
    "m": "C",
    "c": "Traits",
    "n": "Enriching",
    "h": "Dúsító",
    "d": "Leaves fertilizer in and around its soil once it's gone.",
    "b": "Maga alatt és körül trágyát hagy.",
    "f": [
      [
        "Splice",
        "Composting + Nurturing"
      ],
      [
        "Effect",
        "Leaves ‹fertilizer› in its soil and every empty soil around it once it's harvested for the last time"
      ],
      [
        "Notes",
        "Only upgrades soil with no fertilizer or a weaker quality fertilizer. Soil with a crop growing in it is skipped."
      ],
      [
        "Method",
        "Seed Splicer"
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json + CropTraits.dll",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.tropical",
    "m": "C",
    "c": "Traits",
    "n": "Tropical",
    "h": "Trópusi",
    "d": "Grows faster in warm places and on dry days, with no penalty anywhere.",
    "b": "Melegben és száraz napokon gyorsabb, máshol nincs hátránya.",
    "f": [
      [
        "Splice",
        "Sheltered + Sun Loving"
      ],
      [
        "Effect",
        "Has a ‹boostChance›% chance to grow an extra day each night indoors or on Ginger Island, and after dry days everywhere else outdoors"
      ],
      [
        "Notes",
        "Rain outside Ginger Island only cancels the boost for that night, without Sheltered's outdoor penalty or Sun Loving's rain penalty. Stormy days are counted as rain. The extra day only counts on nights the crop grows (when it's watered)."
      ],
      [
        "Method",
        "Seed Splicer"
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json + CropTraits.dll",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.wellspring",
    "m": "C",
    "c": "Traits",
    "n": "Wellspring",
    "h": "Forrás",
    "d": "Waters itself and the soil around it each morning.",
    "b": "Reggel magát és környezetét is öntözi.",
    "f": [
      [
        "Splice",
        "Thirsty + Dewy"
      ],
      [
        "Effect",
        "Waters its own soil and all eight soil tiles around it each morning"
      ],
      [
        "Notes",
        "Garden pots around it aren't watered, though its own pot is."
      ],
      [
        "Method",
        "Seed Splicer"
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json + CropTraits.dll",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.stormborn",
    "m": "C",
    "c": "Traits",
    "n": "Stormborn",
    "h": "Viharszülött",
    "d": "Thrives in storms instead of being flattened by them.",
    "b": "Viharban különösen jól fejlődik.",
    "f": [
      [
        "Splice",
        "Tender + Conductive"
      ],
      [
        "Effect",
        "Grows an extra day after every stormy day and is never flattened by storms. Lightning makes it fully grown instead of killing it, like Conductive"
      ],
      [
        "Notes",
        "Only applies outdoors. Normal rainy days don't count and the extra day only counts on nights the crop grows (when it's watered). Storms on the farm can also strike it, like a Conductive crop."
      ],
      [
        "Method",
        "Seed Splicer"
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json + CropTraits.dll",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.eager",
    "m": "C",
    "c": "Traits",
    "n": "Eager",
    "h": "Buzgó",
    "d": "Plants copies of itself that start halfway grown.",
    "b": "Félig kifejlett másolatokat ültet.",
    "f": [
      [
        "Splice",
        "Self-Seeding + Swift"
      ],
      [
        "Effect",
        "Has a ‹spreadChance›% chance each night it's ready to harvest to plant a seedling in empty tilled soil around it, starting halfway grown"
      ],
      [
        "Notes",
        "Spreads at most once each time it's ready to harvest and only while in season, even alongside Self-Seeding. The seedling carries the same traits and skips its first mutation roll. Crops with Seedless never spread."
      ],
      [
        "Method",
        "Seed Splicer"
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json + CropTraits.dll",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.dwarf",
    "m": "C",
    "c": "Traits",
    "n": "Dwarf",
    "h": "Törpe",
    "d": "Small but quick to grow, and still sells at full price.",
    "b": "Apró, gyorsan nő és teljes áron eladható.",
    "f": [
      [
        "Splice",
        "Stunted + Small"
      ],
      [
        "Effect",
        "‹sizeReduction›% smaller with ‹speedBonus›% shorter growth time. Still sells at full price"
      ],
      [
        "Notes",
        "Can never become a giant crop. Growth time is rounded up to whole days, with each growth stage keeping at least one day."
      ],
      [
        "Method",
        "Seed Splicer"
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json + CropTraits.dll",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.enduring",
    "m": "C",
    "c": "Traits",
    "n": "Enduring",
    "h": "Kitartó",
    "d": "Outlasts its season and increases quality when harvested late.",
    "b": "Túléli az évszakát, későn szedve jobb.",
    "f": [
      [
        "Splice",
        "Seasoned + Hardy"
      ],
      [
        "Effect",
        "Keeps growing for ‹outOfSeasonNights› days after its season ends and increases quality when harvested outside the season."
      ],
      [
        "Notes",
        "Only matters outdoors, where crops die when their season ends. Hardy's extra days don't stack with these (uses whichever duration is longer). Quality never goes past the crop's own limits."
      ],
      [
        "Method",
        "Seed Splicer"
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json + CropTraits.dll",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.moonbloom",
    "m": "C",
    "c": "Traits",
    "n": "Moonbloom",
    "h": "Holdvirágzás",
    "d": "Glows at night and is at its best when picked then.",
    "b": "Éjjel világít, akkor érdemes leszedni.",
    "f": [
      [
        "Splice",
        "Nocturnal + Luminous"
      ],
      [
        "Effect",
        "Glows softly at night. Harvests from 6 PM onward always rise one quality step"
      ],
      [
        "Notes",
        "Unlike Nocturnal, daytime harvests lose nothing. Quality never goes past the crop's own limits."
      ],
      [
        "Method",
        "Seed Splicer"
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json + CropTraits.dll",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.clustered",
    "m": "C",
    "c": "Traits",
    "n": "Clustered",
    "h": "Fürtös",
    "d": "Smaller produce, but always one more.",
    "b": "Kisebb termés, de mindig eggyel több.",
    "f": [
      [
        "Splice",
        "Small + Prolific"
      ],
      [
        "Effect",
        "‹sizeReduction›% smaller and sells for ‹pricePenalty›% less, but every harvest gives ‹extraItems› extra"
      ],
      [
        "Notes",
        "The extra item keeps the same quality and traits."
      ],
      [
        "Method",
        "Seed Splicer"
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json + CropTraits.dll",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.untamed",
    "m": "C",
    "c": "Traits",
    "n": "Untamed",
    "h": "Zabolátlan",
    "d": "Brings forage and Foraging experience with its harvests.",
    "b": "Gyűjthető tárgyat és gyűjtögetési tapasztalatot ad.",
    "f": [
      [
        "Splice",
        "Instructive + Wild"
      ],
      [
        "Effect",
        "Harvests find a piece of seasonal forage, giving ‹experience› Foraging experience"
      ],
      [
        "Notes",
        "Always finds forage on crops that take ‹fullChanceDays› or more days per harvest. ‹paceNote› The forage matches the season where the crop grows. Junimo harvests still find forage, but no experience is given."
      ],
      [
        "Method",
        "Seed Splicer"
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json + CropTraits.dll",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.cured",
    "m": "C",
    "c": "Traits",
    "n": "Cured",
    "h": "Pácolt",
    "d": "Machines take longer with it, but its artisan goods sell for more.",
    "b": "Lassabb feldolgozás, értékesebb késztermék.",
    "f": [
      [
        "Splice",
        "Ripe + Stubborn"
      ],
      [
        "Effect",
        "Machines take ‹timeIncrease›% longer with it, but artisan goods made from it sell for ‹artisanPriceBonus›% more"
      ],
      [
        "Notes",
        "Machine times are rounded up to the next 10 minutes. Casks age by days, so their time isn't affected."
      ],
      [
        "Method",
        "Seed Splicer"
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json + CropTraits.dll",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.aged",
    "m": "C",
    "c": "Traits",
    "n": "Aged",
    "h": "Érlelt",
    "d": "Casks age goods made from it faster.",
    "b": "A belőle készült áru gyorsabban érik hordóban.",
    "f": [
      [
        "Splice",
        "Ripe + Vintage"
      ],
      [
        "Effect",
        "Casks age artisan goods made from it ‹agingBonus›% faster"
      ],
      [
        "Notes",
        "Carries into the artisan goods made from it, so only those goods age faster. It doesn't change their price."
      ],
      [
        "Method",
        "Seed Splicer"
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json + CropTraits.dll",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.measured",
    "m": "C",
    "c": "Traits",
    "n": "Measured",
    "h": "Kimért",
    "d": "The Seed Maker always makes the same number of seeds from it.",
    "b": "A Seed Maker mindig azonos mennyiségű magot készít.",
    "f": [
      [
        "Splice",
        "Seedy + Barren"
      ],
      [
        "Effect",
        "The Seed Maker always makes exactly ‹seedCount› seeds from it"
      ],
      [
        "Notes",
        "Replaces the game's roll and any extra or missing seeds from traits like Seedy and Barren. Only applies when the Seed Maker makes the crop's own seeds."
      ],
      [
        "Method",
        "Seed Splicer"
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json + CropTraits.dll",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.pollinating",
    "m": "C",
    "c": "Traits",
    "n": "Pollinating",
    "h": "Beporzó",
    "d": "Passes one of its traits to every neighbor of the same type.",
    "b": "Egy tulajdonságát minden azonos fajú szomszéd megkapja.",
    "f": [
      [
        "Splice",
        "Contagious + Dominant"
      ],
      [
        "Effect",
        "Once ready to harvest, copies one of its traits (at tier I) onto every adjacent crop of the same type with room"
      ],
      [
        "Notes",
        "Covers all eight surrounding tiles. Each neighbor gets its own random pick. Spreads once per planting, even alongside Contagious. Never passes on itself or combination traits."
      ],
      [
        "Method",
        "Seed Splicer"
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json + CropTraits.dll",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.chimera",
    "m": "C",
    "c": "Traits",
    "n": "Chimera",
    "h": "Kiméra",
    "d": "Copies a trait from a different crop nearby, keeping its strength.",
    "b": "Más faj tulajdonságát az erősséggel együtt másolja.",
    "f": [
      [
        "Splice",
        "Mimic + Tinted"
      ],
      [
        "Effect",
        "Shares the Tinted trait's color. Once ready to harvest, copies one trait at its own tier from an adjacent crop of a different type"
      ],
      [
        "Notes",
        "Covers all eight surrounding tiles. Copies once per planting, even alongside Mimic. Never copies combination traits. Only copies traits its own crop could roll."
      ],
      [
        "Method",
        "Seed Splicer"
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json + CropTraits.dll",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.beloved",
    "m": "C",
    "c": "Traits",
    "n": "Beloved",
    "h": "Közkedvelt",
    "d": "No villager can dislike it as a gift.",
    "b": "Ajándékként senki sem utasítja el.",
    "f": [
      [
        "Splice",
        "Charming + Lucky"
      ],
      [
        "Effect",
        "Villagers never dislike or hate it as a gift. It also gives ‹friendshipBonus›% more friendship"
      ],
      [
        "Notes",
        "A gift they'd dislike or hate is treated as neutral instead. Artisan goods made from it don't keep it."
      ],
      [
        "Method",
        "Seed Splicer"
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json + CropTraits.dll",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "trait.acquiredtaste",
    "m": "C",
    "c": "Traits",
    "n": "Acquired Taste",
    "h": "Megosztó",
    "d": "Villagers react more strongly to it, good or bad.",
    "b": "Erősebb pozitív és negatív ajándékreakciók.",
    "f": [
      [
        "Splice",
        "Charming + Pungent"
      ],
      [
        "Effect",
        "Every gift reaction is ‹reactionMultiplier›x as strong, good or bad"
      ],
      [
        "Notes",
        "Loved, liked and neutral gifts give ‹reactionMultiplier›x the friendship, while disliked and hated gifts lose ‹reactionMultiplier›x as much. Artisan goods made from it don't keep the bonus."
      ],
      [
        "Method",
        "Seed Splicer"
      ]
    ],
    "s": [],
    "p": "CropTraits/i18n/default.json + CropTraits.dll",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "guide.Field Notes",
    "m": "C",
    "c": "Guide",
    "n": "Field Notes",
    "h": "Terepnapló",
    "d": "Find your first mutation or reach Farming 3. Check the next morning’s mail from Demetrius. Open the notebook to track crops, traits and pairs. Settings → Show undiscovered traits reveals the catalogue.",
    "b": "Fedezd fel az első mutációt, vagy érd el a 3. gazdálkodási szintet. Másnap reggel keresd Demetrius levelét. A napló rögzíti a növényeket, tulajdonságokat és párokat. A Settings → Show undiscovered traits az ismeretleneket is megmutatja.",
    "f": [],
    "s": [],
    "p": "CropTraits/i18n/default.json · Nexus Mods #53759",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": false
  },
  {
    "k": "guide.Crop mutation",
    "m": "C",
    "c": "Guide",
    "n": "Crop mutation",
    "h": "Mutáció és felismerés",
    "d": "The first sprout can mutate. Mature mutants sparkle until picked. Press G to mark plants, hover to inspect and press G again to hide. Green badges mark seeds and produce. Red traits have drawbacks. Your journal shortcut is unassigned and monster traits are on.",
    "b": "Csírázáskor mutáció történhet. Az érett mutáns növény szedésig csillog. A G jelöli a növényeket, az egérrel föléjük állva látszanak a részletek. Újabb G elrejti a jeleket. A magot és a termést zöld jelvény, a hátrányokat piros szín jelzi. A naplónak nincs gyorsbillentyűje, a szörnyes tulajdonságok aktívak.",
    "f": [],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "guide.Mutagenic Fertilizer",
    "m": "C",
    "c": "Guide",
    "n": "Mutagenic Fertilizer",
    "h": "Mutagén trágya",
    "d": "Buy from Pierre once unlocked. Water the crop every day. Each watered night gives another mutation chance until the first success or maturity. An unwatered night gives no extra roll.",
    "b": "Feloldás után Pierre-nél vásárolhatod. Öntözz mindennap, mert minden megöntözött éjszaka új esélyt ad a mutációra az első sikerig vagy beérésig. Szárazon nincs plusz próbálkozás.",
    "f": [],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      16,
      16,
      16,
      16
    ]
  },
  {
    "k": "guide.Tiers and neighbours",
    "m": "C",
    "c": "Guide",
    "n": "Tiers and neighbours",
    "h": "Szintek és szomszédok",
    "d": "Plant the same species in a block. Nearby plants of that type influence mutations. Matching traits can gain a tier. Seeds and plants hold at most three traits. A new mutation may replace one, and must do so if all slots are full.",
    "b": "Ültess egy fajból tömböt. A szomszédos azonos fajú növények befolyásolják a mutációt, egyező tulajdonság esetén szintlépés is lehet. Egy növény vagy mag legfeljebb három tulajdonságot tarthat meg. A mutáció lecserélhet egyet, háromnál ez elkerülhetetlen.",
    "f": [],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "guide.Seed Maker",
    "m": "C",
    "c": "Guide",
    "n": "Seed Maker",
    "h": "Magkészítő",
    "d": "Craft at Farming 3. Feed it a harvested crop to preserve its traits in seeds. Seedless prevents processing and Fading can erase traits. Keep a backup batch before experimenting.",
    "b": "A 3. gazdálkodási szinttől készíthető. A betett termés tulajdonságait továbbviszi a magokba. A Seedless kizárja a feldolgozást, a Fading tulajdonságvesztést okozhat. Kísérletezés előtt tegyél félre tartalékot.",
    "f": [],
    "s": [],
    "p": "CropTraits/i18n/default.json · Nexus Mods #53759",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "guide.Seed Splicer",
    "m": "C",
    "c": "Guide",
    "n": "Seed Splicer",
    "h": "Magkeresztező",
    "d": "Craft at Farming 9. Put five of the same crop in each slot, from two strains. Choose Splice and return in a few hours. Each batch rolls independently. Better parent quality favours inheritance. Shared traits of equal rank can level up.",
    "b": "A 9. gazdálkodási szinttől készíthető. Ugyanannak a növénynek két változatából tegyél 5–5 termést a két helyre. Nyomd meg a Splice gombot, majd néhány óra múlva vedd ki a magokat. Az eredmény változó. A jobb szülői minőség segíti az öröklést, a közös, azonos szintű tulajdonság erősödhet.",
    "f": [],
    "s": [],
    "p": "CropTraits/i18n/default.json · Nexus Mods #53759",
    "i": [
      462,
      48,
      0,
      0,
      16,
      32
    ]
  },
  {
    "k": "guide.Dilution",
    "m": "C",
    "c": "Guide",
    "n": "Dilution",
    "h": "Hígítás",
    "d": "Splice a traited batch with five plain specimens of the same crop. One trait or the whole set may disappear. Both qualities matter. Resilient limits the loss to one trait.",
    "b": "Keresztezd a tulajdonságos adagot öt normál, azonos fajú terméssel. Egy tulajdonság vagy akár az összes elveszhet. Mindkét adag minősége számít. A Resilient egyre korlátozza a veszteséget.",
    "f": [],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  },
  {
    "k": "guide.Combination traits",
    "m": "C",
    "c": "Guide",
    "n": "Combination traits",
    "h": "Kombinált tulajdonságok",
    "d": "Each parent must supply one component. Try Mimic on one parent and Tinted on the other for a chance at Chimera. Both on one parent alone will not work. The result uses one slot instead of two. The original traits can later return and stack.",
    "b": "Mindkét szülőnek egy-egy összetevőt kell adnia. Ha az egyik Mimic, a másik Tinted, létrejöhet a Chimera. Egyetlen szülőn a két tulajdonság nem elég. Az eredmény csak egy helyet foglal. A két eredeti tulajdonság később újra megjelenhet, hatásuk összeadódhat.",
    "f": [],
    "s": [],
    "p": "CropTraits/i18n/default.json",
    "i": [
      462,
      48,
      32,
      0,
      16,
      16
    ],
    "rep": true
  }
]);
