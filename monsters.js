// Numbers from the Monstrous Manual; wildspace creatures from Adventures in Space. Natural attacks have no speed there, so it goes by size: small and medium 3, large 6, huge 9, gargantuan 12.
// name | hit dice | armor class | attack | damage (a/b = several attacks) | speed | morale | XP | THAC0
export const MONSTER_TEXT = `Aarakocra|1+2|7|Attack|1d3/1d3|3|11|65|19
Aboleth|8|4|Attack|1d6|9|13|5000|13
Androsphinx|12|-2|Attack|2d6/2d6|6|17|7000|9
Aratha|9|3|Attack|1d10|3|16|6000|11
Arcane|10|5|Attack|1d8|6|15|3000|11
Assassin Bug|1+1|5|Attack|1d4|3|6|120|20
Aurumvorax|12|0|Attack|2d4|3|20|9000|9
Baatezu, black abishai|4+1|5|Attack|1d4/1d4/1d4+1|6|9|21500|17
Baatezu, green abishai|5+2|3|Attack|1d4/1d4/1d4+1|6|9|23500|15
Baatezu, pit fiend|13|-5|Weapon|1d4/1d4/1d6/1d6/2d6/2d4|6|20|57500|7
Baatezu, red abishai|6+3|1|Attack|1d4/1d4/1d4+1|3|12|25500|13
Badger|1+2|4|Attack|1d2/1d2/1d3|3|9|35|19
Banderlog|4|6|Attack|1d4+1|3|9|120|15
Bandit|1|8|Short sword|1d6|3|9|15|20
Banshee|7|0|Attack|1d8|3|13|4000|13
Basilisk, dracolisk|7+3|3|Attack|1d6/1d6/3d4|9|15|3000|13
Basilisk, greater|10|2|Attack|1d6/1d6/2d8|6|16|7000|11
Basilisk, lesser|6+1|4|Attack|1d10|3|12|1400|15
Bat, azmyth|2|2|Attack|1/1d2|3|14|650|19
Bat, common|1/2|8|Attack|1|0|3|15|20
Bat, large|1/2|8|Attack|1d2|3|6|35|19
Bat, night hunter|2+2|6|Attack|1d4/1d2/1d2/1d6|3|11|175|19
Bat, sinister|4+4|3|Attack|1d4+1|6|16|2000|17
Bear, black|3+3|7|Attack|1d3/1d3/1d6|3|9|175|17
Bear, brown|5+5|6|Attack|1d6/1d6/1d8|6|9|420|15
Bear, cave|6+6|6|Attack|1d8/1d8/1d12|9|9|650|13
Bear, polar|8+8|6|Attack|1d10/1d10/2d6|9|9|1400|11
Beetle, Giant, bombardier|2+2|4|Attack|2d6|3|13|120|19
Beetle, Giant, boring|5|3|Attack|5d4|6|14|175|15
Beetle, Giant, fire|1+2|4|Attack|2d4|3|12|35|19
Beetle, Giant, rhinoceros|12|2|Attack|3d6/2d8|6|14|4000|9
Beetle, Giant, stag|7|3|Attack|4d4/1d10/1d10|6|13|975|13
Beetle, Giant, water|4|3|Attack|3d6|3|14|120|17
Behir|12|4|Attack|2d4/1d4+1|12|15|7000|9
Beholder|11|0|Bite|2d4|3|18|14000|9
Beholder, hive mother|20|0|Bite|5d4|6|18|24000|3
Bhaergala|4+4|6|Attack|1d6/1d6/1d8|3|14|650|15
Black Porcupine|2|6|Attack|1d3|3|3|15|20
Blink Dog|4|5|Attack|1d6|3|12|270|17
Blood Hawk|1+1|7|Attack|1d4/1d4/1d6|3|11|120|18
Bluebottle Fly|3|6|Attack|1d8|3|6|65|19
Bone golem|14|0|Attack|3d8|3|20|18000|7
Boobrie|9|5|Attack|1d6/2d8|3|12|2000|11
Broken One, common|3|7|Attack|1d6|3|6|175|17
Broken One, greater|5|5|Attack|1d8|3|12|650|15
Brown Porcupine|2|6|Attack|1d4|3|3|15|20
Brownie|1/2|3|Attack|1d2|0|12|175|20
Bugbear|3+1|5|Morning star|2d4|7|12|120|17
Bulette|9|-2|Attack|4d12/3d6/3d6|6|11|4000|11
Bullywug|1|6|Weapon|1d2/1d2/1d4+1|3|10|65|19
Carnivorous Ape|5|6|Attack|1d4/1d4/1d8|3|12|175|15
Carrion crawler|3+1|7|Bite|1d2|6|20|420|17
Caryatid column golem|5|5|Attack|2d4|3|20|420|15
Cat, Great, cheetah|3|5|Attack|1d2/1d2/1d8|3|9|175|17
Cat, Great, common lion|5+2|5|Attack|1d4/1d4/1d10|3|9|650|15
Cat, Great, giant lynx|2+2|6|Attack|1d2/1d2/1d2|3|9|175|19
Cat, Great, jaguar|4+1|6|Attack|1d3/1d3/1d8|6|9|420|17
Cat, Great, leopard|3+2|6|Attack|1d3/1d3/1d6|3|9|270|17
Cat, Great, mountain lion|3+1|6|Attack|1d3/1d3/1d6|3|9|270|17
Cat, Great, smilodon|7+2|6|Attack|1d4+1/1d4+1/2d6|6|9|1400|11
Cat, Great, spotted lion|6+2|5|Attack|1d4/1d4/1d12|6|9|975|15
Cat, Great, wild tiger|5+5|6|Attack|1d4+1/1d4+1/1d10|6|9|650|15
Cat, Small, domestic|1/2|6|Attack|1d2/1|0|9|7|20
Cat, Small, elven|3+6|4|Attack|1d2/1d2/1d3|0|14|650|17
Cat, Small, wild|1|5|Attack|1d2/1d2/1d2|0|9|35|19
Cave Fisher|3|4|Attack|2d4/2d4|3|12|175|17
Centaur|4|5|Weapon|1d6/1d6|6|14|175|17
Centipede, megalo-|3|5|Attack|1d3|3|9|175|17
Centipede, tunnel|9+3|4|Attack|2d4|12|12|1400|11
Chattur|1-1|7|Attack|1d4|3|9|15|20
Chimera|9|6|Attack|1d3/1d3/1d4/1d4/2d4/3d4|6|14|5000|11
Chimera, gorgimera|10|5|Attack|1d3/1d3/2d4/2d6/3d4|6|14|6000|11
Clay golem|11|7|Attack|3d10|6|20|5000|9
Cockatrice|5|6|Attack|1d3|3|12|650|15
Cockatrice, pyrolisk|6+2|6|Attack|1d4|3|12|1400|13
Condor|3+3|7|Attack|1d4+1|3|9|175|17
Cooshee|3+3|5|Attack|1d4/1d4/2d4|3|12|270|17
Couatl|9|5|Attack|1d3/2d4|6|14|6000|11
Cow Aspis|10|7|Attack|3d6|3|14|2000|11
Crabman|3|4|Attack|1d6/1d6|3|12|65|17
Criosphinx|10|0|Attack|2d4/2d4/3d6|6|16|5000|11
Crocodile|3|5|Attack|2d4/1d12|6|9|65|17
Crypt Thing|6|3|Attack|1d8|3|18|975|15
Dakon|1+1|5|Attack|1d10/1d10|3|16|65|20
Death Dog|2+1|7|Attack|1d10/1d10|3|12|120|19
Death Knight|9|0|Weapon|1d8|3|17|6000|11
Debbi|1+1|7|Attack|1d4|3|6|65|19
Deepspawn|14|6|Weapon|3d4/1d4+1|9|16|12000|7
Dinosaur, ankylosaurus|9|0|Attack|3d6|9|13|1400|11
Dinosaur, deinonychus|4+1|4|Attack|1d3/1d3/2d4|6|11|270|17
Dinosaur, elasmosaurus|15|7|Attack|4d6|12|12|6000|5
Dinosaur, lambeosaurus|12|6|Attack|2d6|9|11|2000|9
Dinosaur, pteranodon|3+3|7|Attack|2d4|6|9|175|17
Dinosaur, stegosaurus|18|5|Attack|5d4|9|13|9000|5
Dinosaur, triceratops|16|2|Attack|1d8/1d12/1d12|9|13|8000|5
Dinosaur, tyrannosaurus|18|5|Attack|1d6/1d6/5d8|12|12|12000|5
Dire wolf|4+4|6|Bite|2d4|6|10|175|15
Displacer Beast|6|4|Attack|2d4/2d4|6|14|975|15
Dog, Moon|9+3|0|Attack|3d4|3|18|9000|11
Doll golem|10|4|Attack|3d6|0|20|6000|11
Dolphin|2+2|5|Attack|2d4|3|11|120|19
Doppleganger|4|5|Attack|1d12|3|13|420|17
Dracon|6|5|Claws|1d4/1d4|6|10|270|15
Dragonfish|2|4|Attack|1d6|3|5|270|19
Dragonne|9|6|Attack|1d8/1d8/3d6|3|15|2000|11
Drone Aspis|6|3|Weapon|1d4|3|14|650|15
Dryad|2|9|Attack|1d4|3|12|975|19
Dwarf, Derro/Duergar, derro|3|5|Weapon|1d8|3|12|975|17
Dwarf, Derro/Duergar, duergar|1+2|4|Weapon|1d8|3|13|420|19
Dwarf, hill|1|4|Attack|1d8|3|14|175|20
Dwarf, mountain|1+1|4|Attack|1d8|3|14|270|19
Eblis|4+4|3|Attack|1d4|3|16|650|15
Electric Eel|2|9|Attack|1d3|3|7|65|16
Elemental, Air Kin, aerial servant|16|3|Attack|8d4|6|14|9000|5
Elemental, Composite, skriaxit|16+16|-5|Attack|2d10/2d10|6|18|16|5
Elemental, Fire Kin, fire snake|2|6|Attack|1d4|3|11|120|19
Elemental, Fire Kin, salamander|7+7|5|Attack|2d6/1d6|3|13|2000|13
Elephant (African)|11|6|Attack|2d8/2d8/2d6/2d6/2d6|6|7|4000|9
Elephant, mammoth|13|5|Attack|3d6/3d6/2d8/2d6/2d6|6|7|6000|7
Elephant, mastodon|12|6|Attack|2d8/2d8/2d6/2d6/2d6|6|7|5000|9
Elephant, oliphant|8+4|4|Attack|3d4/3d4/3d4/3d4|6|8|8|8
Elf|1+1|5|Attack|1d10|3|13|420|19
Elf, Aquatic|1+1|6|Attack|1d8|3|13|420|19
Elf, Drow, drider|6+6|3|Weapon|1d4|6|14|3000|13
Elf, Drow, drow|2|4|Weapon|1d8|3|14|975|19
Elmarin, large|9|4|Burn|1d8|3|3|975|11
Elmarin, medium|7|4|Burn|1d8|3|3|420|13
Elmarin, small|5|4|Burn|1d8|3|3|175|15
Emre|3|7|Attack|1d4|3|7|120|17
Ephemeral|5|2|Touch|1d4|3|9|975|15
Ettercap|5|6|Attack|1d3/1d3/1d8|3|13|650|15
Eyewing|3|4|Attack|1d6/1d6/1d4|6|12|650|17
Falcon|1-1|5|Attack|1/1/1|3|6|65|20
Female Tako|6|2|Weapon|1d3/2d4|6|12|650|15
Feyr|4|2|Attack|1d4|3|18|975|17
Firedrake|4|5|Attack|2d4|3|9|420|17
Firefriend|1+4|4|Attack|1d2|3|6|35|20
Flesh golem|9|9|Attack|2d8/2d8|6|20|2000|11
Frog, killer|1+4|8|Attack|1d2/1d2/1d4+1|3|6|35|18
Frog, poisonous|1|8|Attack|1|0|6|65|19
Gargoyle|4+4|5|Claws, bite, horn|1d3/1d3/1d6/1d4|3|11|420|15
Gargoyle golem|15|0|Attack|3d6/3d6|3|20|14000|5
Gargoyle, margoyle|6|2|Attack|1d6/1d6/2d4/2d4|3|13|975|15
Gelatinous cube|4|8|Touch|2d4|6|10|650|17
Genie, dao|8+3|3|Attack|3d6|6|16|5000|11
Genie, djinni|7+3|4|Attack|2d8|6|14|5000|13
Genie, efreeti|10|2|Attack|3d8|6|16|8000|11
Genie, jann|6+2|2|Weapon|1d8|3|15|3000|15
Genie, marid|13|0|Attack|4d8|9|16|16000|7
Ghost|10|0|Attack|10d4|3|20|7000|11
Ghoul|2|6|Claws and bite|1d3/1d3/1d6|3|12|175|19
Ghoul, ghast|4|4|Attack|1d4/1d4/1d8|3|14|650|17
Ghoul, lacedon|2|6|Attack|1d3/1d3/1d6|3|12|175|19
Giant Ant|2|3|Attack|1d6|3|9|35|16
Giant Ant Lion|8|2|Attack|5d4|3|8|1400|12
Giant Bloodworm|6|4|Attack|1d8|9|18|420|15
Giant crab|3|3|Attack|2d4/2d4|6|13|65|17
Giant crayfish|4+4|4|Attack|2d6/2d6|6|13|175|15
Giant Crocodile|7|4|Attack|3d6/2d10|9|11|1400|13
Giant Dragonfly|7|3|Attack|3d4|3|12|1400|13
Giant Eagle|4|7|Attack|1d6/1d6/2d6|3|13|420|15
Giant Eel|5|6|Attack|3d6|3|8|175|15
Giant Gar|8|3|Attack|5d4|3|10|2000|12
Giant Hornet|5|2|Attack|1d4|3|9|650|15
Giant Owl|4|6|Attack|2d4/2d4/1d4+1|3|12|270|17
Giant Pike|4|5|Attack|4d4|3|8|175|15
Giant Piranha|2+2|7|Attack|1d6|3|10|65|16
Giant rat|1/2|7|Bite|1d3|3|6|15|20
Giant Raven|3+2|4|Attack|3d2|3|14|175|17
Giant spider|4+4|4|Bite|1d8|6|13|650|15
Giant Toad|2+4|6|Attack|2d4|3|7|120|17
Giant Vulture|2+2|7|Attack|1d4|3|9|120|19
Giant Wasp|4|4|Attack|2d4/1d4|3|9|420|17
Giant, Cloud|16+4|0|Weapon|6d4+11|9|18|10000|5
Giant, Cyclops, cyclops|13|2|Attack|6d6|9|16|4000|7
Giant, Cyclops, cyclopskin|5|3|Weapon|1d8|6|13|270|15
Giant, Desert|13|1|Weapon|1d10|9|14|5000|7
Giant, Ettin|10|3|Weapon|1d8|9|14|3000|10
Giant, Fire|15+3|-1|Weapon|2d10+10|9|16|8000|5
Giant, Fog|14|1|Weapon|1d10|9|14|5000|7
Giant, Fomorian|13+3|3|Weapon|1d8|9|14|6000|9
Giant, Frost|14+2|0|Weapon|2d8+9|9|14|7000|7
Giant, Mountain|15+3|4|Weapon|1d8|9|16|7000|5
Giant, Reef|18|0|Weapon|1d10|9|17|13000|5
Giant, Stone|14+2|0|Weapon|2d6+8|9|16|7000|7
Giant, Storm|19+4|-6|Weapon|3d10+12|12|18|14000|3
Gibberling|1|10|Attack|1d8|3|5|35|20
Giff|4|6|Weapon|1d6+7|6|14|420|17
Gith|3|8|Weapon|1d8|3|12|175|17
Glass golem|9|4|Attack|2d12|3|20|5000|11
Gloomwing, moth|5+1|1|Attack|1d3/1d3/1d8|3|9|1400|15
Gloomwing, tenebrous worm|10|1|Attack|2d8|3|13|5000|11
Gnoll|2|5|Weapon|2d4|7|11|35|19
Gnoll, flind|2+3|5|Attack|1d6|3|12|120|17
Gnome (Rock)|1|6|Weapon|1d8|3|12|65|19
Gnome, forest|2|10|Weapon|1d8|3|14|120|18
Gnome, svirfneblin|3+6|2|Weapon|1d8|3|13|420|17
Gnome, tinker|1|10|Weapon|1d8|3|8|65|19
Goat|1+2|7|Attack|1d3|3|9|35|19
Goblin|1-1|6|Short sword|1d6|3|10|15|20
Gorgon|8|2|Attack|2d6|6|9|1400|13
Gorilla|4+1|6|Attack|1d3/1d3/1d6|3|9|175|17
Great Feyr|16|-2|Attack|2d6/2d6/2d6/2d6|3|18|13000|5
Grell, philosopher|7|5|Weapon|1d4/1d6|3|16|5000|13
Grell, worker|5|5|Weapon|1d4/1d6|3|14|2000|15
Gremlin|4|4|Attack|1d4|0|6|650|17
Gremlin, fremlin|3+6|6|Attack|1d4|0|6|270|17
Gremlin, galltrit|1/2|2|Attack|1d2|0|9|65|20
Gremlin, Jermlaine|1/2|7|Attack|1d2|0|12|15|20
Gremlin, mite|1-1|8|Attack|1d3|0|9|35|20
Griffon|7|3|Attack|1d4/1d4/2d8|6|12|650|13
Grimlock|2|5|Weapon|1d6|3|11|35|19
Grippli|1+1|9|Attack|1d4|3|9|65|19
Gynosphinx|8|-1|Attack|2d4/2d4|6|17|3000|13
Hag, annis|7+7|0|Attack|1d8+8/1d8+8/3d3|6|15|4000|13
Hag, green|9|-2|Attack|1d2+6/1d2+6|3|17|4000|11
Hag, sea|3|7|Attack|1d4+6|3|11|1400|17
Half-Ogre|2+6|5|Attack|2d4|6|12|270|17
Halfling, hairfoot|1/2|7|Attack|1d6|3|12|35|20
Halfling, stout|1/2|6|Attack|1d6|3|12|35|20
Halfling, tallfellow|1/2|6|Attack|1d6|3|12|35|20
Harpy|7|7|Weapon|1d3/1d3/1d6|3|14|975|13
Heucuva|2|3|Attack|1d6|3|11|270|19
Hieracosphinx|9|1|Attack|2d4/2d4/1d10|6|13|1400|11
Hill giant|12+1|3|Club|2d6+7|6|14|3000|9
Hippocampus|4|5|Attack|1d4|9|12|120|17
Hippogriff|3+3|5|Attack|1d6/1d6/1d10|6|9|175|17
Hobgoblin|1+1|5|Long sword|1d8|5|12|35|19
Homonculous|2|6|Attack|1d3|0|14|270|19
Hook Horror|5|3|Attack|1d8/1d8/2d6|6|12|175|15
Horax|4|3|Attack|2d8|3|10|270|17
Horsefly Fly|6|5|Attack|2d8|3|6|270|17
Horses, draft|3|7|Attack|1d3|6|6|65|17
Horses, heavy|4+4|7|Attack|1d8/1d8/1d3|6|6|120|17
Horses, light|2+2|7|Attack|1d4/1d4|6|6|35|19
Horses, medium|3+3|7|Attack|1d6/1d6/1d3|6|6|65|19
Horses, mule|3|7|Attack|1d2/1d6|3|6|65|17
Horses, pony|1+1|7|Attack|1d2|3|6|35|19
Horses, riding|3|7|Attack|1d2/1d2|6|6|65|17
Horses, wild|2|7|Attack|1d3|6|6|35|19
Hsing-sing|2+1|6|Attack|1d6|3|9|65|19
Huge Raven|1-1|6|Attack|1d2|3|12|35|20
Hyena|3|7|Attack|2d4|3|6|65|17
Ice Toad|5|4|Attack|3d4|6|12|270|15
Imp|2+2|2|Attack|1d4|0|9|1400|19
Imp, Mephit, fire|3+1|5|Attack|1d3/1d3|3|9|420|17
Imp, Mephit, ice|3|5|Attack|1d2/1d2|3|9|420|17
Imp, Mephit, lava|3|6|Attack|1/1|3|9|420|17
Imp, Mephit, mist|3+2|7|Attack|1/1|3|9|420|17
Imp, Mephit, smoke|3|4|Attack|1d2/1d2|3|9|420|17
Imp, Mephit, steam|3+3|7|Attack|1d4+1/1d4+1|3|9|420|17
Imp, quasit|3|2|Attack|1d2/1d2/1d4|0|9|2000|17
Intellect Devourer, adult|6+6|4|Attack|1d4/1d4/1d4/1d4|0|18|6000|13
Intellect Devourer, larva|3+3|5|Attack|1d4+1|0|6|650|17
Invisible Stalker|8|3|Attack|4d4|6|14|3000|13
Iron golem|18|3|Attack|4d10|6|20|13000|3
Jackal|2|7|Attack|1d2|3|3|7|20
Jackalwere|4|4|Attack|2d4|3|12|270|17
Ki-rin|12|-5|Attack|2d4/2d4/3d6|9|18|11000|9
Kindori (space whale)|20|5|Tail|3d10|12|13|11000|3
Kingfisher|1|5|Attack|1d4|3|7|35|19
Kobold|1/2|7|Weapon|1d6|6|9|7|20
Krajen|12|3|Tentacles|3d6/1d3/1d3/1d3/1d3/1d3/1d3/1d3/1d3/1d3/1d3/1d3/1d3|12|13|8000|9
Krajen, young|1/2|9|Tentacle|1d3|3|7|35|20
Kuo-Toa|2|4|Weapon|1d4+1|3|13|175|19
Lamia|9|3|Attack|1d4|3|14|3000|11
Lamia Noble|10+1|3|Attack|1d6|3|14|4000|11
Lammasu, greater|12+7|3|Attack|2d6/2d6|6|16|8000|7
Lammasu, lesser|7+7|6|Attack|1d6/1d6|6|14|4000|13
Lamprey|1+2|7|Attack|1d2|3|7|65|18
Large Hawk|1|6|Attack|1d2/1d2/1|3|9|65|19
Larva Dragonfly|6+1|3|Attack|3d6|3|12|650|15
Leech, throat|1/2|10|Attack|1d3|0|6|35|20
Leucrotta|6+1|4|Attack|3d6|6|14|975|15
Lich|11|0|Attack|1d10|3|18|8000|9
Lizard man|2+1|5|Claws and bite|1d2/1d2/1d6|3|14|65|19
Lizard Man, lizard king|8|3|Attack|5d4|6|16|975|13
Lizard, fire|10|3|Attack|1d8/1d8/2d8|12|12|3000|11
Lizard, giant|3+1|5|Attack|1d8|9|9|175|17
Lizard, minotaur|8|5|Attack|2d6/2d6/3d6|12|9|975|13
Lizard, subterranean|6|5|Attack|2d6|9|9|650|15
Locathah|2|6|Weapon|1d8|3|9|35|19
Losel|2|7|Attack|1d3/1d3/1d4|3|6|120|19
Lurker|10|6|Attack|1d6|9|11|2000|11
Lycanthrope, Seawolf, greater|9+2|5|Weapon|3d4|6|14|1400|11
Lycanthrope, Seawolf, lesser|2+2|6|Attack|2d4|3|12|120|19
Lycanthrope, Werebat|4+2|5|Attack|1d4/1d4|3|12|420|17
Lycanthrope, Werebear|7+3|2|Attack|1d3/1d3/2d4|6|14|1400|13
Lycanthrope, Wereboar|5+2|4|Weapon|2d6|3|13|650|15
Lycanthrope, Werefox|8+1|2|Weapon|1d2|3|13|2000|13
Lycanthrope, Wererat|3+1|6|Weapon|1d8|3|12|270|17
Lycanthrope, Wereraven|4+2|6|Attack|2d6|3|14|420|17
Lycanthrope, Weretiger|6+2|3|Attack|1d4/1d4/1d12|3|14|975|15
Lycanthrope, Werewolf|4+3|5|Attack|2d4|3|12|420|15
Male Tako|4|3|Weapon|1d2/3d2|3|12|270|17
Mammal, Herd, antelope|2|7|Attack|1d4|3|3|35|19
Mammal, Herd, buffalo|5|7|Attack|1d8/1d8|6|10|175|15
Mammal, Herd, camel|3|7|Attack|1d4|6|3|65|17
Mammal, Herd, sheep|2|7|Attack|1d4|3|3|35|19
Manticore|6+3|4|Attack|1d3/1d3/1d8|9|14|975|13
Medusa, Maedar, maedar|6|5|Attack|2d4/2d4|3|14|975|15
Mind flayer|8+4|5|Tentacles|2/2/2/2|3|15|9000|11
Minotaur|6+3|6|Head butt, bite|2d4/2d4|6|13|1400|13
Mist, Crimson Death|13|0|Attack|3d10|3|16|9000|7
Morkoth|7|3|Attack|1d10|3|14|1400|13
Muckdweller|1/2|6|Attack|1d2|0|10|15|20
Mummy|6+3|3|Attack|1d12|3|15|3000|13
Mustard jelly|7+14|4|Attack|5d4|6|14|4000|13
Naga, Dark|9|6|Attack|1d4/2d4|6|15|4000|11
Necrophidius golem|2|2|Attack|1d8|6|20|270|19
Neogi|5|3|Claws and bite|1d3/1d3/1d6|3|12|650|15
Octopus, Giant|8|7|Attack|1d4/2d6|6|13|2000|13
Ogre|4+1|5|Club|1d6+6|6|12|270|17
Ogre Mage|5+2|4|Attack|1d12|6|14|650|15
Ogre, Half-, ogrillon|2+4|6|Attack|1d6+1/1d6+1|3|10|175|17
Ogre, merrow|4+4|4|Weapon|1d6/1d6/2d4|6|12|420|15
Orc|1|6|Axe|1d8|5|12|15|19
Orc, orog|3|4|Attack|1d10|3|14|65|17
Owl|1|5|Attack|1d2/1d2/1|3|6|65|19
Owlbear|5+2|5|Claws and bite|1d6/1d6/2d6|6|12|420|15
Pegasus|4|6|Attack|1d8/1d8/1d3|6|11|175|17
Pernicon|1/2|3|Attack|1d10|3|4|15|20
Peryton|4|7|Attack|4d4|3|16|270|17
Piranha|1/2|8|Attack|1d2|3|6|7|20
Pirate|1|8|Cutlass|1d8|5|9|15|20
Plant, Intelligent, sundew, giant|8|7|Attack|1d3|3|11|2000|13
Plant, Intelligent, thorny|4|3|Attack|1d4+1|3|12|175|17
Poisonous Toad|2|7|Attack|1d4+1|3|7|175|19
Pudding, Deadly, black|10|6|Attack|3d8|3|20|2000|11
Pudding, Deadly, brown|11|5|Attack|5d4|3|20|2000|9
Pudding, Deadly, dun|8+1|7|Attack|4d6|3|20|1400|13
Pudding, Deadly, white|9|8|Attack|7d4|3|20|1400|11
Pungi Ray|4|7|Attack|1d4|3|5|975|17
Purple Worm|15|6|Attack|2d12/2d10|12|12|13000|5
Quaggoth|2+2|6|Weapon|1d4/1d4|6|16|175|19
Quipper|1/2|8|Attack|1d2|3|6|7|20
Rakshasa|7|-4|Attack|1d3/1d3/1d4+1|3|16|3000|13
Raven|1/2|7|Attack|1|3|9|15|20
Revenant|8|10|Attack|2d8|3|11|3000|13
Roc|18|4|Attack|3d6/3d6|12|11|10000|5
Rothé|2|7|Attack|1d3/1d3/1d8|3|14|35|19
Sahuagin|2+2|5|Weapon|1d2/1d2/1d4/1d4/1d4|3|12|175|19
Satyr|5|5|Weapon|2d4|3|13|975|15
Satyr, korred|6+1|5|Weapon|3d2|3|14|1400|15
Scavver, brown|4|5|Bite|1d4|6|7|420|17
Scavver, gray|3|7|Bite|1d3|3|5|65|17
Scavver, night|6|3|Bite|1d10|9|9|975|15
Scavver, void|10|1|Bite|2d10|9|13|3000|11
Scorpion, giant|5+5|3|Attack|1d10/1d10/1d4|3|11|650|15
Scorpion, huge|4+4|4|Attack|1d8/1d8/1d3|3|10|420|15
Scorpion, large|2+2|5|Attack|1d4/1d4/1|3|8|175|19
Sea Lion|6|5|Attack|1d6/1d6/2d6|6|12|420|15
Sea Sprite|1|6|Weapon|1d8|0|14|270|19
Selkie|3+3|5|Weapon|1d6|3|12|175|17
Shedu, greater|14+14|2|Attack|3d6/3d6|6|20|15000|5
Shedu, lesser|9+9|4|Attack|1d6/1d6|6|16|8000|11
Skeleton|1|7|Rusty sword|1d6|5|20|65|19
Skeleton, animal|1-1|8|Attack|1d4|3|20|65|20
Skeleton, Giant|4+4|4|Attack|1d12|6|20|975|15
Skeleton, Warrior|9+2|2|Weapon|1d8|3|15|4000|11
Slaad, blue|8+4|2|Attack|2d6/2d6/2d8|6|12|16500|13
Slaad, red|7+3|4|Attack|1d4/1d4/2d8|6|9|7500|13
Slug, Giant|12|8|Attack|1d12|9|12|5000|9
Snake, Winged|4+4|5|Attack|1d4|6|9|1400|15
Spectator|4+4|4|Attack|1d4+1|3|14|4000|15
Spectre|7+3|2|Attack|1d8|3|15|3000|13
Spider, hairy|1-1|8|Attack|1|0|10|65|20
Spider, huge|2+2|6|Attack|1d6|3|8|270|19
Spider, large|1+1|8|Attack|1|3|7|175|19
Spider, phase|5+5|7|Attack|1d6|9|15|1400|15
Spider, sword|5+5|3|Attack|2d4/2d6|9|13|2000|15
Sprite|1|6|Weapon|1d8|3|12|270|19
Sprite, atomie|1/2|4|Weapon|1d8|0|12|270|18
Sprite, grig|1/2+1|2|Weapon|1d8|0|12|270|20
Sprite, nixie|1/2|7|Weapon|1d8|3|9|270|20
Sprite, pixie|1/2|5|Weapon|1d8|3|11|650|20
Squid, Giant|12|7|Attack|1d6/5d4|12|13|5000|9
Stench Kow|3+3|2|Attack|2d4|3|9|175|17
Sting Ray|1|7|Attack|1d3|3|5|120|20
Stirge|1+1|8|Bite|1d3|3|8|175|17
Stone golem|14|5|Attack|3d8|6|20|8000|7
Stone guardian golem|4+4|2|Attack|1d8+1/1d8+1|3|20|420|15
Su-Monster|5+5|6|Attack|1d4/1d4/1d4/1d4/2d4|3|9|650|15
Swan|1+2|7|Attack|1/1/1d2|3|6|65|18
Tabaxi|2|6|Weapon|1d3/1d3/1d3|3|12|420|19
Tabaxi Lord|8|3|Attack|1d4/1d4/1d10|6|9|5000|13
Taer|3+6|4|Attack|1d6/1d4/1d4|3|12|270|17
Talking Owl|2+2|3|Attack|1d4/1d4/1d2|3|15|975|19
Tanar'ri, balor|13|-8|Weapon|1d8|6|18|46000|7
Tanar'ri, marilith|12|-9|Weapon|4d6|6|18|45000|9
Tasloi|1|5|Weapon|1d3/1d3|3|10|35|19
Thri-Kreen|6+3|5|Weapon|1d4/1d4+1|6|18|1400|13
Triton|3|5|Weapon|1d8|3|13|270|17
Troglodyte|2|5|Weapon|1d2/1d2/1d4+1|3|11|120|19
Troll|6+6|4|Claws and bite|1d4+4/1d4+4/1d8+4|6|14|1400|13
Umber hulk|8+8|2|Claws and bite|3d4/3d4/1d10|6|13|4000|11
Umber Hulk, vodyanoi|8|2|Attack|3d4/3d4/1d10|6|13|2000|13
Unicorn|4+4|2|Attack|1d6/1d6/1d12|6|14|650|15
Urchin, black|1+1|4|Attack|1d4|3|11|65|19
Urchin, green|2+1|3|Attack|1d6+1|3|11|120|19
Urchin, land|3+3|3|Attack|1d2|3|11|420|17
Urchin, red|3+1|2|Attack|1d4+1|3|11|420|17
Urchin, silver|5+3|0|Attack|1d4+1|3|11|975|15
Urchin, yellow|4+2|1|Attack|1d6|3|11|650|17
Vulture|1+1|6|Attack|1d2|3|6|65|19
War Dog|2+2|6|Attack|2d4|3|9|65|19
Wari|3|6|Attack|1d2/1d4|3|7|65|17
Warthog|3|7|Attack|2d4/1d8|3|9|120|17
Weed Eel|1-1|8|Attack|1|3|6|120|20
Wemic|5+8|6|Weapon|1d4/1d4|6|12|270|15
Whale, killer|9|4|Attack|5d4|9|14|9|9
Wight|4+3|5|Touch|1d4|3|14|1400|15
Wild Baboon|1+1|7|Attack|1d4|3|6|35|18
Wild Boar|3+3|7|Attack|3d4|3|10|175|17
Wild Dog|1+1|7|Attack|1d4|3|6|35|19
Wild Eagle|1+3|6|Attack|1d2/1d2/1|3|9|175|18
Wild Stag|3|7|Attack|1d3/1d3|3|6|65|17
Will o'wisp|9|-8|Attack|2d8|3|17|3000|11
Wolf|3|7|Bite|1d4+1|3|10|120|18
Wolf, winter|6|5|Attack|2d4|6|13|975|15
Wolf, worg|3+3|6|Attack|2d4|3|11|120|17
Wolfwere|5+1|3|Weapon|2d6|3|14|1400|15
Wolverine|3|5|Attack|1d4/1d4/1d4+1|3|12|120|17
Wraith|5+3|4|Attack|1d6|3|15|2000|15
Wyvern|7+7|3|Attack|2d8/1d6|12|14|1400|13
Xorn|7+7|-2|Attack|1d3/6d4|3|16|4000|13
Xorn, xaren|5+5|1|Attack|1d3/4d4|3|15|3000|15
Yellow musk zombie|2|10|Weapon|1d8|3|20|120|19
Yeti|4+4|6|Attack|1d6/1d6|6|13|420|15
Yuan-ti, Histachii|2+2|8|Attack|1d2/1d2/1d3|3|10|120|19
Yugoloth, Guardian, greater|10|-1|Attack|1d10/1d12/1d12|6|18|11000|11
Yugoloth, Guardian, least|6|3|Attack|1d4/1d10/1d10|3|14|2000|15
Yugoloth, Guardian, lesser|8|1|Attack|1d6/1d12/1d12|3|16|4000|13
Zombie|2|8|Slam|1d8|10|20|65|19
Zombie, ju-ju|3+12|6|Attack|3d4|3|20|975|15
Zombie, lord|6|6|Attack|2d4/2d4|3|9|650|15
Zombie, monster|6|6|Attack|4d4|6|20|650|15
Zombie, sea|5|7|Attack|1d10|3|20|420|15`;
