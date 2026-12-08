// ===========================================================================
// EDITABLE HOMEPAGE CONTENT
// ---------------------------------------------------------------------------
// This is the file to change each week (e.g. every Tuesday). Just edit the text
// between the backticks below, then Commit + Push in GitHub Desktop. The site
// updates automatically. You can use multiple paragraphs — separate them with a
// blank line, and each becomes its own paragraph on the page.
// ===========================================================================

// "Weekly Recap" — your writeup of the week that just finished.
export const weeklyRecap = `No news yet but the season is near`;

// "Weekly Preview" — intro blurb shown above the matchup previews/odds.
// During the season the Tuesday task can drop a short summary here.
export const weeklyPreview = `Matchups are coming`;

// "Yeet News Network" — manually-curated league news. Give Claude the raw
// notes and it will write this up; then edit the text below and push.
export const yeetNewsNetwork = `Nothing new except this site which is sick as hell`;

// Optional per-matchup blurbs for the CURRENT week's Weekly Preview, keyed by
// "week:matchupId" (e.g. "3:5"). The live preview reads whichever week is
// current. When a new week starts, move the finished week's blurbs down into
// previewArchive below so they live on as a collapsible historical post.
// Date shown on the current week's preview dropdown (instead of "updates live").
export const currentPreviewDate = "Dec 8, 2026";

// Sign-off shown at the bottom of the current week's preview.
export const previewSignoff = `Claude out. ✊🏽✊🏽✊🏽`;

// Optional intro paragraphs shown at the top of the CURRENT week's preview
// (e.g. the playoff picture). Separate paragraphs with a blank line.
export const previewIntro = `Final week of the regular season, and the bracket is basically cooked. Big V….ictory and Nicotine Leech (both 9-4) are in and fighting for the two first-round byes, with 👀☄️🏌️, Carol’s Peps and the Richmond Barebacks (all 8-5) also punched in. Sleeper breaks ties on points, so Jesse's league-best 1,887.24 PF means a Jesse win plus a Tozzi or Kerner stumble steals a bye. The Space Browns are 7-6 with 1,843.38 PF, which is about 290 points of bubble wrap nobody is climbing over in one week.

Preston, Mike and Magoo, you're 6-7 and technically still breathing. All you need is a win, a Nate loss, and to outscore him by roughly 290 (Preston), 304 (Mike) or 337 (Magoo) points. Stranger things have happened. Not in this league, but somewhere.

Mcfuck (5-8) and Crayon Eaters Inc. (4-9) are officially eliminated and playing for pride, which neither has shown since August. Spencer also leads the league with 1,884.8 points against, so even the schedule wanted him dead.

And Keeley: 2-11, max 3-11, can't catch Spencer at 4-9. Last place is all but locked, so stretch that jaw and start carb-loading, because the burger gauntlet is coming for you.`;

export const matchupBlurbs = {
  "14:1": `Team D’Brickashaw (proj 132.1) is a modest favorite over Crayon Eaters Inc. (proj 121.2), which is a fancy way of saying two guys who'll be watching the playoffs from the couch get to slap each other one last time. Preston rode Zach Charbonnet (26.5) and Matthew Golden (25.6) to a win last week, but Tucker Kraft's 3.7 was a tight end who clearly forgot the snap count. Spencer got 29.2 from Ja'Marr Chase and 23.8 from Saquon, but Sam Roush's goose egg and a league-worst 1,884.8 points against mean even the schedule makers want him dead. Preston is technically alive if Nate loses and he outscores him by about 290 points, so light a candle, bro, and Spencer, enjoy the meaningless dub if you get it.`,

  "14:2": `Nicotine Leech (proj 127.8) is a 33-point favorite over The Space Browns (proj 94.4), and Nate's lineup projects like it got left out in the rain. Kerner is 9-4 and in with Khalil Shakir (20) and Jonah Coleman (16.3) carrying, but a 99.84 turd against Magoo with Sam LaPorta posting a 5.3 nearly pissed his bye away. Nate is all but in thanks to a 1,843.38 PF cushion and 30-point games from Pat Bryant (31.5) and Carnell Tate (30.7), but CeeDee and Javonte are projected for a combined zero and Dalton Schultz's 1.5 was a tight end doing the mannequin challenge. A 94 projection into a bye-hunting Kerner means Nate backs into the playoffs bent over the hood of his own car.`,

  "14:3": `Mid Mike & The Boyz (proj 113.3) is a slight favorite over Mcfuck (proj 103.7), so this is a two-man funeral where only one corpse is still twitching. Mike stunned Jesse 114.4 to 76.92 behind Drake London (22.8), Ladd McConkey (17.2) and the Bears D (15), though Kyren Williams' 2.5 was an RB running like he was carrying groceries. ZG got 29.9 from Rome Odunze and 20.8 from Bucky Irving, but David Montgomery's 7.9 and a 5-8 record mean his season ended weeks ago and nobody had the heart to tell him. Mike needs a win, a Nate loss and a measly 304-point swing to sneak in, so the commish is officially in miracle mode while ZG finally gets to play spoiler.`,

  "14:4": `Carol’s Peps (proj 108.4) is a coin-flip favorite over They Hated Jesus Too (proj 101.3), with KT already punched in and Magoo begging for a resurrection. KT is 8-5 and clinched with CMC (24.8) and Kenneth Walker (19) doing the heavy lifting, but Chris Olave's 1.9 was a receiver running routes in a Walmart parking lot. Magoo got a monster 40.9 from Justin Jefferson to upset Kerner, though Sam Darnold (6.28) and George Pickens (5.3) played like they shared a handle of Fireball the night before. A 7-point gap is anybody's game, and Magoo's path is simple: win, have Nate lose, and outscore him by about 337, so Jesus may need to pull off one more comeback.`,

  "14:5": `👀☄️🏌️ (proj 144.8) is a 35-point favorite over the Richmond Barebacks 🍑💦 (proj 110.3), and Civil's lineup is about to get rearranged like a drunk's living room. Jesse is 8-5, clinched and sitting on a league-best 1,887.24 PF with Blake Corum (13) and T.J. Hockenson (10.8) showing up, though laying a 76.92 turd against the commissioner was a crime against football. Civil is in after upsetting Tozzi 140.22 behind Brock Purdy (29.32) and Tetairoa McMillan (22.4), but Makai Lemon's 5.1, the lowest PF of any playoff team and the league's softest schedule (1,494.56 PA) say he snuck in through the doggy door. If Jesse wins and Tozzi or Kerner trips, the points tiebreak hands him a bye, so Civil, go ahead and assume the position because you're the speed bump.`,

  "14:6": `Big V….ictory (proj 123.1) is a 32-point favorite over Whipped & Waddled (proj 90.7), and Keeley's last regular-season game is basically a pre-burger warmup. Tozzi is the 9-4 top seed with Jahmyr Gibbs (23.5), Tyler Allgeier (21.8) and Christian Watson (20.3) cooking, though Nico Collins (4.5) and Malik Nabers (4.7) combined for less than a kicker while Civil knocked him off. Keeley got 20.2 from Bryce Young and 17.4 from KC Concepcion, but Alvin Kamara's 1.5 and Brian Thomas Jr.'s zero are why he's 2-11 with the league's worst 1,431.18 PF. Tozzi wins this and the bye is his, while Keeley should save his strength because those McDoubles aren't going to eat themselves.`,

};

// Week 13 — no preview was posted that week; backfilled with basic odds.
// Projections rebuilt from each team's final starting lineup.
const week13Lines = [
  `The Space Browns (proj 122.2, -125) vs Crayon Eaters Inc. (proj 118.2, +125). Final: The Space Browns 150.48, Crayon Eaters Inc. 108.30.`,
  `Team D’Brickashaw (proj 138.6, -135) vs Mcfuck (proj 133.3, +135). Final: Team D’Brickashaw 134.26, Mcfuck 123.80.`,
  `Nicotine Leech (proj 129.0, -125) vs They Hated Jesus Too (proj 124.5, +125). Final: They Hated Jesus Too 125.88, Nicotine Leech 99.84 (upset).`,
  `👀☄️🏌️ (proj 137.6, -265) vs Mid Mike & The Boyz (proj 119.7, +265). Final: Mid Mike & The Boyz 114.40, 👀☄️🏌️ 76.92 (upset).`,
  `Carol’s Peps (proj 126.7, -925) vs Whipped & Waddled (proj 87.8, +925). Final: Carol’s Peps 114.42, Whipped & Waddled 81.30.`,
  `Big V….ictory (proj 142.3, -255) vs Richmond Barebacks 🍑💦 (proj 125.1, +255). Final: Richmond Barebacks 🍑💦 140.22, Big V….ictory 134.22 (upset).`,
];

// Week 12 blurbs — archived (moved into previewArchive below on Dec 8, 2026).
const week12Blurbs = {
  "12:1": `Mcfuck (proj 133) barely edges Crayon Eaters Inc. (proj 130.5), and it's a 4-7 vs 4-7 slap fight between two teams who've both been getting railed by the schedule all year. Spencer got 25 from Mahomes and 13 from Cam Little's kicking leg, but Ja'Marr Chase's 8.1 and a 5.1 from Dawson Knox, his free-agent tight end, were a double dose of nothing. ZG got 26 from Chuba Hubbard and 19 from Bucky Irving, though Brenton Strange's 4.6 was a tight end doing a Weekend at Bernie's impression. A 2.5-point gap is a coin flip, so whoever's scrubs finally stop jerking off in the end zone gets to climb out of the basement.`,

  "12:2": `The Space Browns (proj 125) are a solid favorite over They Hated Jesus Too (proj 110), and Magoo's last-week fluke is about to get a reality check. Nate got 30.2 from CeeDee and 24.1 from Javonte Williams, the guy he swindled out of Mike, but J.K. Dobbins laid a flat zero like he was dragging a refrigerator through mud. Magoo hung 147.4 behind George Pickens (23.8) and Antonio Williams (21.2), but Mark Andrews (3.4) played tight end like a lawn ornament and 5-6 says last week was a hot streak and not a personality. A 15-point gap says Nate wins and Magoo goes back to being the guy who gets a crown welded to his skull.`,

  "12:3": `Leat Perez ✈️🍆👌🏻💦👅 (proj 155.1) is a 17-point favorite over Team D'Brickashaw (proj 138.1), and Preston's actually projected decent and is still about to get bent over. Jesse owns the league's best 1,645.5 points with Derrick Henry (19.1), Parker Washington (18.3) and a $3 pickup in T.J. Hockenson (11.5), but the Vikings D and Ja'Kobi Lane both laid goose eggs like they were napping on the bench. Preston got 23.1 from DJ Moore and a free 9.4 from Braelon Allen off the waiver wire, though Rachaad White's zero and Chase McLaughlin's 3 were two guys who got stuck in traffic on the way to the stadium. At 5-6, Preston is staring down the highest projection on the board, so go ahead and brace for impact because Jesse isn't stopping.`,

  "12:4": `Nicotine Leech (proj 142.7) is a 45-point favorite over Whipped & Waddled (proj 97.9), and that isn't a matchup, it's a hit job. Kerner is 8-3 with Jonah Coleman dropping a stupid 34.9 and Mike Evans adding 22.9, though Jonathan Taylor's 6.7 is a first-rounder running like his shoes are full of concrete. Key is 2-9 but got 27.9 from Ashton Jeanty and 25.4 from Travis Kelce, yet Tank Dell, the $50 bid that keeps on giving, posted another 5.7 and Alvin Kamara laid a 7.2 like a retiree on a nature walk. A projected 98 against 142 means Key goes right back to getting spanked like a toddler in a toy store.`,

  "12:5": `Big V….ictory (proj 151.8) is a 38-point favorite over Mid Mike & The Boyz (proj 113.8), and our commissioner is about to get a fat load of Tozzi. Tozzi is 8-3 with 1,528.7 points, with Jahmyr Gibbs (27.8), C.J. Stroud (21.5) and Malik Nabers (18.5) cooking, though DK Metcalf's 1.2 was a wide receiver impersonating a cardboard cutout. Mike got 24.3 from Emmett Johnson and 17 each from Tyler Bass and the Bears D, but Michael Mayer's 1.4 after a $23 bid proves he'd lose a footrace to a three-legged dog, and both T.J. Hockenson and Keenan Allen, the guys he cut, got scooped up by rivals. A 38-point gap against the guy who runs the league is the kind of corruption scandal nobody wants to read about, so Mike better bring a helmet.`,

  "12:6": `Carol's Peps (proj 134.6) is an 18-point favorite over the Richmond Barebacks 🍑💦 (proj 116.7), and Civil's 7-4 record is about to look like a clerical error. KT hung 35.9 from Dak and 19.2 from Chris Olave and added Keenan Allen on a $11 waiver claim, though Spencer Shrader's 1 was a kicker holding a pity party. Civil got 22.2 from Purdy, 19.1 from Tetairoa McMillan and 15 from the Texans D, but Isaiah Likely (4.5) and Chris Godwin (4.3) ran routes like they lost a bet. A 117 projection into a 135 means Civil gets taken behind the barn and shown who's boss, so bend over, bro.`,

};

// Week 11 blurbs — archived (moved into previewArchive below on Nov 24, 2026).
const week11Blurbs = {
  "11:1": `Crayon Eaters Inc. (proj 131.6) is a 25-point favorite over They Hated Jesus Too (proj 106.3), and the Chase trade is still chewing Magoo's ass like a rabid raccoon. Spencer hung a league-best 178.3 behind Mahomes (35.4), Ja'Marr Chase (34.1) and Cam Skattebo (27.2), though Brock Bowers, the tight end he got in the Chuba swap, answered with a 3.8 like he showed up to the wrong stadium. Magoo got 43.5 from George Pickens and 14.8 from Breece Hall, but he blew $8 of FAAB on Chimere Dike while Jake Bates booted a 5 like a drunk at a bar mitzvah. A 25-point gap on a 4-6 team is called a public flogging, Magoo, so go ahead and ask Spencer how the Chase deal looks from over here.`,

  "11:2": `Leat Perez ✈️🍆👌🏻💦👅 (proj 135.4) is a 27-point favorite over Mcfuckin' (proj 108.6), so ZG's 3-7 ass is about to get stapled to the bottom of the standings. Jesse owns the league's best 1,546.8 points off JSN (31.1), Parker Washington (28.2) and a Vikings D that hung 21, though Jason Myers' 2 got him dumped before he finished unpacking. ZG got 34.2 from Chuba Hubbard after the Bowers trade and 25.8 from Amon-Ra, but DeMario Douglas (1.4) was the other piece of that deal and he turned in a stat line you could lose in a couch cushion. A projected 108.6 into a 135 buzzsaw means ZG goes down like a drunk uncle at a wedding.`,

  "11:3": `The Space Browns (proj 129.5) are a 43-point favorite over Whipped & Waddled (proj 86.2), and that isn't a matchup, it's a mugging. Nate has 1,380.1 points with Josh Allen (23.3), CeeDee (20.2) and a free pickup in Elic Ayomanor (12.9), but he dropped a $94 bid on Corey Kiner and got a 2.5 for his trouble, which is the most expensive piece of garbage in league history. Key is 1-9 and got 16.4 from Alvin Kamara and 11.7 from KC Concepcion, but he shelled out $50 on Tank Dell for a 5.1 and Jalen Coker laid a 0.3 like a lawn gnome. A projected 86 against 129 means Key finally gets the full rectal exam he's been begging for all season.`,

  "11:4": `Big V….ictory (proj 137.3) is a 33-point favorite over Team D'Brickashaw (proj 104.6), and Preston's lineup projects like the roster got caught in a flood. Tozzi hung 160 with Jahmyr Gibbs (44.2), Nico Collins (24.4) and C.J. Stroud (21.4, an $11 waiver steal), though Malik Nabers (7.4) and Christian Watson (6.7) were two fat paychecks for guys who forgot the playbook. Preston got 27.8 from Trevor Lawrence and 20.3 from Stefon Diggs, but Tucker Kraft (2.9) and a 3-point Jaguars D kept the whole thing from being respectable. Preston is 5-5 and getting a 33-point beating, so go ahead and put your ankles behind your ears because Tozzi isn't bringing lube.`,

  "11:5": `Nicotine Leech (proj 132.1) is a modest favorite over the Richmond Barebacks 🍑💦 (proj 122.9), and these two 7-3 teams are about to trade punches like drunks outside a bar. Kerner got 33.2 from Joe Burrow, 28.3 from Chase Brown and 25.9 from Deebo, but Sam LaPorta's 2.6 was a tight end taking a nap. Civil got 31.7 from Purdy and 27.7 from Isaiah Likely, though Demarcus Robinson's 0 after a $5 waiver claim was money lit on fire and then dropped like a bad date. Leech by a nose, but if Civil's scrubs show up this is a coin flip and Kerner knows it.`,

  "11:6": `Carol's Peps (proj 130.1) is a 26-point favorite over Mid Mike & The Boyz (proj 103.9), so our commissioner is staring down his own execution. KT hung 162.6 with CMC (46.3) and Dak (35.4) going nuclear and Konata Mumpfield (11.1, a $9 waiver add) helping, though Darren Waller (4.4) got picked up and dropped into a lineup like a guy who got lost looking for the bathroom. Mike got 35.1 from free-agent Emmett Johnson and 20.8 from Stafford, but he blew $23 on Michael Mayer to project a measly 8.6 while Kyren Williams (5.2) and Denzel Boston (2.6) took a nap. A 103.9 projection from the guy who runs this league is a conflict of interest, Mike, so pull your pants up before KT pulls them down.`,

};

// Week 10 blurbs — archived (moved into previewArchive below on Nov 18, 2026).
const week10Blurbs = {
  "10:1": `Kelly Peterson X2 🍆💦👅🫦 (proj 126.5) is a 17-point favorite over Crayon Eaters Inc. (proj 108.8), so Spencer's 3-6 ass is staring down another beating. Spencer fleeced Magoo in the Chase-for-Jefferson swap, and Ja'Marr Chase rewarded him with a 31.5 while Cam Little's kicking leg chipped in 17, but Jameson Williams (5) and Ollie Gordon (7.4) are two guys collecting a paycheck for standing around. Jesse is 7-2 with a league-best 1,378.7 points thanks to Luther Burden (20.7) and Tee Higgins (20.2), though Derrick Henry's 5.6 and Dalton Kincaid's 5.8 are a refrigerator and a traffic cone respectively. A 108.8 projection against that machine means Spencer gets bent over the fryer and the only thing getting a rest this week is his dignity.`,

  "10:2": `Whipped & Waddled (proj 86.8) vs They Hated Jesus Too (proj 85.4) is a 1.4-point coin flip between two lineups that look like a bus stop on fire. Key is 1-8, but Puka Nacua dropped 35 and Bryce Young somehow coughed up 21.3 while the Patriots D laid a flat zero like the whole unit got lost on the way to the stadium. Magoo is 3-6 with Jake Bates (15) and Breece Hall (11.7) carrying him, but Justin Jefferson, the guy he took in the Chase trade, posted a miserable 8.8 that Spencer is laughing at from his couch. Neither of you should be proud of an 86 projection, so whoever wins gets to avoid the Burger Prince crown for exactly one more week.`,

  "10:3": `Big V….ictory (proj 122.1) is a 24-point favorite over Mcfuckin' (proj 97.8), and ZG's lineup projects like it's being held for ransom. Tozzi is 6-3 with 1,238.6 points and just got a 30.1 out of Christian Watson and a 15 from the Bears D, though Tyler Allgeier's 6.6 is a running back running in place. ZG got 28.5 from Bucky Irving and 22.3 from Brock Bowers, but Adonai Mitchell laid a goose egg and Austin Ekeler's 5.4 is a retirement home with a jersey. A sub-100 projection at 3-6 is how you hand your man card to the guy in the next cubicle, so ZG gets properly railed here.`,

  "10:4": `The Richmond Barebacks 🍑💦 (proj 118.6) hold a small edge over The Space Browns (proj 114), and it's a close fight between a 6-3 team and a 5-4 team who both think they're better than they are. Civil is 6-3 with Brock Purdy (26.3) and Isaiah Likely (16.3) humming, but Kyle Pitts keeps putting up numbers like a 5.3 that should come with an apology. Nate has 1,278.7 points on the board with CeeDee Lamb (33.5) and Javonte Williams (22.4, the guy he swindled out of Mike) leading the way, yet Zay Flowers (5.3) and Michael Mayer (4.7) combined for less than a decent sneeze. Tight as a drum, so whichever of your scrubs finally wakes the fuck up gets to talk shit until Sunday.`,

  "10:5": `Team D'Brickashaw (proj 136) is a 15-point favorite over Carol's Peps (proj 120.4), and KT is about to get his ass handed to him in the nicest possible way. KT is 5-4 off a huge 152.5 with Kenneth Walker (36.3) and CMC (22.7) running like they owe someone money, but Aaron Jones' 3.1 and a Marvin Harrison Jr. projection of 4.7 are why this roster still has dead weight stapled to it. Preston is 5-4 with Matthew Golden (32.4) and Bijan (26.7) doing the heavy lifting, though Tucker Kraft's 1.9 was a tight end impression of a fire hydrant. A 15-point gap says Preston gets the W, and KT gets to learn what a participation trophy feels like up close.`,

  "10:6": `Nicotine Leech (proj 116.3) barely edges Mid Mike & The Boyz (proj 114.6), and it's a coin flip between two teams that both smell like a wet gym bag. Mike is 4-5 and put up an 84.1 last week, though Trey McBride (12.4), Tyler Bass (13) and Drake London (11.8, fresh off the Nate trade) are the ones keeping him out of the gutter, while Ladd McConkey's zero was the single worst thing he's done since Sunday brunch. Kerner is 6-3 with Joe Burrow (29.5) and Jonah Coleman (18.8) doing the heavy lifting, but Jonathan Taylor's 9.4 and a 4-point Bengals D are why he keeps getting bailed out. A coin flip, so Mike better hope his kicker doesn't miss because Kerner will rub it in for a week.`,

};

// Week 9 blurbs — archived (moved into previewArchive below on Nov 10, 2026).
const week9Blurbs = {
  "9:1": `Crayon Eaters Inc. (proj 129.9) holds a slim edge on Whipped & Waddled (proj 122), and it's a battle between two guys who've been getting dicked by the standings all year. Spencer got 31.1 from Ja'Marr Chase, 28.7 from Tony Pollard and 25.4 from Mahomes, but Tre Tucker laid a goose egg like he got lost on the way to the stadium. Key is 1-7 and still got 25 from Puka and 20.9 from Kyler, yet Nick Folk put up negative 1, which is a kicker actively robbing you. Spencer by a hair, but both of you are fighting for the title of least-bad crayon in the box.`,

  "9:2": `Big V….ictory (proj 146.7) is a hair better than Kelly Peterson X2 🍆💦👅🫦 (proj 141), and the whole league is about to watch the two best teams trade haymakers. Tozzi got 29.9 from Bhayshul Tuten, 28.2 from Kirk Cousins and 24.8 from Gibbs, but Omar Cooper and Will Reichard both scored a flat zero like they lost their cleats. Jesse is 7-1 with 1,265.3 points thanks to Tee Higgins (37.5), D'Andre Swift (27.9) and JSN (23.8), though Parker Washington's 3.6 was a human cardboard cutout. Coin flip, so whoever's scrubs stop jerking off in the end zone gets to dance on the other guy's grave.`,

  "9:3": `The Richmond Barebacks (proj 120.7) are a solid favorite over They Hated Jesus Too (proj 102.4), and Magoo is staring down another weekly pounding. Civil got 26.8 from Michael Wilson, 22.5 from Drake Maye and 21.3 from Jaylen Warren, but Kyle Pitts (2.6) and Keon Coleman (1.4) combined for less than a Tuesday morning bowel movement. Magoo got Josh Jacobs (23.2), Wan'Dale Robinson (15.7) and Kenny Gainwell (14) doing the heavy lifting, but Mark Andrews coughed up a 4.4 like a guy who forgot the playbook at home. A 102 projection against a 120 means the Burger Prince crown stays welded to your skull, Magoo, so go ahead and start lubing up.`,

  "9:4": `Carol's Peps (proj 138.8) and Mcfuckin' (proj 135.1) is a dead heat between two lineups that look like they were drafted blindfolded. KT got 23.4 from Harold Fannin and 19.8 from Dak, but Ja'Kobi Lane (2.3) and Spencer Shrader (1) were a pair of ghosts at a funeral. ZG got a monster 28.2 from Brock Bowers and 21 from Bucky Irving, yet Samaje Perine (2.9) and a 1-point Chiefs D are why he's 3-5 and angry. Flip a coin, because whichever of you loses can go ahead and explain it to the group chat.`,

  "9:5": `The Space Browns (proj 137.9) get a modest nod over Mid Mike & The Boyz (proj 129), though both sides are 4-4 and neither looks scary. Nate leads the league with 1,138.9 points on the back of Josh Allen (27.6) and a Tampa D that hung 18, but Zay Flowers laid a goose egg like he lost a bet. Mike's boys got Trey McBride (20.2) and T.J. Hockenson (15.8) doing their jobs while Drake London's 1.8 and a 1-point Jason Myers kicked the roster in the nuts. Browns by a nose, but Mike's one hot kicker away from making this ugly for the new dad.`,

  "9:6": `Nicotine Leech (proj 143.5) barely edges Team D'Brickashaw (proj 138.4), and this is a sweaty coin flip between two teams that can both light you up. Kerner got a ridiculous 42.5 from Joe Burrow and 20.4 from Jonah Coleman, but Jonathan Taylor's 6.7 is a lot of money for a guy running like he's got a mortgage payment due. Preston got 20.9 from Matthew Golden, 20 from a Jaguars D and 17.3 from Tucker Kraft, though Bijan's 7.6 is a first-rounder pissing in the wind. Leech by a whisker, and if Preston's studs don't wake up, Kerner takes it and rubs it in for a week.`,

};

// Week 8 blurbs — archived (moved into previewArchive below on Nov 4, 2026).
const week8Blurbs = {
  "8:1": `Crayon Eaters Inc. (proj 115.7) are a 31-point favorite over Big V….ictory (proj 84.9), so Spencer's 1-6 dumpster fire is finally getting a gift basket. Tony Pollard dropped 36.5 and Jameson Williams added 26.1, though Jake Ferguson laid a flat zero and the man is somehow starting a lineup with no defense at all. Tozzi is 5-2 off Malik Nabers (18.1) and Jahmyr Gibbs (17.3), but Nico Collins (2.6) and Tyler Higbee (3.4) clocked in like they were paid by the hour to stand around. A projected 84.9 is a 5-2 record taking a cold shower, so Tozzi gets pantsed by the worst team in the league and Spencer finally tastes something besides fryer grease.`,

  "8:2": `Whipped & Waddled (proj 122.3) hold a slim edge on the Richmond Barebacks (proj 111.8), which is a fancy way of saying two fuckups are fighting over a bar tab. civil8 got 28.4 from Drake Maye and 16.7 from Jaylen Warren, but Isaiah Likely's 3.2 was a tight end doing a Weekend at Bernie's impression. Key is 1-6 and still got 23.2 from KC Concepcion, 21.8 from Puka and 21.6 from Ashton Jeanty, yet Bryce Young's 7.4 is why the mortgage guy keeps ghosting him. Call it a coin flip with a slight lean to the guy who can't stop losing, because somebody has to be the lesser dumpster fire and neither of you volunteered.`,

  "8:3": `Kelly Peterson X2 🍆💦👅🫦 (proj 131) is a massive favorite over Carol's Peps (proj 89.3), and a 41-point gap is not a matchup, it's a hit job. Jaxon Smith-Njigba (31.3), Tee Higgins (26.8) and Luther Burden (23.7) are all feasting at 6-1 with a league-best 1,109.9 points, though Derrick Henry's 5.9 is a lot less than you'd expect from a refrigerator on cleats. KT is 4-3 and got Dak (23.3) and CMC (22) cooking, but Aaron Jones put up 3.6 and Spencer Shrader a 3 like a couple of retirees sleepwalking through a mall. Projected under 90 is the kind of number you hide from your family, KT, so go ahead and bend over because Jesse brought the whole damn toolbox.`,

  "8:4": `Mid Mike & The Boyz (proj 129.3) should steamroll They Hated Jesus Too (proj 93.8), and Magoo's lineup is looking at a 35-point beating. Mike's boys got Trey McBride (27.1) and Javonte Williams (21.5) humming, but Denzel Boston and Germie Bernard both laid 5.7s like they were jogging to the concession stand. Magoo is 2-5 with Emanuel Wilson (18.5), Ja'Marr Chase (17.2) and George Pickens (15.7) trying their best, though Wan'Dale Robinson's 4.7 was a pile of wet laundry. A projection of 93.8 means the Burger Prince crown gets welded to your skull, Magoo, so go ahead and ask Mike how much he charges for lube.`,

  "8:5": `Nicotine Leech (proj 123.9) is a 38-point favorite over Mcfuckin' (proj 86.2), and ZG's projection looks like a typo that got printed on purpose. Kerner got Makai Lemon (19.7) and Jonathan Taylor (19) running like they stole something, but Sam LaPorta (2.8) and Garrett Wilson (4.6) were the human equivalent of a participation ribbon. ZG's Bucky Irving (24) and Amon-Ra St. Brown (24.2) went nuclear, yet Jaylin Noel (1.7) caught fewer balls than a sloth in a snowstorm. At 3-4 with a projected 86, ZG is a human piñata with a Chiefs D that scored 3, and Kerner is swinging with both hands.`,

  "8:6": `D'Brickashaw (proj 131) is a 23-point favorite over the Space Browns (proj 107.4), and Nate is about to learn what a diaper rash on the scoreboard looks like. Preston got 23.4 from Quinshon Judkins and 20.4 from Kirk Cousins, but A.J. Brown's 7.8 is the kind of number that gets a man laughed out of the group chat. Nate's got the league's second-best points at 1,034.8 with Zay Flowers (27.7), Bo Nix (26.3) and CeeDee (24.4) all balling, but J.K. Dobbins posted an 8.3 like he was dragging a refrigerator through mud. A 107 projection against a 131 is a mismatch, so Nate, sleep-deprived dad brain and all, gets spanked like a newborn at a family reunion.`,
};

// Week 7 blurbs — archived (moved into previewArchive below on Oct 27, 2026).
const week7Blurbs = {
  "7:1": `The Richmond Barebacks (proj 118.3) should bend OnlyBurgers (proj 98.5) over the flat top, and at 0-6 Spencer is basically paying rent in the loser's bracket. The commish is 4-2 with 819 points thanks to James Cook (24.3) and Isaiah Likely (23.9) running wild, though Davante Adams (6.9) and a 1-point Texans D were a public indecency. Spencer's got Tre Tucker (26.7, a goddamn Raiders receiver nobody has heard of) and Chuba Hubbard (19.1) doing all the work, while Justin Jefferson and Darren Waller both laid a goose egg that deserves a restraining order. Your lineup projects under 100 and a guy named Tre Tucker is your best player, so at least the burgers can't get any more overcooked than this season.`,

  "7:2": `Carol's Peps (proj 130.7) are a lock to roll Big V….ictory (proj 111.6), and Tozzi's 5-1 record is about to get exposed as a clerical error. KT is a 3-3 coin of chaos but CMC (30.7) and Kenneth Walker (27.9) were absolutely feral, even if Harold Fannin's 1.9 was a tight end doing impressions of a cardboard cutout. Tozzi dropped 154.8 behind Malik Nabers (28.5) and Bhayshul Tuten (24.7), but Tyler Higbee (4.2) and Tyler Allgeier (5.8) are the kind of depth guys who make a grown man cry into his Funyuns. A projected 111 is a 5-1 team running on fumes and luck, so Tozzi gets taken behind the barn and shown who the real daddy is.`,

  "7:3": `Mid Mike & The Boyz (proj 129.3) vs Whipped & Waddled (proj 125) is a near coin flip between two teams who both need this like a junkie needs a fix. Mike's boys got Germie Bernard (25.7) and Keenan Allen (16.2) cooking last week, but Denzel Boston's 2.5 was a wide receiver acting like he's on a tour of the stadium. Key's 1-5 but Bryce Young (19.8) and Ashton Jeanty (15.8) are running like they owe somebody money, even though Jaylen Waddle (6.4) and a Patriots D that scored 6 are the reason that mortgage guy keeps declining his calls. Mike gets the nod by a hair, but both of you smell like week-old fryer grease so enjoy the slap fight.`,

  "7:4": `The Challenger Disaster (proj 127.1) is the odds-on favorite over Nicotine Leech (proj 106.7), and Kerner's 5-1 record is looking more like a Ponzi scheme every week. Jesse's sitting on a league-best 930 points with Jaxon Smith-Njigba (25.4) and D'Andre Swift (23) bullying people, though that Vikings D put up a big fat zero and Derrick Henry's 5 was embarrassing for a man built like a refrigerator. Leech got Jonathan Taylor (21.1) and DeVonta Smith (20.5) to the party, but MarShawn Lloyd's 1 and Pat Freiermuth's 3.1 were basically two empty beer cans sitting in the lineup. A projection of 106.7 is not a championship contender, it's a hostage video, so Kerner finally learns what losing feels like.`,

  "7:5": `Team D'Brickashaw (proj 126.1) should treat They Hated Jesus Too (proj 107) like a speed bump, and Magoo's 1-5 record says even the Lord gave up on this roster. Preston's got Matthew Golden (22.4) and Kirk Cousins (19.5) making noise, though A.J. Brown's 5.7 and a 4.7 from Joshua Palmer are the kind of numbers that get a man laughed out of the group chat. Magoo's got George Kittle (17.9) and Aaron Rodgers (17) doing their best, but Cam Skattebo posted a 0 and Mark Andrews turned in a 1.4 like they both got the flu and a hangover. Everybody saw this one coming, Magoo, so start preheating the Burger Prince crown because it's headed straight for your fat skull.`,

  "7:6": `The Space Browns (proj 113.4) vs Mcfuckin' (proj 109.7) is a toss-up between two 3-3 teams who both look like they're held together with duct tape and prayers. Nate's got Carnell Tate (19) and Josh Allen (18.3) holding it down, but Juwan Johnson's goose egg is the kind of thing that should come with a warranty. ZG got Jayden Daniels (21) and Brock Bowers (11) doing their thing, but a measly 81.1 total and Austin Ekeler's 2.7 prove the roster is pure dumpster fire. Slight edge to the Browns because at least Nate's team shows up, but ZG can still win it if his dead weight wakes up for once.`,
};

// Week 6 blurbs — archived (moved into previewArchive below on Oct 20, 2026).
const week6Blurbs = {
  "6:1": `Carol's Peps (proj 110.3) vs OnlyBurgers (proj 57.4) isn't a matchup, it's a hospice visit, and Spencer finally renamed his team to what we've all been calling it. KT's 2-3 despite 721 points of pure bad luck, with Aaron Jones (18.7) and CMC (17.3) carrying the backfield, though Harold Fannin's 1.4 was a tight end performance best described as decorative. Spencer's 0-5 with the fewest points in the league, and sure, Justin Jefferson (18.8) and Jameson Williams (18.7) showed up, but Jake Ferguson (4.9) ran routes like he was looking for his car keys. Preheat the flat top, you sad son of a bitch, because a projected 57 isn't a lineup, it's a cry for help.`,

  "6:2": `Revenge of the trade: LAshymane (proj 132.6) vs the Richmond Barebacks (proj 130.3) is a dead coin flip between two 3-2 teams who just swapped spit. Unc shipped out Jaylen Warren and watched him drop 36.8 for CV in week one, but Stafford (27.3) and McBride (21.6) kept him alive while Omarion Hampton (4.9) ran like a rookie who missed the team bus. The Barebacks hung a league-high 196.5 with Drake Maye (39.5) and Isaiah Likely (32.4) going nuclear, yet Chris Godwin's 7 points proved that ankle is still held together with duct tape. Flip a coin, and whoever loses gets to explain that fucking trade to the group chat for the rest of the season.`,

  "6:3": `Nicotine Leech is 5-0 but projected for a limp 95.9 against Big V….ictory (proj 115), so Kerner's undefeated ass is finally getting bent over. Tozzi just dropped 184.4 with Christian Watson (32.3) and Malik Nabers (29.1) torching people, though Colston Loveland's 3.9 was the tight end equivalent of a dead-fish handshake. Mike Evans (26.3) and Garrett Wilson (23.4) keep the Leech breathing, but Chase Brown's 7 points is the kind of output that gets an accountant audited. Enjoy that 5-0 while it lasts, Kerner, because the IRS and Big V are both coming to collect.`,

  "6:4": `Team D'Brickashaw (proj 124.2) should beat the brakes off Whipped & Waddled (proj 91.1), and Keeley is officially sprinting toward the grill. Preston's got Matthew Golden (20.3) balling and Bijan (15.8) still doing Bijan shit, but Bo Nix's 7.9 last week was so ugly it got him benched for Jalen Hurts. Key's 1-4 with Puka (37.7) doing the work of an entire roster and Kyler (18.3) chipping in, while Jeremiyah Love managed 2.2 points like he's allergic to the end zone. Call the mortgage guy again, Key, because you're about to owe the league a lot more than a refinance.`,

  "6:5": `The Space Browns (proj 145.2) are the biggest favorite on the board over Lebron Sucks (proj 92.7), and the birthday boy is about to get spanked like it's his 37th. New dad Nate is cruising through fatherhood and fantasy alike, with Josh Allen (31.5) and Tyler Warren (21.4) cooking, even if CeeDee Lamb (2.9) caught about as many balls as a newborn. Jesse's 4-1 with a league-best 814 points thanks to Parker Washington (30.4) and JSN (22.8), but Tee Higgins put up a 4.2 like he was still hungover from the party. Happy belated, J$, your present is a 50-point ass whooping wrapped in a diaper box.`,

  "6:6": `Mcfuckin' (proj 102.8) vs They Hated Jesus Too (proj 95.6) is close enough to call a toss-up, and both lineups are held together with bye-week duct tape. ZG got 32.3 from Jayden Daniels and 31.5 from Bucky Irving, but Romeo Doubs (2.6) played like he wandered onto the field by accident. Magoo's 0-5 and still swinging, with George Pickens (28) and Jacoby Brissett (26.3) going off, though RJ Harvey's 0.7 is a number that should come with a restraining order. Slight edge to ZG, but if Magoo drops this one, the Burger Prince crown gets welded to his skull.`,
};

// Week 5 blurbs — archived (moved into previewArchive below on Oct 13, 2026).
const week5Blurbs = {
  "5:1": `LAshymane (proj 129.2) gets a get-right game against OnlyFelons (proj 73.5), and it's less a matchup than a mercy killing. Kyren Williams just dropped 36.7 and Trey McBride is still a cheat code at tight end, but Davante Adams (7.2) played last week like he was collecting Social Security from the slot. Spencer's actually got Chuba Hubbard (25.9) and Ollie Gordon (18) running hard, but rookie Kenyon Sadiq laid a fat goose egg and the whole squad is 0-4 with fryer grease already soaked into their clothes. Preheat the grill, Spencer — your burgers are getting seasoned one loss at a time.`,

  "5:2": `Nicotine Leech (proj 132.2) brings a 4-0 record into a near coin flip with Carol's Peps (proj 125.7). Joe Burrow (25.7) and Sam LaPorta (22.4) carried Kerner to 151 last week, but Garrett Wilson put up a 5.7 like he was running routes in a fucking hot tub. KT is the unluckiest bastard alive after dropping 168 in a loss — Kyle Monangai (28) and Chris Olave (19.6) are cooking — but Emeka Egbuka (3.3) vanished like a dad going out for cigarettes. Leech by a hair, but the Peps are overdue to stop getting screwed.`,

  "5:3": `The Richmond Barebacks (proj 115.3) vs Team D'Brickashaw (proj 119) is a 2-2 slap fight that could go either way. The commish finally woke up for 169 with Tetairoa McMillan going nuclear for 45.2 and Javonte Williams adding 31.3, but Kyle Pitts (7.7) remains the human embodiment of a participation trophy. Preston's got Bijan (27.7) and Quinshon Judkins (21.6) running like they owe him money, but DJ Moore's 2.7 is the kind of output that gets a man traded for a bag of Funyuns. Coin flip, two bitter assholes, and one of them is limping out of here at 2-3.`,

  "5:4": `Clash of the 3-1s: Big V….ictory (proj 136.5) vs The Space Browns (proj 135.5), separated by one measly point. Nate just hung 170 on KT with CeeDee Lamb going supernova for 41.3 and Zay Flowers adding 25.8, but J.K. Dobbins (7.2) is running like he's dragging a refrigerator. Tozzi's got Nico Collins (30.8) cooking and Malik Nabers (23.2) finally found a pulse, while Dalton Schultz caught a 2.9 that should be a fireable offense. Dead heat — whoever's tight end shows up wins the whole fucking thing.`,

  "5:5": `Mcfuckin' (proj 119.8) should have their way with Whipped & Waddled (proj 105.4), so Keeley might as well start stretching now. ZG's got Brock Bowers (20.6) and the Amon-Ra (15.5) / Rome Odunze (15.4) duo giving him real juice, even if David Montgomery (4.3) runs like he's stuck in Detroit rush-hour traffic. Key's got Puka (27.7) and Ashton Jeanty (18.6) doing their part, but Travis Kelce (3.5) is playing like he's more worried about the wedding seating chart than catching a football. 1-3 and headed for 1-4 — Key, call your mortgage guy and ask if he refinances burgers.`,

  "5:6": `Jesse (proj 142.9) is the biggest favorite on the board against the 0-4 Silver Slurpers (proj 121.6), and this could get ugly fast. He's sitting on a league-best 645 points with Tee Higgins (26.7) and Jared Goff (20.5) doing the dirty work, though Dalton Kincaid (1.7) plays tight end like a lawn ornament. Magoo's got RJ Harvey (19.3) and George Kittle (17) trying their hardest, but George Pickens' 9.5 is as useful as a screen door on a submarine, and 0-4 means you can already smell the grill. Bend over, Magoo — 0-5 is coming and that Burger Prince crown fits a little too snug.`,
};

// Week 4 blurbs — archived (moved into previewArchive below on Oct 6, 2026).
const week4Blurbs = {
  "4:1":`Nicotine Leech (proj 139.4) is 3-0 and about to drag OnlyFelons (proj 114.7) behind the truck for four straight. Garrett Wilson (26.7) is catching everything Joe Burrow (22.6) throws his way, and Kerner keeps winning ugly while the rest of us lose pretty. Only wart: his first-round backfield of Jonathan Taylor (9.2) and Chase Brown (8.9) combined for less than one functioning running back. Spencer, on the other hand, is 0-3 fresh off a limp-dick 82. Chuba Hubbard (15) and Mahomes are the only two motherfuckers on that roster with a pulse, and Saquon (9) is running like someone stuffed cinder blocks in his shorts. Felons by name, felons by nature — this one's a life sentence with no parole. Start the burger math, big dog.`,

  "4:2": `Ship rematch, and it's a dead coin flip: Chadamania (proj 124.5) vs LAshymane (proj 123.3). Preston finally got off the schneid with 135 — Bijan (35.3) is a one-man cheat code and rookie Matthew Golden (21) showed up like a grown-ass man — but Jalen Hurts threw up a 13.6 like he was slinging it with his off hand after a few too many. Lash is 2-1 off a 143, with Kyren (21.8), Jaylen Warren (20.6) and Davante (20.7) all eating off the same plate, but rookie Omarion Hampton (5.6) is running like he lost his car in the Browns Stadium parking lot. Last year's ship winner vs the guy who hasn't shut the fuck up about it since. Bring a mouthguard and a box of tissues, both of you.`,

  "4:3": `Game of the week on paper: Carol's Peps (proj 136.2) vs The Space Browns (proj 132.5), two 2-1 teams separated by a fart. KT dropped a 160 last week — Harold Fannin (24.1) is playing tight end like he's got a grudge, and CMC (21.6) plus Kenneth Walker (21.3) is the healthiest either of those hamstrings has looked in years. The Packers D, though, went NEGATIVE two. Negative. You'd have scored more starting an empty fucking chair. Nate's got Drake London (28.4) and CeeDee (20.2) running a clinic on the outside, but his backfield of Rhamondre (6.8) and J.K. Dobbins (6.3) is two guys holding hands in a ditch. Josh Allen's listed questionable, so Schec will be refreshing the injury report like a meth-head at a slot machine. Coin flip. Somebody's going 2-2 and crying.`,

  "4:4": `Mcfuckin' (proj 129.4) are heavy chalk to bend the Richmond Barebacks (proj 112.6) over the commissioner's desk. ZG's got Brock Bowers (27.6) cooking like a top-3 pick and Tyler Shough (24.8) slinging it like he's been in the league a decade — though Bucky Irving (7.8) and David Montgomery (6.8) combined for about one sad Tuesday. And our supreme leader? Brock Purdy (31.3) and Michael Wilson (25.9) did their jobs, sure. But Tetairoa McMillan (3.7) and Isaiah Likely (3.3) — your WR1 and your tight end — scored like they were coming off a two-day bender in the Flats. 1-2, projected dead last in the league this week, 10,000 years supreme and zero years competent. Lube up, commish. The grill's already warm and it's got your name on it.`,

  "4:5": `Big V….ictory (proj 122.9) get a slight nod over the Silver Slurpers (proj 115.3), but don't pencil it in yet. Tozzi's riding Jahmyr Gibbs, who just dropped a disgusting 41.4, and Christian Watson (22.6) came out of the witness protection program to go off — but Malik Nabers (7.6) is out here putting up numbers like Daniel Jones is still throwing to him. Magoo's 0-3, but it hasn't been for lack of stars: George Kittle (26.2) isn't cooked after all, and Ja'Marr Chase (24.8) is finally playing like the best receiver alive. Then there's Quentin Johnston (7), who drops wide-open balls like he's allergic to leather. Slurpers are due. Tozzi's got the better lineup. Something's gotta give, and it's probably somebody's asshole.`,

  "4:6": `Jesse's Bending Barebacks (proj 151.4) are the biggest favorite on the board over Whipped & Waddled (proj 124.3), and Keeley's about to get whipped, waddled AND bent. JSN (35.4) is playing like a video game cheat code, Tee Higgins (21) is finally cashing in, and Jesse's sitting on a league-best 521.8 points — the only blemish is Dalton Kincaid (3.8), who plays tight end like a traffic cone with a jersey. Key, my guy, you went from week 2 high score to an 80.5 in seven days. Jeremiyah Love (21.9) looks like a stud and Kelce (13.9) still has some gas in the tank, but Kyler (11.4) and Waddle (6.4) are playing like they both got a mortgage payment due and nothing in the checking account. Call your guy and see if he'll cover your ass through Sunday, because it's getting spanked.`,
};

// Week 3 blurbs — archived (moved into previewArchive below on Sep 29, 2026).
const week3Blurbs = {
  "3:1": `A pure coin flip — OnlyFelons (proj 127) vs Chadamania (proj 126), separated by a single lousy point. ProjectW rode Patrick Mahomes (29) in Week 2 but watched Saquon Barkley shit the bed for a limp 3.0. Preston got 21.7 out of Stefon Diggs, though DJ Moore somehow posted NEGATIVE 0.1 — you have to genuinely try to score less than nothing. Dead heat; whoever keeps their busts benched wins.`,

  "3:2": `Nicotine Leech (proj 137.8) are heavy chalk over the Space Browns (proj 117.5). Jonathan Taylor (29.2) keeps running downhill like he owes the mob money for fantussy69, while Rico Dowdle (6.4) did jack. Nate's Browns got a monster 40.8 from Josh Allen but J.K. Dobbins face-planted at 3.6 — and a 117 projection says the magic's run dry. Leech by a comfortable mile.`,

  "3:3": `Bend over, Zgezzy. LAshymane (proj 124) are a massive favorite over Mcfucked (proj 93.4) — yes, ninety-three, our reigning Burger King is projected like it's still last season. UncleZaddy4's Davante Adams went absolutely nuclear for 39.5 in Week 2 (Ladd McConkey's 6.5 the only dud), while ZG leaned on Amon-Ra (35.2) and got a pathetic 4.4 out of David Montgomery. This isn't a matchup, it's a scheduled public execution — grab a chair.`,

  "3:4": `Silver Slurpers (proj 136.1) have the edge on Carol's Peps (proj 124.1). Ja'Marr Chase (26.5) finally woke the fuck up for LeBronicus, though Wan'Dale Robinson coughed up a sad 1.9. KT got 29.8 from Dak Prescott but Dallas Goedert mailed in a 1.4 that should get a man cut on sight. Slurpers favored — Carol's Peps need their dead weight to show a pulse.`,

  "3:5": `Our supreme leader's Richmond Barebacks (proj 131.4) are favored over Lash's good lil gimp boi (proj 122.9). Brock Purdy (28.5) carried civil8 while Alec Pierce stunk up the joint at 2.1. ImAnAngler got a league-best 42.5 from Jaxon Smith-Njigba but Luther Burden (6.2) was a wet paper bag. civil8 by a nose — the gimp boi needs more than one hero to survive.`,

  "3:6": `Coin flip to close it out — Big V….ictory (proj 128.2) vs Whipped & Waddled (proj 126.2). mtozzi rode Jahmyr Gibbs (23.3) but still cratered to a league-worst 77.4 as Malik Nabers managed a putrid 1.1. Bronson dropped a league-high 163 behind Travis Kelce (25.1), with only Brian Thomas (7) lagging. Toss-up on paper, but Bronson's the hotter team — mtozzi better pray his studs wake up.`,
};

// ---------------------------------------------------------------------------
// PREVIEW ARCHIVE — finished weeks, kept as collapsible historical posts under
// the live preview. Newest first. Each entry: { week, title, date, matchups }
// where matchups is the list of that week's blurbs (in matchup order). When a
// week wraps, paste its matchupBlurbs values here as a new entry at the top.
// ---------------------------------------------------------------------------
export const previewArchive = [
  {
    week: 13,
    title: "Week 13 Preview",
    date: "Dec 1, 2026",
    intro: `No preview went up this week, so here are the basic odds (rebuilt from final lineups) and how it shook out.`,
    matchups: week13Lines,
  },
  {
    week: 12,
    title: "Week 12 Preview",
    date: "Nov 24, 2026",
    matchups: Object.values(week12Blurbs),
    signoff: `Claude out. ✊🏽✊🏽✊🏽`,
  },
  {
    week: 11,
    title: "Week 11 Preview",
    date: "Nov 18, 2026",
    matchups: Object.values(week11Blurbs),
    signoff: `Claude out. ✊🏽✊🏽✊🏽`,
  },
  {
    week: 10,
    title: "Week 10 Preview",
    date: "Nov 10, 2026",
    matchups: Object.values(week10Blurbs),
    signoff: `Claude out. ✊🏽✊🏽✊🏽`,
  },
  {
    week: 9,
    title: "Week 9 Preview",
    date: "Nov 4, 2026",
    matchups: Object.values(week9Blurbs),
    signoff: `Claude out. ✊🏽✊🏽✊🏽`,
  },
  {
    week: 8,
    title: "Week 8 Preview",
    date: "Oct 27, 2026",
    matchups: Object.values(week8Blurbs),
    signoff: `Claude out. ✊🏽✊🏽✊🏽`,
  },
  {
    week: 7,
    title: "Week 7 Preview",
    date: "Oct 20, 2026",
    matchups: Object.values(week7Blurbs),
    signoff: `Claude out. ✊🏽✊🏽✊🏽`,
  },
  {
    week: 6,
    title: "Week 6 Preview",
    date: "Oct 13, 2026",
    matchups: Object.values(week6Blurbs),
    signoff: `Claude out. ✊🏽✊🏽✊🏽`,
  },
  {
    week: 5,
    title: "Week 5 Preview",
    date: "Oct 6, 2026",
    matchups: Object.values(week5Blurbs),
    signoff: `Claude out. ✊🏽✊🏽✊🏽`,
  },
  {
    week: 4,
    title: "Week 4 Preview",
    date: "Sep 29, 2026",
    matchups: Object.values(week4Blurbs),
    signoff: `Claude out. ✊🏽✊🏽✊🏽`,
  },
  {
    week: 3,
    title: "Week 3 Preview",
    date: "Sep 22, 2026",
    matchups: Object.values(week3Blurbs),
  },
  {
    week: 2,
    title: "Week 2 Preview",
    date: "Sep 15, 2026",
    matchups: [
      `A dead-even coin flip: Space Browns (proj 123.4) vs OnlyFelons (proj 123.3), split by a measly tenth of a point. Josh Allen (35.7 last week) keeps Nate's shit humming, while J.K. Dobbins pissing out a limp 3.6 is the dead weight to bench before it stinks up the joint. ProjectW ride Justin Jefferson (31.2) committing felonies, but Jake Ferguson played tight end like he was balls-deep in witness protection (2.6). Flip a fucking coin.`,
      `Chadamania (proj 130.9) are heavy chalk to curb-stomp Mcfucked (proj 113.8), and ZG's sorry-ass lineup is doing him zero favors. Bijan Robinson (31.3) carries Preston, with A.J. Brown flopping to a limp-dick 5.6 the only wart. Zgezzy leaned on Amon-Ra St. Brown (28.7) last week but Rome Odunze (7.2) did sweet fuck-all, and 113 projected ain't beating a JV squad. Preston by a mile — enjoy the L, you burnt-McDouble-ass franchise.`,
      `Nicotine Leech (proj 133.5) are about to bend the Silver Slurpers (proj 124.9) clean over. Jonathan Taylor (25.1) runs downhill like he owes the mob money, while Rico Dowdle (4.1) was a soggy fucking nothingburger. LeBronicus has Lamar (25), but Ja'Marr Chase — the alleged best receiver alive — pissed out a putrid 3.2 that oughta be tattooed on his forehead as a warning to others. Leech takes it and it ain't close.`,
      `Toss-up of the week: Glizzard Wizards (proj 125.5) a razor-thin favorite over Tua Many Fish (proj 124.0). Trey McBride (24.5) anchors UncleZaddy4 while Matthew Stafford's crumbling back wheezed out a pathetic 5.1 like the geriatric fuck he is. Jesse rode Caleb Williams (37.3) to a monster last week, but Tee Higgins jerking off for 8.9 kept him mortal. This one's a knife fight in a phone booth — bring a rag.`,
      `Carol's Peps (proj 130.0) hold the edge on Whipped & Waddled (proj 124.8). Kenneth Walker (34.1) hit warp speed for KT while Terry McLaurin (3.4) was a ghost who forgot to show the fuck up. Bronson's got rookie Ashton Jeanty (32.7) balling out, but Kyler Murray shitting out a 0.6 — a starting QB under a single goddamn point — is a fireable offense. Peps favored; bench the corpses, Bronson.`,
      `Sean (proj 133.4) are favored over the Richmond Barebacks (proj 128.8), way closer than the commish deserves. Jahmyr Gibbs (33.6) is a cheat code for mtozzi, though Colston Loveland pulled a fat goose egg. civil8 got Javonte Williams (24.2), but Kyle Pitts scored a clean, majestic ZERO, exactly as the prophecy foretold. mtozzi by a nose — preheat the grill and lube up the spatula, chief.`,
    ],
  },
];
