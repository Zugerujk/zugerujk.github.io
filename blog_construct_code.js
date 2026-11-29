/*
    VARS
*/


var all_pages = [];

var pageg1_games = [  // Last Updated: 133
    "132",
    "128",
    "125",
    "124",
    "119",
    "116",
    "115",
    "114",
    "113",
    "112",
    "110",
    "104",
    "101",
    "097",
    "091",
    "088",
    "085",
    "084",
    "083",
    "080",
    "079",
    "077",
    "075",
    "073",
    "072",
    "065",
    "061",
    "052",
    "050",
    "046",
    "045",
    "044",
    "040",
    "039",
    "036",
    "035",
    "034",
    "033",
    "032",
    "022474487139…",
    "020",
    "018",
    "017",
    "011",
    "009",
    "008",
    "006",
    "001",
];
var pageg2_moviestv = [  // Last Updated: 119
    "129",
    "094",
    "086",
    "080",
    "078",
    "052",
    "047",
    "046",
    "044",
    "020",
    "017",
    "008",
    "003",
    "001",
];
var pageg3_hq = [  // Last Updated: 119
    "132",
    "130",
    "128",
    "124",
    "119",
    "117",
    "112",
    "109",
    "108",
    "107",
    "106",
    "105",
    "102",
    "101",
    "099",
    "095",
    "094",
    "092",
    "090",
    "088",
    "086",
    "085",
    "084",
    "083",
    "082",
    "079",
    "074",
    "069",
    "067",
    "058",
    "056",
    "055",
    "051",
    "050",
    "048",
    "044",
    "041",
    "026",
    "022474487139…",
    "021",
    "020",
    "017",
    "015",
    "014",
    "013",
    "006",
    "003",
    "001",
];
var pageg4_miscellany = [  // Last Updated: 119
    "120",
    "117",
    "099",
    "099",
    "096",
    "089",
    "081",
    "076",
    "071",
    "070",
    "066",
    "063",
    "062",
    "057",
    "054",
    "043",
    "041",
    "029",
    "025",
    "023",
    "021",
    "019",
    "014",
];
var pageg5_books = [  // Last Updated: 119
    "103",
    "047",
    "020",
    "016",
    "015",
    "013",
    "012",
];
var pageg6_food = [  // Last Updated: 119
    "133",
    "131",
    "126",
    "123",
    "122",
    "121",
    "118",
    "111",
    "108",
    "107",
    "103",
    "102",
    "087",
    "049",
    "042",
    "031",
    "030",
    "028",
    "026",
    "024",
    "014",
];

// Data for building the blog.html page.
var page_listing = {
    "001": {
        displaynum: "#001",
        title: "My nephew says \"bruh\"",
        date: "7/10/23 4:42:18 PM CST",
        link: "https://zugerujk.net/blog/blog001",
        var: "0",
    },
    "002": {
        displaynum: "#002",
        title: "I had to enter 45 captchas",
        date: "7/14/23 1:56:42 AM CST",
        link: "https://zugerujk.net/blog/blog002",
        var: "0",
    },
    "003": {
        displaynum: "#003",
        title: "Minnesota Roadtrip 2023 😎",
        date: "7/18/23 4:30:37 AM CST",
        link: "https://zugerujk.net/blog/blog003",
        var: "0",
    },
    "004": {
        displaynum: "#004",
        title: "On love",
        date: "8/1/23 6:17:14 AM CST",
        link: "https://zugerujk.net/blog/blog004",
        var: "0",
    },
    "005": {
        displaynum: "#005",
        title: "A robot phone call 😱⁉️",
        date: "8/11/23 9:44:13 PM CST",
        link: "https://zugerujk.net/blog/blog005",
        var: "0",
    },
    "006": {
        displaynum: "#006",
        title: "The birth of my child",
        date: "8/25/23 7:05:19 PM CST",
        link: "https://zugerujk.net/blog/blog006",
        var: "0",
    },
    "007": {
        displaynum: "#007",
        title: "Birth delayed",
        date: "8/26/23 1:15:52 AM CST",
        link: "https://zugerujk.net/blog/blog007",
        var: "0",
    },
    "008": {
        displaynum: "#008",
        title: "[pikmin][4] Holy Shit[pikminstanding]",
        date: "8/31/23 8:49:13 PM CST",
        link: "https://zugerujk.net/blog/blog008",
        var: "0",
    },
    "009": {
        displaynum: "#009",
        title: "More [pikmin][4][pikminstanding]",
        date: "9/2/23 11:01:15 PM CST",
        link: "https://zugerujk.net/blog/blog009",
        var: "0",
    },
    "010": {
        displaynum: "#010",
        title: "An Hour with Mr Beast",
        date: "9/3/23 1:06:26 AM CST",
        link: "https://zugerujk.net/blog/blog010",
        var: "0",
    },
    "011": {
        displaynum: "#011",
        title: "Beat [pikmin][4][pikminstanding]",
        date: "9/3/23 3:44:01 AM CST",
        link: "https://zugerujk.net/blog/blog011",
        var: "0",
    },
    "012": {
        displaynum: "#012",
        title: "Errands",
        date: "9/5/23 3:54:54 PM CST",
        link: "https://zugerujk.net/blog/blog012",
        var: "0",
    },
    "013": {
        displaynum: "#013",
        title: "The previous month of my life",
        date: "10/10/23 9:25:52 AM CST",
        link: "https://zugerujk.net/blog/blog013",
        var: "0",
    },
    "014": {
        displaynum: "#014",
        title: "I tried the Panera Bread drink that killed someone",
        date: "10/25/23 7:46:52 PM CST",
        link: "https://zugerujk.net/blog/blog014",
        var: "0",
    },
    "015": {
        displaynum: "#015",
        title: "The Ketamine Diaries",
        date: "11/15/23 4:12:33 PM CST",
        link: "https://zugerujk.net/blog/blog015",
        var: "0",
    },
    "016": {
        displaynum: "#016",
        title: "Thoughts on Borne, the book",
        date: "11/19/23 10:19:07 AM CST",
        link: "https://zugerujk.net/blog/blog016",
        var: "0",
    },
    "017": {
        displaynum: "#017",
        title: "Disco Elysium, The Voyeurs, and endings",
        date: "12/2/23 1:42:44 PM CST",
        link: "https://zugerujk.net/blog/blog017",
        var: "0",
    },
    "018": {
        displaynum: "#018",
        title: "Code Switching and Lego Universe",
        date: "12/28/23 5:58:09 AM CST",
        link: "https://zugerujk.net/blog/blog018",
        var: "0",
    },
    "019": {
        displaynum: "#019",
        title: "The Gundam Base Mobile USA Tour Tulsa Review",
        date: "12/28/23 2:11:29 PM CST",
        link: "https://zugerujk.net/blog/blog019",
        var: "0",
    },
    "020": {
        displaynum: "#020",
        title: "2023 Year-end Wrap-up",
        date: "12/30/23 10:45:38 PM CST",
        link: "https://zugerujk.net/blog/blog020",
        var: "0",
    },
    "021": {
        displaynum: "#021",
        title: "Things I own[br](for insurance, for when my home burns down)",
        date: "1/5/24 12:26:59 AM CST",
        link: "https://zugerujk.net/blog/blog021",
        var: "0",
    },
    "022474487139…": {
        displaynum: "#022474487139…",
        title: "NieR Replicant™ ver.1.22474487139... is the Game of All Time and I'm being so genuine",
        date: "1/7/24 8:53:51 PM CST",
        link: "https://zugerujk.net/blog/blog022474487139…",
        var: "0",
    },
    "023": {
        displaynum: "#023",
        title: "New coat",
        date: "1/12/24 11:52:58 PM CST",
        link: "https://zugerujk.net/blog/blog023",
        var: "0",
    },
    "024": {
        displaynum: "#024",
        title: "Panera Bread Review January 2024",
        date: "1/18/24 11:29:46 AM CST",
        link: "https://zugerujk.net/blog/blog024",
        var: "0",
    },
    "025": {
        displaynum: "#025",
        title: "Oh! Starving Cover",
        date: "2/16/24 12:59:19 AM CST",
        link: "https://www.youtube.com/watch?v=xmaNs_XTfJs",
        var: "1",
    },
    "026": {
        displaynum: "#026",
        title: "Personal Loss: Take5 Bar",
        date: "2/16/24 1:26:12 AM CST",
        link: "https://zugerujk.net/blog/blog026",
        var: "1",
    },
    "027": {
        displaynum: "#027",
        title: "I will never stop mourning the loss of the human internet, of human art.",
        date: "2/16/24 4:44:20 AM CST",
        link: "https://zugerujk.net/blog/blog027",
        var: "1",
    },
    "028": {
        displaynum: "#028",
        title: "Panera Bread Review February 2024",
        date: "2/18/24 10:05:11 AM CST",
        link: "https://zugerujk.net/blog/blog028",
        var: "1",
    },
    "029": {
        displaynum: "#029",
        title: "IN ERA+ Infinity Nova Thunderbolt Review",
        date: "3/8/24 4:26:11 PM CST",
        link: "https://zugerujk.net/blog/blog029",
        var: "1",
    },
    "030": {
        displaynum: "#030",
        title: "Went to a Denny",
        date: "3/10/24 4:55:21 AM CST",
        link: "https://zugerujk.net/blog/blog030",
        var: "1",
    },
    "031": {
        displaynum: "#031",
        title: "Coca-Cola Spiced",
        date: "3/28/24 5:40:25 PM CST",
        link: "https://zugerujk.net/blog/blog031",
        var: "1",
    },
    "032": {
        displaynum: "#032",
        title: "NieR Re[in]carnation - 673 hours remain",
        date: "4/1/2024 11:01:19 PM CST",
        link: "https://zugerujk.net/blog/blog032",
        var: "2",
    },
    "033": {
        displaynum: "#033",
        title: "NieR Re[in]carnation - 672 hours remain",
        date: "4/1/2024 11:45:15 PM CST",
        link: "https://zugerujk.net/blog/blog033",
        var: "2",
    },
    "034": {
        displaynum: "#034",
        title: "NieR Re[in]carnation - 642 hours remain",
        date: "4/3/2024 5:17:05 AM CST",
        link: "https://zugerujk.net/blog/blog034",
        var: "2",
    },
    "035": {
        displaynum: "#035",
        title: "NieR Re[in]carnation - 597 hours remain",
        date: "4/5/2024 2:43:30 AM CST",
        link: "https://zugerujk.net/blog/blog035",
        var: "2",
    },
    "036": {
        displaynum: "#036",
        title: "NieR Re[in]carnation - 526 hours remain",
        date: "4/8/2024 1:33:56 AM CST",
        link: "https://zugerujk.net/blog/blog036",
        var: "2",
    },
    // "037": {
    //     displaynum: "#037",
    //     title: "The [ineclipse]",
    //     date: "4/8/2024 8:42:05 PM CST",
    //     link: "https://zugerujk.net/blog/blog037",
    //     var: "1",
    // },
    "038": {
        displaynum: "#038",
        title: "Microembarrassments",
        date: "4/16/24 10:05:38 AM CST",
        link: "https://zugerujk.net/blog/blog038",
        var: "1",
    },
    "039": {
        displaynum: "#039",
        title: "NieR Re[in]carnation - 202 hours remain",
        date: "4/21/24 1:07:40 PM CST",
        link: "https://zugerujk.net/blog/blog039",
        var: "2",
    },
    "040": {
        displaynum: "#040",
        title: "NieR Re[in]carnation - 5 hours remain",
        date: "4/29/24 6:56:58 PM CST",
        link: "https://zugerujk.net/blog/blog040",
        var: "2",
    },
    "041": {
        displaynum: "#041",
        title: "New Coat — Spring Reckoning",
        date: "5/5/2024 8:44:37 AM CST",
        link: "https://zugerujk.net/blog/blog041",
        var: "1",
    },
    "042": {
        displaynum: "#042",
        title: "Pepsi Peach and Pepsi Lime",
        date: "5/17/2024 2:26:11 PM CST",
        link: "https://youtu.be/UMd8YBrtFjA",
        var: "1",
    },
    "043": {
        displaynum: "#043",
        title: "Finishing things, I guess",
        date: "5/18/24 12:51:00 PM CST",
        link: "https://zugerujk.net/blog/blog043",
        var: "1",
    },
    "044": {
        displaynum: "#044",
        title: "Mid-to-Late May 2024",
        date: "5/25/24 6:26:32 AM CST",
        link: "https://zugerujk.net/blog/blog044",
        var: "1",
    },
    "045": {
        displaynum: "#045",
        title: "Requiem for a Morrowind and More-owind",
        date: "6/5/24 7:06:15 PM CST",
        link: "https://zugerujk.net/blog/blog045",
        var: "2",
    },
    "046": {
        displaynum: "#046",
        title: "Morrowind, Evil Does Not Exist, et cetera",
        date: "6/13/24 2:56:36 PM CST",
        link: "https://zugerujk.net/blog/blog046",
        var: "2",
    },
    "047": {
        displaynum: "#047",
        title: "I finished The Castle, and more",
        date: "6/22/24 5:46:31 PM CST",
        link: "https://zugerujk.net/blog/blog047",
        var: "1",
    },
    "048": {
        displaynum: "#048",
        title: "2024 Year-middle Wrap-up",
        date: "6/30/24 9:32:32 PM CST",
        link: "https://zugerujk.net/blog/blog048",
        var: "1",
    },
    "049": {
        displaynum: "#049",
        title: "Panera Bread Review July 2024",
        date: "7/3/24 7:58:22 AM CST",
        link: "https://zugerujk.net/blog/blog049",
        var: "1",
    },
    "050": {
        displaynum: "#050",
        title: "Remembering RFCKcon 7",
        date: "7/22/24 6:51:57 AM CST",
        link: "https://zugerujk.net/blog/blog050",
        var: "1",
    },
    "051": {
        displaynum: "#051",
        title: "Houston Trip Summer 2024",
        date: "7/28/24 2:45:56 AM CST",
        link: "https://zugerujk.net/blog/blog051",
        var: "1",
    },
    "052": {
        displaynum: "#052",
        title: "Nier-Strandlike, Stalker, Ketamine",
        date: "8/16/24 11:26:15 PM CST",
        link: "https://zugerujk.net/blog/blog052",
        var: "1",
    },
    "053": {
        displaynum: "#053",
        title: "Newest Music Friday",
        date: "8/24/24 5:15:40 PM CST",
        link: "https://zugerujk.net/blog/blog053",
        var: "1",
    },
    "054": {
        displaynum: "#054",
        title: "Zugpartment 2: The Bone Temple",
        date: "9/7/24 8:18:38 AM CST",
        link: "https://zugerujk.net/blog/blog054",
        var: "3",
    },
    "055": {
        displaynum: "#055",
        title: "Magdalena Bay Imaginal Mystery Tour Fall 2024",
        date: "9/14/24 5:28:19 AM CST",
        link: "https://zugerujk.net/blog/blog055",
        var: "3",
    },
    "056": {
        displaynum: "#056",
        title: "Imaginal Disk Plot Breakdown",
        date: "10/4/24 4:39:48 AM CST",
        link: "https://zugerujk.net/blog/blog056",
        var: "3",
    },
    "057": {
        displaynum: "#057",
        title: "Life's Pretty Swell",
        date: "10/4/24 4:44:04 AM CST",
        link: "https://zugerujk.net/blog/blog057",
        var: "3",
    },
    "058": {
        displaynum: "#058",
        title: "The Fanciest Best Buy I've Ever Been In",
        date: "10/9/24 8:07:35 PM CST",
        link: "https://zugerujk.net/blog/blog058",
        var: "3",
    },
    "059": {
        displaynum: "#059",
        title: "THE BASED ONES Minecraft 2024",
        date: "10/17/24 9:30:57 AM CST",
        link: "https://zugerujk.net/blog/blog059",
        var: "3",
    },
    "060": {
        displaynum: "#060",
        title: "Model Kits August-October 2024",
        date: "10/27/24 10:34:53 AM CST",
        link: "https://zugerujk.net/blog/blog060",
        var: "3",
    },
    "061": {
        displaynum: "#061",
        title: "I played IMMORTALITY",
        date: "10/29/24 5:08:56 AM CST",
        link: "https://zugerujk.net/blog/blog061",
        var: "3",
    },
    "062": {
        displaynum: "#062",
        title: "I'm Balding",
        date: "10/29/24 7:01:17 AM CST",
        link: "https://zugerujk.net/blog/blog062",
        var: "3",
    },
    "063": {
        displaynum: "#063",
        title: "The last day of not knowing",
        date: "11/5/24 1:30:15 AM CST",
        link: "https://zugerujk.net/blog/blog063",
        var: "3",
    },
    "064": {
        displaynum: "#064",
        title: "Model Kits November-Early December 2024",
        date: "12/5/24 6:37:54 AM CST",
        link: "https://zugerujk.net/blog/blog064",
        var: "3",
    },
    "065": {
        displaynum: "#065",
        title: "I played Triangle Strategy VR for about an hour",
        date: "12/10/24 1:39:44 AM CST",
        link: "https://zugerujk.net/blog/blog065",
        var: "3",
    },
    "066": {
        displaynum: "#066",
        title: "I dislike my body very much, though it ebbs and flows, quite honestly",
        date: "12/10/24 7:35:21 AM CST",
        link: "https://zugerujk.net/blog/blog066",
        var: "3",
    },
    "067": {
        displaynum: "#067",
        title: "Reflecting upon walking through the morning cold to get an iced mocha and a donut",
        date: "12/20/24 7:28:31 AM CST",
        link: "https://zugerujk.net/blog/blog067",
        var: "3",
    },
    "068": {
        displaynum: "#068",
        title: "Model Kits December 2024",
        date: "12/29/24 8:14:00 AM CST",
        link: "https://zugerujk.net/blog/blog068",
        var: "3",
    },
    "069": {
        displaynum: "#069",
        title: "2024 Year-end Wrap-up",
        date: "12/30/24 3:14:44 PM CST",
        link: "https://zugerujk.net/blog/blog069",
        var: "3",
    },
    "070": {
        displaynum: "#070",
        title: "I took a bath for the first time in, like, a decade",
        date: "3/11/25 10:17:14 AM CST",
        link: "https://zugerujk.net/blog/blog070",
        var: "3",
    },
    "071": {
        displaynum: "#071",
        title: "I started Finasteride btw",
        date: "3/17/25 5:56:29 AM CST",
        link: "https://zugerujk.net/blog/blog071",
        var: "3",
    },
    "072": {
        displaynum: "#072",
        title: "Hello Kitty dailies have taken over my life (also I got a part-time job)",
        date: "4/6/25 9:03:51 AM CST",
        link: "https://zugerujk.net/blog/blog072",
        var: "3",
    },
    "073": {
        displaynum: "#073",
        title: "Link rot, the great destroyer",
        date: "4/10/25 10:58:59 AM CST",
        link: "https://zugerujk.net/blog/blog073",
        var: "3",
    },
    "074": {
        displaynum: "#074",
        title: "Hypomanic Depression and Mount Eerie",
        date: "4/10/25 10:46:16 PM CST",
        link: "https://zugerujk.net/blog/blog074",
        var: "3",
    },
    "075": {
        displaynum: "#075",
        title: "I feel weird about writing Yo • to • Yo • ta",
        date: "4/23/25 8:56:27 AM CST",
        link: "https://zugerujk.net/blog/blog075",
        var: "3",
    },
    "076": {
        displaynum: "#076",
        title: "The shower food Twitter guy got engaged so my morning bath felt particularly lonely today",
        date: "4/28/25 3:47:26 AM CST",
        link: "https://zugerujk.net/blog/blog076",
        var: "3",
    },
    "077": {
        displaynum: "#077",
        title: "I can feel the end of IOOD, now",
        date: "5/16/25 7:07:27 AM CST",
        link: "https://zugerujk.net/blog/blog077",
        var: "3",
    },
    "078": {
        displaynum: "#078",
        title: "Slop, Garbage, Chance Encounters, Digital Mementos",
        date: "5/19/25 10:54:44 AM CST",
        link: "https://zugerujk.net/blog/blog078",
        var: "3",
    },
    "079": {
        displaynum: "#079",
        title: "I got the handheld console everyone's talking about and the end of things",
        date: "6/7/25 2:06:48 AM CST",
        link: "https://zugerujk.net/blog/blog079",
        var: "3",
    },
    "080": {
        displaynum: "#080",
        title: "General Hospital Good, Hello Kitty Island Adventure Bad",
        date: "6/16/25 7:28:40 PM CST",
        link: "https://zugerujk.net/blog/blog080",
        var: "3",
    },
    "081": {
        displaynum: "#081",
        title: "Finasteride 6 Month Update",
        date: "6/19/25 4:39:44 AM CST",
        link: "https://zugerujk.net/blog/blog081",
        var: "3",
    },
    "082": {
        displaynum: "#082",
        title: "2025 Year-middle Wrap-up",
        date: "6/30/25 8:33:30 PM CST",
        link: "https://zugerujk.net/blog/blog082",
        var: "3",
    },
    "083": {
        displaynum: "#083",
        title: "I'm going to SGDQ 2025 lol",
        date: "7/6/25 7:23:39 AM CST",
        link: "https://zugerujk.net/blog/blog083",
        var: "4",
    },
    "084": {
        displaynum: "#084",
        title: "SGDQ 2025 Part 1 (Bad)",
        date: "7/8/25 2:34:52 PM CST",
        link: "https://zugerujk.net/blog/blog084",
        var: "4",
    },
    "085": {
        displaynum: "#085",
        title: "SGDQ 2025 Part 2 (Revelatory)",
        date: "7/14/25 2:13:43 AM CST",
        link: "https://zugerujk.net/blog/blog085",
        var: "4",
    },
    "086": {
        displaynum: "#086",
        title: "Failed the \"don't talk about Zombie Strippers! (2008) on the first date\" challenge :/",
        date: "8/2/25 1:01:29 AM CST",
        link: "https://zugerujk.net/blog/blog086",
        var: "4",
    },
    "087": {
        displaynum: "#087",
        title: "American 7/11 Review August 2025",
        date: "8/1/25 10:26:38 PM CST",
        link: "https://zugerujk.net/blog/blog087",
        var: "4",
    },
    "088": {
        displaynum: "#088",
        title: "I stopped being physiomentally able to handle RFCK some time ago",
        date: "8/3/25 12:15:51 PM CST",
        link: "https://zugerujk.net/blog/blog088",
        var: "4",
    },
    "089": {
        displaynum: "#089",
        title: "I took Bipolar 2 off my dating profile and started getting matches",
        date: "8/5/25 4:08:08 AM CST",
        link: "https://zugerujk.net/blog/blog089",
        var: "4",
    },
    "090": {
        displaynum: "#090",
        title: "Lafufu: Birth & Death 🖤",
        date: "8/8/25 6:48:15 AM CST",
        link: "https://zugerujk.net/blog/blog090",
        var: "4",
    },
    "091": {
        displaynum: "#091",
        title: "Divinity II: Developer's Cut is not good",
        date: "8/20/25 11:06:48 AM CST",
        link: "https://zugerujk.net/blog/blog091",
        var: "4",
    },
    "092": {
        displaynum: "#092",
        title: "Krak hurt me really really bad",
        date: "8/21/25 8:38:27 PM CST",
        link: "https://zugerujk.net/blog/blog092",
        var: "4",
    },
    "093": {
        displaynum: "#093",
        title: "Farewell Forever Summer 2025",
        date: "9/1/25 6:39:51 AM CST",
        link: "https://zugerujk.net/blog/blog093",
        var: "4",
    },
    "094": {
        displaynum: "#094",
        title: "I Watched 25 Movies in August",
        date: "9/14/25 12:02:09 AM CST",
        link: "https://zugerujk.net/blog/blog094",
        var: "4",
    },
    "095": {
        displaynum: "#095",
        title: "Social Engagements the Past While",
        date: "9/28/25 5:10:34 AM CST",
        link: "https://zugerujk.net/blog/blog095",
        var: "4",
    },
    "096": {
        displaynum: "#096",
        title: "Happy Fat Bear Week‼️‼️‼️",
        date: "9/28/25 5:26:38 AM CST",
        link: "https://zugerujk.net/blog/blog096",
        var: "4",
    },
    "097": {
        displaynum: "#097",
        title: "Indie Game Sequel Release Week",
        date: "9/28/25 5:42:16 AM CST",
        link: "https://zugerujk.net/blog/blog097",
        var: "4",
    },
    "098": {
        displaynum: "#098",
        title: "Flat Affect",
        date: "9/29/25 12:47:57 PM CST",
        link: "https://zugerujk.net/blog/blog098",
        var: "4",
    },
    "099": {
        displaynum: "#099",
        title: "Maybe There's A Reason To Keep Going",
        date: "10/4/25 3:35:59 PM CST",
        link: "https://zugerujk.net/blog/blog099",
        var: "4",
    },
    "100": {
        displaynum: "#100",
        title: "I'm a Gen Alpha ally",
        date: "10/10/25 2:44:28 PM CST",
        link: "https://zugerujk.net/blog/blog100",
        var: "4",
    },
    "101": {
        displaynum: "#101",
        title: "Fun with 3DS Camera",
        date: "11/1/25 4:34:45 PM CST",
        link: "https://zugerujk.net/blog/blog101",
        var: "4",
    },
    "102": {
        displaynum: "#102",
        title: "I had the Baja Blast Pie",
        date: "11/7/25 12:21:24 AM CST",
        link: "https://zugerujk.net/blog/blog102",
        var: "1",
    },
    "103": {
        displaynum: "#103",
        title: "Doritos® Late Night Loaded Taco Review",
        date: "11/17/25 6:50:19 AM CST",
        link: "https://zugerujk.net/blog/blog103",
        var: "4",
    },
    "104": {
        displaynum: "#104",
        title: "[pikmin][4]'s Free Update is Quite Good 🧐[pikminstanding][pikminstanding][pikminstanding]",
        date: "11/25/25 7:05:14 AM CST",
        link: "https://zugerujk.net/blog/blog104",
        var: "4",
    },
    "105": {
        displaynum: "#105",
        title: "Friendsgiving was a #healing",
        date: "11/29/25 7:26:04 AM CST",
        link: "https://zugerujk.net/blog/blog105",
        var: "4",
    },
    "106": {
        displaynum: "#106",
        title: "12/13/2025 Blog Outline",
        date: "12/14/25 12:17:?? AM CST",
        link: "https://zugerujk.net/blog/blog106",
        var: "4",
    },
    "107": {
        displaynum: "#107",
        title: "The Iliad",
        date: "12/30/25 10:51:04 PM CST",
        link: "https://zugerujk.net/blog/blog107",
        var: "4",
    },
    "108": {
        displaynum: "#108",
        title: "The Odyssey",
        date: "12/30/25 11:27:51 PM CST",
        link: "https://zugerujk.net/blog/blog108",
        var: "4",
    },
    "109": {
        displaynum: "#109",
        title: "2025 Year-end Wrap-up",
        date: "12/30/25 11:36:40 PM CST",
        link: "https://zugerujk.net/blog/blog109",
        var: "4",
    },
    "110": {
        displaynum: "#110",
        title: "ARPG Homework Pt. i — FFXVI",
        date: "12/31/25 4:07:54 AM CST",
        link: "https://zugerujk.net/blog/blog110",
        var: "4",
    },
    "111": {
        displaynum: "#111",
        title: "Coca-Cola Holiday Creamy Vanilla",
        date: "1/1/26 9:42:44 PM MST",
        link: "https://zugerujk.net/blog/blog111",
        var: "4",
    },
    "112": {
        displaynum: "#112",
        title: "The Fortnite Battlepass furry rn is like sooooooo hot 😭",
        date: "1/17/6 10:00:15 PM MST",
        link: "https://zugerujk.net/blog/blog112",
        var: "4",
    },
    "113": {
        displaynum: "#113",
        title: "I Have to Get 5 Keys to Unlock My Teleporter",
        date: "1/18/26 3:43:24 PM CST",
        link: "https://zugerujk.net/blog/blog113",
        var: "4",
    },
    "114": {
        displaynum: "#114",
        title: "ARPG Homework Pt. ii — Alan Wake",
        date: "2/4/26 9:34:09 PM CST",
        link: "https://zugerujk.net/blog/blog114",
        var: "4",
    },
    "115": {
        displaynum: "#115",
        title: "ARPG Homework Pt. iii — Alan Wake's American Nightmare (is bad)",
        date: "2/5/26 1:04:19 AM CST",
        link: "https://zugerujk.net/blog/blog115",
        var: "4",
    },
    "116": {
        displaynum: "#116",
        title: "ARPG Homework Pt. iv — Control AWE",
        date: "2/5/26 9:31:48 PM CST",
        link: "https://zugerujk.net/blog/blog116",
        var: "4",
    },
    "117": {
        displaynum: "#117",
        title: "RG Wing Zero TV",
        date: "2/15/26 6:48:49 AM CST",
        link: "https://zugerujk.net/blog/blog117",
        var: "4",
    },
    "118": {
        displaynum: "#118",
        title: "OREO® Shamrock McFlurry® Review February 2026",
        date: "2/18/26 1:27:?? PM CST",
        link: "https://zugerujk.net/blog/blog118",
        var: "4",
    },
    "119": {
        displaynum: "#119",
        title: "ARPG Homework Pt. v — Alan Wake 2",
        date: "2/20/26 12:46:47 AM CST",
        link: "https://zugerujk.net/blog/blog119",
        var: "4",
    },
    "120": {
        displaynum: "#120",
        title: "HG Gundam Zirius",
        date: "2/23/26 5:48:37 AM CST",
        link: "https://zugerujk.net/blog/blog120",
        var: "4",
    },
    "121": {
        displaynum: "#121",
        title: "Blue Raspberry Trix The Super Mario Galaxy Movie Review March 2026",
        date: "3/8/26 8:38:?? AM CST",
        link: "https://zugerujk.net/blog/blog121",
        var: "4",
    },
    "122": {
        displaynum: "#122",
        title: "Snapple Snapple Apple Review March 2026",
        date: "3/12/26 3:59:?? PM CST",
        link: "https://zugerujk.net/blog/blog122",
        var: "4",
    },
    "123": {
        displaynum: "#123",
        title: "Dr Pepper Creamy Coconut Zero Sugar Review April 2026",
        date: "4/17/26 5:08:?? PM CST",
        link: "https://zugerujk.net/blog/blog123",
        var: "4",
    },
    "124": {
        displaynum: "#124",
        title: "Got Bigolas Dickolas'd and $900",
        date: "4/21/26 12:36:?? PM CST",
        link: "https://zugerujk.net/blog/blog124",
        var: "4",
    },
    "125": {
        displaynum: "#125",
        title: "ARPGHwPt.VI-VIII — Persona Dancing Trilogy",
        date: "4/22/26 11:29:14 AM CST",
        link: "https://zugerujk.net/blog/blog125",
        var: "4",
    },
    "126": {
        displaynum: "#126",
        title: "Sprite + Tea and Dirty Mountain Dew Double Review",
        date: "6/5/26 4:59:?? AM CST",
        link: "https://zugerujk.net/blog/blog126",
        var: "4",
    },
    "127": {
        displaynum: "#127",
        title: "2 Bigolas 2 Dickolas: The Bone(r) Temple",
        date: "6/12/26 7:18:?? PM CST",
        link: "https://zugerujk.net/blog/blog127",
        var: "4",
    },
    "128": {
        displaynum: "#128",
        title: "FINALLY playing Anthem 💞",
        date: "6/12/26 7:36:?? PM CST",
        link: "https://zugerujk.net/blog/blog128",
        var: "4",
    },
    "129": {
        displaynum: "#129",
        title: "What the hell is up with the scary-ass mountain goat head in Twin Peaks",
        date: "6/13/26 2:19:32 AM CST",
        link: "https://zugerujk.net/blog/blog129",
        var: "4",
    },
    "130": {
        displaynum: "#130",
        title: "2026 Year-middle Wrap-up",
        date: "7/1/26 6:51:42 AM CST",
        link: "https://zugerujk.net/blog/blog130",
        var: "4",
    },
    "131": {
        displaynum: "#131",
        title: "Toast Sandwich Review",
        date: "7/1/26 7:10:25 AM CST",
        link: "https://zugerujk.net/blog/blog131",
        var: "4",
    },
    "132": {
        displaynum: "#132",
        title: "SGDQ 2026 Photos + Recap",
        date: "9/8/26 11:11:43 PM CST",
        link: "https://zugerujk.net/blog/blog132",
        var: "5",
    },
    "133": {
        displaynum: "#133",
        title: "Consumables Super-Duper-Duper Review",
        date: "9/9/26 3:00:00 AM CST",
        link: "https://zugerujk.net/blog/blog133",
        var: "5",
    },
    "134": {
        displaynum: "#134",
        title: "I Read MrBeast's New Book ):",
        date: "9/10/26 7:32:?? PM CST",
        link: "https://zugerujk.net/blog/blog134",
        var: "5",
    },
    "135": {
        displaynum: "#135",
        title: "Metaphor: ReFantazio — Good!",
        date: "9/21/26 8:59:?? AM CST",
        link: "https://zugerujk.net/blog/blog135",
        var: "5",
    },
    "136": {
        displaynum: "#136",
        title: "I went to IKEA",
        date: "9/25/26 3:52:42 PM CST",
        link: "https://zugerujk.net/blog/blog136",
        var: "5",
    },
    "137": {
        displaynum: "#137",
        title: "A Heavy One",
        date: "9/28/26 4:13:?? AM CST",
        link: "https://zugerujk.net/blog/blog137",
        var: "5",
    },
    "138": {
        displaynum: "#138",
        title: "Afterword (or \"They don't have the Olivia Rodrigo Baja Blast at my local Taco Bell\", or, something about religion, I guess?)",
        date: "9/28/26 5:00:?? AM CST",
        link: "https://zugerujk.net/blog/blog138",
        var: "5",
    },
    "139": {
        displaynum: "#139",
        title: "Going fucking insane",
        date: "9/30/26 2:13:?? AM CST",
        link: "https://zugerujk.net/blog/blog139",
        var: "5",
    },
    "140": {
        displaynum: "#140",
        title: "Stranding",
        date: "10/7/26 5:34:47 AM CST",
        link: "https://zugerujk.net/blog/blog140",
        var: "5",
    },
    "141": {
        displaynum: "#141",
        title: "Pepsi Vanilla & Cream Review",
        date: "10/29/26 10:04:?? PM CST",
        link: "https://zugerujk.net/blog/blog141",
        var: "5",
    },
    "142": {
        displaynum: "#142",
        title: "Heal me, wild turkeys",
        date: "11/2/26 06:24:?? AM CST",
        link: "https://zugerujk.net/blog/blog142",
        var: "5",
    },
    "143": {
        displaynum: "#143",
        title: "Gundam Base Minneapolis Opening",
        date: "11/2/26 06:46:?? AM CST",
        link: "https://zugerujk.net/blog/blog143",
        var: "5",
    },
    "144": {
        displaynum: "#144",
        title: "Kwik Trip Raspberry Dunker Donut Review",
        date: "11/17/26 03:41:?? AM CST",
        link: "https://zugerujk.net/blog/blog144",
        var: "5",
    },
    "145": {
        displaynum: "#145",
        title: "Bubly Bellini Bliss Review (🤢)",
        date: "11/17/26 03:41:?? AM CST",
        link: "https://zugerujk.net/blog/blog145",
        var: "5",
    },
}
var included_pages = [];
var page_sort = "0";
var num_pages = 50;
var curr_page_page = 1;
var can_increment = true;

// Populate all_pages variable
for (page in page_listing) {
    console.log(page)
    all_pages.push(page);
};
all_pages.sort()
all_pages.reverse();


/*
    BUILDING
*/
// Create the blog feed
const createBlogConstruct = function(sortVar = "", numVar = 0, pagePageNumIncr = "") {
    var set_max_scroll = false
    let construct_element = document.getElementById("blog_construct_div");

    // Interpret any input from sortVar
    switch(sortVar) {
        case "":
            break;
        case "all":
            included_pages = all_pages;
            break;
        case "g1":
            included_pages = pageg1_games;
            break;
        case "g2":
            included_pages = pageg2_moviestv;
            break;
        case "g3":
            included_pages = pageg3_hq;
            break;
        case "g4":
            included_pages = pageg4_miscellany;
            break;
        case "g5":
            included_pages = pageg5_books;
            break;
        case "g6":
            included_pages = pageg6_food;
            break;
        case "newtoold":
            page_sort = "0";
            break;
        case "oldtonew":
            page_sort = "1";
            break;
    }

    // Interpret numVar input
    if (numVar != 0) {
        num_pages = numVar;
    }

    // Create new array containing content of included_pages, but with a new reference.
    var sent_pages = [...included_pages];

    // Interpret any changes that need to be done to the sent_pages array
    switch (page_sort) {
        case "1":
            sent_pages.reverse();
            break;
    }

    // Set the current page page to 1 if changing other settings
    if (pagePageNumIncr == "") {
        curr_page_page = 1
    }
    // Otherwise, change page page number.
    else {
        if ((pagePageNumIncr == "&lt;") && (curr_page_page > 1)) {
            set_max_scroll = true
            curr_page_page -= 1
        }
        else if ((pagePageNumIncr == "&gt;") && (can_increment)) {
            set_max_scroll = true
            curr_page_page += 1
        }
    }


    // Create pages from the sent_pages array, up to the amount of pages described by num_pages (after an amount of page pages have been passed).
    var pages_made = 0;
    var pages_to_skip = (num_pages * (curr_page_page - 1));
    for (i in sent_pages) {
        pages_made++;
        if (pages_made > (num_pages + pages_to_skip)) {
            pages_made--;
            break;
        }
        if (pages_made <= pages_to_skip) {
            continue;
        }

        page_num = sent_pages[i]
        var page = page_listing[page_num]

        createBlogFeedEntry(page=page, page_num=page_num, construct_element=construct_element);
    }

    // If there are still pages in the sent_pages array after all the pages have been populated, allow incrementing.
    if (pages_made >= sent_pages.length) {
        can_increment = false;
    }
    else {
        can_increment = true;
    }

    // If the scroll height has been changed, set the vertical scrolling to the max possible.
    if (set_max_scroll) {
        window.scroll(0, 10000000)
    }

    // Set the page page num text.
    document.getElementById("page_page_num").innerHTML = String(curr_page_page);
}

// Create a blog feed entry
const createBlogFeedEntry = function(page = Object, page_num = "", construct_element) {
    // Create the containing div
    let entry_div = document.createElement("div");
    if (page.var == "1") {
        entry_div.setAttribute("class", "blog_feed_entry_var1");
    }
    else if (page.var == "2") {
        entry_div.setAttribute("class", "blog_feed_entry_var2")
    }
    else if (page.var == "3") {
        entry_div.setAttribute("class", "blog_feed_entry_var3")
    }
    else if (page.var == "4") {
        entry_div.setAttribute("class", "blog_feed_entry_var4")
    }
    else if (page.var == "5") {
        entry_div.setAttribute("class", "blog_feed_entry_var5")
    }
    else if (page.var == "D") {
        entry_div.setAttribute("class", "blog_feed_entry_varD")
    }
    else {
        entry_div.setAttribute("class", "blog_feed_entry");
    }
    entry_div.setAttribute("id", "entry" + page_num);

    // Create the clickable entry link
    let link_div = document.createElement("a");
    link_div.setAttribute("class", "blog_feed_entry_link");
    link_div.setAttribute("href", page.link);
    let link_text = document.createTextNode("< " + page.displaynum);
    link_div.appendChild(link_text);

    // Create the title
    let content_div = document.createElement("div");
    content_div.setAttribute("class", "blog_feed_entry_content");
    let title_div = parseTitle(page.title)
    content_div.append(title_div);

    // Create the date
    let date_div = document.createElement("div");
    date_div.setAttribute("class", "blog_feed_entry_end_cont");
    let date_text = document.createTextNode(page.date);
    date_div.appendChild(date_text);

    // Append city amirite
    content_div.append(date_div);
    entry_div.append(link_div);
    entry_div.append(content_div);
    construct_element.append(entry_div);
}

// Interpret a page.title
const parseTitle = function(title = "") {
    let title_div = document.createElement("div");
    let rVals = [0, 0];
    let limit = 0;
    // While there's still text tags to interpret
    while (rVals[0] != -1) {
        // Arbitrary limit, in case I accidentally make an infinite loop
        limit++;
        if (limit > 10) {
            break;
        }

        // Extract tags
        rVals = extractTitleTag(title);

        // If there's text before a tag (or no tag), insert it and remove from title
        if (rVals[1] != "") {
            let title_text = document.createTextNode(rVals[1]);
            title_div.appendChild(title_text);
            title = title.replace(rVals[1], "");
        }
        
        // If there's a tag, replace it and remove it
        if (rVals[0] != -1) {
            let tagElement = rVals[0];
            if (tagElement == "[pikmin]") {
                let image_div = document.createElement("img");
                image_div.setAttribute("src", "blog/blog-media/008/008logopikmin.png");
                image_div.setAttribute("alt", "Pikmin");
                image_div.setAttribute("height", "24px");
                image_div.setAttribute("width", "auto");
                image_div.setAttribute("class", "blog_feed_entry_image_as_text_left_margin");
                title_div.append(image_div);

            }
            else if (tagElement == "[4]") {
                let image_div = document.createElement("img");
                image_div.setAttribute("src", "blog/blog-media/008/008logo4.png");
                image_div.setAttribute("alt", "4");
                image_div.setAttribute("height", "24px");
                image_div.setAttribute("width", "auto");
                image_div.setAttribute("class", "blog_feed_entry_image_as_text_left_margin");
                title_div.append(image_div);

            }
            else if (tagElement == "[pikminstanding]") {
                let image_div = document.createElement("img");
                image_div.setAttribute("src", "blog/blog-media/008/008pikminstanding.png");
                image_div.setAttribute("alt", "Image of pikmin standing");
                image_div.setAttribute("height", "24px");
                image_div.setAttribute("width", "auto");
                image_div.setAttribute("class", "blog_feed_entry_image_as_text_left_margin");
                title_div.append(image_div);
            }
            else if (tagElement == "[br]") {
                let br_div = document.createElement("br");
                title_div.append(br_div);
            }
            else if (tagElement == "[in]") {
                let in_div = document.createElement("reinin");
                in_text = document.createTextNode("in");
                in_div.appendChild(in_text);
                title_div.append(in_div);
            }
            else if (tagElement == "[ineclipse]") {
                let in_div = document.createElement("reinin");
                in_text = document.createTextNode("eclipse");
                in_div.appendChild(in_text);
                title_div.append(in_div);
            }
            else {
                console.log("Couldn't figure out a title tag! FUCK!")
            }

            title = title.replace(rVals[0], "");
        }

    }
    
    return title_div;
}

// Extract a tag and preceding text
const extractTitleTag = function(title = "") {
    tagS = title.indexOf("[");
    // If there's a [
    if (tagS != -1) {
        tagE = title.indexOf("]");
        tag = title.substring(tagS, tagE+1);

        // If there's text before the start of a tag, write that in beforeTag
        if (tagS != 0) {
            beforeTag = title.substring(0, tagS);
        }
        else {
            beforeTag = "";
        };

        // return
        return [tag, beforeTag]
    }
    else {
        return [-1, title];
    }
}

// Function to rebuild construct_element upon clicking a radio
const inputEnter = function(radioVal = "", numInput = 0, pagePageNumIncr = "") {
    let construct_element = document.getElementById("blog_construct_div");
    if (radioVal != "") {
        console.log("Changing grouping to " + radioVal + "!");
    }
    if (numInput != 0) {
        console.log("Changing number of entries shown to " + numInput + "!");
    }
    if (pagePageNumIncr != "") {
        console.log("Changing page page number by " + pagePageNumIncr + "!");
    }

    // Inelegant, but hey!
    construct_element.innerHTML = '';

    createBlogConstruct(sortVar=radioVal, numVar=numInput, pagePageNum=pagePageNumIncr);
}

// Give first radio group (type) their function
var radios_group_type = document.forms["radio_group_type"].elements["construct_group"];
for (var radio of radios_group_type) {
    radio.onclick = function() {
        inputEnter(radioVal=this.value);
    }
}

// Give second radio group (sort) their function
var radios_group_sort = document.forms["radio_group_sort"].elements["construct_group"];
for (var radio of radios_group_sort) {
    radio.onclick = function() {
        inputEnter(radioVal=this.value);
    }
}

// Give the number spinbox its function
document.getElementById("page_page_num_shown_spinbox").addEventListener("change", function() {
        inputEnter(radioVal="", numInput=Number(this.value));
    }
);

// Give navigation at the bottom of the page page their function
var page_page_nav = document.getElementsByName("page_page_nav_group");
console.log(page_page_nav)
for (var page_page_nav_button of page_page_nav) {
    page_page_nav_button.onclick = function() {
        inputEnter(radioVal="", numInput=0, pagePageNumIncr=this.innerHTML);
    }
}