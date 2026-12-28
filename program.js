// Episoden werden erst für die Ansicht zu Staffeln gruppiert.
const features = [
  ["lost-world",1925,"The Lost World","Historisch","Brontosaurus, Allosaurus, Triceratops"],
  ["kong33",1933,"King Kong","King Kong","King Kong, Tyrannosaurus"],
  ["son-kong",1933,"Son of Kong","King Kong","Kiko"],
  ["joe",1949,"Mighty Joe Young","Historisch","Mighty Joe Young"],
  ["beast",1953,"The Beast from 20,000 Fathoms","Historisch","Rhedosaurus"],
  ["them",1954,"Them!","Historisch","Riesenameisen"],
  ["treasures",1959,"The Three Treasures","Tōhō","Yamata no Orochi"],
  ["daimajin",1966,"Daimajin","Daimajin","Daimajin"],
  ["return-majin",1966,"Return of Daimajin","Daimajin","Daimajin"],
  ["wrath-majin",1966,"Wrath of Daimajin","Daimajin","Daimajin"],
  ["gappa",1967,"Gappa, the Triphibian Monster","International","Gappa"],
  ["yongary",1967,"Yongary, Monster from the Deep","International","Yongary"],
  ["amoeba",1970,"Space Amoeba","Tōhō","Gezora, Ganimes, Kamoebas"],
  ["daigoro",1972,"Daigoro vs. Goliath","Tōhō","Daigoro, Goliath"],
  ["kong76",1976,"King Kong","King Kong","King Kong"],
  ["peking",1977,"The Mighty Peking Man","International","Utam"],
  ["pulgasari",1985,"Pulgasari","International","Pulgasari"],
  ["kong86",1986,"King Kong Lives","King Kong","King Kong, Lady Kong, Baby Kong"],
  ["orochi",1994,"Orochi, the Eight-Headed Dragon","Tōhō","Yamata no Orochi, Kumasogami, Utsuno Ikusagami"],
  ["kong05",2005,"King Kong","King Kong","King Kong, Vastatosaurus rex"],
  ["host",2006,"The Host","International","Gwoemul"],
  ["cloverfield",2008,"Cloverfield","International","Clover"],
  ["rim",2013,"Pacific Rim","Pacific Rim","Knifehead, Otachi, Leatherback, Slattern, Gipsy Danger"],
  ["colossal",2016,"Colossal","International","Glorias Monster"],
  ["uprising",2018,"Pacific Rim: Uprising","Pacific Rim","Mega-Kaiju, Raijin, Hakuja, Shrikethorn, Gipsy Avenger"],
  ["rampage",2018,"Rampage","International","George, Lizzie, Ralph"],
  ["shin-ultra",2022,"Shin Ultraman","Ultra","Ultraman, Neronga, Gabora, Zetton, Mefilas"],
  ["troll",2022,"Troll","International","Troll"],
  ["rising",2024,"Ultraman: Rising","Ultra","Ultraman, Gigantron, Emi, Neronga"]
];
const shorts = [
  ["fest1",2020,"Godzilla Appears at Godzilla Fest","Godzilla"],
  ["fest2",2021,"Godzilla vs. Hedorah","Godzilla, Hedorah"],
  ["fest3",2022,"Fest Godzilla 3: Gigan Attacks","Godzilla, Gigan"],
  ["rex",2022,"Godzilla vs. Gigan Rex","Godzilla, Gigan Rex, Gigan Miles"],
  ["mega23",2023,"Godzilla vs. Megalon","Godzilla, Megalon"],
  ["fest4",2023,"Fest Godzilla 4: Operation Jet Jaguar","Godzilla, Jet Jaguar, King Ghidorah"],
  ["fest5",2024,"Fest Godzilla 5: All Monsters Showdown","Godzilla, Jet Jaguar, King Ghidorah"],
  ["shinjuku",2025,"Fest Godzilla II: Shinjuku Burning","Godzilla, Burning Godzilla"],
  ["tokyo26",2026,"Fest Godzilla II: Tokyo Vanishing","Godzilla"]
];
const shows = [
  ["zone",1973,"Zone Fighter","Godzilla","Zone Fighter, Godzilla, Gigan, King Ghidorah",[26]],
  ["ultra-q",1966,"Ultra Q","Ultra","Gomess, Litra, Garamon, Kanegon, Ragon, Peguila",[28]],
  ["ultraman",1966,"Ultraman","Ultra","Ultraman, Baltan, Red King, Gomora, Jirass, Zetton",[39]],
  ["hanna",1978,"Godzilla · Hanna-Barbera","Godzilla","Godzilla, Godzooky",[13,13]],
  ["gts",1998,"Godzilla: The Series","Godzilla","Godzilla, Zilla Junior, Cyber-Godzilla, King Cobra",[21,19]],
  ["singular",2021,"Godzilla Singular Point","Godzilla","Godzilla, Jet Jaguar, Rodan, Anguirus, Manda, Salunga",[13]],
  ["g-rebirth",2023,"Gamera Rebirth","Gamera","Gamera, Gyaos, Jiger, Zigra, Guiron, Viras, S-Gyaos",[6]],
  ["monarch",2023,"Monarch: Legacy of Monsters","MonsterVerse","Godzilla, King Kong, Ion Dragon, Frost Vark, Titan X",[10,10]],
  ["skull-tv",2023,"Skull Island","MonsterVerse","King Kong, Kraken, Dog",[8]],
  ["black",2021,"Pacific Rim: The Black","Pacific Rim","Copperhead, Apex, Atlas Destroyer",[7,7]],
  ["chibi",2023,"Chibi Godzilla Raids Again · Staffel 1","Godzilla","Chibi Godzilla, Chibi Mechagodzilla, Chibi Mothra, Chibi Ghidorah",[13]]
];
const episodeNames = {
  "zone": ["Destroy The Terror-Beast Missile!","Attack! Destro-King","Strike! Garoga's Underground Base","Invasion! Garoga's Grand Army","Part 1 Attack King Ghidorah!","Part 2 King Ghidorah's Counterattack!","Zone Fighter's Critical Moment","Defeat The Invader Of Fear!","Find The Secret Of The Red Spider!","Zone Fighter, Destroyed!","In a Hair's Breadth- The Roar Of Godzilla","The Terror-Beast Base- Invade The Earth","Hair-Raising! The Birthday Of Terror","Rampage! The Garoga Boys Attack Force","It's Sinking! Godzilla, Save Tokyo","Terrifying Attack! The Garoga Robot","Go! Fighter, Scramble","Command- Destroy The Japanese Islands","Order- Destroy The Earth With Comet K","Fierce Fight! Can You Hear Fighter's Song?","Invincible! Godzilla Rages","Counterattack! Defeat Super Jikiro","Secret of the Great Terror-Beast Bakugon","Defeat The Needle Shooting Terror-Beast Needlar","Carnage! Zone and Godzilla vs. the Allied Terror-Beasts","Pulverize! The Garoga Gamma-X Strategy"],
  "ultra-q": ["Defeat Gomess!","Goro and Goro","The Gift from Space","Mammoth Flower","Peguila Is Here!","Grow Up! Little Turtle","S.O.S. Mount Fuji","Terror of the Sweet Honey","Baron Spider","The Underground Super Express Goes West","Balloonga","I Saw a Bird","Garadama","Tokyo Ice Age","Kanegon's Cocoon","Garamon Strikes Back","The 1/8 Project","The Rainbow's Egg","Challenge from the Year 2020","The Primordial Amphibian Ragon","Space Directive M774","Metamorphosis","Fury of the South Sea","The Statue of Goga","The Devil Child","Blazing Glory","The Disappearance of Flight 206","Open Up!"],
  "ultraman": ["Ultra Operation No. 1","Shoot the Invader","Science Patrol, Move Out!","Five Seconds Before the Explosion","The Secret of the Miroganda","The Coast Guard Command","The Blue Stone of Baradhi","The Monster Anarchy Zone","Lightning Operation","The Mysterious Dinosaur Base","The Rascal from Outer Space","Cry of the Mummy","Oil S.O.S.","The Pearl Defense Directive","Terrifying Cosmic Rays","Science Patrol Into Space","Passport to Infinity","Brother from Another Planet","Demons Rise Again","Terror on Route 87","Breach the Wall of Smoke","Overthrow the Surface","My Home Is the Earth","The Undersea Science Center","The Mysterious Comet Tsuifon","The Monster Highness: Part 1","The Monster Highness: Part 2","Human Specimens 5 & 6","Challenge to the Underground","Phantom of the Snow Mountains","Who Goes There?","Endless Counterattack","The Forbidden Words","A Gift from the Sky","The Monster Graveyard","Don't Shoot! Arashi","A Little Hero","Spaceship Rescue Command","Farewell, Ultraman"],
  "hanna": ["The Fire Bird","The Earth Eater","Attack of the Stone Creature","The Megavolt Monster","The Seaweed Monster","The Energy Beast","The Colossus of Atlantis","The Horror of Forgotten Island","Island of Lost Ships","The Magnetic Terror","The Breeder Beast","The Sub-Zero Terror","The Time Dragons","Calico Clones","MicroGodzilla","Ghost Ship","The Beast of Storm Island","The City in the Clouds","The Cyborg Whale","Valley of the Giants","Moonlode","The Golden Guardians","The Macro-Beasts","Pacific Peril","Island of Doom","The Deadly Asteroid"],
  "gts": ["New Family: Part 1","New Family: Part 2","D.O.A.","Talkin' Trash","The Winter of Our Discontent","Cat and Mouse","What Dreams May Come","Leviathan","Hive","Bird of Paradise","DeadLoch","Monster Wars: Part 1","Monster Wars: Part 2","Monster Wars: Part 3","Competition","Freeze","Bug Out!","Web Site","An Early Frost","Juggernaut","Trust No One","Future Shock","Cash of the Titans","S.C.A.L.E.","Protector","Freak Show","End of the Line","What a Long, Strange Trip It's Been","Wedding Bells Blew","Metamorphosis","Area 51","The Twister","Shafted","Where Is Thy Sting?","Lizard Season","Vision","Underground Movement","Ring of Fire","The Ballad of Gens Du Marais","Tourist Trap"],
  "singular": ["Terzetto","Gamesome","Tigerish","Gadabout","Theorist","Enfatico","Omniarch","Graftage","Erumpent","Encipher","Relaunch","Explorer","Together"],
  "g-rebirth": ["Over Tokyo","Under Current","Run Silent, Run Deep","KILL","The Moon is a Harsh Mistress","Childhood's end"],
  "monarch": ["Aftermath","Departure","Secrets and Lies","Parallels and Interiors","The Way Out","Terrifying Miracles","Will the Real May Please Stand Up?","Birthright","Axis Mundi","Beyond Logic","Cause and Effect","Resonance","Secrets","Trespass","Furusato","Requiem","String Theory","Separate Ways","Ends of the Earth","Where We Belong"],
  "skull-tv": ["Maritime Pilot","The Last Blank Space on the Map","What's Up, Croc?","Breakfast Fit for a Kong","Doggone It","Terms of Endearment","You're Not a King, You're Just a Stupid Animal","You'll Never Catch a Monkey That Way"],
  "black": ["From the Shadows","Into the Black","Bogan","Up and Running","Escaping Bogan","Boneyard","Showdown","Boy","The Never Never","Divide","Sisters of the Kaiju","Mind, Body, Soul","The Twilight Run","Final Approach"],
  "chibi": ["Chibi Godzilla of Monster Island","The Scariest Three Headed God, Chibi Ghidorah","The Resplendent Maiden Chibi Mothra","Ruler of the Skies Chibi Rodan","Monster Study Session","The Roaring Dragon Chibi Anguirus","All Chibi Monsters Attack","The Sage of Grudges Chibi Hedorah","The Bewitching Rose Chibi Biollante","Chibi Godzilla's Second Form","An All Chibi Monster Chorus","The War at Low Tide","A Mighty Monster's Instinct"]
};
