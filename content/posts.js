// ===========================================================================
// POSTS — Weekly Review & YEET News Network
// ---------------------------------------------------------------------------
// These are the dropdowns on the homepage that you post into manually.
// Add a post by copying a template below into the MATCHING array — order in the
// array doesn't matter, the site auto-sorts posts newest-first by their date.
// Each post is itself a collapsible accordion: the site shows just the headline
// + date, and readers click the headline to expand the full article (with its
// reactions + links). Keeps the sections clean and scannable.
//
// FIELDS:
//   id    — a UNIQUE, PERMANENT tag for the post. This is what stores the
//           post's reactions, so never reuse or change it once posted.
//           e.g. "wr-2026-week1" or "ynn-2026-01".
//   title — the HEADLINE. This is the clickable text that expands the post.
//   date  — display date shown under the headline. e.g. "Sep 9, 2026".
//   body  — the post text. Put a blank line between paragraphs. You can also
//           drop links right in the text: [click here](https://example.com)
//           or just paste a full https://... URL. They open in a new tab.
//   video — (optional) a YouTube link (youtu.be/... or youtube.com/watch?v=...)
//           that gets embedded as a playable video inside the post. A post can
//           be video-only (no body needed).
//   links — (optional) an array of { label, url } shown as buttons under the
//           post — perfect for a PDF or Google Doc. e.g.
//           links: [{ label: "Read the recap (PDF)", url: "/my-file.pdf" }]
//           (Put PDFs in the /public folder; link them as "/filename.pdf".)
//
// After editing: Commit + Push in GitHub Desktop. The site updates itself.
//
// NOTE TO CLAUDE: whenever Mike hands over a manual post, confirm BOTH (1) which
// dropdown it belongs in — Weekly Review (weeklyReview) or YEET News Network
// (yeetNews) — and (2) what the HEADLINE (clickable title) should be, before
// adding it. Give each post a unique, permanent id.
// ===========================================================================

// 📝 WEEKLY REVIEW — recap of the week that just finished. Newest first.
export const weeklyReview = [
  {
    id: "wr-2026-week13-graphs-charts-farts",
    date: "Dec 9, 2026",
    title: "Week 13 - Graphs, Charts, and Farts",
    body: `For those of you who can't read good, we have charts and graphs featured in this weeks breakdown!`,
    links: [{ label: "Read the Week 13 breakdown (PDF)", url: "/YEET-Week13-Review.pdf" }],
  },
  {
    id: "wr-2026-week12-key-baby-round-2",
    date: "Dec 3, 2026",
    title: "Week 12 Key Baby Round 2 Review What It Do",
    body: `All the fixings for Thanksgiving week of Fantasy Football  *HEY SIRI PLAY - THE ROCK ENTRANCE THEME SONG ON WWE* Before reading these rankings 

WELL LETS JUST SAY THE WINNERS OF THIS WEEK FUCKING WON!!!!!!!!!!!!!!!!!!!
LIKE ABSOLUTELY FUCKING WHOOOOOOOOOOOOOOOOOOOPPPPPPPEEEEDDDDD ASSSS with an AVG margin of victory of 65.5 Points - It’s Ironic because its was Thanksgiving Week and lets just say the Losers got stuffed like a Thanksgiving Day Turkey…   Needless to Say Let’s Run it and were talking like the Turkey Bowl in 2018 with Bloody Noses and Cleats being broken type shit … Not like this Years where it was a Cook Off - Cause were old ….  *RUN THE HIGHLIGHTS* - CHRIS BERMAN VOICE FROM 1995 

1st. Nicotine Leech -  What can I say you bent me over and gave me the business. Team is looking extremely HEALTHY for a BIG TIME push to for a healthy healthy playoff run you beat whipped and waddle by 69 number you know as I write these rankings, I don’t know what’s better having a little 69 in my life eating double cheeseburgers.

2nd. Big V - 
Tozzi, I feel like we do this song and dance every year. You got a great fucking team throughout the regular season and then something fucking happens in the playoffs. I mean the two heavyweights are you and Kerner and it’s ironic because have either of you ever made it to the championship game or wanna ring for that matter? I have no room to talk because I’ll be eating double cheeseburgers at McDonald’s but I might add. I’m going to enjoy it.

3rd. I am angler.
A.k.a. Jackson Smith Njigbas adopted father. A.k.a. the steam room plus plunge host. And most of all the greatest VC deer of all time. We got JC money 1020. What can I say you’re eating for when you win you fucking win and when you lose you fucking lose. Honestly, a tossup between your team Big V nicotine for who’s gonna push for this glorious championship. Keep up the good work. Keep asking ChatGPT who to start and who to start who to sit? And we’ll go from there.

4th. Richmond barebacks
A.k.a. the commissioner a.k.a. Mr. Se see the good and everyone. Mr. I’ll also dog your ass. Mr. whenever I can hit somebody with a good one I can do it. You’re seven and five you’re in the mix there is not really much to say I’ll see you in December

5th my mother‘s pepperonis
KT this is more of a come to Jesus moment rather than a ranking I just wanna say I really appreciate that. You finally came clean about putting gum in my hair at Brill‘s fourth grade birthday party it finally gave me closure on some childhood trauma that I was really dealing with and I’m finally able to overcome you’re in the mix I feel like your team can do some damage in the playoffs, but you gotta get there first I’ll see you on the other side boss man I hope you’re still fucking lace in it. On the links out there brother.

6th the space, Browns, a.k.a. the newest father of the group a.k.a. the wild lefty a.k.a. the Ley Bambino, a.k.a. Nate Shaq daddy himself Shakti you’re six and six you’re in the mix. I also beat you a couple weeks back, but I think it was because of the lack of sleep and the lack of focus you have. I’m Fantasy Football right now with being a new father I’m not gonna hold it against you, but I’m also grateful for you letting me beat you in that week. Your team‘s good you’re in the mix if Rashad Stevenson puts up 4 TD’s a week you’re probably gonna be in the championship. Keep it up brother great GM over there.

7th 50 uhhh Bentley Uhhh 

Magoo Mr. five and seven in the pack of the five and seven Patagonians you’re five and seven you’re in the mix you’re in seventh place you got a team I think you also colluded with Spencer on that trade you did but that’s neither here or there will let it slide. Good luck in the rest of the season.

8th we have Mr. SLash himself Preston Brickner

You’re five and seven you’re in the middle of the pack between you, Magoo, ZG, Michael, Lash, who the fuck knows who’s gonna make the playoffs but I wish you the best of luck

9th we have Mike Lash a.k.a. Mr. Cook Mr. let me figure out food Mr. I’m down to eat whatever Mr. you have plenty Mr. I got this shit you’re in the five and seven pack two and it’s five and seven you know who’s gonna make the playoffs he got some odds he got some down so we’re gonna figure it out. I’m hoping for the best.

10th we have Z Jeezy, Mr. McF 

YOU’RE FIVE AND SEVEN I DON’T KNOW WHAT YOU WANT ME TO TELL YOU. IT’S THE SAME FUCKING THING FOR ALL THE FIVE AND SEVEN PEOPLE ABOVE. YOU FIGURE THE FUCK OUT. BUT YOU AND THE REST OF THE FIVE AND SEVEN MC FUCKING FUCK FUCK FUCKS HAVE A DEADLY DUEL BETWEEN YOU GUYS, SO WE’LL FIGURE IT OUT

11 PLACE WE HAVE MR. CRAN EATERS A.K.A. MR. COLLUSION A.K.A. MR. I’M GONNA MAKE TRADES JUST LIKE THE WAY I CLOSE DEALS AT MARSHALL FLOORING. I DON’T KNOW HOW THE FUCK YOU DO IT BUT DOESN’T MATTER CAUSE YOU CLOSE THE FUCKING DEALS YOU’RE FOREIGN EIGHT I DON’T KNOW HOW IN GOD’S SCREEN YOU’RE GONNA MAKE THE PLAYOFFS BUT YOU KNOW THERE’S A BUNCH OF FIVE AND SEVEN TEAMS ABOVE YOU. I WISH YOU NOTHING BUT THE BEST BUT WE’LL SEE.

AND LAST, BUT NOT LEAST, WE HAVE ME WHIPPED AND WADDLED A.K.A. MR. ACTION BRONSON A.K.A. YOUR FAVORITE BURGER KING‘S BURGER, KING HIMSELF THE GOD, ALMIGHTY DOUBLE CHEESE, NO PICKLE ADD BIG MAC SAUCE HIMSELF CONNOR KIWI, CONNOR KEELEY YOU’RE TWO AND 10 YOU’RE LOOKING FORWARD TO BURGERS. I DON’T KNOW HOW YOU’RE DOING IT BUT YOU KNOW THAT PYTHONS BE BYGONES. I’M EXTREMELY EXCITED FOR THE OPPORTUNITY TO REPRESENT YEETGANG FANTASY FOOTBALL LEAGUE AT MY NEIGHBORHOOD MCDONALD’S. I THINK I’M GONNA MAKE RECORD-BREAKING TIME. I THINK I’M GONNA DEMOLISH THE BURGERS. I’M VERY EXCITED FOR WHAT’S IN STORE FOR ME THERE AND I REALLY HAVE NOTHING ELSE TO SAY THANK YOU ALL FOR THIS FANTASY FOOTBALL REVIEW. I KNOW IT’S KIND OF ASS. I KNOW IT’S KIND OF SUMMED UP, BUT I HAD A DUTY TO GET THESE OUT TO YOU BEFORE KICKOFF FOR WEEK 13.

THAT BEING SAD I HOPE EVERYONE HAD A WONDERFUL THANKSGIVING. I HOPE THIS WEEK YOU GET THE STUFF FOR THANKSGIVING DAY TURKEYS AND EAT YOUR LEFTOVER. IT’S JUST LIKE HOW YOU’RE GONNA EAT YOUR OPPONENTS THIS WEEK. DON’T FORGET TO THROW ON A LITTLE GRAVY TO MAKE IT A LITTLE SOGGY. DON’T FORGET TO GET SOME SECONDS AND EXTRAS SO YOU CAN TASTE THE GLORIOUS NEST OF A BEAUTIFUL THANKSGIVING DAY MEAL. I HOPE YOU ALL GET TO ENJOY THE FRUITS OF YOUR LABOR AND I HOPE AS WE SNUGGLE ON INTO THE END OF THE YEAR, IT IS SMOOTH SAILING FOR THE PEOPLE THAT ARE GOING TO MAKE THE PLAYOFF SOME FOR THE PEOPLE THAT ARE FIVE AND SEVEN I HOPE THIS GAME OF INCHES LANDS IN YOUR FAVOR. BUT I LEAVE YOU WITH THIS ISSUE, SANDERS, OUR FUTURE?`,
  },
  {
    id: "wr-2026-week11-power-rankings",
    date: "Nov 24, 2026",
    title: "Week 11 YEET FFL Power Rankings",
    body: `Following up John Gruuuuu is a tall task but here we goooooo

The league is tightening up quicker than Jesse’s grip on his ol’ billfold when he sees a group of basketball-Americans walking by. Let’s hop in and see what’s going on around the YEET

**1.** Jesse Circelli aka Leat Perez (sexual emojis) - This team may be 3rd in the standings but they are second to none in my books. Speaking of seconds remember Julia Gilmore at Brillapalooza 2009? Key slopped it up for you and you came in like Frank Reynolds for the scraps. Anyways back to the pigskin, Your squad took the L this week with JSN on bye. I would be a little worried about the swift fumbling issue, but you have the depth to overcome if necessary. Don’t want to see this team on my schedule the rest of the way. I fully expect you to bounce back next week vs PB.

**2.** Tozzi aka Big V- another day another V…..ictory for this big sexy man. Guy has an elite receiving core to pair with the most valuable asset in fantasy. Sonic could take my hedgehog and go to town on me any night if he was doing these kind of numbers for my team. it’s hard not to foresee these top two teams matchup in the championship. Next week you take on mid mike and the boys. Thanks for the fuck shack

**3.** Kyle K aka Nicotine Leech- my guy KK has a really solid football team here. Jonah Coleman looks like the pickup of the year, Mike Evans and Devonta both back, and you put a whooping on our fearless leader. Hey remember when you had to babysit me in the MGM grand so I could make numerous losing parlays… well I don’t but I hear we had a good time. Next week you’ve got burger boy. 9-3 here you come

**4.** Nate Schecter aka Space browns- Next up is the Birthday Boy! Happy birthday to my fellow big lefty. Many blessings to you and yours. Unfortunately, your fantasy team has not been blessed with wins but this is still a top team make no mistake abooot it. Taking an L to the big keester bunny can’t feel great, but you’ve got Josh Allen and Ceedee that’s a recipe for the playoffs. Next week you’ve got Andrew Morgan McKay

**5.** Myself aka Carol’s Peps- my team makes me want to puke every time I open up this damn app. Absolutely zero depth and one receiver who isn’t completely Strillo’d. Ken Walker is thrusting his groin into my ass with no KY. Then I look up and see lash has Emmett Johnson chillin on the bench ready to join Kenneth in the sexual assault festivities. For fucks sake. I’m holding on for dear life to get a playoff spot. Next week Vs. Commish

**6.** Commissioner V aka Richmond Barebacks- this team honestly blows and i dont know how he keeps pulling off wins. He must be cheating, coach even said so and he’s a stand up morally correct character. Like my squad, this teams receiving room is depleted, we’re both starting two tight ends and a mid Vikings RB. Should be a good matchup next week. Clank up

**7.** PB aka D’brickashaw aka Champ- this team is heading backwards faster than you could ever run on the Solon middle school track. Looking at the roster tells a different story though. TLaw at the helm with Bijan and receivers for dayzzz. Definitely has the pieces in place to make a run at it. I’d sprinkle a future championship bet on this squad. Big matchup next week vs. JMoola

**8.** ZG aka Mcfuck- well McFuck me. I guess the trade wasn’t as egregious as I originally thought. I’d like to submit a formal apology for being on the forefront of that veto committee. This team is really starting to fuck though. JD5 is looking like himself, RBs are really solid and Amon-Ra is the most consistent fantasy player of this era. Would need a lot of help but definitely not out of this race at all. Next week Vs. Crayon Eaters

**9.** Andrew Morgan- you took Spencer out to the shed and shoved your tools in his crevices. Played your role so good after you hit you took a bow. Grizz gang. Sorry this is just gibberish. You got the boys riled up and ready to fuggggg this week. Minus the Qb spot the team is starting to come together and sing kumbaya. Jefferson Pickens Kittle down the middle of that lineup is scary. Jacobs coming back soon. Possible playoff push? Let’s see. Next week vs Schec in a big bubble spot matchup

**10.** Mid mike and the boys- hey fuck you man. Fuckayouuuu. Jk I love you and I’ve been trying to get with you sexually so please call me. Your team is not terrible but also not good. Just lacking the star power. A perfectly suitable name from a very underrated film. A playoff run is possible if Ladd has a sex change and Omarion evolves into a real RB1. Wouldn’t count on it though. Next week vs. Big Verissa Mason

**◦** Spencer the Crayon Eater- you had your little run and even had Super Bowl champ coach gruden wanking you off in the chat. But it’s over. Big Andrew Morgan has stuck his nail in your coffin. An interesting year going from one of the worst teams ever assembled, having your Jeremy Lin like run and now you’ll be looking over your shoulder  for the last 3 weeks wondering if you’ll have to clock in at McDonald’s. I love you but I think we’re all rooting for key to climb out of that last spot. Godspeed to you. Next week vs. mcFuck. How fitting

**◦** Connor Keeley aka whipped and waddled aka Keysta bunny aka carols favorite son- Let me take you back a few years to 2008- We all had gathered at Mr. Mosquito’s (Brillhart) one bedroom cracked out black tarred apartment. Key is on the clock with the 1st overall pick, surely he can’t fuck this one up. We all wait and anticipate. Key steps up to the board with an orange label, he states loud and confidently “with the first overall pick I select Jamal Lewis”  we all burst out in laughter. Mr. B had to of shared some of his crack pipe with the young lad we all thought to ourselves. Nonetheless it made for a great laugh and a memory I’ll never forget. And here we are 18 years or so later and not much has changed. Keys team is more ass than abella danger. Injuries have definitely taken their toll on this squad and there’s not much you can do or say about this roster at this point. Burgers are happening for this guy barring a miracle that we’re all rooting for. Well most likely all be watching key with a smile on his face guzzling down McDoubles and hi C. Next week Vs. nicotine leech go get em tiger

Happy thanksgiving  and good luck down the stretch boys`,
  },
  {
    id: "wr-2026-week9-all-time-review",
    date: "Nov 12, 2026",
    title: "Week 9 All Time Review",
    video: "https://youtu.be/S73rvjv5HGo",
  },
  {
    id: "wr-2026-week7-7th-heaven",
    date: "Oct 27, 2026",
    title: "Week 7th Heaven",
    body: `Well, well, well, it's me again. Back to author an entertaining, long-winded, and enjoyable read for anyone who gives a shit, which I know are ~7 of you. This one is for Ms. Wobser for believing in my writing ability, s/o A Long Way Home by Ishmael Beah, we had to read that in her class and it was a tremendous read.

**1.** First up, we have Bald Man Down, aka J$, aka Jesse Dukes, aka name change on the way. 6-1 on the year and a commanding lead in PF. I wanna hate on the man because I'm a natural born hater and former 2015 Player Hater of the Year, but this mans team would whoop mine and anyones ass this year. Fantasy football speaking of course. Dude dropped 179 with Derrick Henry having a very bad week for King Henry. Even mf's bench got to squaring up too. My guys on a warpath for that ring, and has collected a heap of $25 payouts for high score. His next course appears to be Carols Pep's. Godspeed KT, brace yourself for a name change maiming.

**2.** Big V…Victory. This week, the V was not for Victory. It was for "V'Got that ass beat by 2 points" how sad. Speaking of titans, in both physical size and fantasy team, Tozzi had an exceptionally underwhelming week. Would've won if you managed your team better, brother. I bet that mistake of not having Omar Cooper and Loveland in the lineup hit harder than a conversion van going through an intersection on February 26th, 2010. I know you were absolutely SICK when you watched Gibbs go down not once, but twice when he had an opportunity to score. You, fantasy owners, and degenerate gamblers everywhere I am sure shared the same stroke (pause). Chin up though, you're 5-2. Actually maybe keep that chin in neutral or tucked away, with the bye weeks your team has coming up next week, you're may be eating shit directly out of Spencers ass and let me tell you, out of all the members of the this league to be human centipeded to, he's the last person who's shit I'd wanna be guzzling up. Hope he doesn't get vanirra paste OR cuttlefish.

**3.** Kern mf'n Daddy. I know that taste of Jesse's well travelled fishing boot did not taste good. Haven't seem an ass beating margin like that since you actually got your shit rocked in 2024 week 15 (stat brought to you by Yeet YFFL archives). I am glad (not really) that Makai Lemon is doing something for someone. Mf finally decides to do something the week I drop him. Philly is looking strong, I'm sure that'll consistently pan out. Pretty shitty of you to go anti-Browns with Tennessee D, even though they low key had a decent day. Otherwise your team straight up just didn't score a lot. You were the lowest of the week. Don't be too sad though, you got a low hoop layup this week vs. ZG.

**4.** Space Clowns. What a terrifying movie that would be. Here come a nice stretch of 4-3 team reviews. Second highest score of the week, I know my guy was CUMMING when he saw Bo Nix takeoff for that TD. Receiving core is looking strong as shit, Ceedee with 2 tuts, Drake with his first, Zay going silly, and Rhamondre getting involved in the pass game. Supremely jealous of what your WR's look like. Couple dudes on bi week, but you got a determined PB looking to be .500 this week. Sleeper has you counted out, but I sense Josh Allen and whatever kicker you pick up will even the playing field. Quick everyone pick up an extra kicker so he can't have any!

**5.** Carols Pepperonis. A narrow dub for Tips cheat code and Solon Rec's most valuable shooter 2005-2007. You didn't really sound off or anything but didn't lose either. And you've made the race that much closer at the top. And sorry Jesse, when I say race I mean competition, not complexion. I'd give your team a 6.5/10 performance, without Dak, CMC, and Fanin at TE, your team was abysmal. You came out on top though which confirms our belief that you are a twink versatile (Andy will get this) and a top in the sack. Week 8, you got Jesse. Brace yourself

**6.** Commissioner Viland - Let's all take a moment to find your favorite silly picture of CV and point and laugh at him. Do this for about a minute. This dude got old man nutsack slapped by an 0-5, dog food eating, diaper wearing, actual definition of abysmal fantasy team in OnlyBurger (congrats on the win Spence). Dude didn't even have a defense playing (bc his team is so shitty he can't afford to drop any injured players). Holy shit, an in depth look shows that Spencers TE didn't have any points. So he really got beat 10v8. Despicable. 10,000 more years supreme reader, this week you got the whipped boy mortgage king, Key $

**7.** Mid Mike. Has a team name ever been more fitting. I'm as average as they come, exception in junk size (below avg.). I'm not gonna lie, all night last night I was refreshing Sleeper as the Cowboys game went on. Had to make sure 1. My trade with CV was worthwhile (it was Davante Adams is on IR), and 2. Javante Williams scored 12 points. Which he outperformed and grabbed a garbage time tutty. My receiving core has never been more shameful. Starting Boston is such a hopeless Browns fan thing to do which I cannot stop, mostly because I have no one else. Nothing but dog shit on the bench (jk if anyone wants ANY of the Chargers I have). This week I got They hated Jesus too. Who's "they", let all have a think on it.

**8.** Preston Lee Francis - What a terribly narrow loss. Imagine if the Jets didn't get mushroom stamped by the Dolphins. What coulda been right? I haven't seen anything so close since you almost hit the vape (a legitimate cannabis vaporizer) in our dorm room freshman year, and then fell off the bed. I'm excited for you to one day make some self-inflicting jewish jokes like Tim Whately (Seinfeld reference (which would be actually be a good place to start getting inspiration)) since you married one. AND reproduced! You're heavily favored at the moment, you got Nate this week.

**9.** Natural Cannabis green thumb haver, and no Jesse "green thumb haver" is not another slur to add to the repertoire, ZG. When Z is not growing dynamite bud, producing a 23 gram hockey puck of hash, or 4 grams of live rosin (you should share the screenshots of success with the group), you are being also mid at fantasy football! Pretty big margin of loss for you this week despite Bucky and Amon Ra going off. Another bench full of 0's between bye's and being hurt. Something you and Spencer can bond over for sure. This week you got Kerner, good luck (insert crying from laughter emoji)

Now we're really stewing in the depths of this league with all these BOTTOMFEEDERS (said in Robert Pattinsons voice in the Odyssey).

**10.** At 10, we have former Burger Bandito Andrew Morgan. They Hated Jesus they say, but Andy do you hate fantasy football? Perhaps yourself, or are you just a masochist? On paper your team is nice and mid so what is happening? Apologies, I jumped right into shitting on you rather than acknowledging your second win of the year. Former High school C-tier teacher hater (Mr. McAnn) finally came up. Way to beat that ass even if it was by .58 points. I will say, as you line up against me this week, I am afraid of your receiving core but everything else, I'll take my chances and hopefully not choke on these words.

**11.** Mr. Mortgage Guy Jones aka Alessies Dad, aka the Strawberry King, aka The Whipped One. Key has a hell of a poker face. Talks that talk about fantasy, yet also talks about how the league punishment is a dream day for him. Is he throwing the league to do something he can voluntarily do on his own will and accord, or is he just bad at the game? I'll reiterate, I genuinely thought I was going to lose this past week against you but miraculously came out on top. This was a very hard game to watch as a Browns fan and a general big fan of KC. Watching him go hammer mode on TV was phenomenal but watching your points climb made me want to chew glass. I'm glad things ended the way they did. This week you got Commissioner Viland, not to be confused with Chief Viland. Who I still call Chief because I am 32 and have never been brave enough to call him Chris, Mr., or any other variant. Similar to how I have never called Spencers mom Rhonda. I am rooting for you, but are you rooting for yourself? And if so, is it for victory or for burgers?

**12.** Captain Brown Underpants, Spence Daddy 93. A thousand Mazel Tov's on your first come up. YOU WERE DUE! And how poetic for it to be against the commish. I know you were dancing at that victory, and then shortly after stopping after realizing you are still 1-6 and in Burger territory. Your favorite domestic assaulter is back in action and looking like he hasn't lost a step. Way to move on Tony Pollard though, that was a miss on my end in my other league (still won though). It appears Saquan is back too? Not to be redundant since I said it already but you did beat that ass 10 v 8, so again congrats. As far as people at the bottom go, I can't decide if I want to see you or key eat burgers in a WacArnolds all day. Your suffering would be interesting, and Key would have no suffering aside from the employees kicking him out at night after he finished the challenge hours before. This week you got Gigantor…But you're favored. It may in fact be Brucie's time to shine.`,
  },
  {
    id: "wr-2026-week6-power-rankings",
    date: "Oct 20, 2026",
    title: "Week 6 Power Rankings",
    body: `🚨 Week 6 Power Rankings🚨

In first we have Tozzi. Not only because I love the imagery associated with Big V’s (likely) Big V, but because this is the best roster in the league and I don’t think they’ve reached their final form. Getting going at just the right time, Bayshul has defenses Tuten their ass up as he takes liberties on linebackers. And as long as Malik’s knee doesn’t turn to linguine, he’ll continue to cook as well. This particular ball club isn’t going anywhere

In second we have Jesse Percacelli. While I don’t understand the context behind the team name, as a connoisseur of carnage I respect it. They say seven is a lucky number; but not in this instance as that many aboard the craft rolled snake eyes on that fateful Florida day. And died. But this is about football and fantasy is about volume over talent, something the asstronauts have in spades. Proper workhorses abound. A formidable ball club that will have to be reckoned with

Third is none other than KTwizzle. I see the record. But I’m looking at the roster. No team’s record paints a more misleading picture than this one, who at 3-3 has as good a chance as any to go the distance. More studs on this roster than a Subaru dealership(lesbians) and with Egbuka getting 16 targets this week that could be Kyle’s ace in the hole(not to be confused with Dorian Graham’s ace under the table IYKYK). Fuck that guy. This team is fire

The fourth place Fantussies have absolutely nothing to be ashamed of. If we can get anything out of Chase Brown we’ll be well on our way to a deep playoff run. I would not want to see this team down the stretch

Fifth is N8 and the Space Browns. Through no fault of his own this team has experienced some tough luck, racking up points that the record does not reflect. Bright spot here is Carnell Tate who, like most rookie receivers, take a few games to start to flourish if they ever do at all. If Cam Bell I mean Ward wasn’t such a bad person I mean quarterback Tate would be running away with the OROY. Can’t really think of anything too clever here so I’ll just leave it there. This is a bona fide contender and I’ve always known Nate to be a good person. With a great cock

Sixth is the Barebacks of Richmond. When Josh Allen isn’t pilfering his goal line touches, we see James Cook like it’s the 2016 NBA Finals. Unfortunately Davante Adams leg might’ve turned to Aglio e Olio, in which case we may be running a double TE lineup if Kyle Pitts can ball out again. With three SuperMid™️ WRs on the bench, we’ll look to parlay that into one serviceable receiver from a team lacking depth

In seventh I got Milky Mike and the Boys. Very solid 1-2 punch at RB which is good because as of now, Omarion has a better chance of mopping up loads at the Hampton Inn than he does finding himself IN the endzone. We’re thin at receiver unfortunately, with Ladd McConkey staying more banged up than a Cornell sorority sister. Germie(appalling name/attempt at ‘Jeremy’) Bernard could be a saving grace at the position, getting a thousand targets along with a ringing endorsement from his QB on a team starved for playmakers

At eight it’s Zgeezy, who opted for the wholesome albeit foolish choice of drafting an array of hometown players on an already mid team. With a team of my own that would be laughed at by the whole league I do realize the glass house/stones situation I’ve laid out here. Having already resigned myself to Burger Avoider™️ status(BAS) a win this week would be a nice change of pace.

As we move further and further away from the light we encounter number nein, D’Brickashaw Ferguson. A bright spot is Matthew Golden, whose face resembles conscious rapper and community activist Pooh Shiesty while his route running looks like prime Tae Adams. A disappointment so far has been Rashee “I only let my girlfriend eat” Rice, along with DJ “my body don’t work so good no” Moore. We’ll see

Continuing into the abyss at ten is the Book of LeBronicus 6:23. Through no fault of his own he’s fallen on hard times. Cam Skattebo having his name etched in the Guinness Book of World Records for fastest CTE diagnosis sucks too. Get this guy a bib because he’s going to drown in a pool of drool

Number eleven is Chronnor Mealy. This is a ball club that has gone by the wayside thanks to major disappointments in Jearuhmaiyah Love and Jaylen Waddle, along with Puka’s beginning of the season to really put Key behind the 8 ball 👃 While we’re on the topic Nacua, who has a PhD in CTE, might get fast tracked to Steve Gleason status with Davante Adams out. Could he start getting 30+ a game? Absolutely. Could his brain scans have even the most experienced neurologists quitting abruptly to dedicate their lives to monkhood? Next question.

At number twelve, which is still way too high, is OnlyBurgers. A true abomination of a team, this mess just started three tight ends, one singular(fantastically average) WR and no defense. This isn’t just a white flag, this one is of the albino variety. Even the lowliest of teams are licking their chops, ready to have their way raw and unfiltered with this appalling collection of invalids. A slump buster doesn’t even begin to describe it, and if anyone does lose to this ‘team’ I think there should be a punishment that makes McDonald’s look like pure euphoria`,
  },
  {
    id: "wr-2026-week5-im-fucked",
    date: "Oct 14, 2026",
    title: "Week 5 Review - I'M FUCKED",
    body: `**1. Nicotine Leach**

I'm pretty sure this GM sold his soul to the devil, and honestly, I'm starting to think he got a pretty reasonable deal. The guy doesn't even know what fantasy football poverty looks like. One injury through five weeks? In this NFL economy?! Meanwhile, the rest of the league is submitting waiver claims that should qualify for FEMA assistance. Maybe try scoring under 130 points one week and let the other kids at the playground have some fun? Jesus Christ. This guy is playing fantasy football on rookie difficulty while everyone else is fighting the final boss with a plastic spoon.

5-0 and absolutely no signs of stopping. Somebody check this man's basement for a pentagram.

**2. LeBron Sucked Me**

First off, I refuse to acknowledge this team name. Second, we need to acknowledge one of the greatest emotional recoveries in league history.

Week 1, this GM was ready to sell the entire franchise for pennies on the dollar. He was holding a liquidation sale like a Circuit City in 2009. You probably could've gotten Njigba for a washing machine and a pack of dryer sheets after Darnold went down. Literally what he offered me…

Now? He's sitting near the top of the league like he knew what he was doing all along. We know this man can catch a fish. The question is whether he can reel in a a championship or if he's going to get dragged into the lake by his own stupidity. Will he shit on the league or shit his pants when the lights get bright? Only time will tell. Either way, somebody get the man a towel.

**3. Big V….ictory**

Speaking of shitting your pants, we arrive at the league's premier walking turd sandwich. This GM could bench-press a Buick, power jerk (PAUSE) a refrigerator, and deadlift an entire retirement community, and it still wouldn't make him a better fantasy manager. Thankfully, he's got Jahmyr Gibbs, which is basically the fantasy equivalent of being born into generational wealth. You don't need to be smart. You don't need a plan. Just follow that beautiful bastard into the promis land and try not to touch anything. Also, huge congratulations to Verissa Mason on earning her real estate license! Incredible accomplishment. Word on the street is this GM has been sleeping with his realtor. Pretty aggressive strategy to avoid closing costs, but I respect the hustle. Apparently, she's not the only one helping him score this year.

**4. Space Browns**

This is where things start getting shaky. A lot of question marks on this roster, but somehow this GM keeps holding on like a drunk guy dangling off the edge of a pontoon boat.

Rhamondre Stevenson might experience a resurgence with Henderson hurt, but let's talk about JK Dobbins. Having Dobbins as your RB2 is like having Brucie from The Longest Yard as your starting quarterback. The confidence is absolutely electric. The actual production? Dog water. And not the fancy filtered water from the fridge. I'm talking rusty garden hose water sitting in a kiddie pool behind an abandoned Arby's in July. The kind of water that develops its own ecosystem. Space Browns is somehow still orbiting the playoff picture, but I'm starting to think that spaceship is being held together by zip ties and a Home Depot receipt.

One more injury and this team is going to need Elon Musk to launch a rescue mission.

**5. Richmond Barebacks**

This roster is actually pretty damn solid. Marv getting traded could be the catalyst that launches Michael Wilson into elite WR territory. If these boys stay healthy, I can absolutely see them making some noise in December. Unfortunately, the football has become secondary to whatever sexual circus this GM has been operating behind closed doors.

Sources are reporting that the GM and kicker Matt Gay have been scissoring after games. Didn't even have the common decency to wait until the rest of the team finished showering. This GM reportedly walked into the locker room wearing a Borat speedo with his nutsack divided by a piece of fabric thinner than the league's playoff margins. Matt Gay took one look and realized his job description had changed significantly.

I've heard of building team chemistry, but this organization has taken it to a level that would make HR spontaneously combust.

Maybe the postgame tugs are the secret sauce. Whatever they're doing, it's working. Just don't shine a blacklight in that locker room.

**6. Mid Mike & The Boys**

Never has a team name been more appropriate. If you opened Webster's Dictionary to the word mediocrity, you'd find this GM staring back at you wearing a headset, holding a clipboard upside down. Three of his first seven draft picks are riding the bench. Not because they're injured. Not because they're on bye weeks. Because apparently this man drafted with the same scouting department that recommended JaMarcus Russell.

Holy swing and a miss. Somehow this team is still clinging to the final playoff spot like a raccoon hanging onto the back of a garbage truck. At this point, Trey McBride might need to be traded for three functioning adults and a motivational speaker. And somebody needs to get Mike McDaniel fired immediately. Maybe blackmail him with an AI generated photo of himself inside the Richmond Barebacks locker room??? Although, based on recent reports, we might not even need AI.

Apparently that locker room has become the fantasy equivalent of an airport lounge. Everybody's welcome, nobody knows who's in charge, and there's an alarming amount of unsolicited hand activity. Cumming to a locker room near you.

**7. McFuckin'**

What a fitting name for a man who has already experienced rock bottom.

After earning last year's Sacko title and presenting his wiener between two McDoubles like a limited time menu item, this GM entered the season seeking vengeance. Unfortunately, his team still smells like a poopy flavored lollipop. His quarterback look like he was assembled out of Play Doh and rejected Gumby audition tapes.

And yet, credit where credit is due. This GM balled out this week and kept the season alive. But let's not get carried away. This team isn't bad enough to order another 24-hour McDonald's sentence, and it damn sure isn't good enough to make any meaningful noise in December.

He's basically the fantasy version of a Toyota Corolla with 250,000 miles. Not impressive, not exciting, but somehow the fucking thing keeps starting. And after funneling McDiabetes for 24 straight hours last year, perhaps mediocrity is exactly what this man needs. He's not chasing a championship anymore. He's chasing a normal cholesterol reading.

**8. Carol's Peps**

Ahhhhh, Carol Baskin. That bitch.

She had some peps, alright. Although I'm going to assume we're not talking about another Carol here. 👀

That crazy bitch allegedly killed her husband, fed him to the tigers, and apparently buried this GM's fantasy luck in the backyard next to him.

Two straight losses with this roster? How? I'm not even sure this team belongs in the toilet bowl conversation, yet here we are, watching a perfectly capable roster stumble around like a giraffe on roller skates. It's giving Los Angeles Rams energy. Plenty of talent, plenty of expectations, and somehow nobody can explain what the hell is happening on Sundays. Fire the coach. Fire the coordinators. Fire the guy who fills up the Gatorade bottles. Trade CMC to the biggest poverty franchise in the league (🙋‍♂️) just to send a message.

I've heard the players are already requesting locker room changes. Not because of bad chemistry, but because they're embarrassed to be associated with this 2-3 football team. I still expect this team to turn it around, but if the losing continues, somebody might want to check the tiger enclosure.

**9. Team D'Brickashaw**

This new father has been absolutely GRINDING. Sleepless nights. Shirts covered in puke and spoiled milk. Diaper blowouts that should require a hazmat certification. Phantom baby cries every time he closes his eyes.

And all that sacrifice for the privilege of managing a 2-3 fantasy football team. Beautiful. Any roster with Bijan Robinson has absolutely no business sniffing the toilet bowl, so I'm still optimistic about this squad.

Captain Kirk has apparently taken over starting duties, which is impressive considering he's required to catch the shuttle back to his assisted living facility immediately after the game. I heard he has a standing 5:30 dinner reservation and gets fined if he misses bingo. Meanwhile, AJ Brown is riding the bench while Golden is out there looking like the second coming of Jerry Rice. This team feels like a diesel engine in January. Takes forever to get going, makes a bunch of concerning noises, but eventually you expect it to start. Fatherhood is hard. Fantasy football is harder.

And nothing says "I'm thriving as a new dad" quite like setting your lineup at 3:47 AM while getting pissed on by a newborn.

**10. Whipped & Waddled**

At one point, this GM had a certified WAGON. Now? He's driving a 2006 Chrysler Town & Country with a check-engine light and three mismatched tires. Puka goes out on Monday Night Football and breaks a record with 17 receptions, and somehow the rest of this roster collectively shit their pants. It's honestly impressive. At 1-4, this team is dangerously close to entering McDonald's territory. But I just don't believe this roster is bad enough to finish last. Unless, of course, this has been the plan all along. Word on the street is this GM has been intentionally sabotaging his lineup because he's absolutely desperate to spend 24 hours inside a Wack Arnold's. Think about it. A full day surrounded by burgers, fries, ice cream, and absolutely no accountability? For this man, that's not a punishment….That's an all-inclusive resort. He'd polish off 20 McDoubles, consume enough soft serve to shut down a dairy farm, and leave with a smile on his face.

The league's greatest fear isn't that he'll finish last. It's that he'll enjoy it.

**11. They Hated Jesus Too**

Indeed they did. Indeed... they... did.

And after watching this fantasy team for five weeks, I'm starting to understand why people were so angry back then. Every time I open this roster, my stomach turns. I get cold sweats. My vision starts to blur. I feel an overwhelming urge to projectile vomit into the nearest trash can.

I genuinely believe Cam Skattebo has been passing out Crayola boxes in the locker room disguised as Takis.

The players aren't studying film. They're arguing over who gets to eat Burnt Orange. Sources say Skattebo owns significant stock in Crayola and has already begun planning his post-football career as a regional sales representative. The good news? Ja'Marr Chase is on a bye this week, so naturally that should provide a much needed offensive spark.

This roster has the potential to win another game or two this season, which is remarkable considering some of the competition apparently eats laxatives for breakfast and washes them down with room temperature prune juice. They hated Jesus too, but even Jesus might look at this starting lineup and say "Father, forgive them, for they know not how to draft." At this point, the only miracle this team is getting is the McDonald's ice cream machine actually working.

**12. Only burgers**

Ladies and gentlemen. We have arrived. What a perfect team name for a franchise that has completely surrendered to its destiny. This GM didn't just accept the possibility of spending 24 hours in a McDonald's. He built his entire identity around it.

Drafting 17 running backs is certainly a strategy. Not a good strategy. Not even a strategy that makes sense to someone actively suffering from a traumatic brain injury. But a strategy nonetheless. And when your third-round pick is dealing with serious domestic violence allegations, that's a pretty strong indication your draft board needed significantly more due diligence. "Smoke another one" they said. And by God, smoke another one he did…during the draft. This GM approached the fantasy draft the same way a raccoon approaches an overturned dumpster. No preparation, no self control, and absolutely no concern for the consequences.

They say you make your bed and lie in it. Well, this man's bed is filled with shit. Not metaphorical shit. We're talking wall to wall, ceiling to floor, industrial grade fantasy sewage. He's just rolling around in it, desperately Googling "cleanest McDonald's bathrooms near me" (not a joke) and researching which locations will let him charge his phone overnight. At this point, I don't even think he's setting his lineup to win. He's practicing his McDonald's order.

The franchise is cooked. The season is deep fried. The GM is one loss away from asking whether he can earn rewards points during his sentence.

Ba da ba ba ba….I'M FUCKED!`,
  },
  {
    id: "wr-2026-week4-kerner-power-rankings",
    date: "Oct 6, 2026",
    title: "Post-Week 4 Pre-Week 5 Kerner Power Rankings",
    body: `4-5 4/5 4….5 45 69 Happy Wednesday YEET FFL 2026 12-Team PPR this is Fantussy69, Nicotine Leech, current number one in the standings and your power ranking presenter of the week. The first four weeks of football have been plagued (Russia) with so many injuries…taking a high level look at the league this week I am truly thankful I'm not in some of your shoes right now. We are all blessed and all have a lot to be thankful for (insert heart emoji).

Alright lets jump into now – the below rankings reflect the current feelings and bias of the current power ranking presenter of the week, Kerner, aka your accountants favorite accountant:

**1. Ginger Holocaust**

• First, to the Reich. Lot of dark haired fellas on this team. Caleb Williams on the roster too, not sure how Hegseth would feel about that boy.

• This team has come in scorching hot this season, but this last week may have shown the teams true colors (Red..ginger red). I stand with Keeley.

• JSN is the truth, solid depth helped with some league injuries this team will be a contender…six thumbs up…low price! Birthday week!

• Week 5 matchup against fantastic 0-4

**2. The Space Browns**

• Herrrro errryone, my name Elong muhhh

• This teams WR core helps to give this team its $1T valuation before it IPO'd. Team IPO'd pretty nice with week…two thumbs up (borat)…high score vewy goooood

• Only glaring weakness is RB locker room. I expect this team to be a contender every week.

• Week 5 matchup week against my original facebook wife

**3. Nicotine Leech**

• Dis a team vewy well rownded. Decent playa in basically evwy position

• Only issue is team is currently pretty barebacked up right now…need to get healthy

• Week 5 matchup against nipples

**4. Carol's Peps**

• Tough game this week…think its still some karma carryover, but no worries dis a team have rewy good players that play next to the guy that throws the ball. I would say RBU through four weeks

• Bench is looking a little sketchy…might need to make sure to keep those nipples well lubricated so you don't chafe…the season is a marathon not a sprint

• So long as Olave can avoid a concussion this season this team is certainly going to have a nice pep in their step!

• Week 5 matchup against the team that needs to change their name

**5. Big V…ictory**

• Big V was my FB wife for a little while…she always used to say "I like a little cream in my coffee". A stellar woman and an icon

• Baque to yo team, dis a team a pretty gooowd…solid roll players threwout. I expect this team to continue to rise the ranks

• No glaring weakness either…the team has some solid depth mmmmkaaayyyy

• Week 5 matchup against SpaceXBrowns

**6. Richmond Barebacks**

• Time to talk about commissiona…dis team had a pwetty great week…lots of yum yum sauce good

• Feel like it happens this way every year, but I think this team is better than it looks. Michael Wilson is best sleeper pick of year behind Walker. Only glaring weakness right now is flex play week in and week out

• You a keepa this up for the rest of the season you be commissiona foreva…low price!

• Week 5 matchup against Ferguson

**7. LAshymane**

• Hello Michael.

• Boiiiiiiiii dis team a in decent shape…not tua bad not tua bad. Definitely some question marks at the WR position, but lets hope this RB room can continue to produce…will be critical for the remainder of the season. If not, it not gonna be a good for you

• Have a little faith though I have you currently just missing the playoffs, prove me wrong.

• Week 5 matchup against P diddy

**8. Team D'Brickashaw**

• Preston.

• Forma reich champion of the league last year…not looking that way this year Mr. Brick. Kidding…team has some pieces but needs more production out of the WR room

• In my opinion this guy could be the best ball knower in the league…he knows…but does he know what he doesn't know (wave hands in front of your face all mysterious like)

• Week 5 matchup against Virgina

**9. Whipped & Waddled**

• CK.

• Season seems to have to bent over getting spanked with a ball gag…but it seems like you're used to it by now…part of me thinks is all apart of your grand plan

• Overall, dis a team is okay, young RB core with promise but might be a year or two earwy. I think there is still promise in the team and can see you in the hunt.

• I don't a use a spell a check because a no speaka engwish

• Week 5 matchup against Washington

**10. Mcfuckin'**

• Z.

• Week 4 performance was pretty Boutte

• This team will be in the hunt every week. If the RB room doesn't start producing more though I'd say the opposite. WRs are good enough paired with Bowers. Flex play will be a question most weeks.

• I believe in this manager though…he has both been at the peak of the mountain and sitting at a McD's…a wise one indeed

• Week 5 matchup against Mortgage

**11. The Silver Slurpers**

• Owner of toys in Toy Story

• This team is silver slurping on something…must be the drought out west…El nino is coming

• Alas…this team and the perfect storm…I like this team…not sure I love it. Some solid pieces, but going to be a challenge to get a win every week against some of these other teams…any more injuries or missed time could spell disaster

• A few more bad weeks and this a team a gonna be dreaming about burgas

• Week 5 matchup against the Reich

**12. OnlyFelons**

• Oh hewo der.

• Yo team a not a looking a vewy goowd

• Lets be honest though in a different universe where this team is healthy…I am saying otherwise. I feel sorry that you have to live with your current bench right now but what can you do.

• Personally, I do not want to face this team in the second half of the season and neither should the rest of the league. Good day (salute)

• Week 5 matchup against Kakaw

God speed gents.

I hope nice poops and buzzes were had today and cheers to a great rest of the season.`,
  },
  {
    id: "wr-2026-week3-whaaappp",
    date: "Sep 29, 2026",
    title: "WHAAAPPP - Week 3 Review",
    body: `The time has come I'm gonna DO A LITTLE CHRIS Berman voice /inspiration "WHAAAAAPPPPPPPPPPPP".

When the sun rises on our holy day, Chick-fil-A may be closed our significant others might be mad, but guess what? It's NFLs DAY

YES, WE HAVE OUR BELOVED CLEVELAND BROWNS TO WATCH HOWEVER THAT'S THE BEAUTY IN FANTASY FOOTBALL THE CLOWNS MAY LET US DOWN, BUT AT LEAST WE HAVE YEETGANG FANTASY FOOTBALL TO HOLD US OVER - the banter the camaraderie the legacy week to week, rankings and reviews highs, and lows! BURGER WATCH

They're being said what came first the chicken or the egg?

Who should've been drafted first Gibbs or Puka?

For us fantasy football owners what's more exciting¿

The Browns being 2-1, people are calling their local sports station 92.3 the fan saying it's time to extend Deshaun Watson now for our future and I'm over here listening to it on my way into work ready veir off on the 480 bridge because he won to fucking Games - BLOW ME

Or is it the excitement of some of our fantasy football teams being two and one? Or undefeated¿ also last but not least. And in reference to the ringer. And in quotations "when the fuck did we get ice cream" voice "WHO THE FUCK IS ON BURGER WATCH"

**In first place**

We have KY KY AKA NICOTINE LEACH A.K.A. YOUR FAVORITE ACCOUNTANTS ACCOUNTANT - application developer
Kyle Kerner 3 and MOTHER FUCKING 0

You know what better than a three and O start?
A three and counting baseball because you know that fastball is coming right down the middle and you better get the fuck up and take that baseball for a motherfucking spin it reminds me of back in the day playing on the Titans and Connor Viland was arguing with the umpire about the strike zone and the umpire vividly told him no matter what the next pitch will be a strike he looked at the umpire said OK and then fucking peed off on the motherfucker took it for a triple maybe if he hit the gym back in the day it probably would've went out of the yard but to each their own This is about Kyle Kerner being in first place - Keep up the good work is the GM and owner, sir that fantasy football ring could be on the horizon for you.

You got Joe BBBBUUUUUUUUURRRRRRRRRR - OOOOOHHH AT A QUARTERBACK OHIO NATIVE SO OF COURSE I'M GONNA BE BIASED ABOUT IT

TEAM IS SOLID AS HELL TOO DEEBO, SAMUEL AND MIKE EVANS IN YOUR LINEUP BOth ON THE 49ERS - BEAUTIFUL. JONATHAN TAYLOR HAD SLOW WEEK BUT SHIT YOU'RE STILL BALLIN LIKE A MOTHERFUCKER Garrett, Wilson Ohio State product 26 piece not a 24 piece a 26 piecE SOLID!

Next week you have only felons and Spencer Wien - let the 2 application developers of get plowed and TEND dUKE IT out for the best application developer in Solon, Ohio!

**Second place**

We have I am angler a.k.a. change your name every week a.k.a. bending bareback over a.k.a. your favorite videographer videographer a.k.a. Your favorite off-roaders off-roader a.k.a. Yeetgang's favorite content creator Jesse Circelli

Looking at this team, your wide receivers are stacked you got JSN a.k.a. "JaXON SMITH INIGGGBAS" DRUSKI VOICE I DON'T KNOW IF IT'S YOUR ABILITY TO DRAFT VIA CHATGPT OR YOU REALLY DID YOUR RESEARCH THIS YEAR WHEN IT CAME TO FANTASY FOOTBALL BUT OVERALL i'll see you this week motherfucker you're playing whipped&waddled

**Third Place**

we have new dad two and one The space Brown

Nate schecty aka YOUR FAVORITE LEFTIES LEFTY
A.K.A. WIDE RECEIVER U AKA JOSH ALLEN TO THE PROMISED LAND? LOOKING AT THIS TEAM. STACKED AT WIDE RECEIVER - is it your strategy to go wide receiver heavy this year? I mean Christ Almighty CeeDee Lamb, Drake London, Zay Flowers then on your bench you got Carnell Tate. Absolutely scary. You might be my dark horse for the season. Another day of breathing. But your downfall might be your running backs who knows it's fantasy football anybody can win anybody can be on burger watch

Next week he got KT

**Fourth Place**

We have Kyle Twerak a.k.a. Your favorite golfers golfer A.K.A. I'M STILL PRETTY SURE YOU PUT GUM IN MY HAIR at NATE Bs sleep over party with Matt P BUT THAT'S BESIDES THE POINT AND ALSO, I ALMOST FORGOT THE INFAMOUS ZJOBBER
LOOKING AT THE TEAM RUNNING BACK SOLID CMC, KENNETH, WALKER WIDE RECEIVER chris olave SCARY TERRY EMEKA EGBUKA I know previously I said Schecty is my dark horse, but looking at this team you have the best chance of winning the league I think.

Next week you the space Browns

**Fifth place**

We have LASHYmane aka your favorite year of Plenty year of plenty, year of plentier - part-time weed grower your favorite visual communications designer, designer a.k.a. also known as my former coworker LA - you are team Hollywood or Hollywood? Or because of your part-time job being a farmer should we call you Mr. backwood? Looking at this team. You got Matt Stafford, kyren Williams & lad Mackey as well as Mr Taco Bell himself in Devonte Adam's. Overall, your team is Hollywood. I just don't know if it's enough to get you that ring you won't be on burger watch. LOVE YOU, BROTHER.

NEXT WEEK YOU GOT PBRICK TO ME IT'S A COIN TOSS ON THAT ONE

**SIXTH PLACE**

We got Michael Tozzi a.k.a. your favorite president president even though you won't let me move any of your freight that's a different time and place a.k.a. The best fantasy football draft host. A.k.a. Your favorite diesels diesel. A.k.a. I don't know if you're gonna kill me or hug me up every time we talk. Looking at this team. You got Gibbs and any time you have Gibbs on your team. You got a shot to win I mean shit you whooped my ass this week. Up a salad nice 152. I don't even know how to say Tuten first name but he's solid too overall solid team. I'll see what the future heads in store for you and Big V the beautiful machine.

Next week you got the silver slurpers and I don't even know who that team owner is

**Seventh Place**

We have McFuckin' a.k.a. Your favorite dirt bikers dirt biker. A.k.a., I don't know if who is the better fisherman between you, Magoo and Jesse a.k.a. you're a man of your word and did burgers before the NFL season started a.k.a. are we McFuckin or are we McLovin? Aka did you recover from the Burger challenge? Or do we need to start a burger anonymous congregation?

Looking at your team, you have highs and lows tight, Dan you got Mr. Bowers wide receiver in Saint Brown
Other than that it's a crapshoot you don't know who's gonna show up week to week. But overall silent team.

Next week you got the Richmond bareback easy dub

**Eight Place**

We have Chadamania aka your favorite guitarists guitarist I don't know what's better your guitar playing skills or drafting skills. I sure you wrote the dice and drafted all the Cincinnati Bengals and it worked out for you this year. He got hurt. He got Robinson. You got Judkins you got rice you got Jordan Atkinson, the same salad as well. I'm looking at your bench and it looks like you got the Washington commanders. Looks like you went with the approach last year. Just happens to be with the wrong team. We'll see what's in store for you, boss man. Next week he got LASHYMANE

**9th Place**

Whipped and waddled
I would enjoy burgers

**10th Place**

We have Richmond bareback A.k.a. Connor Viland a.k.a. CV3 aka CV🎄 a.k.a. Let me hit your vape. A.k.a. Mr. Burger watch himself. AKA MR. CATAN LURKER HIMSELF

I picked up Tyreek Hill in my other league but dropped him for Jordan Atkinson looking at your team you had a wide receiver empty, but you still got a pretty solid team put 127 up overall solid looking at your team it's it's eh blah as well as the coin flip as well

Next week you got McFuckin good luck!

**Eleventh Place**

We have the silver slurpers based off his name I'm assuming this is Andy McKay team a.k.a. I still think you should become a lawyer. A.k.a lowhoop gorilla a.k.a. the best fisherman I know. A.k.a. Bentley. Uuuuuhhhh 50. Uuuuhhhhhh go I love your team Ja'Marr Chase. Cam let me ram uhhh ska ska skattebooooooooommmmmm! George Pickens and Lamar Jesus lord have mercy how aren't you 3 - 0 …

This week you have Tozzi hopefully you can get your first dub I'm praying for you, sweetheart,

**Twelfth Place**

Current burger watcher himself. Aka Only Felons aka Mr. Fuzz aka if you need flooring in NE Ohio you don't go to Calvetta you go to him! AKA IF YOU NEED AN RB TRADE ASK HIM FOR A TRADE BUT GET READY TO BE BAMBOOZLED AKA MR. LATE NIGHT TRADER

Looking at this team I don't know if you were just enjoying the night with the boys at Tozzi's house on draft night or you thought if I had the dab pen or eat a few more edibles I'll be able to pull some fucking sleepers out of my ass they're being said need a hook in ladder a Hail Mary or one hell of a bamboozle trade because I don't know if we both would be enjoying a McDonald's together or we should at least go to one that has a play zone because you, sir are on burger watch.

This week you got Kerner grab your rosemary pray to mother Mary not marry Jane I hope for the best for you, Spence

This concludes my fantasy review for Yeetgang fantasy football I am no Shakesspeare by any means, however, I hope everyone enjoys this review that being said stay Yeetie spooky season and fantasy football season is in stride WHAAAAAAAAAPPPPPPP`,
  },
  {
    id: "wr-2026-week2-roundup",
    date: "Sep 22, 2026",
    title: "Week 2 Roundup - CUMBACK SZN",
    body: `Good day fellas. Thanks for honoring me to provide these Shabba Ranks for this week. Strap in for this one. Let's get right into it:

1. Connor "let me call my mortgage guy and see if you're good to Venmo Amanda" Keeley taking home high score of the week by a cunt hair to Nate, kudos son. An exceptional triumph to an opponent openly mocking his mom, Kt should have to bend the knee and sing for Keeley in jester attire this week as well as order shirts for his entire family that say "Property of Connor Keeley". Honestly an exceptionally average game less Travis Swift, New Angland, and whipped Waddle. All while not playing puka too! Guys a visionary in decision making. KTs team was looking nice going down the line until you got to Egbuka and then the bed got shitted. Good on ya key, next week you got Big V but the v is for victory. Is it ok to Venmo you or will a flag be raised and you lose the house?

2. Nasty Nate - Allen and ceedee absolutely sounding off this week for a combined 76 and some change. Put an absolute spanking on Spencer who I'm sure isn't hanging around I-480 with saquan putting up 3 points and a questionable health status. Actually as i take another pass at the numbies, outside ceedee and Allen, and the panthers D(ONG), your team was exceptionally average as well, and i can say that bc my team is leaned over a urinal pissing on their shoes in a public bathroom right now. UPDATE: my team did the pissing on someone else's shoes. Next week, got the Nicotine Nightmare in kerner.

3. Jesse Smith-Njigba: well, well, well, well, well, well, WELL.  Rooka rike we're gonna be meeting again in 12 very short weeks. I've never seen such a false sense of despair up until 8:20 last night, thinking his team was going to go under on a week he's playing a Josh downs and Jaylen Warren flexed opposition after getting a 22.5 point lead with Kincaid on Thursday. It was so cool to check my phone every 3 hours as i drove home from Wisonsin to see how I was doing Sunday. My guy was flopping his dong left and right watching his score rise, no doubt. I'd say good luck without Caleb Williams but I'm sure your team will be injury free and fine for the rest of the year. Guy had a 159-78 lead going into Monday, numerous provocative name changes, and the taste of victory marinating right before his eyes. The joy i had this morning is indescribable. Then the reading back of texts, I was longstroking my shit before I even got outta bed. I had previously thought we should all concede and vote Jesse to just win the league because kudos your team is nice and whatever. Looked like an undefeated year But now He's been defeated and he can Tua'on these nuts. Next week is the bareback brigade. Lather up my little gimpy.

4. The Knight of Nicotine - I know my boy woke up and praised JT for dropping a cool 30. Must be sick having a running back going back to back weeks dropping 25+. Receiving core was also going dummy putting up above average digits. Kerner's a sneaky man when it comes to drafting above average teams and should not be taken lightly, so opponents beware. It would be fair to say that the boy was leaking all over the silver slurpers. Only for the Slurpers to be there mouths agape waiting for that sweet dribbling leak of nicotine pod to fill his hole. Next week is N8. Special shout out to Oakley.

5. Former Burger Brigand ZG - one of the lowest scoring dub I've seen in a matchup in a long time (less CV this week). If you ask me, dubs a dub no matter what and if it moves you one less inch away from burgers, it's good. Amon Ra has entered the chat, dropped his shorts, sought Preston out, and proceeded to Cleveland steamer his chest. I bet you this week you're not wanting to hurt yourself after Brandon Aubrey dropped a sweet 16. But i bet you wanna hurt yourself now, both as manager and fan, that Jayden Daniel's brokedadid his elbow. Idk if anyone else saw that but golly, that shit did not look good and I'd be surprised if he comes back anytime soon. Write to Amon ra this week and tell him thank you. Next week you got LAshymane la flare

6. KT - My guy picked the wrong name for his opponent in week 2. Thought you were clever, eh? Peps got that ass beat in a vengeful way from key baby this past week. I'll be the first to say, as I scanned your team on the left side of the board going down the matchup line, you'd think you'd have won. But you didn't. Played the wrong tight end but it wouldn't have mattered. You have a spicy team and i can see you going far but we'll see on that. You have the Silver Slurpers next week in an even matchup. The last time i saw you two match up something was in a Toyota Corolla on Woodsdale Lane with Jeezy on in the background.

7. CV and the Bareback Boys - Commish, another below average scorecard here. I know my guys just happy to be one win removed from burgers and as I said, dubs a dub. On paper, your team's a bucket. Upon execution, it's another thing. Best thing you for goin right now aside from the win is the win you got in the other league. And speaking of executions, goodbye Alec Pierce, hello waiver wire. Perhaps your on paper team will keep pushing. I appreciate your reassurance in that it is only week 2 as I confided in you the mistakes i have made drafting this year. I wish I had meaner things to say because people love seeing the Commish on a spit. You got my little gimp next week and I'm confident his name will change multiple times.

8. Silver Slurpers - OG Burger Prince. How nice was it to watch another man suffer the suffering you endured? Sweet I bet. Shoutout to generational pain. Welcome to 0-2 brother, back in the gutter you go. Can't be out in the light too long now. No chance for you this week going up against a sneaky man's well drafted team. There's still hope in Jamar and Lamar (Jamar javar lamarvison lamar). Even in skatebo who I'm not that high on. I have a feeling there was something about him you just really liked. I can't put my finger on it but he just seems different than all the other running backs in this league except for that Christian Macaffery fella. You got Peps this week.

9. 9/21 Post: Burgers pending - in light of recent name changes from my prior opponent, this seemed acceptable. I've been having truly bad dreams of burgers and find myself occasionally doing the math on how I'd approach the punishment. Dark clouds surround me as we exit week 2. Don't draft the city of LA i guess. Hoping that my Rams squad buck the fuck up. I'd be on sewerside watch if i didn't have Trey McBride but what's currently happening isn't too far off from the feeling. You know it's bad when you get excited to start a soon to be stud wide receiver on an exponentially failing team (Denzel Boston). With my luck, he'll get hurt or have negative points next week. And if i wasn't on watch this week, I'll be in several pieces and splatters along Canal Road shortly (Google where it's at in Cleveland). I'm realizing selfishly that my report is the grimmest, most thought out, and really a cry for help and venting this week but you all put me in charge of doing it. I'll turn it around, you'll all see. They'll be chanting for me like they chanted for Bruce Wayne as he climbed his way out of the prison hole on Batman 3. We rise. This week i got McFucked, aka Mr. 12 and 12, aka Snikklez. A battle of burgers

9/22 UPDATE: From the ashes of Burgers Pending rose LAshymane. SMELLS LIKE A WHOLE LOTTA BITCH IN HERE. What an absolute blessing to see at 6:15 am. I had been watching the game a bit before snoozing playing Zelda, but Jesse I hope you watched every ounce of that game. I hope you watched to the point where I crossed 159.8 points, and CONTINUED to watch in hopes of a fumble or pick. I hope you watched until Stafford began to kneel and lose .1 points each time (which is something i think we should get corrected if possible bc if that fucked me over I'd have committed 11 atrocities for everyone just being a participant in the league). I think it needs to be said, Davante Adams is still a very, very bad man. Stafford can still sling pigskin. And Blake Corums gotta get the fuck out of this rotation. Williams can play the whole game just fine. Sorry for being so self centered on this weeks post but you guys gave me the pen to write with. On top of all this fantasy joy, my bets hit too. Had nothing but faith in the Rams with my Davante two touchdown, and Stafford over two td + Davante and Kyren anytime tutty's. Now, am I high on my team? Right now, I feel like I'm smoking a formaldehyde blunt but instead of weed it's acid tabs, that high. Otherwise, meh kinda. As long as Puka Nacuas biting, antisemitic ass is sidelined. Maybe Sean Mcvays twitchy ass will keep going to Davante as long as he's open. Week 2 has made a monster. I'm back up and I'm coming for all of you. Time to wear out ZG's tired ass, quarterback-less team. Everyone hit the wire hard on QB so he can't have any.

10. Only Felons - What can I say about your team that hasn't already been said about Afghanistan? They're worn out and depleted. In a similar light, they also prefer domestic violence like Josh Jacobs. Mf's back got blown the fuck out. I haven't seen a fucking like this since I was a youth and googled what bukkake was. Mr. RB University and domestic violence advocate, you've gotta get the boys in check otherwise it's a long season and the burger equations start spawning. I seent em before so I know. Your four starting RB's combining for 28 points ain't it. Granted you faced a lethal combo in Lamb and Allen, those RB's must be better. Not that I can say much myself. I hope you can formulate a plan as you read this on your back, feet up, ass powdered, between your two lovely children, as Bridget changes all three of your diapers. Next week you got the reigning champ, PBiscuit.

11. Chadmania - Preston "Well actually Mr. Commissioner…" Brickner aka Burgermania. Starting out 0-2, welcome to the soup brother. As a veteran hater, it brings me absolute joy to see the guy I lost to last year in the ship start out 0-2. I know you as an absolute pot stirrer love to see this type of hate so it'll fuel that tiny little fire in your tiny little heart. Awful choice drafting Quinshon (I also did this in another league). Gotta be tough to have a "nice" team and put up sub average numbies. Let's see how good Diggs is with Marcus Mariotta or whoever is next elbow up. You got the Carpet Czar this week.

12. Big motherfuckin V -ictory - I'm not sure the name stands for several reasons. 1 being you lost, 2 being big v i don't think is very big anymore. The last time i saw her at Spencer's house 8 years ago i reintroduced myself bc i didn't recognize her. Anyway, as i wrote this you're on par to hit a SUB NINETY SCORE. Has this happened before? If only there was a repository of this leagues history somewhere that we could check. Fuck, that'd have been a cool idea. I imagine it's as tough to draft at 1 as it is at 12. Despite Gibbs putting up a below avg score for himself, your teams lookin beat tf up. No Nico, plus you got Jakobi Meyers and DK starting. Oh lawd. Gonzalez had DK's ass in a blender and kept hitting "pulse" til there was no consistency left. Maybe that old man quarterback will be better next week. UPDATE - mf didn't even break 80. EIGHTY! Change your name in fantasy and in real life. Week 3, you're at least projected to win and you have this weeks high scorer, Connor Pratt.

I wish all of you (in terms of fantasy sports only) nothing but the absolute worst going forward this season. I'm sure these ill wishes will not bite me in the ass and in 15 weeks not have me contemplating Burgercide. Wonderful week ahead, Browns won Sunday so we all really won no matter whatever punishments face us all. Go Browns, Roll Tribe, Let em Know, fuck Ohio state.

Zaddy out. ✊🏽✊🏽✊🏽`,
  },
  {
    id: "wr-2026-week1-power-rankings",
    date: "Sep 15, 2026",
    title: "🍆 Power Rankings Week 1 💦",
    body: `Here she blows

**Highest Points $25 Week 1 = Tua Many Fish 196.86**

1. Jesse - Damn dog, ChatGPT drafted you the best team in the league for Week (I know how much you use ChatGPT in ur daily life hoe). Nail Fingerpainting Williams combined with 45 year old Derrick Henry, D. Swift, JSN and Parker Washington to diabolically blow Preston's back out. If this squad stays healthy and the Bears offense isn't fraudulent, we all might be fucked. Week 2 matchup = Lash

2. Tozzi - Jahmyr is a fucking cheat code. 29 carries… dudes carrying the load that your squad just blew all over Lash this week. I think your team is real solid - and I believe in Tuten. Only question marks for me - Herbert really actually may just not be that guy and where the fuck was Colston Loveland this week? Week 2 matchup = CV

3. ZG - Holy fuck. I didn't know you had it in you to assemble a solid fantasy football team. Like a rising phoenix from the ashes of pounds of overcooked burnt McDouble meat, it seems you have yourself a squad. I have no real notes other than your starting lineup is rock solid if they stay healthy + your bench is nonexistent. Once you get Brock back your team is scary. Week 2 matchup = PB

4. Schec - Josh Allen cheat code. You arguably have assembled the best recieving core in the league. For as sus as your RB room is, if Rhamondre keeps putting up decent points you should be all set. Question marks for your squad - how long is Zay out for? Is the Steelers defense really that good or did they just play the Breakfast Bungalow All Stars this week? If you need a RB down the road hit my line. Week 2 Matchup = Weeno

5. PB - Interesting to not see the entire Cinci offense on your squad this year. Put up 150+ but still unfortunately got smacked around by Jesse's AI crafted team. RIP AJ Brown (I drafted him in the 2nd in another league so I feel your pain). How will Quinshon play this year? Will he be able to understand the play calls coming from QB1 Tyler Castrillo in the huddle? Week 2 matchup = ZG

6. Kerner - Solid backs, solid WRs and I love the Mike Evans flex. I also think he will continue to eat this year. I also heard that you AI analytics'd your way through the draft. I'm happy for you. I hope your whole team doesn't collectively get AIDS and all die in separate plane crashes. Is Deebo making your starting lineup next week? Week 2 matchup =   Magoo

7. KT - Secured the dub this week. Is Kenneth Walker really that boy? CMC bound to put up more points than 13 on a weekly basis and you have one of the most solid benches in the league. I still think Marvin Harrison is fraudulent and anyone who drafted Fannin might be questioning that after we saw the talent level of our QB1 in Cleveland this weekend. Week 2 matchup = Keysta baby

8. Magoo - What an ass week for your hitters Ja'Marr and Mr. Chicken Pickens. That's not sustainable - these guys will hoop this year… maybe. Questions for your squad this year - will Lamar's back/pussy start to bother him again this year? How long until Skatt CTEs himself into drinking jello out of a straw in an assisted living home? Is Kittle officially cooked? Week 2 matchup = Kerner

9. Spencer - Your team doesn't really excite me at all - but is nice knowing JJettas might actually have a competent QB throwing him the ball this year. Even if Kyler is Radio'd, Carson got that thang on 'em. It looks like there is hope that Josh Jacobs actually will play football this year.. maybe. Looks like you can sexually assault and DV any woman you want in the NFL as long as the video footage ain't released. Week 2 matchup = Schec

10. Keeley - Your team actually put up decent points this week, so maybe not a dogwater week, but that roster is looking highly suspicious. I told you Kyler is not it, I don't care if you like to play with his lil ass on Madden. Jalen Coker coked out for you this week. Looks like Ashton Jeanty actually may be a legit RB1.. or maybe they just played Miami who I heard lost to a 18u Women's Australian Football team in the offseason. Good luck Key - I hope you don't actually lose this year, because I know how much you'd cum your shorts to have some time alone in a McArnolds just smacking doubles. Week 2 matchup = KT

11. Lash - Here's a positive, at least you didn't put up 87pts like I did - you broke 100 and that's respectable. Some big question marks though - Omarion Hampton/the Chargers offense??? Devonta Adams too nappy? Josh Downs actually has downs? You should totally start Denzel Boston next week - heard he's really built great relationship with his delusional rapist QB since being drafted. Week 2 matchup = Jesse

12. CV - I ate a double cheeseburger w/ my Big Mac at the airport today to prepare myself for what it might feel like if I have to eat 14-16 more double cheeseburgers in a 24hr period. I am not motivated by $$ in this league - I am motivated by not having to inject burgers. Whole team looking like a fresh pair of shiny red clown shoes after week 1. Week 2 matchup = Tozzi`,
  },
];

// 📡 YEET NEWS NETWORK — league news, trades, rumors, hot takes. Newest first.
export const yeetNews = [
  {
    id: "ynn-2026-post1-news-happenings",
    date: "Oct 7, 2026",
    title: "Post 1 - News and Happenings!",
    body: `Week 4-5 transitions with some exceptional news. First and foremost, Mazel Tov to Nate and Nath for becoming parents, I've seen the baby, cute as hell! Nate's appearing to cruise through fatherhood at the moment truly living on vacation with the only job being to love his child. Talk about hard work.

Next, we have Your favorite team renaming shit-talker's favorite team renaming shit-talker, JMoney1020, J$, Jesse Joseph Antonio Eduardo Circelli's birthday tomorrow 10/8! Guys turning 37 or something which is crazy we all graduated with him. WISH HIM WELL. Don't be a fuck up and rely on your calendar to tell you when your close friends bday is and wish him a Happy Birthday today like I did.

Lastly, we have our first trade of the year! In what was a day long negotiation; Numbers were crunched, long term back scratching/cock scratching favors were dealt, and a couple scores have been settled leaving a few people outside of this organization with missing fingers. The commish and the self-dubbed shadow commish have come to an agreement: Big Unc Zaddy has sent Davante Adams and Jaylen Warren to the Barebacks for Javonte Williams.

I am unsure of what the future holds for either one of us. I am still hurting at receiver but perhaps stronger in RB, CV looking balanced throughout. I just don't want to eat burgers. Unc out, godspeed in week 5.`,
  },
  {
    id: "ynn-2026-way-too-early",
    date: "Aug 31, 2026",
    title: "The way too early projection",
    body: `Good Morning Yeeters - Recapping yesterdays draft with some way to early predictions below but first, let me recap some other shit. Another year for commish CV, long may he reign, 10,000 more years supreme leader! They tried to tear him down but couldn't, he made heart and body a stone that the league could not remove. Keeper has been voted a NAY this year, better luck next year keeper boys. Stay tuned to the groupchat all day September 2nd as ZG takes on the long awaited, highly anticipated, health concern that is our league punishment, Burgers. Don't go fucking mental when the fries are done and beeping every 15 seconds. Alright, enjoy this Claude generated way too early report.

With Love, Treasurer Ling.

**THE WAY TOO EARLY PROJECTION** — 1 means you're cooking, 12 means preheat the grill.

**1. Chadamania (prestonbrick)** — Bijan Robinson AND A.J. Brown to open is filthy, and stealing Rashee Rice in the 3rd is highway robbery. Quinshon Judkins gives him a rookie RB2 with league-winner juice. The dirt: this whole juggernaut is one Bijan hamstring from being the Rachaad White Experience, and if Rashee Rice catches the suspension everyone's bracing for, your WR depth is a creaky Stefon Diggs still limping out of a blown-out knee. Frontrunner roster, glass jaw.

**2. Nicotine Leech (fantussy69)** — Zero weak spots — Jonathan Taylor, DeVonta, Garrett Wilson, Mike Evans and Sam LaPorta is the cleanest lineup in the league, and Chase Brown as your RB2 is a straight-up steal. But peek behind the curtain: if Jonathan Taylor so much as sneezes you're trotting out Rico Dowdle and MarShawn Lloyd, who couldn't stay healthy in a padded room, and Mike Evans is old enough to remember dial-up. One injury and this Ferrari is up on cinder blocks.

**3. Planet Girth (ProjectW)** — Saquon and Justin Jefferson is a top-2-pick parlay that just prints money, and then he had the stones to grab Josh Jacobs in the 3rd. Three RB1 bodies is greedy. Downside: after Jefferson your receiving corps is Jameson Williams — a target-share coin flip who's one quiet game from the bench — and two rookies you had to Google. Enjoy jamming four running backs into your lineup every week because you have to. A gorgeous 2015 roster build.

**4. Preston Wasnt There Again (mtozzi54)** — Gibbs at 1.01 is the correct pick, and Nico Collins plus Malik Nabers is a legit WR1/WR1 stack. Adding DK Metcalf on top is just rude. The ugly truth: behind Gibbs your entire backfield is Bhayshul Tuten, Jordan Mason and Tyrone Tracy — a witness-protection lineup of guys you'll be dropping by Week 4. Gibbs misses one game and the whole season detonates, and every receiver you own is a boom-or-bust migraine. Enjoy the 4-point weeks.

**5. Mcfucked (Zgezzy)** — Our reigning Burger King quietly built a monster: Amon-Ra, Brock Bowers and Jayden Daniels is a championship spine, and Bucky Irving + Montgomery is a real backfield. The catch: your WR2 is a coin flip between a raw rookie in Rome Odunze and a washed-up Darnell Mooney, and your ground game is David Montgomery splitting a committee with the whole city of Detroit. Loaded at the top, thinner than the fry oil underneath.

**6. Nabers thnk im sellindope (LeBronicus)** — Ja'Marr Chase at 1.03 is the best receiver in football, and Breece Hall plus Lamar Jackson gives him a nasty ceiling. George Pickens is a spicy WR2. The issue: this thing gets grim in a hurry. After Breece your running backs are rookie Cam Skattebo and RJ Harvey, and your WR3 is Quentin Johnston — a man who drops wide-open passes like they're on fire. One Breece Hall tweak and the entire house folds.

**7. Carol's Peps (kyletwarek)** — Christian McCaffrey at 1.05 is the highest-ceiling pick in the whole draft, and Olave / Egbuka / McLaurin is a deep, sneaky-good receiver room. The obvious problem: your first two picks are Christian McCaffrey and Kenneth Walker — two running backs sharing one functioning hamstring and a combined mountain of missed games. You didn't draft a backfield, you drafted a hospital wing. Keep the team trainer on speed dial.

**8. Glizzard Wizards (UncleZaddy4)** — Trey McBride is a cheat code at tight end and a Hampton / Kyren / Jaylen Warren backfield is deep as hell, with McConkey and Davante for steady targets. The mean part: your RB1 is an unproven rookie in Omarion Hampton, your WR1 is an ancient Davante Adams running on fumes and spite, and your QB is Matthew Stafford's crumbling back. This man built the entire website and still drafted a roster held together by Icy Hot and AARP cards — then ranked himself 8th, which is charitable. (Hi.)

**9. Tua Many Fish (ImAnAngler)** — JSN is a stud and Tee Higgins gives him a real 1-2 on the outside, plus Caleb Williams has year-2 breakout written all over him. The concern: your backfield is a genuine crime scene — an ancient Derrick Henry one carry from the glue factory and D'Andre Swift, who's been fantasy quicksand his entire career. When Henry hits the wall around Thanksgiving, your whole season slams into it with him.

**10. A&A ARMY (1ActionBronson1)** — Puka Nacua is a top-5 receiver and the rookie-RB lottery tickets — Jeanty, Jeremiyah Love, TreVeyon Henderson — all carry league-winner upside. The bad news: you bet an entire season on three rookie running backs, a geriatric Travis Kelce, and an Alvin Kamara running on fumes. That's not a roster, it's a degenerate gambling problem in cleats. Two of those rookies faceplant in October — and they will — and you're toast.

**11. The Space Browns (Nschechter)** — CeeDee, Drake London, Zay Flowers and Josh Allen might be the best WR-QB core in the league — on paper it's terrifying. In reality, you forgot running backs are a position. Rhamondre Stevenson, a perpetually-broken J.K. Dobbins, and Kenny goddamn Gainwell is your entire ground game — you'll be flexing a kicker at RB2 by Week 6. All those weapons and nobody to hand it off to. A genuine masterpiece of self-sabotage.

**12. Richmond Barebacks (civil8)** — Cook, Achane and Javonte is honestly one of the best backfields anybody drafted, no notes, and Brian Robinson deep is nice insurance. But our supreme leader forgot the forward pass is legal: your WR1 is a rookie in Tetairoa McMillan, your WR2 is Chris Godwin's surgically-rebuilt ankle, and your emotional-support tight end is Kyle Pitts, who has one usable season in five years and has personally gutted every man to ever roster him. All those running backs and not a soul to throw it to. 10,000 years of THAT? Woof.

**👑 PREDICTED CHAMPION: Chadamania (prestonbrick).** Congrats in advance, prestonbrick. My rigorous analysis — a solid eight seconds of staring at your roster — says Chadamania is the best team in the league, so you'll probably waltz to the title, and won't that be thrilling for absolutely no one. Bijan, A.J. Brown and Rashee Rice, a murderer's row assembled for the sole purpose of making the rest of us miserable. Can't wait to watch you win it and be so, so humble about it. Riveting television.

**🍔 PREDICTED BURGER: Richmond Barebacks (civil8).** And our dear supreme leader — the projection is not kind, chief. A genuinely elite backfield with nobody to throw it to and Kyle Pitts as your security blanket has you sprinting face-first toward the grill THIS season. What an arc that'd be: 10,000 years supreme, first-ballot Burger. Eat shit, commish. We love you.`,
  },
  {
    id: "ynn-2026-draft-day",
    date: "Aug 6, 2026",
    title: "This Time is Nigh",
    body: `Fellas - As discussed in the Group Chat, mark those calendars for August 30th at 7:30 PM.

Clevelander's, lets do our best to make it to the draft spot. Get your families, duties, and other things you got going on taken care of so we can be together. Would love to see PB, Key, Nate, and KT this year for gluttony. Unofficially we are doing Mexican dinner - Open to other thoughts and Ideas. I am happy to provide Barbacoa. Let's not forget beverages, cannabis, vapes, cigarettes(?) either.

Honestly, just sending this post because work is exceptionally slow for me today and I like using this thing, it's fun and I am excited to see things update week to week.

Everyone have a good weekend, stay safe.

Glizz Wiz`,
  },
  {
    id: "ynn-2026-welcome",
    date: "Jul 23, 2026",
    title: "Welcome to the Revolution",
    body: `Welcome Honkies.

Welcome to the new home of all things YEET FFL (aside from the group chat).

Go ahead and take a big ole swig and drink it all in. This website is our new home base. Again, I will always stay to the group chat for comms but if you want information, this is our Hive.

We have weekly previews, reviews, and YEET News Network which has more meaning than football. We can post league life events. Really I can posts these things. That's something I should mention…

I am basically God in here. I make the changes, updates, posts, pushes, etc. (you're welcome) to make this fantasy, fantasy site a reality. This is my house. All you all have to do is walk in, take your shoes off, pants(?), and look around.

Anyway, consider it my gift to you. This shits fun as hell. Take a long while to dig through the capabilities here. The posts and stuff is a small social feature to a much larger archive of information and comparison.

Quick breakdown - I hope you've made it this far:

**Homepage:** You can figure that out

**Matchups:** This data is old by the time you see it. Pulled from 2025 because this season hasn't happened yet, which means when it does, data will update ~24 hours. Here we have a gambling feature based on weekly matchups. And if you want to be legitimate sick disgusting fucks, you can have a friendly with someone in the Head to Head comparison tool and bet on your own time and dime.

**Head to Head:** All Time and Regular Season comparison between two teams.

**Managers:** Strap the fuck in here, player cards for everyone showing historical data of all kinds. Go look and be curious and figure it out

**The Archives:** The ancient history of our league lives here

I am expecting only about 3 people to have made it this far. Lastly and most importantly fun - when posts come out you can upvote and emote to it. A fun way to react to weekly reviews.

That's it really - This was really more of a test post for me to test out the function of posting, reacting, and it going to the right place. Enjoy this treat, I have had a ton of fun making it.

Let's get this fantasy shit poppin again.`,
  },
];
