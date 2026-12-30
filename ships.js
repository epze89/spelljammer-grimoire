// Ship types from the War Captain's Companion (1992). Numbers only.
// name | tons | hull | crew needed | most aboard | maneuver class | armor rating | hull saves as | lands on (L land, W water) | helm (M major, m minor, a number = that ship rating without a helmsman) | rating + or - | cargo tons | price | weapons
// weapons: count, light/medium/heavy + catapult/ballista/jettison, or bo bombard, GB great bombard, gf Greek fire, br/pr/gr blunt, piercing, grappling ram; then the arc
export const SHIP_TEXT = `Angelship|33|33|8|33|C|6|thick|L|m|0|21|33000|2mb:bow 1mc:aft 1br:bow
Antlership|75|75|8|75|E|3|bone||M|0|38|110000|2lc:360 1br:bow 1br:bow
Argosy|150|150|55|200|D|0|stone|L|M|0|100|300000|1hb:bow 1hb:aft 1mb:port 1mb:starboard
Armada|100|100|40|100|D|5|ceramic||M|0|50|400000|3hc:port 3hc:starboard 3hb:bow 3hb:aft 2hj:aft
Armada, monarch class|100|100|40|100|D|4|ceramic||M|0|50|400000|2hc:bow 2hb:bow 2hb:aft 2hj:aft 1bo:port 1bo:starboard
Barge of Ptah|60|60|24|60|F|8|thin|W|M|0|40|60000|3mb:fp 3mb:fs 2mc:bow 2mc:aft 2mj:aft 1pr:bow
Battle dolphin|70|70|12|70|D|5|thick||M|0|35|70000|2mc:front
Battlewagon|80|80|40|160|E|3|metal||2|0|20|240000|4bo:360 1gf:front 3mb:bow 3mb:front 2mc:bow 2mc:port 2mc:starboard 2mc:aft 1br:bow
Blade|2|2|1|2|A|4|metal||3|0|0|6000|1gf:aft 1pr:bow
Bloatfly|48|48|6|40|E|6|metal||m|0|6|144000|4mb:fp 4mb:fs 10mb:port 10mb:starboard 4mb:ap 4mb:as
Bolaship|25|25|10|25|D|5|thick|LW|4|0|12|25000|2lb:aft
Caravel|10|10|8|10|F|9|thick|W|m|0|5|10000|1mb:360
Cargo barge|25|25|0|25|F|8|thick|W|0|0|20|25000|
Catamaran|1|1|2|1|B|9|thin|LW|4|0|0|500|
Citadel|300|300|100|300|E|0|stone||2|0|150|350000|3hc:360 5mc:360 6lc:360 3hj:360
Clipper|65|65|18|65|E|4|metal|W|M|-1|23|195000|12bo:starboard 12bo:port 2bo:360
Coaster|10|10|8|10|F|9|thick|W|m|-1|5|10000|1hb:360
Cog|20|20|10|20|F|9|thick|W|m|-1|10|20000|
Corbina|5|5|1|5|D|9|thin|L|m|1|2|2500|1lb:bow
Cuttle command|100|100|30|100|E|8|thick|L|M|0|50|100000|1hb:fp 1hb:fs 2hb:360 2hc:360 1hj:aft
Damselfly|10|10|2|10|D|4|metal|L|m|0|5|30000|1hb:front
Deathglory|70|70|18|70|D|6|metal||M|-1|35|210000|1mb:bow 1mb:aft 2mc:front 1mj:aft
Deathspider|100|100|30|100|E|5|crystal||M|0|50|500000|1hc:aft 1hj:aft 2hb:bow 2hb:rear 1gr:bow
Dolphin shuttle|20|20|4|20|C|6|thin|W|m|0|15|10000|
Dragonfly|10|10|3|10|C|8|thin|L|m|0|5|5000|1lb:bow
Dragonship|45|45|20|45|D|5|thick|W|m|0|22|45000|2mb:front
Drakkar|10|10|20|10|F|7|thick|W|m|0|7|10000|1hb:bow
Dreadnought|90|90|20|90|E|4|thick|W|5|0|45|90000|2hc:bow 1mb:port 1mb:ap 1mb:starboard 1mb:as 1hj:aft 1pr:bow
Dromond|16|16|10|16|E|9|thin|W|m|0|8|8000|2hb:front 1hb:aft
Eagle ship|35|35|8|35|C|6|thick|LW|m|1|18|35000|2hj:aft 1mb:port 1mb:starboard 1lc:360
Eel ship|20|20|4|20|C|6|thin|W|m|0|8|10000|1mb:bow 1mc:aft
Flitter|1|1|1|1|B|8|ceramic|LW|m|0|0|4000|
Flying pyramid|90|90|6|90|F|1|stone||2|0|26|180000|3hb:bow 2hb:port 2hb:starboard 3hb:aft 2hj:bow 3hj:port 3hj:starboard 2hj:aft
Galleon|40|40|20|40|E|7|thick|W|m|0|20|40000|1lc:aft 1mb:fp 1mb:fs
Galleon, spacesea giant|60|60|11|20|E|3|stone|W|M|0|30|120000|3hb:front
Great bombard|40|40|20|40|E|6|thick|W|m|0|20|100000|1GB:bow 1lb:ap 1lb:as 1br:bow
Great galley|20|20|15|20|F|7|thick|W|m|-1|10|20000|1hb:bow 1hb:port 1hb:starboard
Hammership|60|60|24|60|D|6|thick|W|M|0|30|60000|1hc:aft 1hc:360 1hb:360 1br:bow
Hummingbird|7|7|2|10|A|8|thin|L|M|0|3|18000|1pr:bow
Hunter-killer|60|60|10|60|C|5|ceramic|L|M|0|30|240000|1mb:fs 1mb:ap 1mc:fp 1mc:as 1bo:bow 1bo:aft 1mj:bow 1mj:aft
Iambus|35|35|4|35|D|5|thick|W|M|0|17|35000|1lb:fp 1lb:fs 1lb:rear 1hb:bow
Jade spider|20|20|7|20|B|0|ceramic|L|M|0|10|150000|1gr:bow
Junk|20|20|4|20|F|9|thin|W|m|-1|14|2500|1lb:front 1lb:rear 1bo:aft
Klicklikak|20|18|10|20|C|6|thick|L|m|0|10|20000|1hb:360
Lamprey ship|26|26|8|26|B|4|thick||m|0|6|26000|1mb:fp 1mb:fs 1mb:aft 1mb:bow 1gr:bow
Leaf-ship|70|70|20|65|D|6|ceramic|W|4|0|30|280000|1hc:bow 1hb:fp 1hb:fs 1hb:ap 1hb:as 1pr:bow
Leech|20|20|2|20|B|9|metal||3|0|10|60000|1lc:bow
Locust|1|1|2|3|A|4|thin|LW|6|0|0|375|1lc:aft
Longship|4|4|12|4|E|8|thin|W|m|0|2|2000|1hb:bow
Mammoth|90|90|27|90|E|4|thick|L|M|0|36|90000|2hb:fp 2hb:fs 1hc:port 1hc:starboard 2hc:aft 1hj:aft 1br:bow
Man-o-war|60|60|10|60|C|7|ceramic||M|0|30|240000|1mb:fp 1mb:fs 1mc:bow 1mj:aft
Mantis|60|60|12|75|C|4|metal|L|M|0|20|90000|2gr:bow 2mb:360 1hc:bow
Mindspider|40|40|3|40|C|4|metal||3|0|20|120000|2mc:aft 1mj:aft 1pr:bow 1pr:aft
Mosquito|6|6|1|6|C|5|thin|LW|m|0|3|3000|
Nautiloid|35|35|10|35|D|4|thick|W|4|0|17|35000|1mb:fp 1mb:fs 1mb:bow 1mc:bow 1mj:aft 1pr:bow
Nightwolf|40|40|3|40|B|4|ceramic|LW|M|0|20|160000|1mc:fp 1mc:fs 1mj:aft
Octopus|70|70|13|70|D|7|thick|L|M|0|35|70000|2hc:360 2hb:360
Porcupine ship|30|30|8|30|D|7|thin|W|m|0|18|15000|1lb:bow 1lb:port 1lb:starboard 1lb:aft
Quad of Thay|63|63|10|63|A|3|metal|L|9|0|31|567000|1br:bow
Quentin's libraria|30|30|5|30|E|7|thick|L|m|0|15|30000|1lb:bow 1pr:bow
Radiant ship|25|25|4|25|D|8|thin|LW|m|0|13|12500|1lc:bow 1lc:port 1lc:starboard 1lb:bow 1lb:port 1lb:starboard
Scalpel ship|5|5|2|5|B|6|ceramic|L|m|0|2|20000|1lb:front 1lc:aft
Scorpion|60|60|6|60|C|4|metal|L|M|0|12|180000|1mb:bow 2hc:360 2gr:bow
Shrikeship|30|30|14|30|B|5|thick|L|m|0|20|30000|2hb:bow 1hb:aft 1lj:aft 1pr:bow
Sidewheeler|30|30|20|30|E|7|metal||2|0|15|90000|
Skeleton ship|12|12|1|12|C|9|bone||m|0|1|24000|2mb:360
Skiff|1|1|1|1|D|9|thin|L|1|0|0|250|
Smalljammer|20|20|1|20|B|6|leather|LW|m|0|15|30000|
Space leviathan|400|400|100|400|F|3|metal||3|0|290|1200000|2hc:front 2hc:fp 2hc:fs 2hc:aft 1bo:fp 1bo:fs 1bo:aft 1br:bow
Squid ship|45|45|12|45|D|5|thick|W|m|0|23|45000|1hc:360 1mb:ap 1mb:as 1pr:bow
Stoneship|300|300|54|300|E|0|stone||1|0|75|900000|2hc:fp 2hc:fs 2hc:ap 2hc:as 2hj:aft 1br:bow
Swan ship|32|32|12|32|C|7|thin|LW|m|0|26|16000|2mb:bow 1hc:aft
Thorn-ship|3|3|1|6|B|7|ceramic|LW|3|0|2|12000|1lb:bow 1gf:front
Tradesman|25|25|10|25|D|5|thick||m|0|13|25000|1lc:bow 1mb:rear
Triop|45|45|10|45|C|1|bone|LW|m|0|22|90000|2lb:bow 1lc:port 1lc:starboard 2lj:aft 1br:bow
Tsunami|200|200|75|200|C|2|metal|L|4|0|100|600000|3mj:aft 1bo:bow 1bo:aft 2bo:port 2bo:starboard 6hb:port 6hb:starboard 1hc:bow 4hc:port 4hc:starboard 1hc:aft
Turtle ship|40|40|12|40|D|3|metal|LW|m|0|28|120000|1lb:bow 1lb:fp 1lb:fs 1mc:aft 1br:bow
Tyrant scout ship|13|13|8|10|B|2|stone||2|0|5|26000|
Tyrant ship|23|23|15|23|C|0|stone||5|0|11|46000|
Unity ship|30|30|15|30|C|8|metal||m|0|10|90000|3mb:bow 1pr:bow
Urchin|3|3|1|2|C|9|thin|LW|3|0|1|1500|1pr:360
Uspo|40|40|20|60|E|6|thick|W|2|0|20|40000|
Vagabond|30|30|10|40|E|7|thick|L|m|0|15|30000|
Vipership|29|29|1|29|A|5|metal|LW|M|0|16|87000|1mb:bow 1mb:ap 1mb:as 1lc:bow 1hj:aft 1pr:bow
Vodoni diamond|100|100|1|100|C|5|stone||M|0|50|200000|1pr:bow
Wasp|18|18|8|18|D|6|thick|L|m|0|9|18000|1hb:front
Werewolf|60|60|24|60|D|8|ceramic|LW|M|0|30|240000|1hc:fp 1hc:fs 1hb:bow 1pr:bow
Whaleship|90|90|20|90|E|4|thick|W|M|0|50|90000|1mj:aft 1br:bow
Whelk|35|35|20|35|D|6|ceramic|LW|m|0|17|120000|1mc:360 1mj:aft 1pr:bow
Wreckboat|4|4|1|4|A|6|thick|LW|m|0|0|4000|
Xebec|12|12|5|12|F|9|leather|LW|m|0|6|18000|2lj:aft 1bo:bow 1br:bow
Yacht|10|10|5|10|A|9|thick|W|M|0|5|625000|5lb:360
Yawl|7|7|2|2|F|3|metal|L|9|0|0|21000|
Zoocraft|200|200|2|300|F|2|stone|L|M|0|100|400000|`;
