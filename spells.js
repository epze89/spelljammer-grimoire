// Every spell in the Player’s Handbook, and the Spelljammer ones from Adventures in Space. The descriptions are in our own words.
// #book+level, then: name | schools or spheres | casting time | what it does | effect | casting time as written | range | duration | area | saving throw | components | r = reversible | s = Spelljammer
export const SPELL_TEXT = `#W1
Affect Normal Fires|T|1|Makes a small fire flare up or die down.|||5 yds./level|2 rds./level|10-ft. radius|None|VSM
Alarm|AV|10|Wards an area and rings when a creature enters it.||1 rd.|10 yds.|4 hrs. + ½ hr./level|Up to 20-ft. cube|None|VSM
Armor|C|10|A magic field gives the target AC 6. It ends after 8 points of damage plus 1 per caster level.||1 rd.|Touch|Special|1 creature|None|VSM
Audible Glamer|I|1|Creates any sound you choose, from a whisper to a crowd.|||60 yds. + 10 yds./level|3 rds./level|Hearing range|Special|VSM
Burning Hands|T|1|A fan of flame burns those within 5 feet in front of you for 1d3 plus 2 per level, up to +20.|dmg 1d3+{2L20} half||0|Instantaneous|The caster|half|VS
Cantrip|ATCDEIVN|1|Small tricks for an hour: clean, chill, color, light a candle.|||10 ft.|1 hr./level|Special|None|VS
Change Self|I|1|Changes how you and your clothes look.|||0|2d6 rds. + 2 rds./level|The caster|None|VS
Charm Person|E|1|One person sees you as a trusted friend. They won't obey orders that would clearly get them killed.|Charmed save||120 yds.|Special|1 person|negates|VS
Chill Touch|N|1|Your glowing hand drains life. A touch hurts and can cost the victim a point of Strength.|atk 1d4||0|3 rds. + 1 rd./level|The caster|negates|VS
Color Spray|T|1|Clashing colors hit up to six creatures. Depending on their level against yours, they pass out, go blind or are stunned.|Blinded 1d4 save||0|Instantaneous|5 × 20 × 20 ft. wedge|Special|VSM
Comprehend Languages|T|10|You understand speech or writing in a language you don't know.||1 rd.|Touch|5 rds./level|1 speaking creature or written text|None|VSM|r
Dancing Lights|T|1|Makes up to four floating lights that look like torches or lanterns.|||40 yds. + 10 yds./level|2 rds./level|Special|None|VSM
Detect Magic|D|1|You see the glow of magic in front of you, and whether it is faint or strong.|||0|2 rds./level|10 × 60 ft.|None|VS
Detect Undead|DN|10|You sense undead in a path in front of you, even behind walls.||1 rd.|0|3 turns|60 ft. + 10 ft./level|None|VSM
Enlarge|T|1|One creature or object grows by 10% per caster level. Reversed, it shrinks.|||5 yds./level|5 rds./level|1 creature or object|negates|VSM|r
Erase|T|1|Wipes away writing, magical or mundane.|||30 yds.|Permanent|1 scroll or 2 pages|Special|VS
Feather Fall|T|1|Falling creatures or objects drift down slowly and land unharmed. Fast enough to cast while falling.|||10 yds./level|1 rd./level|Special|None|V
Find Familiar|C|99|Calls a small animal that becomes your lifelong helper.||2d12 hours|1 mile/level|Special|1 familiar|Special|VSM
Friends|E|1|People nearby find you more likeable for a while.|||0|1d4 rds. + 1 rd./level|60-ft. radius|Special|VSM
Gaze Reflection|T|1|Turns gaze attacks back on the creature that uses them.|||0|2 rds. + 1 rd./level|Special|None|VS
Grease|C|1|Covers a 10-foot square in slippery grease. Anyone in it who fails a save slips and falls.|Prone 1 save||10 yds.|3 rds. + 1 rd./level|10 × 10 ft.|Special|VSM
Hold Portal|T|1|Holds a door or gate shut as if locked.|||20 yds./level|1 rd./level|20 sq. ft./level|None
Hypnotism|E|1|A few creatures become open to one short request.|||5 yds.|1 rd. + 1 rd./level|30 ft. cube|negates|VS
Identify|D|99|Learns what a magic item does. Slow, costly and tiring.||Special|0|1 rd./level|1 item/level|None|VSM
Jump|T|1|The target can make great leaps, up to 30 feet forward.|||Touch|1d3 rds. + 1 rd./level|Creature touched|None|VSM
Light|T|1|Makes a 20-foot globe of light that you place on a spot or object. Cast at the eyes, it blinds.|Blinded save||60 yds.|1 turn/level|20-ft. radius|Special|VM
Magic Missile|V|1|Darts of force that never miss, each for 1d4+1. You get one more dart every two levels, up to five.|dmg {H}d4+{H}||60 yds. + 10 yds./level|Instantaneous|1-5 targets|None|VS
Mending|T|1|Repairs a small break in an object.|||30 yds.|Permanent|1 object|None|VSM
Message|T|1|You whisper to someone you point at, and they can whisper back.|||0|5 rds./level|Special|None|VSM
Mount|C|99|Calls a riding animal that serves you for hours.||1 turn|10 yds.|2 hrs. + 1 hr./level|1 mount|None|VSM
Nystul's Magical Aura|I|10|Makes an ordinary object seem magical.||1 rd.|Touch|1 day/level|Special|Special|VSM
Phantasmal Force|I|1|A silent, moving picture of anything you can imagine. It lasts while you concentrate.|||60 yds. + 10 yds./level|Special|400 sq. ft. + 100 sq. ft./level|Special|VSM
Protection from Evil|A|1|Evil attackers get -2 to hit the target, who gets +2 to saves. Summoned creatures can't touch them.|||Touch|2 rds./level|Creature touched|None|VSM|r
Read Magic|D|10|You can read magical writing. Every wizard needs this one.||1 rd.|0|2 rds./level|Special|None|VSM
Shield|V|1|An invisible barrier in front of you: AC 2 against thrown weapons, 3 against missiles, 4 against the rest. Stops magic missiles.|||0|5 rds./level|Special|None|VS
Shocking Grasp|T|1|Your touch gives a shock of 1d8 plus 1 per level.|atk 1d8+{L}||Touch|Special|Creature touched|None|VS
Sleep|E|1|Puts 2d4 Hit Dice of weak creatures to sleep, with no save. Creatures above 4+3 Hit Dice are immune.|Asleep {L}0||30 yds.|5 rds./level|Special|None|VSM
Spider Climb|T|1|The target climbs walls and hangs from ceilings, with bare hands and feet.|||Touch|3 rds. + 1 rd./level|Creature touched|negates|VSM
Spook|I|1|One creature sees you as something it dreads and flees.|||30 ft.|Special|1 creature|negates|VS
Taunt|E|1|Creatures who hear you rush at you in anger.|||60 yds.|1 rd|30-ft. radius|negates|VSM
Tenser's Floating Disc|V|1|A floating disc follows you and carries 100 pounds per level.|||20 yds.|3 turns + 1 turn/level|Special|None|VSM
Unseen Servant|C|1|An invisible force does simple chores for you.|||0|1 hr. + 1 turn/level|30-ft. radius|None|VSM
Ventriloquism|I|1|Your voice seems to come from somewhere else.|||10 yds./level, max. 90 yds.|4 rds. + 1 rd./level|1 creature or object|negates|VM
Wall of Fog|V|1|Thick fog blocks sight for a few rounds.|||30 yds.|2d4 rds. + 1 rd./level|20 ft. cube + 10 ft. cube/level|None|VSM
Wizard Mark|T|1|Puts your personal rune on something, seen or unseen.|||Touch|Permanent|Up to 1 sq. ft.|None|VSM
#W2
Alter Self|T|2|You take the shape of another humanoid, and may gain its wings or gills.|||0|3d4 rds. + 2 rds./level|The caster|None|VS
Bind|E|2|A rope or cord coils, knots or ties up a target on command.|||30 yds.|1 rd./level|50 ft. + 5 ft./level|None|VSM
Blindness|I|2|The victim sees only a grey haze until you end it or it is dispelled.|Blinded save||30 yds. + 10 yds./level|Special|1 creature|negates
Blur|I|2|Your outline wavers. The first attack against you is at -4, and later ones at -2.|||0|3 rds. + 1 rd./level|The caster|None|VS
Continual Light|T|2|A bright globe of light that lasts until dispelled.|||60 yds.|Permanent|60-ft. radius|Special|VS|r
Darkness 15' Radius|T|2|Fills an area with darkness that no normal light can pierce.|||10 yds./level|1 turn + 1 rd./level|15-ft. radius|None|VSM
Deafness|I|2|The victim can't hear until you end it or it is dispelled.|||60 yds.|Special|1 creature|negates|VSM
Deeppockets|TE|99|A robe's pockets hold far more than they should.||1 turn|Touch|12 hrs. + 1 hr./level|1 garment|None|VSM
Detect Evil|D|2|You sense evil in creatures, objects or places in front of you.|||0|5 rds./level|10 × 180 ft.|None|VS|r
Detect Invisibility|D|2|You see invisible, hidden, astral and ethereal things in the direction you look.|||0|5 rds./level|10 yds./level|None|VSM
ESP|D|2|You read surface thoughts of creatures in front of you.|||0|1 rd./level|5 yds./level (90 yds. maximum)|None|VSM
Flaming Sphere|V|2|A rolling ball of fire you steer up to 30 feet a round. It burns whatever it touches.|dmg 2d4 save||10 yds.|1 rd./level|3-ft. radius|negates|VSM
Fog Cloud|T|2|A bank of fog that blocks sight. You can shape it to look like a deadly gas cloud.|||10 yds.|4 rds. + 1 rd./level|Special|None|VS
Fool's Gold|TI|10|Copper looks like gold for a few hours.||1 rd.|10 yds.|1 hr./level|10 cu. in./level|Special|VSM
Forget|E|2|Up to four people forget the last minute or more.|||30 yds.|Permanent|1-4 creatures in a 20-ft. cube|negates|VS
Glitterdust|C|2|Golden dust blinds those who fail a save for 1d4+1 rounds, and makes invisible things show up.|Blinded 1d4+1 save||10 yds./level|Special|20 ft. cube|Special|VSM
Hypnotic Pattern|I|2|Twisting colors hold up to 24 Hit Dice of creatures spellbound while they watch.|Stunned 2 save||30 yds.|Special|30-ft. cube|negates|SM
Improved Phantasmal Force|I|2|Like Phantasmal Force, but with small sounds, and it lasts 2 rounds after you stop concentrating.|||60 yds. + 10 yds./level|Special|200 sq. ft. + 50 sq. ft./level|Special|VSM
Invisibility|I|2|The target vanishes from sight until it attacks, you end it, or a day passes.|||Touch|Special|Creature touched|None|VSM
Irritation|T|2|A rash or itch that makes fighting harder.|||10 yds./level|Special|1–4 creatures in a 15-ft. radius|negates|VSM
Knock|T|1|Opens one stuck, locked, barred or magically held door, chest or shackle.|||60 yds.|Special|10 sq. ft./level|None|V|r
Know Alignment|D|10|You read a creature's alignment from its aura.||1 rd.|10 yds.|1 rd./level|1 creature or object per 2 rds.|negates|VS|r
Leomund's Trap|I|99|Makes a harmless object look trapped.||3 rds.|Touch|Permanent|Object touched|None|VSM
Levitate|T|2|Moves you, another creature or an object straight up or down, up to 20 feet a round.|||20 yds./level|1 turn/level|1 creature or object|negates|VSM
Locate Object|D|2|Shows the direction to an object you know, if it is near.|||0|1 rd./level|20 yds./level|None|VSM|r
Locate Portal|D|99|Points to the nearest portal in a crystal shell, with its direction and distance. Cast within 100 yards of the shell.||1 turn|Special|1 rd.|Special|None|VSM||s
Magic Mouth|T|2|A mouth appears and speaks your message when triggered.|||10 yds.|Special|1 object|None|VSM
Melf's Acid Arrow|C|2|A magic arrow of acid that keeps burning in later rounds. It lasts longer at higher levels.|atk 2d4||180 yds.|Special|1 target|Special|VSM
Mirror Image|I|2|Makes several copies of you that move as you do. A hit on a copy destroys it, not you.|||0|3 rds./level|6-ft. radius|None|VS
Misdirection|I|2|Divination spells give false answers about one target.|||30 yds.|8 hrs.|1 creature or object|negates|VS
Protection from Cantrips|A|10|Shields a person or object from cantrips.||1 rd.|Touch|5 hrs. + 1 hr./level|Creature or object touched|None|VS
Pyrotechnics|T|2|A fire bursts into blinding fireworks or thick smoke.|||120 yds.|Special|1 fire source|None|VSM
Ray of Enfeeblement|E|2|The target's strength fades, along with its attacks and damage.|||10 yds. + 5 yds./level|1 rd./level|1 creature|negates|VS
Rope Trick|T|2|A rope leads up to a hidden space where your party can rest.|||Touch|2 turns/level|Special|None|VSM
Scare|E|2|Creatures below 6 Hit Dice or level 6 tremble with fear and may drop what they hold. Only elves, half-elves and priests get a save.|Afraid 1d4+{L}||30 yds. + 10 yds./level|1d4 rds. + 1 rd./level|15-foot radius|Special|VSM
Shatter|T|2|Breaks small objects of glass, crystal or pottery.|||30 yds. + 10 yds./level|Instantaneous|3-ft. radius|negates|VSM
Spectral Hand|N|2|A ghostly hand delivers your low-level touch spells at a distance.|||30 yds. + 5 yds./level|2 rds./level|1 opponent|None|VS
Stinking Cloud|V|2|A 20-foot cloud of sickening gas. Anyone inside who fails a save can't act.|Stunned 1d4+1 save||30 yds.|1 rd./level|20-ft. cube|Special|VSM
Strength|T|99|Adds to a person's Strength for hours. Warriors gain the most.||1 turn|Touch|1 hr./level|Person touched|None|VSM
Summon Swarm|C|2|A swarm of small vermin attacks everything in an area.|||60 yds.|Special|10-ft. cube|negates|VSM
Tasha's Uncontrollable Hideous Laughter|E|2|The victim falls over laughing and can't act.|Stunned 1 save||60 yds.|1 rd./level|1 or more creatures in a 30-ft. cube|negates|VSM
Web|V|2|Sticky strands fill an area and trap everyone in it. The strands burn easily.|Held {2L} save||5 yds./level|2 turns/level|8,000 cubic ft.|negates or half|VSM
Whispering Wind|T|2|Sends a short message or sound to a distant place you know.|||1 mi./level|Special|2-ft. radius|None|VS
Wizard Lock|T|2|Locks a door or chest. Only you pass freely.|||Touch|Permanent|30 sq. ft./level|None|VS
#W3
Blink|T|1|You jump at random to a spot 10 feet away each round, which makes you hard to hit.|||0|1 rd./level|The caster|None|VS
Chill Fire|T|2|Tames the phlogiston around you, so fire there does only its normal damage instead of exploding.|||10 yds.|1 turn/level|40-yd. radius|None|VSM||s
Clairaudience|D|3|You hear what happens in a place you know.|||Unlimited|1 rd./level|60-ft. radius|None|VSM
Clairvoyance|D|3|You see what happens in a place you know.|||Unlimited|1 rd./level|Line of sight|None|VSM
Delude|T|3|Your aura shows the alignment of someone nearby.|||0|1 turn/level|30-ft. radius|negates|VS
Dispel Magic|A|3|Tries to end spells and magic effects in an area. Stronger casters are harder to undo.|||120 yds.|Instantaneous|30-ft. cube|None|VS
Enhance Rating|T|3|A ship moves 1 to 2 ship rating faster while the person on its helm is under this spell. Reversed, it slows the ship.|||10 yds.|1d4 rds. + 1 rd./level|1 person using a helm|None or negates|VSM|r|s
Explosive Runes|T|3|Writing that explodes when somebody else reads it.|||Touch|Special|10-ft. radius|None or half|VS
Feign Death|N|1|The target seems dead, and feels no harm while it lasts.|||Touch|1 hr. + 1 turn/level|Creature touched|None|VS
Fireball|V|3|A burst of flame with a 20-foot radius: 1d6 per level, up to 10d6. It fills the space it goes off in, so mind your friends.|dmg {L10}d6 half||10 yds. + 10 yds./level|Instantaneous|20-ft. radius|half|VSM
Flame Arrow|C|3|Sets arrows alight, or fires bolts of flame yourself.|dmg 5d6||30 yds. + 10 yds./level|1 rd|Special|None|VSM
Fly|T|3|The target flies at speed 18. How long it lasts is partly a DM secret.|||Touch|1 turn/level + 1d6 turns|Creature touched|None|VSM
Gust of Wind|T|3|A blast of air blows out flames and pushes back small creatures.|||0|1 rd|10 ft. × 10 yds./level|None|VSM
Haste|T|3|Friends move and attack at double speed. Each one ages a year.|Hasted 3+{L}||60 yds.|3 rds. + 1 rd./level|40-ft. cube, 1 creature/level|None|VSM
Hold Person|E|3|Freezes one to four people in place. They stay aware, but can't move or speak.|Held {2L} save||120 yds.|2 rds./level|1–4 persons, 20-ft. cube|negates|VSM
Hold Undead|N|5|Freezes up to three undead whose Hit Dice together don't exceed your level.|Held 1d4+{L} save||60 ft.|1d4 rds. + 1 rd./level|1d3 undead|negates|VSM
Illusionary Script|I|99|Writing that only the chosen reader can understand.||Special|Touch|1 day/level|Script reader|Special|VSM
Infravision|T|10|The target sees heat in the dark, up to 60 feet.||1 rd.|Touch|2 hrs. + 1 hr./level|Creature touched|None|VSM
Invisibility 10' Radius|I|3|Hides everyone close to one creature, who must stay near.|||Touch|Special|10-ft. radius|None|VSM
Item|T|3|Shrinks an object to a scrap of cloth you can carry.|||Touch|4 hrs./level|2 cu. ft./level|Special|VSM
Leomund's Tiny Hut|T|3|A dome keeps the weather out and hides those inside.|||0|4 hrs. + 1 hr./level|15-ft.-diameter sphere|None|VSM
Lightning Bolt|V|3|A bolt of lightning hits everyone in its path for 1d6 per level, up to 10d6. It bounces back off solid walls.|dmg {L10}d6 half||40 yds. + 10 yds./level|Instantaneous|Special|half|VSM
Melf's Minute Meteors|TV|3|Small burning meteors that you throw one or five at a time.|atk 1d4||70 yds. + 10 yds./level|Special|1 target/meteor|None|VSM
Monster Summoning I|C|3|Calls weak monsters that fight for you.|||Special|2 rds. + 1 rd./level|30-yd. radius|None|VSM
Nondetection|A|3|Hides the target from divination and scrying.|||Touch|1 hr./level|1 creature or item|None|VSM
Phantom Steed|C|99|A shadowy horse that gets faster at higher levels.||1 turn|Touch|1 hr./level|Special|None|VS
Protection from Evil 10' Radius|A|3|The first-level spell, for everyone near the target.|||Touch|2 rds./level|10-ft. radius around creature touched|None|VSM|r
Protection from Normal Missiles|A|3|Ordinary arrows, bolts and stones do nothing to the target.|||Touch|1 turn/level|Creature touched|None|VSM
Secret Page|T|99|Hides what a page says behind other text.||1 turn|Touch|Until dispelled|1 page, up to 2 ft. square|None|VSM
Sepia Snake Sigil|C|3|A trap in writing that holds the reader in amber light.|||5 yds.|Special|1 sigil|None|VSM
Slow|T|3|Creatures move and attack at half speed, with -4 to hit and 4 worse armor class.|Slowed 3+{L} save||90 yds. + 10 yds./level|3 rds. + 1 rd./level|40-ft. cube, 1 creature/level|negates|VSM
Spectral Force|I|3|A full illusion with sound, smell and heat. It lasts 3 rounds after you stop concentrating.|||60 yds. + 1 yd./level|Special|40-ft. cube + 10-ft. cube/level|Special|VS
Suggestion|E|3|One creature follows a reasonable-sounding course of action that you put in a sentence or two.|Charmed save||30 yds.|1 hr. + 1 hr./level|1 creature|negates|VM
Tongues|T|3|You speak and understand extra languages.|||0|1 rd./level|30-ft. radius|None|VM|r
Vampiric Touch|N|3|Your touch drains 1d6 per two levels, up to 6d6, and lends you those hit points for an hour.|atk {V}d6||0|One touch|The caster|None|VS
Water Breathing|T|3|The targets can breathe under water.|||Touch|1 hr./level + 1d4 hrs.|Creature touched|None|VSM|r
Wind Wall|T|3|A curtain of air stops arrows and small flyers.|||10 yds./level|1 rd./level|wall, 10 × 5 ft./level, 2 ft. wide|Special|VSM
Wraithform|TI|1|You turn to mist that slips through cracks.|||0|2 rds./level|The caster|None|SM
#W4
Charm Monster|E|4|Like Charm Person, but it works on any living creature, or on several weak ones.|Charmed save||60 yds.|Special|1 or more creatures in 20-ft. radius|negates|VS
Confusion|E|4|Creatures act at random each round: wander off, stand still, or attack whoever is closest.|Stunned 2+{L} save||120 yds.|2 rds. + 1 rd./level|Up to 60-ft. cube|Special|VSM
Contagion|N|4|Gives the target a weakening disease.|||30 yds.|Permanent|1 creature|negates|VS
Detect Scrying|D|3|You know at once when somebody spies on you by magic.|||0|1d6 turns + 1 turn/level|120-ft. radius|Special|VSM
Dig|V|4|Digs a pit or tunnel in earth, sand or mud.|||30 yds.|1 rd./level|5-ft. cube/level|Special|VSM
Dimension Door|T|1|You step at once to a spot up to 30 yards away per caster level.|||0|Instantaneous|The caster|None|V
Emotion|E|4|Fills a crowd with one feeling, such as courage, fear or hope.|||10 yds./level|Special|20-ft. cube|negates|VS
Enchanted Weapon|E|99|Turns a weapon or some arrows into +1 magic ones for a time.||1 turn|Touch|5 rds./level|Weapon(s) touched|None|VSM
Enervation|N|4|A black ray drains one or more levels for hours.|||10 yds./level|1d4 hrs. + 1 hr./level|1 creature|negates|VS
Evard's Black Tentacles|C|10|Rubbery black tentacles grab and crush all in the area.||1 rd.|30 yds.|1 hr./level|30 sq. ft./level|None|VSM
Extension I|T|2|Makes a lower-level spell last half again as long.|||0|Special|Special|None|V
Fear|I|4|A cone of terror. Those who fail a save run away and may drop what they hold.|Afraid {L} save||0|Special|60-ft. cone, 30-ft. diameter at end, 5-ft. at base|negates|VSM
Fire Charm|E|4|Those who watch the fire become spellbound and open to suggestion.|||10 yds.|2 rds./level|15-ft. radius|negates|VSM
Fire Shield|TV|4|Flames around you hurt anyone who hits you in melee.|||0|2 rds. + 1 rd./level|The caster|None|VSM
Fire Trap|AV|99|A closed object bursts into flame when opened.||1 turn|Touch|Until discharged|Object touched|half|VSM
Fumble|E|4|The target trips and drops things.|||10 yds./level|1 rd./level|30-ft. cube|Special|VSM
Hallucinatory Terrain|I|99|Makes land look like some other kind of terrain.||1 turn|20 yds./level|1 hr./level|10 yds./level cube|None|VSM
Ice Storm|V|4|Great hailstones pound a 20-foot radius, with no save. Or choose sleet that blinds and makes the ground slippery.|dmg 3d10||10 yds./level|Special|20 or 40 ft. radius|None|VSM
Illusionary Wall|I|4|A false wall, floor or ceiling that things pass through.|||30 yds.|Permanent|1 × 10 × 10 ft.|None|VS
Improved Invisibility|I|4|Like Invisibility, but the target can attack without appearing. Attacks against it are at -4.|||Touch|4 rds. + 1 rd./level|Creature touched|None|VS
Leomund's Secure Shelter|TE|99|Makes a sturdy cottage to rest in.||4 turns|20 yds.|1d4+1 hrs. + 1 hr./level|30 sq. ft./level|None|VSM
Magic Mirror|DE|99|Turns a mirror into a scrying device.||1 hr.|Touch|1 rd./level|Special|None|VSM
Massmorph|T|4|Makes your group look like trees.|||10 yds./level|Special|10 ft. cube/level|None|VSM
Minor Creation|I|99|Makes an item of plant matter from a wisp of it.||1 turn|Touch|1 hr./level|1 cubic ft./level|None|VSM
Minor Globe of Invulnerability|A|4|No spell of level 1 to 3 can enter the globe around you.|||0|1 rd./level|5-ft. radius|None|VSM
Monster Summoning II|C|4|Calls somewhat stronger monsters to fight for you.|||Special|3 rds. + 1 rd./level|40 yd. radius|None|VSM
Otiluke's Resilient Sphere|TV|4|Seals a creature in an unbreakable globe.|||20 yds.|1 rd./level|1-ft. diameter/level|negates|VSM
Phantasmal Killer|I|4|The victim's worst nightmare, seen only by them. If they fail to disbelieve it and it hits, they die.|||5 yds./level|1 rd./level|1 creature|Special|VS
Plant Growth|T|4|Plants grow into a tangle that slows everyone.|||10 yds./level|Permanent|caster's level2 × 100 sq. ft.|None|VS
Polymorph Other|T|4|Turns a creature into another kind for good. The change itself can kill, and the mind may change too.|||5 yds./level|Permanent|1 creature|negates|VSM
Polymorph Self|T|4|You take the form of another creature, over and over.|||0|2 turns/level|The caster|None|V
Rainbow Pattern|TI|4|A moving rainbow that spellbound creatures follow.|||10 yds.|Special|30-ft. cube|negates|SM
Rary's Mnemonic Enhancer|T|99|You memorize or keep three extra levels of spells.||1 turn|0|1 day|The caster|None|VSM
Remove Curse|A|4|Lifts a curse, or lets a person put down a cursed item.|||Touch|Permanent|Special|Special|VS|r
Shadow Monsters|I|4|Monsters of shadow stuff, partly real.|||30 yds.|1 rd./level|20-ft. cube|Special|VS
Shout|V|1|A blast of sound that wounds and deafens in a cone.|dmg 2d6 half||0|Instantaneous|10 × 30 ft. cone|Special|VM
Solid Fog|T|4|Fog so thick that it nearly stops movement.|||30 yds.|2d4 rds. + 1 rd./level|20 × 10 × 10 ft. volume/level of caster|None|VSM
Stoneskin|T|1|Skin like stone ignores the next 1d4 attacks, plus one for every two caster levels.|||Touch|Special|1 creature|None|VSM
Vacancy|TI|4|Makes a place look empty and long abandoned.|||10 yds./level|1 hr./level|10-ft. radius/level|None|VSM
Wall of Fire|V|4|A burning curtain that hurts all who are near or pass through.|||60 yds.|Special|Special|None|VSM
Wall of Ice|V|4|A wall or dome of ice, or a slab that falls on enemies.|||10 yds./level|1 turn/level|Special|None|VSM
Wizard Eye|T|99|An invisible eye that scouts ahead for you.||1 turn|0|1 rd./level|Special|None|VSM
#W5
Advanced Illusion|I|10|A full illusion that runs a script without your attention.||1 rd.|60 yds. + 10 yds./level|1 rd./level|One 40-ft. cube + one 10-ft. cube/level|Special|VSM
Airy Water|T|5|Turns water around you into something you can breathe.|||0|1 turn/level|10-ft. radius sphere or 15-ft. radius hemisphere|None|VSM
Animal Growth|T|5|Doubles the size and Hit Dice of up to eight animals.|||60 yds.|1 rd./level|Up to 8 animals in a 20-ft. cube|None|VSM|r
Animate Dead|N|99|Raises bones or bodies as skeletons or zombies that obey simple orders.||5 rds.|10 yds.|Permanent|Special|None|VSM
Avoidance|AT|5|Things are pushed away from the enchanted object.|||10 yds.|Permanent until dispelled|Up to 3-ft. cube|Special|VSM|r
Bigby's Interposing Hand|V|5|A giant hand keeps itself between you and one enemy.|||10 yds./level|1 rd./level|Special|None|VSM
Chaos|E|5|Like Confusion, but with no save for most creatures.|Stunned {L}||5 yds./level|1 rd./level|Up to 40-ft. cube|Special|VSM
Cloudkill|V|5|A rolling cloud of poison that kills weak creatures outright.|||10 yds.|1 rd./level|40 × 20 × 20 ft. cloud|None|VS
Cone of Cold|V|5|A cone of deadly cold, 5 feet long per level, does 1d4+1 per level.|dmg {L}d4+{L} half||0|Instantaneous|Special|half|VSM
Conjure Elemental|C|99|Calls a powerful elemental that you must control.||1 turn|60 yds.|1 turn/level|Special|None|VSM
Contact Other Plane|D|99|You ask questions of a being far away. It can harm your mind.||1 turn|0|Special|Special|None|V
Create Portal|T|5|Opens a hole in a crystal shell, 100 feet in radius, for ships to pass. Cast within 100 yards of the shell.|||100 yds.|2d6 turns|100-ft. radius of shell|None|VSM||s
Demishadow Monsters|I|5|Like Shadow Monsters, but stronger and more real.|||30 yds.|1 rd./level|20-ft. cube|Special|VS
Dismissal|A|10|Sends a creature back to the plane it came from.||1 rd.|10 yds.|Permanent|1 creature|negates|VSM
Distance Distortion|T|5|With an earth elemental's help, an underground area becomes twice as long or half as long to cross.|||10 yds./level|2 turns/level|10-ft. cube/level|None|VSM
Domination|E|5|You control a person's actions through a mental link.|||10 yds./level|Special|1 person|negates|VS
Dream|IV|99|Sends a message into a sleeper's dream.||1 turn|Touch|Special|1 creature|None|VS|r
Enhance Maneuverability|T|5|Makes a ship of up to 10 tons per level one maneuver class better. Reversed, one class worse.|||10 yds.|1d4 rds. + 1 rd./level|1 ship|None or negates|VSM|r|s
Extension II|T|4|Makes a spell of level 1 to 4 last half again as long.|||0|Special|Special|None|V
Fabricate|TE|99|Turns raw material into finished goods.||Special|5 yds./level|Permanent|1 cu. yd./level|None|VSM
False Vision|D|5|Anyone who scries on you sees what you want.|||0|1d4 rds. + 1 rd./level|30-ft. radius|None|VSM
Feeblemind|E|5|Reduces a spellcaster's mind to that of a small child until a heal or wish restores it.|||10 yds./level|Permanent|1 creature|negates|VSM
Hold Monster|E|5|Like Hold Person, but it works on one to four living creatures of any kind.|Held {L} save||5 yds./level|1 rd./level|1–4 creatures in a 40-ft. cube|negates|VSM
Leomund's Lamentable Belaborment|EV|5|Pulls creatures into an argument they can't leave.|||10 yds.|Special|1 or more creatures in a 10-ft. radius|Special|V
Leomund's Secret Chest|TC|99|Hides a chest on another plane until you call it.||1 turn|Special|60 days|One chest, about 2 × 2 × 3 ft.|None|VSM
Magic Jar|N|10|Moves your life force into a gem, and from there into others' bodies.||1 rd.|10 yds./level|Special|1 creature|Special|VSM
Major Creation|I|99|Like Minor Creation, and can also make stone and metal.||1 turn|10 yds.|Special|Special|None|VSM
Monster Summoning III|C|5|Calls stronger monsters to fight for you.|||Special|4 rds. + 1 rd./level|50-yd. radius|None|VSM
Mordenkainen's Faithful Hound|C|5|An unseen watchdog that barks and bites intruders.|||10 yds.|Special|Special|None|VSM
Passwall|T|5|Opens a passage through a wall.|||30 yds.|1 hr. + 1 turn/level|5 × 8 × 10 ft.|None|VSM
Seeming|I|5|Changes how a group of people looks for half a day.|||10-ft. radius|12 hrs.|1 person/2 levels|None|VS
Sending|V|99|Sends a short message to someone you know, anywhere.||1 turn|Unlimited|Special|1 creature|None|VSM
Shadow Door|I|2|A false door hides you while you slip away unseen.|||10 yds.|1 rd./level|Special|None|S
Shadow Magic|I|5|Imitates an attack spell of up to level 3 with shadow stuff.|||50 yds. + 10 yds./level|Special|Special|Special|VS
Stone Shape|T|10|Shapes stone into any form you like.||1 rd.|Touch|Permanent|1 cu. ft./level|None|VSM
Summon Shadow|CN|5|Calls undead shadows that serve you.|||10 yds.|1 rd. + 1 rd./level|10-ft. cube|None|VSM
Telekinesis|T|5|Moves objects with your mind, slowly or in one violent push.|||10 yds./level|Special|10 yds./level|negates|VS
Teleport|T|2|Takes you at once to a place you know. If you don't know it well, you may land too high or too low.|||Touch|Instantaneous|Special|None|V
Transmute Rock to Mud|T|5|Turns natural rock into deep mud.|||10 yds./level|Special|20-ft. cube/level|None|VSM|r
Wall of Force|V|5|An invisible wall that nearly nothing can break.|||30 yds.|1 turn + 1 rd./level|10-ft. square/level|None|VSM
Wall of Iron|V|5|A wall of real iron, which can be toppled on enemies.|||5 yds./level|Permanent|15 sq. ft./level or special|None|VSM
Wall of Stone|V|5|A wall of stone that joins the rock around it.|||5 yds./level|Permanent|Special|None|VSM
#W6
Antimagic Shell|A|1|No magic works inside the shell around you, not even yours.|||0|1 turn/level|1 ft./level diameter|None|VS
Bigby's Forceful Hand|V|6|A giant hand that also pushes an enemy back.|||10 yds./level|1 rd./level|Special|None|VSM
Chain Lightning|V|5|Lightning for 1d6 per level, up to 12d6, that jumps from target to target, 1d6 weaker each time.|dmg {L12}d6 half||40 yds. + 5 yds./level|Instantaneous|Special|half|VSM
Conjure Animals|C|6|Calls mammals that fight for you.|||Special|1 rd./level|30 yds. radius|None|VS
Contingency|V|99|Stores a spell on you that goes off when a condition is met.||1 turn|0|1 day/level|The caster|None|VSM
Control Weather|T|99|Changes the local weather for hours.||1 turn|0|4d6 hrs.|4d4 sq. mi.|None|VSM
Create Minor Helm|E|99|Turns a chair into a minor helm for a ship of up to 2 tons per level.||1 turn/level|10 yds.|1 week/level|1 seat|None|VSM||s
Death Fog|TV|6|Acid fog that kills plants and wounds more each round.|||30 yds.|1d4 rds. + 1/level|Two 10-ft. cubes/level|None|VSM
Death Spell|N|6|Kills weak creatures in an area at once, with no save.|||10 yds./level|Instantaneous|30-ft. cube/level|None|VSM
Demishadow Magic|I|6|Like Shadow Magic, but for spells up to level 5.|||60 yds. + 10 yds./level|Special|Special|Special|VS
Disintegrate|T|6|The target turns to dust unless it saves.|||5 yds./level|Instantaneous|1 creature or 10 × 10 × 10 ft. cube|negates|VSM
Enchant an Item|EV|99|Prepares an object to hold permanent magic.||Special|Touch|Special|1 item|negates|VSM
Ensnarement|C|99|Lures a powerful being from another plane into a trap.||1 turn|10 yds.|Special|Special|negates|VSM
Extension III|T|6|Makes a spell of level 1 to 5 last longer.|||0|Special|Special|None|V
Eyebite|EI|6|Your gaze can charm, frighten, sicken or put to sleep.|||20 yds.|1 round/3 levels|1 creature|Special|VS
Geas|E|4|Puts a creature under a duty that it must fulfil.|||10 yds.|Special|1 creature|None|V
Glassee|T|10|Makes a stretch of metal, stone or wood as clear as glass.||1 rd.|Touch|1 rd./level|Special|None|VSM
Globe of Invulnerability|A|10|No spell of level 1 to 4 can enter the globe around you.||1 rd.|0|1 rd./level|5-ft. radius|None|VSM
Guards and Wards|TEV|99|Protects a stronghold with fog, locks and confusion.||3 turns|0|1 hr./level|Special|None|VSM
Invisible Stalker|C|10|Calls an unseen hunter that carries out one task.||1 rd.|10 yds.|Special|Special|None|VSM
Legend Lore|D|99|Uncovers legends about a person, place or thing.||Special|0|Special|Special|None|VSM
Lower Water|T|99|Lowers the water in an area by half.||1 turn|80 yds.|5 rds./level|10-ft./level square|None|VSM|r
Mass Suggestion|E|6|Like Suggestion, for a whole group.|||30 yds.|4 turns + 4 turns/level|1 creature/level|negates|VM
Mirage Arcana|TI|99|Hides or creates terrain and buildings in an illusion.||Special|10 yds./level|Special|10 ft./level radius|None|VS(Moptional)
Mislead|I|1|You vanish while a double of you walks on.|||10 yds.|1 rd./level|Special|None
Monster Summoning IV|C|6|Calls dangerous monsters to fight for you.|||Special|5 rds. + 1 rd./level|60-yd. radius|None|VSM
Mordenkainen's Lucubration|T|1|You recall a spell you cast in the last day.|||0|Instantaneous|The caster|None|VS
Move Earth|T|99|Reshapes hills and banks of soil.||Special|10 yds./level|Permanent|Special|None|VSM
Otiluke's Freezing Sphere|TV|6|Cold as a freezing globe, a ray, or a small grenade.|||Special|Special|Special|Special|VSM
Part Water|T|99|Opens a dry path through water.||1 turn|10 yds./level|5 rds./level|20 ft. × 3 ft./level × 30 ft./level|None|VSM
Permanent Illusion|I|6|A full illusion that needs no attention and stays.|||10 yds./level|Permanent|20-ft. cube + 10-ft. cube/level|Special|VSM
Programmed Illusion|I|6|An illusion that starts when a condition is met.|||10 yds./level|Special|20-ft. cube + 10-ft. cube/level|Special|VSM
Project Image|TI|6|A double of you that can cast your spells from its place.|||10 yds./level|1 rd./level|Special|None|VSM
Reincarnation|N|99|Brings a dead person back in a different body.||1 turn|Touch|Permanent|Person touched|None|VSM
Repulsion|A|6|Pushes creatures in one direction away from you.|||0|1 round/2 levels|10 ft./level × 10 ft.|None|VSM
Shades|I|6|Creatures and magic of shadow, more real than before.|||30 yds.|1 rd./level|20-ft. cube|Special|VS
Stone to Flesh|T|6|Turns a petrified creature back to flesh. Reversed, it petrifies.|||10 yds./level|Permanent|1 creature|Special|VSM|r
Tenser's Transformation|TV|6|You become a raging warrior, and can't cast while it lasts.|||0|1 rd./level|The caster|None|VSM
Transmute Water to Dust|T|5|Dries up a great amount of water.|||60 yds.|Permanent|10-ft. cube/level|None (special)|VSM|r
True Seeing|D|10|You see things as they are, through every illusion.||1 rd.|Touch|1 rd./level|Line of sight, max. 60 ft.|None|VSM
Veil|I|6|Makes your group look like any other creatures.|||10 yds./level|1 turn/level|20-ft. cube/level|None|VS
#W7
Banishment|A|7|Forces creatures of other planes to go home.|||20 yds.|Instantaneous|60-ft. radius|Special|VSM
Bigby's Grasping Hand|V|7|A giant hand that holds or pushes an enemy.|||10 yds./level|1 rd./level|Special|None|VSM
Charm Plants|E|99|Plants obey you.||1 turn|30 yds.|Permanent|10 × 30 ft.|negates|VSM
Control Undead|N|10|Puts up to six undead under your command.||1 rd.|60 ft.|3d4 rds. + 1 rd./level|1d6 undead|Special|VSM
Create Major Helm|E|99|Turns a chair into a major helm for a ship of up to 3 tons per level.||1 turn/level|10 yds.|1 day/level|1 seat|None|VSM||s
Delayed Blast Fireball|V|7|A stronger fireball that can wait up to five rounds.|dmg {L10}d6+{L10} half||100 yds. + 10 yds./level|Special|20-ft. radius|half|VSM
Drawmij's Instant Summons|C|1|Brings a prepared item straight to your hand.|||Infinite + special|Instantaneous|1 small object|None|VSM
Duo-Dimension|T|7|You become flat, and vanish when seen from the side.|||0|3 rds. + 1 rd./level|The caster|None|VSM
Finger of Death|N|5|Kills one creature unless it saves.|||60 yds.|Permanent|1 creature|negates|VS
Forcecage|V|4|Traps creatures in a cage of force.||3–4|10 yds./2 levels|6 turns + 1/level|20-ft. cube|None|VSspecial
Limited Wish|CV|99|Changes reality in a small way. It ages you a year.||Special|Unlimited|Special|Special|Special|V
Mass Invisibility|I|7|Hides a whole crowd, or even a ship's crew.|||10 yds./level|Special|60 × 60 yds.|None|VSM
Monster Summoning V|C|6|Calls very dangerous monsters to fight for you.|||Special|6 rds. + 1 rd./level|70-yd. radius|None|VSM
Mordenkainen's Magnificent Mansion|TC|99|A door to a grand house on another plane, with servants and food.||7 rds.|10 yds.|1 hr./level|300 sq. ft./level|None|VSM
Mordenkainen's Sword|V|7|A blade of force that you steer with your mind.|||30 yds.|1 rd./level|Special|None|VSM
Phase Door|T|7|A secret passage through a wall that only you can use.|||Touch|1 usage/2 levels|Special|None|V
Power Word, Stun|C|1|One creature with up to 90 hit points is stunned.|Stunned 1d4||5 yds./level|Special|1 creature|None|V
Prismatic Spray|C|7|Seven colored rays, each with a deadly effect.|||0|Instantaneous|70 × 15 ft. spray|Special|VS
Reverse Gravity|T|7|Everything in the area falls upward.|||5 yds./level|1 rd./level|30 ft. × 30 ft.|None|VSM
Sequester|AI|7|Hides a target from sight and scrying for weeks.|||Touch|1 week + 1 day/level|2-ft. cube/level|Special|VSM
Shadow Walk|EI|1|You travel quickly along the edge of the shadow plane.|||Touch|6 turns/level|Special|None|VS
Simulacrum|I|99|Makes a lasting copy of a creature, about half as able.||Special|Touch|Permanent|1 creature|None|VSM
Spell Turning|A|7|Sends spells back at those who cast them at you.|||0|Up to 3 rds./level|The caster|None|VSM
Statue|T|7|The target turns to stone and back as it likes.|||Touch|1 hr./level|Creature touched|Special|VSM
Teleport Without Error|T|1|Like Teleport, but you never miss.|||Touch|Instantaneous|Special|None|V
Vanish|T|2|Teleports an object away.|||Touch|Special|1 object|None|V
Vision|D|7|You ask for a vision about something. It may demand a price.|||0|Special|The caster|None|VSM
#W8
Antipathy-Sympathy|E|99|A place or object repels or attracts a kind of creature.||1 hr.|30 yds.|2 hrs./level|10-ft. cube or one item|Special|VSM
Bigby's Clenched Fist|V|8|A giant fist that strikes every round.|||5 yds./level|1 rd./level|Special|None|VSM
Binding|EV|99|Chains a creature by magic, for years if done well.||Special|10 yds.|Special|1 creature|Special|VSM
Clone|N|99|Grows a duplicate of a person.||1 turn|Touch|Permanent|1 clone|None|VSM
Demand|EV|99|A distant message that carries a suggestion.||1 turn|Unlimited|Special|1 creature|Special|VSM
Glassteel|T|8|Turns glass into something as strong as steel.|||Touch|Permanent|Object touched|None|VSM
Incendiary Cloud|TV|2|A smoke cloud that bursts into flame.|||30 yds.|4 rds. + 1d6 rounds|Special|half|VSM
Mass Charm|E|8|Charms a large number of creatures.|||5 yds./level|Special|30-ft. cube|negates|V
Maze|C|3|Sends the victim into a maze on another plane.|||5 yds./level|Special|1 creature|None|VS
Mind Blank|A|1|Total protection from magic that reads, influences or detects thoughts and feelings.|||30 yds.|1 day|1 creature|None|VS
Monster Summoning VI|C|8|Calls fearsome monsters to fight for you.|||Special|7 rds. + 1 rd./level|80-yd. radius|None|VSM
Otiluke's Telekinetic Sphere|TV|4|Like the Resilient Sphere, and you can move it.|||20 yds.|2 rds./level|sphere with diameter of 1 ft./level|negates|VSM
Otto's Irresistible Dance|E|5|Your touch makes a creature dance, helpless.|Stunned 1d4+1||Touch|1d4+1 rounds|Creature touched|None|V
Permanency|T|99|Makes certain spells last forever. It costs a point of Constitution.||2 rds.|Special|Permanent|Special|None|VS
Polymorph Any Object|T|10|Turns nearly anything into anything else.||1 rd.|5 yds./level|Variable|Special|Special|VSM
Power Word, Blind|C|1|Blinds creatures in an area with one word.|Blinded 1d4+1||5 yds./level|Special|15-ft. radius|None|V
Prismatic Wall|C|7|A wall of seven colors, each with its own danger.|||10 yds.|1 turn/level|4 ft./level wide × 2 ft./level high|Special|VS
Screen|DI|99|Hides an area from sight and scrying behind an illusion.||1 turn|0|1 hr./level|30-ft. cube/level|Special|VS
Serten's Spell Immunity|A|10|Strong bonuses against magic that controls the mind.||1 round/recipient|Touch|1 turn/level|Creature(s) touched|None|VSM
Sink|TE|8|The target sinks into the ground and stays there.|||10 yds./level|Special|1 creature or object, max. 1 cu. ft./level|Special|VS
Symbol|C|8|A rune that kills, stuns or terrifies when seen.|||Touch|Special|Special|Special|VSM
Trap the Soul|C|1|Locks a creature's life force in a gem.||Special + 1|10 yds.|Permanent until broken|1 creature|Special|VSM
#W9
Astral Spell|V|9|You and your friends travel through the Astral Plane.|||Touch|Special|Special|None|VS
Bigby's Crushing Hand|V|9|A giant hand that squeezes an enemy, harder every round.|||5 yds./level|1 rd./level|Special|None|VSM
Crystalbrittle|T|9|Metal becomes as fragile as crystal.|||Touch|Permanent|2 cu. ft./level|Special|VS
Energy Drain|VN|3|Your touch drains two levels.|||Touch|Permanent|1 creature|None|VSM
Foresight|D|10|You are warned of danger before it comes.||1 rd.|0|2d4 rds. + 1 rd./level|Special|None|VSM
Gate|C|9|Opens a door to another plane and calls a being through.|||30 yds.|Special|Special|None|VS
Imprisonment|A|9|Buries a creature alive, far below the ground, unaging.|||Touch|Permanent|1 creature|None|VS|r
Meteor Swarm|V|9|Four or eight great fireballs fall at once.|||40 yds. + 10 yds./level|Instantaneous|Special|half|VS
Monster Summoning VII|C|9|Calls the mightiest monsters to fight for you.|||Special|8 rds. + 1 rd./level|90-yd. radius|None|VSM
Mordenkainen's Disjunction|TE|9|Destroys nearly all magic near you, items included.|||0|Instantaneous|30-ft. radius|Special|V
Power Word, Kill|C|1|Kills one creature with up to 60 hit points, or several with 10 or fewer each.|||5 yds./2 levels|Permanent|10-ft. radius|None|V
Prismatic Sphere|AC|7|Seven globes of color protect you completely.|||0|1 turn/level|10-ft. radius|Special|V
Shape Change|T|9|You take one form after another, with most of its powers.|||0|1 turn/level|The caster|None|VSM
Succor|TE|99|A prepared object carries its holder to your home.||1 to 4 days|Touch|Special|1 individual|None|VSM|r
Temporal Stasis|T|9|Stops time for a creature until it is dispelled.|||10 yds.|Permanent|1 creature|None|VSM|r
Time Stop|T|9|Time stands still for everyone but you, for a few moments.|||0|Special|15-ft. radius|None|V
Weird|I|9|Like Phantasmal Killer, for a whole group.|||30 yds.|Concentration|20-ft. radius|Special|VS
Wish|C|99|Changes reality. The more you ask for, the more it costs.||Special|Unlimited|Special|Special|Special|V
#P1
Animal Friendship|n|99|A wild animal becomes your loyal companion.||1 hr.|10 yds.|Permanent|1 animal|negates|VSM
Bless|a|10|Friends not yet in melee get +1 to attack rolls, morale and saves against fear. Reversed, it curses enemies.|Blessed 6|1 rd.|60 yds.|6 rds.|50-ft. cube|None|VSM|r
Combine|a|10|Several priests join to lift one of them to a higher level.||1 rd.|Touch|Special|Circle of priests|None|VS
Command|c|1|One creature obeys a single word, such as halt, flee or drop, for one round.|Prone 1||30 yds.|1 rd.|1 creature|None
Create Air|e|99|Gives fresh air to one person per two levels. Reversed, it fouls the air around one target.||2 rds.|30 yds.|Permanent|1 person/2 levels|None|VSM|r|s
Create Water|e|10|Makes four gallons of water per level.||1 rd.|30 yds.|Permanent|Up to 27 cu. ft.|None|VSM|r
Cure Light Wounds|h|5|Your touch heals 1d8 points. Reversed, it wounds for 1d8.|heal 1d8||Touch|Permanent|Creature touched|None|VS|r
Detect Evil|a|10|You sense evil coming from creatures, objects or places in a path in front of you.||1 rd.|0|1 turn + 5 rds./level|10 ft. × 120 yds.|None|VSM|r
Detect Magic|d|10|You see the glow of magic in front of you, and whether it is faint or strong.||1 rd.|0|1 turn|10 ft. × 30 yds.|None|VSM
Detect Poison|d|4|Shows whether something is poisonous, and perhaps with what.|||0|1 turn + 1 rd./level|Special|None|VSM
Detect Snares and Pits|d|4|You notice traps, chiefly outdoor ones, in front of you.|||0|4 rds./level|10 × 40 ft.|None|VSM
Endure Heat or Cold|t|10|The target is comfortable in extreme heat or cold.||1 rd.|Touch|1½ hrs./level|Creature touched|None|VS
Entangle|p|4|Plants in an area wrap around everyone there and hold them. Needs plants nearby.|Held 10 save||80 yds.|1 turn|40-ft. cube|half|VSM
Faerie Fire|w|4|A pale glow outlines creatures. Attacks against them get +2 in the dark, or +1 in twilight.|||80 yds.|4 rds./level|10 sq. ft/level within a 40-ft. radius|None
Invisibility to Animals|n|4|Animals don't notice the targets.|||Touch|1 turn + 1 rd./level|1 creature/level|None|SM
Invisibility to Undead|m|4|Undead of 4 Hit Dice or less ignore the target. Stronger ones get a save.|||Touch|6 rds.|1 creature|Special|VSM
Light|l|4|Makes a 20-foot globe of light that you place on a spot or object. Cast at the eyes, it blinds.|Blinded save||120 yds.|1 hr. + 1 turn/level|20-ft.-radius globe|Special|VS|r
Locate Animals or Plants|ndp|10|Shows the direction to a kind of animal or plant.||1 rd.|100 yds. + 20 yds./level|1 rd./level|20 yds./level × 20 ft.|None|VSM
Magical Stone|b|4|Up to three pebbles become magic. Each hits for 1d4, or 2d4 against undead.|||Touch|Special|3 pebbles|None|VSM
Pass Without Trace|p|10|The target leaves no tracks or scent.||1 rd.|Touch|1 turn/level|1 creature|None|VSM
Protection from Evil|t|4|Evil attackers get -2 to hit the target, who gets +2 to saves. Summoned creatures can't touch them.|||Touch|3 rds./level|1 creature|None|VSM|r
Purify Food and Drink|a|10|Makes spoiled food and water safe.||1 rd.|30 yds.|Permanent|1 cu. ft./level, in 10 sq. ft.|None|VS|r
Remove Fear|c|1|Gives courage: +4 to saves against fear, and a new save for someone already afraid.|cure Afraid||10 yds.|Special|1 creature/4 levels|Special|VS|r
Sanctuary|t|4|Enemies must save to attack the target directly. It ends if the target attacks.|||Touch|2 rds. + 1 rd./level|1 creature|None|VSM
Shillelagh|bp|2|Your oak club or staff becomes magic: +1 to hit, 2d4 damage, or 1d4+1 to large creatures.|||Touch|4 rds. + 1 rd./level|1 oak club|None|VSM
#P2
Aid|m|5|Like Bless for one creature, plus 1d8 extra hit points while it lasts.|Blessed 1+{L}||Touch|1 rd. + 1 rd./level|1 creature|None|VSM
Augury|d|99|Shows whether an action soon will bring good or ill.||2 rds.|0|Special|Special|None|VSM
Barkskin|pt|5|Skin turns tough as bark: AC 6, and 1 better for every four caster levels.|||Touch|4 rds. + 1 rd./level|1 creature|None|VSM
Chant|b|99|While you keep chanting, your side gets +1 to attacks, damage and saves, and enemies get -1.|Blessed 6|2 rds.|0|Time of chanting|30-ft. radius|None|VS
Charm Person or Mammal|n|5|Like Charm Person, and it works on mammals too.|Charmed save||80 yds.|Special|1 person or mammal|negates|VS
Contact Home Power|a|99|Lets you regain your spells for a week in a sphere where your god isn’t known. It doesn’t work in the phlogiston.||1 turn|Unlimited|1 week|The caster|None|VSM||s
Detect Charm|d|10|Shows whether someone is charmed or controlled.||1 rd.|30 yds.|1 turn|1 creature/rd.|negates|VS|r
Detect Powers|d|10|Cast outside a crystal shell, it tells whether your god, or one like it, is known inside.||1 rd.|240 yds.|1 turn|1 crystal shell|None|VSM||s
Dust Devil|e|99|A small whirlwind that serves you and blows out flames.||2 rds.|30 yds.|2 rds./level|5 × 4 ft. cone|None|VS
Enthrall|c|10|Holds a crowd's attention while you speak.||1 rd.|0|Special|90-ft. radius|negates|VS
Find Traps|d|5|You see traps, magical or mechanical, in front of you.|||0|3 turns|10 ft. × 30 yds.|None|VS
Fire Trap|e|99|A closed object bursts into flame when opened.||1 turn|Touch|Permanent until discharged|Object touched|half|VSM
Flame Blade|e|4|A blade of fire appears in your hand. It does more to undead, and to things that burn easily.|atk 1d4+4||0|4 rds. + 1 rd./2 levels|3-ft. long blade|None|VSM
Goodberry|p|10|Berries that feed a person for a day and heal a hit point.|heal 1|1 rd.|Touch|1 day + 1 day/level|2d4 fresh berries|None|VSM|r
Heat Metal|e|5|Metal turns burning hot. Bad news for someone in armor.|||40 yds.|7 rds.|Special|Special|VSM|r
Hold Person|c|5|Freezes one to four people in place. They stay aware, but can't move or speak.|Held {2L} save||120 yds.|2 rds./level|1d4 persons in 20-ft. cube|negates|VSM
Know Alignment|d|10|You read a creature's alignment from its aura.||1 rd.|10 yds.|1 turn|1 creature or object|negates|VS|r
Messenger|n|10|A small animal carries your note.||1 rd.|20 yds./level|1 day/level|1 creature|negates|VS
Obscurement|w|5|A misty vapor hides everyone in the area.|||0|4 rds./level|(level × 10)-ft. sq.|None|VS
Produce Flame|e|5|A flame in your palm that lights the way or can be thrown.|||0|1 rd./level|Special|None|VS
Resist Fire|t|5|The target ignores normal heat, gets +3 to saves against fire, and takes half damage from it.|||Touch|1 rd./level|1 creature|None|VSM
Silence 15' Radius|g|5|No sound at all within 15 feet. Nobody inside can speak or cast spells that need words.|||120 yds.|2 rds./level|15-ft.-radius|None|VS
Slow Poison|h|1|Holds back a poison for hours, giving time to find a cure.|cure Poisoned||Touch|1 hr./level|1 creature|None|VSM
Snake Charm|n|5|Calms snakes with total hit points up to your own.|||30 yds.|Special|30-ft. cube|None|VS
Speak With Animals|nd|5|You talk with one kind of animal.|||0|2 rds./level|1 animal within 30 ft.|None|VS
Spiritual Hammer|b|5|A hammer of force strikes where you point it while you concentrate. It gets magic bonuses at higher levels.|atk 1d4+1+{S}||10 yds./level|3 rds. + 1 rd./level|Special|None|VSM
Trip|p|5|Makes a vine, rope or stick trip those who pass.|||Touch|1 turn/level|1 object up to 10 ft. long|negates|VS
Warp Wood|p|5|Bends wood out of shape, such as doors, arrows or planks.|||10 yds./level|Permanent|Special|Special|VS|r
Withdraw|t|5|Time slows for others while you think or heal yourself.|||0|Special|The caster|None|VS
Wyvern Watch|g|5|A misty guardian paralyzes the first intruder.|||30 yds.|up to 8 hrs.|10-ft. radius|negates|VSM
#P3
Animate Dead|m|10|Raises bones or bodies as skeletons or zombies that obey simple orders.||1 rd.|10 yds.|Permanent|Special|None|VSM
Call Lightning|w|99|Calls down a bolt every ten minutes while it storms.|dmg 2d8+{L}d8 half|1 turn|360 yds.|1 turn/level|10-ft. radius|half|VS
Continual Light|l|6|A globe as bright as day that lasts until dispelled.|||120 yds.|Permanent|60-ft. radius|Special|VS|r
Create Food and Water|r|99|Feeds three people a day per level.||1 turn|10 yds.|Special|1 cu. ft./level|None|VS
Cure Blindness or Deafness|m|10|Your touch cures most blindness or deafness. It can't replace lost eyes or ears.|cure Blinded|1 rd.|Touch|Permanent|1 creature|Special|VS|r
Cure Disease|m|10|Your touch cures most diseases. It doesn't stop the person catching them again.||1 rd.|Touch|Permanent|1 creature|None|VS|r
Dispel Magic|t|6|Tries to end spells and magic effects in an area. Stronger casters are harder to undo.|||60 yds.|Special|30-ft. cube or 1 item|None|VS
Feign Death|m|1|The target seems dead, and feels no harm while it lasts.||½|Touch|1 turn + 1 rd./level|Person touched|None|V
Flame Walk|e|5|The target walks through normal fire unharmed.|||Touch|1 rd. + 1/level|Creature(s) touched|None|VSM
Glyph of Warding|g|99|A hidden sign that blasts whoever crosses it.||Special|Touch|Until discharged|Special|Special|VSM
Hold Animal|n|6|Freezes one to four animals in place.|Held {2L} save||80 yds.|2 rds./level|1–4 animals in 40-ft. cube|negates|VS
Locate Object|d|99|Shows the direction to an object you know, if it is near.||1 turn|60 yds. + 10 yds./level|8 hrs.|1 object|None|VSM|r
Magical Vestment|t|10|Your vestment protects like chain mail (AC 5), and 1 better for every three levels above 5th.||1 rd.|0|5 rds./level|The caster|None|VSM
Meld Into Stone|e|6|You step into stone and hide there.|||0|8 rds. + 1d8 rds.|The caster|None|VSM
Negative Plane Protection|mt|10|Guards against one level-draining touch.||1 rd.|Touch|Special|1 creature|None|VS
Plant Growth|p|10|Plants grow into a tangle, or fields give a richer harvest.||1 rd.|160 yds.|Permanent|Special|Special|VSM
Prayer|b|6|Your side gets +1 to attacks, damage and saves, and enemies get -1. No need to keep going, unlike Chant.|Blessed {L}||0|1 rd./level|60-ft. radius|None|VSM
Protection from Fire|et|6|Soaks up fire damage for the target.|||Touch|Special|1 creature|None|VSM
Pyrotechnics|e|6|A fire bursts into blinding fireworks or thick smoke.|||160 yds.|Special|10 or 100 × fire|Special|VSM
Remove Curse|t|6|Lifts a curse from a person, or frees them from a cursed item. The item stays cursed.|||Touch|Permanent|Special|Special|VS|r
Remove Paralysis|t|6|Frees one creature from paralysis, hold or slow. With two to four targets, each gets a new save instead.|cure Paralyzed||10 yds./level|Permanent|1d4 creatures in 20-ft. cube|None|VS
Snare|p|99|A nearly invisible trap from a vine or rope.||3 rds.|Touch|Until triggered|2-ft. diameter + 2 in./level|None|VSM
Speak With Dead|d|99|A corpse answers a few questions.||1 turn|1|Special|1 creature|Special|VSM
Spike Growth|p|6|Plants grow sharp spikes that wound those who walk there.|||60 yds.|3d4 turns + 1/level|10-ft. sq./level|None|VSM
Starshine|l|6|Soft light, as from the stars, over an area outdoors.|||10 yds./level|1 turn/level|10-ft. sq./level|None|VSM
Stone Shape|e|10|Shapes stone into any form you like.||1 rd.|Touch|Permanent|9 cu. ft. + 1 cu. ft./level|None|VSM
Summon Insects|n|10|A swarm stings and distracts one enemy.||1 rd.|30 yds.|1 rd./level|1 creature|None|VSM
Tree|p|6|You take the form of a small tree or shrub.|||0|6 turns + 1 turn/level|The caster|None|VSM
Water Breathing|e|6|The target can breathe under water.|||Touch|1 hr./level|1 creature|None|VS|r
Water Walk|e|6|The target walks on water or mud as if on land.|||Touch|1 turn + 1 turn/level|Special|None|VSM
#P4
Abjure|u|10|Sends a creature back to its own plane.||1 rd.|10 yds.|Special|1 creature|Special|VSM
Animal Summoning I|nu|7|Calls up to eight animals of 4 Hit Dice or less.|||1 mi. radius|Special|Special|None|VS
Call Woodland Beings|u|99|Calls dryads, pixies, satyrs or the like.||Special|100 yds./level|Special|Special|negates|VSM
Cloak of Bravery|c|6|Gives courage against fear.|||Touch|Special|1 creature|negates|VSM|r
Control Temperature, 10' Radius|w|7|Makes the air around you warmer or colder.|||0|4 turns + 1 turn/level|10-ft. radius|None|VSM
Cure Serious Wounds|h|7|Your touch heals 2d8+1 points. Reversed, it wounds for as much.|heal 2d8+1||Touch|Permanent|1 creature|None|VS|r
Detect Lie|d|7|You know when somebody lies.|||30 yds.|1 rd./level|1 creature|negates|VSM|r
Divination|d|99|Gives useful advice about a goal within a week.||1 turn|0|Special|Special|None|VSM
Free Action|c|7|The target moves and fights normally under water and against webs, slow and hold spells.|cure Held||Touch|1 turn/level|1 creature|None|VSM
Giant Insect|n|7|Turns insects into giant ones that obey you.|||20 yds.|Permanent|1 to 6 insects|None|VSM|r
Hallucinatory Forest|p|7|A false forest appears.|||80 yds.|Permanent|40-ft. sq./level|None|VS|r
Hold Plant|p|7|Stops plants and plant creatures from moving.|||80 yds.|1 rd./level|1d4 plants in 40-ft. sq.|negates|VS
Imbue With Spell Ability|c|99|Lends one or two of your spells to someone else.||1 turn|Touch|Until used|Person touched|None|VSM
Lower Water|e|99|Lowers the water in an area.||1 turn|120 yds.|1 turn/level|Special|None|VSM|r
Neutralize Poison|h|7|Makes the poison in a creature or object harmless.|cure Poisoned||Touch|Permanent|1 creature or 1 cu. ft. of substance/2 levels|None|VS|r
Plant Door|p|7|Opens a path through trees or thick growth.|||Touch|Special|Special|None|VSM
Produce Fire|e|7|Sets an area ablaze for a round.|||40 yds.|1 rd.|12-ft. sq.|None|VSM|r
Protection from Evil, 10' Radius|t|7|The first-level spell, for everyone near the target.|||Touch|1 turn/level|10-ft. radius|None|VSM|r
Protection from Lightning|tw|7|Soaks up lightning damage for the target.|||Touch|Special|1 creature|None|VSM
Reflecting Pool|d|99|Turns a pool into a scrying mirror.||2 hrs.|10 yds.|1 rd./level|Special|None|VSM
Repel Insects|nt|10|Keeps insects ten feet away.||1 rd.|0|1 turn/level|10-ft. radius|None|VSM
Softwood|p|10|Wraps people in living wood that keeps them asleep, safe and barely breathing while adrift in space.||1 rd.|Touch|Permanent, or 3 turns in open air|1 person/3 levels|negates|VSM||s
Speak With Plants|p|99|You talk with plants and may ask small favors.||1 turn|0|1 rd./level|30-ft. radius|None|VSM
Spell Immunity|t|10|The target is immune to one spell you know.||1 rd.|Touch|1 turn/level|1 creature|None|VSM
Sticks to Snakes|p|7|Turns sticks into snakes that attack.|||30 yds.|2 rds./level|1d4 sticks + 1 stick/level in a 10-ft. cube|None|VSM|r
Tongues|d|7|You speak and understand extra languages.|||0|1 turn|The caster|None|VS|r
#P5
Air Walk|e|8|The target walks on air as if on a gentle slope.|||Touch|1 hour + 1 turn/level|1 creature|None|VSM
Animal Growth|n|8|Doubles the size and Hit Dice of up to eight animals.|||80 yds.|2 rds./level|Up to 8 animals in a 20-ft. sq.|None|VSM|r
Animal Summoning II|nu|8|Calls up to six animals of 8 Hit Dice or less.|||60 yds./level|Special|Special|None|VS
Anti-Plant Shell|pt|8|Keeps plants and plant creatures out.|||0|1 turn/level|15-ft. diameter|None|VS
Atonement|a|99|Lifts the burden of a misdeed that wasn't willing.||1 turn|Touch|Permanent|1 person|None|VSM
Commune|d|99|Your deity answers a few yes-or-no questions.||1 turn|0|Special|Special|None|VSM
Commune With Nature|de|99|You learn about the land around you.||1 turn|0|Special|Special|None|VS
Control Winds|w|8|Raises or calms the wind in a wide area.|||0|1 turn/level|40-ft./level radius|None|VS
Create Minor Helm|c|99|Turns a chair into a minor helm for a ship of up to 2 tons per level. Without a chair it lasts days, not weeks.||1 turn/level|10 yds.|1 week/level|1 seat|None|VSM||s
Cure Critical Wounds|h|8|Your touch heals 3d8+3 points. Reversed, it wounds for as much.|heal 3d8+3||Touch|Permanent|1 creature|None|VS|r
Dispel Evil|tu|8|Sends summoned or enchanted evil creatures home.|||Touch|1 rd./level|1 creature|negates|VSM|r
Flame Strike|b|8|A column of fire roars down from the sky onto one spot.|dmg 6d8 half||60 yds.|Instantaneous|5 ft. radius × 30 ft. column|half|VSM
Insect Plague|b|99|A great cloud of biting insects drives creatures away.||1 turn|120 yds.|2 rds./level|180 ft. × 60 ft. cloud|None|VSM
Magic Font|d|99|Holy water in a font becomes a scrying mirror.||1 hour|Touch|Special|Special|None|VSM
Moonbeam|l|7|A beam of soft moonlight that shows true shapes.|||60 yds. + 10 yds./level|1 rd./level|5 ft. radius + special|None|VSM
Pass Plant|p|8|You step into a tree and out of another.|||Touch|Special|Special|None|VSM
Plane Shift|s|8|Moves you and others to another plane.|||Touch|Permanent|1 creature (special)|negates|VSM
Quest|c|8|Requires a person to perform a task for you.|||60 yds.|Until fulfilled|1 creature|negates|VSM
Rainbow|lw|7|Makes a magic bow of light, or a bridge.|||120 yds.|1 rd./level|Special|None|VSM
Raise Dead|m|10|Brings a dead human, dwarf, halfling, gnome or half-elf back, if their body survives the shock. They wake weak.||1 rd.|30 yds.|Permanent|1 person|Special|VS|r
Spike Stones|e|6|Stone grows sharp points that wound those who walk there.|||30 yds.|3d4 turns +1/level|10 ft. sq./level, 1 spike/sq. ft.|None|VSM
Transmute Rock to Mud|e|8|Turns natural rock into deep mud.|||160 yds.|Special|20-ft. cube/level|None|VSM|r
True Seeing|d|8|You see things as they are, through every illusion.|||Touch|1 rd./level|1 creature|None|VSM|r
Wall of Fire|e|8|A burning curtain that hurts all who are near or pass through.|||80 yds.|Special|Special|None|VSM
#P6
Aerial Servant|u|9|Calls a strong air spirit to fetch something.|||10 yds.|1 day/level|Special|None|VS
Animal Summoning III|nu|9|Calls up to four animals of 16 Hit Dice or less.|||100 yds./level|Special|Special|None|VS
Animate Object|ru|9|An object comes alive and attacks at your order.|||30 yds.|1 rd./level|1 cu. ft./level|None|VS
Anti-Animal Shell|nt|10|Keeps living animals ten feet away.||1 rd.|0|1 turn/level|10-ft. radius|None|VSM
Blade Barrier|rg|9|A wall of whirling blades: 8d8 to all who pass.|dmg 8d8||30 yds.|3 rds./level|5-60 ft. sq.|Special|VS
Conjure Animals|u|9|Calls mammals that fight for you.|||30 yds.|2 rds./level|Special|None|VS
Conjure Fire Elemental|e|99|Calls a fire elemental that serves you.||6 rds.|80 yds.|1 turn/level|Special|None|VS|r
Find the Path|d|99|You know the shortest way to a place.||3 rds.|Touch|1 turn/level|1 creature|None|VSM|r
Fire Seeds|e|10|Acorns or berries that burst into flame.||1 rd./seed|Touch|Special|Special|half|VSM
Forbiddance|t|99|Seals an area against travel by magic and against enemies.||6 rds.|30 yds.|Permanent|60-ft. cube/level|Special|VSM
Heal|h|10|Cures disease and nearly all wounds, leaving 1d4 points.||1 rd.|Touch|Permanent|1 creature|None|VS|r
Heroes' Feast|r|99|A feast that heals and gives courage for half a day.||1 turn|10 yds.|1 hour|1 feaster/level|None|VSM
Liveoak|p|99|Turns an oak into a guardian.||1 turn|Touch|1 day/level|1 oak tree|None|VSM
Part Water|e|99|Opens a dry path through water.||1 turn|20 yds./level|1 turn/level|3 ft./level × 20 yds./level × 30 yds.|None|VSM
Speak With Monsters|d|9|You talk with any creature that can speak at all.|||30 yds.|2 rd./level|The caster|None|VS
Stone Tell|de|99|Stones tell you what they have seen.||1 turn|Touch|1 turn|1 cu. yd.|None|VSM
Transmute Water to Dust|e|8|Dries up a great amount of water.|||60 yds.|Permanent|1 cu. yd./level|Special|VSM|r
Transport Via Plants|p|4|You travel from one plant to another, any distance.|||Touch|Special|Special|None|VS
Turn Wood|p|9|Pushes back everything made of wood.|||0|1 rd./level|20 ft./level × 120 ft.|None|VS
Wall of Thorns|rp|9|A tangle of sharp thorns that hurts all who push through.|||80 yds.|1 turn/level|One 10-ft. cube/level|None|VS
Weather Summoning|w|99|Calls weather that fits the season.||1 turn|0|Special|Special|None|VS
Word of Recall|u|1|Takes you home at once, to a place you prepared.|||0|Special|The caster|None|V
#P7
Animate Rock|e|10|A great stone comes alive and obeys you.||1 rd.|40 yds.|1 rd./level|2 cu. ft./level|None|VSM
Astral Spell|s|99|You and your friends travel through the Astral Plane.||½ hour|Touch|Special|Special|None|VS
Changestaff|rp|4|Your staff becomes a treant-like ally.|||Touch|Special|The caster's staff|None|VSM
Chariot of Sustarre|re|99|A flaming chariot carries you through the air.||1 turn|10 yds.|12 hours|Special|None|VSM
Confusion|c|10|Creatures act at random each round.||1 rd.|80 yds.|1 rd./level|1d4 creatures in 40-ft. sq.|Special|VSM
Conjure Earth Elemental|eu|99|Calls an earth elemental that serves you.||1 turn|40 yds.|1 turn/level|Special|None|VS|r
Control Weather|w|99|Changes the local weather for hours.||1 turn|0|4d12 hours|4d4 sq. miles|None|VSM
Creeping Doom|nu|10|A mass of biting insects kills all it covers.||1 rd.|0|4 rds./level|Special|None|VS
Earthquake|e|99|The ground shakes, cracks and brings down buildings.||1 turn|120 yds.|1 rd.|5-ft. diameter/level|None|VSM
Exaction|cu|10|Demands a service of a being from another plane.||1 rd.|10 yds.|Special|1 creature|None|VSM
Fire Storm|e|10|Sheets of flame fill a large area.|dmg 2d8+{L} half|1 rd.|160 yds.|1 rd.|two 10-ft. cubes/level|half|VS|r
Gate|u|5|Opens a door to another plane and calls a being through.|||30 yds.|Special|Special|None|VS
Holy Word|b|1|One word drives off, stuns or kills evil creatures.|||0|Special|30-ft. radius|None|V|r
Regenerate|m|99|Lost limbs and organs grow back.||3 rounds|Touch|Permnanent|1 creature|None|VSM
Reincarnate|m|99|Brings a dead person back in a different body.||1 turn|Touch|Permanent|1 person|None|VS
Restoration|m|99|Gives back a level lost to draining.||3 rds.|Touch|Permanent|1 creature|None|VS|r
Resurrection|m|99|Brings back someone long dead, at full health.||1 turn|Touch|Permanent|1 creature|None|VSM|r
Succor|u|99|A prepared object carries its holder to your home.||1 day|Touch|Special|1 person|None|VSM|r
Sunray|l|4|A blinding beam that burns undead.|||10 yds./level|1+1d4 rds.|5-ft. radius (special)|Special|VSM
Symbol|g|3|A rune that brings hopelessness, pain or persuasion.|||Touch|1 turn/level|60 ft. radius|negates|VSM
Transmute Metal to Wood|e|10|Turns metal armor and weapons to wood.||1 rd.|80 yds.|Permanent|1 metal object|Special|VSM
Wind Walk|e|10|You and others drift through the air as mist.||1 rd.|Touch|1 hour/level|Caster + 1 person/8 levels|None|VSM`;
