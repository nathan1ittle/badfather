const songs = [
  {
    "title": "Take On Me",
    "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview128/v4/d3/f4/8c/d3f48cd5-e0ec-cf03-10f1-18249530ebd6/mzaf_7176099698546627568.plus.aac.p.m4a",
    "url": "https://music.apple.com/au/album/take-on-me/1281565945?i=1281566129",
    "length": 147,
    "plate": "take-on-me",
    "side": "center",
    "alt": "Nathan kicks and Amy lifts a knee beneath a disco ball, flanked by two bronze cat statues.",
    "line": "Amy and Nathan dance beneath a disco ball in their cover of a-ha’s song."
  },
  {
    "title": "Frosty Dan",
    "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview128/v4/46/9d/80/469d805e-93f7-afad-baf2-3c1d778024e9/mzaf_1843962632173555069.plus.aac.p.m4a",
    "url": "https://music.apple.com/au/album/frosty-dan/1281565945?i=1281566131",
    "length": 253,
    "plate": 4,
    "side": "left",
    "alt": "A woman in curlers leans in at the window of a red and white ice-cream van.",
    "line": "Frosty Dan drives an ice-cream van. The single mothers on his route know him well."
  },
  {
    "title": "Ain’t Nuthin’ Wrong With the Beat",
    "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview118/v4/a1/90/a5/a190a57e-1945-812d-605f-f53e2a3186ae/mzaf_8005581974585326690.plus.aac.p.m4a",
    "url": "https://music.apple.com/au/album/aint-nuthin-wrong-with-the-beat/1281565945?i=1281566138",
    "length": 179,
    "plate": 3,
    "side": "right",
    "alt": "A heart-shaped phone cord joins a driver in a yellow car to a woman holding a saucepan.",
    "line": "Her husband takes the Datsun to the gay beat. She orders cookware over the phone."
  },
  {
    "title": "Hardcore",
    "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview118/v4/9f/8e/9e/9f8e9eff-fd75-94dd-14cd-6e2d4477b97a/mzaf_5089034492315009694.plus.aac.p.m4a",
    "url": "https://music.apple.com/au/album/hardcore/1281565945?i=1281566386",
    "length": 165,
    "plate": 4,
    "side": "right",
    "alt": "A bearded man offers a pumpkin to the cashier. A small red heart floats above it.",
    "line": "A single man falls for the woman at the supermarket checkout. He’s buying a butternut pumpkin."
  },
  {
    "title": "Room Service",
    "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview118/v4/82/ca/89/82ca89fb-7ec3-52e4-907a-08755e805f84/mzaf_8366626567290124282.plus.aac.p.m4a",
    "url": "https://music.apple.com/au/album/room-service/1281565945?i=1281566392",
    "length": 262,
    "plate": 5,
    "side": "left",
    "alt": "A woman in a red dressing gown lifts a silver lid. A white-haired man’s head is singing on the platter, complete with bow tie.",
    "line": "Amy lifts the silver lid. Nathan’s head is on the platter, still singing."
  },
  {
    "title": "Daddy",
    "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview128/v4/d3/68/34/d36834ba-9a17-5ebd-ebff-cfe07bbdf676/mzaf_9008757541168057755.plus.aac.p.m4a",
    "url": "https://music.apple.com/au/album/daddy/1281565945?i=1281566394",
    "length": 218,
    "plate": 5,
    "side": "right",
    "alt": "A woman in a paper crown cuts a pudding as a bearded man in a Santa hat peers in.",
    "line": "Amy cuts the Christmas pudding. Nathan appears at the window in a Santa hat."
  }
];
const films = [
  {
    "id": "MH5bMStehd0",
    "title": "Take On Me",
    "duration": "2:28",
    "year": "2010",
    "group": "Songs"
  },
  {
    "id": "EvKmX--pTF8",
    "title": "Frosty Dan",
    "duration": "4:12",
    "year": "2011",
    "group": "Songs"
  },
  {
    "id": "S0bE8Lu-Qo0",
    "title": "Ain’t Nuthin’ Wrong With the Beat",
    "duration": "2:55",
    "year": "2011",
    "group": "Songs"
  },
  {
    "id": "yqD31PM-7wA",
    "title": "Hardcore",
    "duration": "2:44",
    "year": "2013",
    "group": "Songs"
  },
  {
    "id": "mNdKH5eEJcU",
    "title": "Room Service",
    "duration": "4:21",
    "year": "2013",
    "group": "Live"
  },
  {
    "id": "RaVXrQwcHRY",
    "title": "Daddy",
    "duration": "3:36",
    "year": "2013",
    "group": "Songs"
  },
  {
    "id": "MUjZsTb8u20",
    "title": "Love Song",
    "duration": "5:46",
    "year": "2009",
    "group": "Songs"
  },
  {
    "id": "n9q22YPxnCs",
    "title": "He’s Behind You",
    "duration": "2:13",
    "year": "2009",
    "group": "Live"
  },
  {
    "id": "zyDL7E4ft2w",
    "title": "Teller Machine",
    "duration": "2:28",
    "year": "2010",
    "group": "Live"
  },
  {
    "id": "GWFjw9XVy3M",
    "title": "Mega",
    "duration": "2:29",
    "year": "2009",
    "group": "Live"
  },
  {
    "id": "W9CGoNLiZJM",
    "title": "Frosty Dan (Euroklapp Mix)",
    "duration": "3:47",
    "year": "2011",
    "group": "Songs"
  },
  {
    "id": "d4Za8hsdIZg",
    "title": "A Message from Daddy",
    "duration": "0:44",
    "year": "2009",
    "group": "Shorts"
  },
  {
    "id": "MNiO_2MVk4A",
    "title": "Take On Me on Spicks and Specks",
    "duration": "2:38",
    "year": "2010",
    "group": "Live"
  }
];

// Each row features Amy, Nathan and the duo. Keep alternate frames in the show set.
const photoSelection=[
 ['first-tour','The Correction Tour','Amy with her cigarette holder and Nathan with his keyboard in the original tour portrait.','keys','portrait',8],
 ['0176','TasPride','Amy at the microphone in silver glasses, with Nathan singing behind her.','lips','tas','night-phone'],
 ['0187','TasPride','Nathan sings in a grass skirt as Amy raises one hand against the mountain backdrop.','swans','tas',7],
 ['PB220041','Monkey Dance','Amy leads the aerobics routine with Nathan and two dancers in pink.','ribbon','feast','monkey-dance'],
 ['PB220055','Room Service','Amy sits in the shadows as Nathan sings in the spotlight.','service','feast'],
 ['0152','Breakdown','Amy and Nathan sing under red lights at the Brisbane Hotel.','eye','tas','night'],
 ['0195','TasPride','Nathan sings against a wall of projected flames.','flame','tas'],
 ['0174','TasPride','Amy leans towards the audience in her sequinned jacket as Nathan plays the keyboard.','spectacles','tas'],
 ['take-floor','Take On Me','Nathan and Amy lie between the bronze cats in the closing shot of the video.','television-set']
];
const tasAlternates=[
 ['0173','TasPride','Nathan sings at the keyboard as Amy leans back in front of the projected lift doors.','keys','tas'],
 ['0178','TasPride','Amy bends forward at the front of the stage with Nathan behind her.','checkout','tas'],
 ['0186','TasPride','Amy in sequins and Nathan in a grass skirt dance against a mountain backdrop.','eye','tas'],
 ['0194','TasPride','Nathan sings in a grass skirt against a wall of projected flames.','flame','tas']
];
const illustrated=[
 [8,"Tour portrait","Amy with her cigarette holder and Nathan with his keyboard."],
 ["tour-stage","The Correction Tour","Amy sings and Nathan plays the keyboard under red velvet curtains."],
 ["monkey-dance","Monkey Dance","Amy leads the aerobics routine at Adelaide’s Feast Festival in 2007."],
 ["correct","Correct","Amy and Nathan perform ‘Correct’ against the game show clock at Feast Festival in 2008."],
 ["love-song","Love Song","Four surveillance cameras follow Amy through the lounge, kitchen, bathroom and bedroom."],
 [6,"Demonstration","The illustrated cover of The Bad Father’s debut EP."],
 ["optometrist","","Amy holds a lens up to Nathan’s trial glasses."],
 [10,"A Message from Daddy","Amy and Nathan in the lounge room in their 2009 short film."],
 [7,"TasPride","Amy and Nathan at the Brisbane Hotel in Hobart on 6 November 2009."],
 [1,"X and Y","X and Y wave beneath a floating ice cream."],
 [2,"Costume changes","X and Y in their stage outfits, biker leathers and royal costumes."],
 ["night","Klamidia by night","X and Y sing above their fictional homeland."],
 ["night-phone","At the microphone","A closer view of X and Y, inspired by TasPride in Hobart."],
 ["klamidia","The village","The record shop, cinema and theatre in Klamidia."],
 ["street","Frosty Dan’s route","The ice-cream van’s route through Klamidia."],
 ["dan","Frosty Dan’s van","Frosty Dan at the window of his red and white ice-cream van."],
 ["switchboard","Contact","X and Y on two red phones connected by a heart-shaped cord."]
];
const filmNotes=[
  "The Bad Father’s music video for their cover of a-ha’s Take On Me.",
  "An ice-cream van driver sleeps with the single mothers on his route. The Bad Father made it a dance track.",
  "A husband heads to the gay beat in his Datsun. His wife stays home and orders cookware over the phone.",
  "A single man falls for the woman at the supermarket checkout. He’s buying a butternut pumpkin.",
  "Amy Bodossian and Nathan Little perform Room Service live as X and Y.",
  "Daddy tells the story of an estranged father at Christmas.",
  "In the 2009 video for Love Song, Amy looks straight into the kitchen surveillance camera.",
  "A clown, a ghost and a banana appear on the screen behind X and Y in this live performance.",
  "The Bad Father perform Teller Machine on The Correction Tour at the 2010 Melbourne International Comedy Festival.",
  "The Bad Father perform Mega live at Feast Festival in Adelaide.",
  "The Euroklapp remix of Frosty Dan has its own video. Same ice-cream van.",
  "A short film shot in the lounge room.",
  "Amy Bodossian and Nathan Little perform a-ha’s Take On Me live on the ABC music quiz Spicks and Specks."
];

// Motifs stay with the photo or film, even when its position changes.
const filmMounts=['spectacles','soft-serve','phone','checkout','service','pudding',
 'lips','eye','keys','flame','ribbon','swans','television-set'];
