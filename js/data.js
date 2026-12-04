/* Key Quest - game data: words, sentences, lessons, ranks, badges */
(function(){
'use strict';
const KQ = window.KQ = window.KQ || {};

KQ.WORDS = ("a add ads all ask dad fad fall falls flag flags flak flask gag gas gash glad gals had hall halls has hash jag lad lads lag lags lass sad sag sags sash shall slash slag salad salads dash flash alfalfa " +
"the of and to in is you that it he was for on are as with his they at be this have from or one had by word but not what all were we when your can said there use an each which she do how their if will up other about out many then them these so some her would make like him into time has look two more write go see number no way could people my than first water been call who oil its now find long down day did get come made may part " +
"cat dog sun run fun red big hot top box fox pig hen pen ten men yes yet zip zoo bus cup mug hat bat rat map nap cap tap lap sit hit bit fit kit pit win bin fin tin pin dig fig jig rig wig big bag tag wag rag nag jug hug bug rug mud bud dud sky fly try cry dry shy spy toy boy joy day say way may pay play stay gray " +
"apple happy green purple orange yellow monkey dragon rocket planet pizza soccer music robot castle forest river mountain pencil window garden banana cookie summer winter bright quick strong little animal family around answer always before because between change country different every follow great house large learn never picture place point school small sound still study thing think three under where world young " +
"friend game jump fast slow kind brave smart funny silly magic dream sleep wake sing dance read draw paint build climb swim fly walk talk laugh smile giggle bubble puzzle kitten mirror pepper sunny tunnel button dinner ladder lesson message mission rabbit balloon coffee grass " +
"fish dish wish kiss hide side ride wide fade jade safe file like lake leak seek week deek feed seed need reed deed heed keel feel heel peel sell shell spell smell dell fell hell tell bell well yell jell skill shill drill grill still fill hill kill mill pill will lilies slide field sheet sleek leaf life lift gift sift fire hire wire tire dire fife idea ideas diet died lied tied side hike hide jive five dive live give " +
"rule ruler true blue glue clue due sue sure pure cure lure tour hour four your pour soup group youth truth fruit juice " +
"tree three there where were here sure true trust tray ray dry try fry rut run rye yes yet you yur typed type tape tune turn tire trip tray tiny tidy dirt dart tart start stir star stay story try pretty reply report ready really water write quiet quite quick queen quit quilt " +
"power tower flower follow window yellow pillow powder paper pepper pop pot top two wow owl own owe ode old oil one only open other our out over pie pet pit put pup pod pour proud people point " +
"cave cove curve valve move voice vote view very vest vase van vine give have live love save solve drive above carve " +
"name nine none noon neon moon mom mix men mat man mean meet most much must many make mind mine maze mango melon lemon money " +
"box fox six fix mix next exit text taxi wax tax relax index excellent exercise example expert exact zebra zero zone zoom zip zap zig size prize maze dozen freeze fizz buzz quiz jazz " +
"bring brown black blue blank bread break bridge brush build bubble beach beauty begin better bird birthday blow blood board boat body book both bottom brother " +
"cabin cake calm camera camp candy car care carry cart case catch center chair chance chart cheese chicken child circle clap class clean clear clever clock close cloud clown coat color cook cool corn count cover crab crayon crazy cream cross crowd crown cube " +
"dance danger dark date dear deep desert desk dinner dinosaur doctor dollar door double dragon drink drive drop drum duck dust " +
"eagle early earth east easy eat edge egg eight elbow elephant empty end engine enjoy enough entire equal escape evening even event exercise explore eye " +
"face fair fairy farm farmer father feather few fight finger finish first flower fly food foot forest forget forward fox free fresh friday friendly frog front full future " +
"gentle giant giraffe girl glass globe goal gold good grandma grape grass great green ground grow guess guitar " +
"hair half hammer hand happen hard hat head hear heart heavy help hero high history hobby hold hole holiday home honey hope horse hospital hotel hungry hunt hurry " +
"ice igloo image inch insect inside invent island jacket jelly jewel job join joke journey judge jungle junior " +
"kangaroo keep kick king kitchen kite knee knife knock know ladder lamp land language laugh lazy leader left leg lemon letter library light lion list listen lizard lock lucky lunch " +
"machine magnet main marble market master match math meal measure meat medal middle might milk minute model monday morning mother mouse mouth movie music " +
"narrow nature near neck needle neighbor nest net new news night noise normal north nose note nothing notice nurse nut " +
"ocean offer office often orange order outside oven oxygen paddle pair palace panda parent park party pass past path peace peach penguin perfect piano pick pilot pink planet plant plastic plate pocket polite pond pony pool popcorn potato pretty prince prize proud pumpkin puppy " +
"question rabbit race radio rain rainbow reach real remember rest rhythm rich right ring road robot rock roll roof room root rope round rubber sail salt sand saturday scarf science scissors score screen sea season seat secret seven shadow shape share sharp sheep shine ship shirt shoe shop short shout show side sign silver simple sister skate skin sleep smile snack snake snow soft soldier song sorry south space speak special speed spider spoon sport spring square squirrel stair stamp stand star station steam step stick stone stop store storm story street stripe student sugar sunday sunshine supper surprise sweet " +
"table tail talk tall taste teach teacher team teeth thank thunder thursday ticket tiger tired today together tomato tonight tooth touch towel town toy track train travel treasure triangle truck trumpet tuesday turtle twelve twin umbrella uncle unicorn universe upon use usual vacation valley vegetable video village violin visit wagon wait wall wash watch wave weather wednesday weekend whale wheel whisper white whole wild wind wing wise wish wolf wonder wood wool worm yard year zipper").split(/\s+/).filter((w,i,a)=>w && a.indexOf(w)===i);

KQ.TRICKY = "apple balloon bubble coffee grass happy little rabbit summer yellow puzzle giggle kitten mirror pepper sunny tunnel button dinner ladder lesson message mission rhythm enough though through thought island ocean special library favorite adventure beautiful chocolate different elephant giraffe treasure calendar vegetable popcorn jigsaw whistle thunder squirrel schedule neighbor science scissors answer building bridge purple pyramid dolphin crocodile umbrella rainbow dinosaur butterfly kangaroo hamburger sandwich triangle exercise machine mountain".split(" ");

KQ.NAMES_LEFT = "Sam Dana Fred Gwen Ella Wes Tara Bella Cade Quinn Zack Rita Eve Ava Abe Bea Cara Greg Wade Xavi Ed Ben Tess Zara Fay Cass Gabe Zeke Wendy Rex".split(" ");
KQ.NAMES_RIGHT = "Jack Kim Liam Hugo Nina Mia Oliver Paul Uma Yara Ivy Owen Ned Pam Kyle Lucy Hank Molly Ian Oscar Penny Julia Noah Lily Mimi Pip Hope Inez Ollie Jill".split(" ");
KQ.PLACES = "Paris Texas Monday Friday Canada Japan Brazil Mars Earth July March Africa London Spain Ohio Tokyo Egypt Sunday Venus Saturn Hawaii Alaska Mexico".split(" ");

KQ.SENT_SHORT = [
"The cat sat on the warm mat.","I like to play games with my friends.","We went to the park after school.","My dog can jump very high.","Birds sing when the sun comes up.","She had a big red balloon.","Our team won the game today.","The moon was bright last night.","He rode his bike down the hill.","I can type fast with all ten fingers.","Pizza is my favorite food.","The little robot waved hello.","Rain fell softly on the roof.","We built a fort out of pillows.","A tiny frog hopped into the pond.","Please pass me the orange juice.","The train zoomed past the station.","I read a funny book last night.","My brother makes the best pancakes.","The stars twinkle in the dark sky.","Today is going to be a great day.","Fish swim in the deep blue sea.","The puppy chased his own tail.","Grandma baked cookies for everyone.","Snow covered the whole town.","I drew a picture of a dragon.","The wind blew my hat away.","We saw a rainbow after the storm.","Practice makes you better every day.","The farmer fed the hungry cows."];

KQ.FACTS = [
"Octopuses have three hearts.","Honey never spoils, even after thousands of years.","A group of flamingos is called a flamboyance.","Butterflies taste with their feet.","Sea otters hold hands when they sleep so they do not drift apart.","Venus is the hottest planet in our solar system.","A day on Venus is longer than a year on Venus.","Giraffes have the same number of neck bones as people.","Wombat poop is shaped like little cubes.","Sharks have been around longer than trees.","Bananas are berries, but strawberries are not.","A cloud can weigh as much as a hundred elephants.","Your brain uses about the same power as a small light bulb.","Penguins propose to their partners with a smooth pebble.","The Moon is slowly moving away from Earth.","Dolphins give each other names using special whistles.","Some frogs can freeze in winter and wake up in spring.","Lightning is hotter than the surface of the Sun."];

KQ.QUESTIONS = [
"What is your favorite color?","How many legs does a spider have?","Can you jump over the puddle?","\"Let's go!\" shouted Mia.","\"I'm ready,\" said Leo, \"are you?\"","Why is the sky blue?","Where did I put my shoes?","\"Wow! That was amazing!\" she cried.","Do you want to play a game?","\"It's my turn,\" said Ben.","What time does the show start?","\"Don't forget your lunch!\" called Mom.","Who left the door open?","\"We can't stop now,\" said Zoe.","How does a rocket fly to space?","\"Look at that big whale!\" yelled Sam.","Is it going to rain today?","\"I won't give up,\" said Maya, \"not ever!\""];

KQ.SENT_LONG = [
"When the bell rang, all of the kids ran outside to play on the swings, the slide, and the big green field.",
"My little sister likes to build towers out of colorful blocks, and then she knocks them down with a giant laugh.",
"The explorer packed a map, a flashlight, and a sandwich before she walked into the cave at the edge of the woods.",
"After dinner, we sat on the porch and watched fireflies blink on and off in the warm summer evening.",
"The spaceship zoomed past the moon, circled around a ringed planet, and landed softly on a field of purple dust.",
"Every Saturday morning, my dad makes waffles with strawberries, and we eat them while we plan our day.",
"A brave little turtle decided to cross the road, and slowly, step by step, he made it all the way to the other side.",
"The band played a happy song, and soon everybody in the park was clapping their hands and dancing in the sun.",
"In the winter, the lake freezes so thickly that people can skate across it from one shore to the other.",
"The librarian showed us a shelf of mystery books, adventure stories, and a big atlas full of maps from all over the world.",
"I practiced my typing for fifteen minutes every day, and now my fingers move across the keys much faster than before.",
"The baker woke up before sunrise to bake bread, muffins, and cinnamon rolls for the whole neighborhood."];

KQ.PARAS = [
"Max the robot woke up early. He stretched his metal arms and beeped hello to the sun. Today he wanted to learn how to bake a cake. He mixed flour, sugar, and eggs in a big blue bowl. When the cake was done, it smelled amazing, and Max shared it with all of his friends.",
"Deep in the forest lived a little fox named Pip. Every night she climbed the tallest hill to count the stars. One evening, a tiny light blinked back at her. It was a firefly! The two became best friends and spent the whole summer exploring the glowing meadow together.",
"The school science fair was on Friday. Nora built a volcano from clay and painted it bright orange. When the judges came, she poured in the vinegar, and foam bubbled out of the top. Everyone cheered! Nora learned that big ideas start with small experiments.",
"On Saturday, our family went on a long hike up the mountain. The path was rocky, and we stopped to drink water and eat snacks. Near the top, we saw a mountain goat standing on a cliff. The view was incredible: green valleys, blue lakes, and white clouds floating below us.",
"Captain Lily steered her small boat across the sparkling sea. A map said that a hidden island was just beyond the reef. After three days of sailing, she spotted a palm tree on the horizon. The island was full of friendly parrots, juicy mangoes, and a chest of shiny shells.",
"Typing is a skill, and like every skill, it gets better with practice. Each day you train, your fingers learn the keyboard a little more, until they know where to go without any help from your eyes. Sit up tall, relax your wrists, and stay calm when you make a mistake. Soon you will be flying across the keys like a true Keyboard Legend!"];

/* ---------- Lessons (quest) ---------- */
const HOME = "asdfghjkl;";
const TOP = "qwertyuiop";
const BOT = "zxcvbnm,./";
KQ.WORLDS = [
 {id:1, name:"Home Row Hills", color:"#4cd964", tip:"Rest your fingers on A S D F and J K L ;. Feel the little bumps on F and J."},
 {id:2, name:"Top Row Tower", color:"#4dabff", tip:"Reach UP from the home row, then come back home."},
 {id:3, name:"Bottom Row Bay", color:"#26d0c8", tip:"Reach DOWN from the home row, then come back home."},
 {id:4, name:"Shift Summit", color:"#ffb020", tip:"Hold Shift with your pinky on the OTHER hand, then press the letter."},
 {id:5, name:"Number Nest", color:"#ff7eb6", tip:"Reach up to the number row. Keep your other fingers home."},
 {id:6, name:"Punctuation Park", color:"#9b7bff", tip:"Punctuation makes sentences clear. Use your pinkies carefully."},
 {id:7, name:"Word Woods", color:"#2fbf71", tip:"Type whole words smoothly. Do not rush. Be accurate first."},
 {id:8, name:"Sentence Skies", color:"#3d8bff", tip:"Sentences start with a Capital and end with a period."},
 {id:9, name:"Paragraph Peak", color:"#ff5a7a", tip:"Stay calm and keep a steady speed. You can do it."}
];

// type: letters | words | names | digits | math | fixed
const L = (world, title, o) => Object.assign({world, title}, o);
KQ.LESSONS = [
 L(1,"Left Hand Home",{type:"letters", keys:"asdf", focus:"asdf", len:48, blurb:"Learn A S D F with your left hand."}),
 L(1,"Right Hand Home",{type:"letters", keys:"jkl;", focus:"jkl;", len:48, blurb:"Learn J K L ; with your right hand."}),
 L(1,"Both Hands Home",{type:"letters", keys:"asdfjkl;", focus:"asdfjkl;", len:56, blurb:"Use both hands on the home row."}),
 L(1,"Reach for G and H",{type:"letters", keys:HOME, focus:"gh", len:56, blurb:"Stretch your pointer fingers to G and H."}),
 L(1,"Home Row Words",{type:"words", keys:HOME, focus:"", len:12, blurb:"Real words made from the home row."}),

 L(2,"Reach for E and I",{type:"letters", keys:HOME+"ei", focus:"ei", len:56, blurb:"E uses your left middle finger. I uses your right middle finger."}),
 L(2,"Reach for R and U",{type:"letters", keys:HOME+"eiru", focus:"ru", len:56, blurb:"R and U are for your pointer fingers."}),
 L(2,"Reach for T and Y",{type:"letters", keys:HOME+"eirutuy", focus:"ty", len:56, blurb:"T and Y are far reaches for your pointers."}),
 L(2,"Reach for W O Q P",{type:"letters", keys:HOME+TOP, focus:"woqp", len:60, blurb:"Ring fingers do W and O. Pinkies do Q and P."}),
 L(2,"Top Row Words",{type:"words", keys:HOME+TOP, focus:TOP, len:12, blurb:"Words that use the top row."}),

 L(3,"Reach for C and M",{type:"letters", keys:HOME+TOP+"cm", focus:"cm", len:56, blurb:"C is the left middle finger. M is the right pointer."}),
 L(3,"Reach for V and N",{type:"letters", keys:HOME+TOP+"cmvn", focus:"vn", len:56, blurb:"V and N are for your pointer fingers."}),
 L(3,"Reach for B X Z",{type:"letters", keys:HOME+TOP+"cmvnbxz", focus:"bxz", len:56, blurb:"B is a pointer reach. X and Z are for the left ring and pinky."}),
 L(3,"Comma, Period, Slash",{type:"letters", keys:HOME+TOP+BOT, focus:",./", len:56, blurb:"Right hand reaches down for , . and /"}),
 L(3,"Whole Alphabet Words",{type:"words", keys:"abcdefghijklmnopqrstuvwxyz", focus:"zxcvbnm", len:12, blurb:"Words with all the letters."}),

 L(4,"Capitals: Left Hand",{type:"names", pool:"left", len:10, blurb:"Hold RIGHT Shift (right pinky) for letters on the left side."}),
 L(4,"Capitals: Right Hand",{type:"names", pool:"right", len:10, blurb:"Hold LEFT Shift (left pinky) for letters on the right side."}),
 L(4,"Names and Places",{type:"names", pool:"mix", len:11, blurb:"Mix of capital letters. Switch Shift hands as you go."}),

 L(5,"Numbers 1 to 5",{type:"digits", digits:"12345", len:12, blurb:"Left hand reaches up to the number row."}),
 L(5,"Numbers 6 to 0",{type:"digits", digits:"67890", len:12, blurb:"Right hand reaches up to the number row."}),
 L(5,"All the Numbers",{type:"digits", digits:"1234567890", len:13, blurb:"Mix of every number."}),
 L(5,"Numbers in Sentences",{type:"fixed", pool:"NUMS", count:2, blurb:"Numbers inside real sentences."}),

 L(6,"Period, Comma, ? and !",{type:"fixed", pool:"PUNCT1", count:3, blurb:"End your sentences the right way."}),
 L(6,"Apostrophes and Quotes",{type:"fixed", pool:"QUOTES", count:2, blurb:"Use the key next to Enter for ' and \"."}),
 L(6,"Brackets and Dashes",{type:"fixed", pool:"BRACK", count:2, blurb:"Try ( ) - and : in real writing."}),
 L(6,"Math Signs",{type:"math", len:6, blurb:"Type + - * / and = in number sentences."}),

 L(7,"Common Words",{type:"words", keys:"abcdefghijklmnopqrstuvwxyz", wordset:"common", len:14, blurb:"The words you type the most."}),
 L(7,"Longer Words",{type:"words", keys:"abcdefghijklmnopqrstuvwxyz", wordset:"long", len:10, blurb:"Words with 6 or more letters."}),
 L(7,"Tricky Words",{type:"words", keys:"abcdefghijklmnopqrstuvwxyz", wordset:"tricky", len:9, blurb:"Double letters and hard spellings."}),

 L(8,"Short Sentences",{type:"fixed", pool:"SENT_SHORT", count:3, blurb:"Three short sentences."}),
 L(8,"Fun Facts",{type:"fixed", pool:"FACTS", count:3, blurb:"Real facts to learn while you type."}),
 L(8,"Questions and Quotes",{type:"fixed", pool:"QUESTIONS", count:3, blurb:"Question marks and quote marks."}),
 L(8,"Long Sentences",{type:"fixed", pool:"SENT_LONG", count:2, blurb:"Two long sentences."}),

 L(9,"Story Time 1",{type:"fixed", pool:"PARAS", from:0, to:2, count:1, blurb:"A short story paragraph."}),
 L(9,"Story Time 2",{type:"fixed", pool:"PARAS", from:2, to:4, count:1, blurb:"Another short story."}),
 L(9,"Story Time 3",{type:"fixed", pool:"PARAS", from:3, to:5, count:1, blurb:"A longer story."}),
 L(9,"Legend Challenge",{type:"fixed", pool:"PARAS", from:5, to:6, count:1, boss:true, blurb:"The final boss. Prove you are a Keyboard Legend."})
];
KQ.LESSONS.forEach((l,i)=>{
  l.idx = i; l.id = "L"+(i+1);
  l.goal = Math.round(5 + i*0.5);
  l.minAcc = 90;
  const w = KQ.LESSONS.filter(x=>x.world===l.world);
  l.numInWorld = KQ.LESSONS.filter((x,j)=>x.world===l.world && j<=i).length;
  l.worldCount = w.length;
});

KQ.RANKS = [
 {lvl:1, name:"Rookie"},{lvl:3, name:"Key Cadet"},{lvl:5, name:"Finger Flyer"},{lvl:7, name:"Speedster"},
 {lvl:10, name:"Typing Wizard"},{lvl:13, name:"Turbo Typist"},{lvl:17, name:"Keyboard Master"},{lvl:22, name:"Keyboard Legend"}
];
KQ.rankFor = lvl => { let r = KQ.RANKS[0]; for (const x of KQ.RANKS) if (lvl >= x.lvl) r = x; return r; };
KQ.xpForLevel = lvl => { let t = 0; for (let k = 1; k < lvl; k++) t += 80 + 40*k; return t; };
KQ.levelFromXp = xp => { let l = 1; while (xp >= KQ.xpForLevel(l+1)) l++; return l; };
})();
