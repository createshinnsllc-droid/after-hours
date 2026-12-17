/* The Function — content and static game data */
window.HRB = window.HRB || {};

window.HRB.decks = [
  {
    id: "function",
    name: "The Job",
    tagline: "Masks on. Lines up.",
    emoji: "💰",
    accent: "#ffd166",
    kind: "number",
    label: "match",
    blurb: "The score, the crew, the getaway.",
    art: "img/packs/job.jpg",
    artPos: "50% 50%",
    items: [
      { icon: "💰", label: "Score" },
      { icon: "💵", label: "Cash" },
      { icon: "💎", label: "Diamonds" },
      { icon: "🧰", label: "Toolbox" },
      { icon: "🚐", label: "Getaway van" },
      { icon: "🏍️", label: "Bike" },
      { icon: "🚓", label: "Cruiser" },
      { icon: "🚁", label: "Chopper" },
      { icon: "🎭", label: "Mask" },
      { icon: "🕶️", label: "Shades" },
      { icon: "🧤", label: "Gloves" },
      { icon: "🔦", label: "Flashlight" },
      { icon: "🗺️", label: "Map" },
      { icon: "📻", label: "Scanner" },
      { icon: "🔑", label: "Keys" },
      { icon: "🧨", label: "Charge" },
      { icon: "🚪", label: "Back door" },
      { icon: "🏦", label: "Bank" },
      { icon: "🖥️", label: "Terminal" },
      { icon: "💼", label: "Briefcase" },
      { icon: "🛡️", label: "Armor" },
      { icon: "🚤", label: "Boat" },
      { icon: "🌴", label: "Palm" },
      { icon: "🍸", label: "Martini" },
      { icon: "🎰", label: "Slots" },
      { icon: "🃏", label: "Cards" },
      { icon: "🚨", label: "Siren" },
      { icon: "🧢", label: "Cap" },
      { icon: "📦", label: "Crate" },
      { icon: "🪝", label: "Hook" },
      { icon: "🛢️", label: "Fuel" },
      { icon: "🥂", label: "Toast" }
    ]
  },
  {
    id: "grill",
    name: "Corner Kitchen",
    tagline: "Cheap plates. Late nights.",
    emoji: "🍔",
    accent: "#ff8a3d",
    kind: "number",
    label: "picture",
    blurb: "Match the plate.",
    art: "img/packs/kitchen.jpg",
    artPos: "50% 62%",
    items: [
      { icon: "🍔", label: "Burger" },
      { icon: "🌭", label: "Hot dog" },
      { icon: "🍗", label: "Chicken" },
      { icon: "🍖", label: "Ribs" },
      { icon: "🥩", label: "Steak" },
      { icon: "🍕", label: "Pizza" },
      { icon: "🌮", label: "Taco" },
      { icon: "🌯", label: "Burrito" },
      { icon: "🍟", label: "Fries" },
      { icon: "🍿", label: "Popcorn" },
      { icon: "🌽", label: "Corn" },
      { icon: "🍉", label: "Melon" },
      { icon: "🍋", label: "Lemon" },
      { icon: "🥤", label: "Soda" },
      { icon: "🍺", label: "Beer" },
      { icon: "🍻", label: "Cheers" },
      { icon: "🧊", label: "Ice" },
      { icon: "🥗", label: "Salad" },
      { icon: "🍤", label: "Shrimp" },
      { icon: "🍩", label: "Donut" },
      { icon: "🎂", label: "Cake" },
      { icon: "🥧", label: "Pie" },
      { icon: "🍦", label: "Ice cream" },
      { icon: "☕", label: "Coffee" },
      { icon: "🍹", label: "Juice" },
      { icon: "🥃", label: "Pour" },
      { icon: "🧂", label: "Seasoning" },
      { icon: "🔥", label: "Grill" },
      { icon: "🧅", label: "Onion" },
      { icon: "🥑", label: "Avocado" },
      { icon: "🍓", label: "Berry" },
      { icon: "🥨", label: "Pretzel" }
    ]
  },
  {
    id: "numbers",
    name: "The Count",
    tagline: "Numbers don't lie.",
    emoji: "🔢",
    accent: "#5cf2d6",
    kind: "number",
    label: "number",
    blurb: "1–75. H to T. Pure numbers.",
    art: "img/packs/count.jpg",
    artPos: "50% 52%"
  },
  {
    id: "shapes",
    name: "Signals",
    tagline: "Read the signs.",
    emoji: "⭐",
    accent: "#7c5cff",
    kind: "number",
    label: "shape",
    blurb: "Match the signal.",
    art: "img/packs/signals.jpg",
    artPos: "50% 50%",
    items: [
      { icon: "⭐", label: "Star" },
      { icon: "🌟", label: "Glow star" },
      { icon: "✨", label: "Sparkles" },
      { icon: "❤️", label: "Heart" },
      { icon: "💚", label: "Green heart" },
      { icon: "💙", label: "Blue heart" },
      { icon: "💛", label: "Yellow heart" },
      { icon: "💜", label: "Purple heart" },
      { icon: "🧡", label: "Orange heart" },
      { icon: "🖤", label: "Black heart" },
      { icon: "🤍", label: "White heart" },
      { icon: "🔴", label: "Red circle" },
      { icon: "🟠", label: "Orange circle" },
      { icon: "🟡", label: "Yellow circle" },
      { icon: "🟢", label: "Green circle" },
      { icon: "🔵", label: "Blue circle" },
      { icon: "🟣", label: "Purple circle" },
      { icon: "⚫", label: "Black circle" },
      { icon: "⚪", label: "White circle" },
      { icon: "🟥", label: "Red square" },
      { icon: "🟧", label: "Orange square" },
      { icon: "🟨", label: "Yellow square" },
      { icon: "🟩", label: "Green square" },
      { icon: "🟦", label: "Blue square" },
      { icon: "🟪", label: "Purple square" },
      { icon: "⬛", label: "Black square" },
      { icon: "⬜", label: "White square" },
      { icon: "🔺", label: "Red triangle" },
      { icon: "🔻", label: "Down triangle" },
      { icon: "🔶", label: "Orange diamond" },
      { icon: "🔷", label: "Blue diamond" },
      { icon: "💠", label: "Diamond dot" },
      { icon: "☀️", label: "Sun" },
      { icon: "☁️", label: "Cloud" },
      { icon: "♥️", label: "Heart suit" },
      { icon: "♦️", label: "Diamond suit" },
      { icon: "♣️", label: "Club" },
      { icon: "♠️", label: "Spade" }
    ]
  },
  {
    id: "party",
    name: "After Hours",
    tagline: "Neon, noise, no last call.",
    emoji: "🪩",
    accent: "#ff2e88",
    kind: "number",
    label: "picture",
    blurb: "Match the night.",
    art: "img/packs/after-hours.jpg",
    artPos: "50% 50%",
    items: [
      { icon: "🪩", label: "Disco ball" },
      { icon: "🎵", label: "Music" },
      { icon: "🎤", label: "Mic" },
      { icon: "🎧", label: "Headphones" },
      { icon: "💃", label: "Dance" },
      { icon: "🕺", label: "Moves" },
      { icon: "🎉", label: "Confetti" },
      { icon: "🎊", label: "Popper" },
      { icon: "✨", label: "Sparkle" },
      { icon: "📸", label: "Camera" },
      { icon: "🥂", label: "Toast" },
      { icon: "🍾", label: "Bottle" },
      { icon: "🕯️", label: "Candle" },
      { icon: "🪑", label: "Chair" },
      { icon: "🚗", label: "Car" },
      { icon: "🅿️", label: "Parking" },
      { icon: "💡", label: "Lights" },
      { icon: "🔊", label: "Speaker" },
      { icon: "🥳", label: "Party" },
      { icon: "🃏", label: "Cards" },
      { icon: "🎲", label: "Dice" },
      { icon: "🎯", label: "Darts" },
      { icon: "🪅", label: "Piñata" },
      { icon: "🎁", label: "Gift" },
      { icon: "🍕", label: "Slice" },
      { icon: "💫", label: "Dizzy" },
      { icon: "🌙", label: "Moon" },
      { icon: "🔥", label: "Fire" },
      { icon: "🍹", label: "Drink" },
      { icon: "🎂", label: "Cake" },
      { icon: "🎈", label: "Balloon" },
      { icon: "🎟️", label: "Ticket" }
    ]
  }
];

window.HRB.achievements = [
  {
    id: "first_bingo",
    icon: "🎉",
    name: "First Payday",
    desc: "Get five in a row.",
    goal: 1,
    value: (s) => s.stats.bingos
  },
  {
    id: "hat_trick",
    icon: "🧤",
    name: "Triple Line",
    desc: "Get three lines on one card.",
    goal: 3,
    value: (s) => s.stats.bestLines
  },
  {
    id: "full_plate",
    icon: "🏙️",
    name: "Full Sweep",
    desc: "Lock down a whole card.",
    goal: 1,
    value: (s) => s.stats.blackouts
  },
  {
    id: "line_leader",
    icon: "🧾",
    name: "Line Boss",
    desc: "Win 25 lines total.",
    goal: 25,
    value: (s) => s.stats.lines
  },
  {
    id: "regular",
    icon: "🪪",
    name: "Known Face",
    desc: "Deal 10 cards.",
    goal: 10,
    value: (s) => s.stats.cards
  },
  {
    id: "clean_plate",
    icon: "🧼",
    name: "Clean Sweep",
    desc: "Mark 100 squares.",
    goal: 100,
    value: (s) => s.stats.marks
  },
  {
    id: "deck_collector",
    icon: "🗂️",
    name: "Crew Collector",
    desc: "Play every job.",
    goal: 5,
    value: (s) => s.stats.decksPlayed.length
  },
  {
    id: "daily_devotion",
    icon: "🔥",
    name: "Nightly Devotion",
    desc: "Keep a 3-day rep streak.",
    goal: 3,
    value: (s) => s.stats.dailyStreak
  },
  {
    id: "receipts",
    icon: "📸",
    name: "Receipts",
    desc: "Share a result card.",
    goal: 1,
    value: (s) => s.stats.shared
  },
  {
    id: "level_five",
    icon: "🧨",
    name: "Made",
    desc: "Reach Level 5.",
    goal: 5,
    value: (s, helpers) => helpers.levelInfo(s.profile.xp).level
  },
  {
    id: "night_owl",
    icon: "🦉",
    name: "Night Owl",
    desc: "Play after midnight.",
    goal: 1,
    value: (s) => (s.stats.nightOwl ? 1 : 0)
  },
  {
    id: "early_bird",
    icon: "🌅",
    name: "Early Bird",
    desc: "Play before 9 a.m.",
    goal: 1,
    value: (s) => (s.stats.earlyBird ? 1 : 0)
  },
  {
    id: "function_famous",
    icon: "🌟",
    name: "City Famous",
    desc: "Deal 50 cards.",
    goal: 50,
    value: (s) => s.stats.cards
  },
  {
    id: "call_night",
    icon: "📻",
    name: "Night Shift",
    desc: "Win 5 Night Shift runs.",
    goal: 5,
    value: (s) => s.stats.roundsWon || 0
  }
];

window.HRB.quips = [
  "Clean line. No witnesses.",
  "The city saw that. The city always sees.",
  "That's a payday.",
  "The scanner never sleeps.",
  "Cash in. Masks off.",
  "The whole block felt that.",
  "You move different after dark.",
  "Receipts? We don't keep receipts.",
  "Somebody call the plug."
];

window.HRB.blackoutQuips = [
  "Every square. You own the night.",
  "Full card. Full city.",
  "No line left. No questions.",
  "Clean sweep. The crew eats."
];

window.HRB.avatars = ["🕶️", "🔥", "🌴", "🪩", "👑", "😎", "💼", "🎶"];

/* ------------------------------------------------------------ store economy */

window.HRB.skins = [
  { id: "classic", name: "Paper Trail", desc: "Cream paper. Black ink. The classic scorecard.", price: 0, currency: "free" },
  { id: "pink", name: "Pink Slip", desc: "Loud paper for a loud night.", price: 450, currency: "coins" },
  { id: "lime", name: "Neon Green", desc: "Bright enough to find after midnight.", price: 600, currency: "coins" },
  { id: "midnight", name: "Night Drop", desc: "Dark card. Neon ink. Late crowd.", price: 40, currency: "gems" },
  { id: "gold", name: "Gold Coast", desc: "The good paper. Season exclusive.", price: 0, currency: "exclusive" }
];

window.HRB.powerUps = [
  { id: "stamp", name: "Lucky Chip", icon: "✨", desc: "Marks one random square for you.", price: 60, currency: "coins", bundle: 5, bundlePrice: 250 },
  { id: "boost", name: "2× XP", icon: "⚡", desc: "Double XP for 15 minutes.", price: 20, currency: "gems" },
  { id: "shield", name: "Rep Shield", icon: "🛡️", desc: "Saves your rep streak one time.", price: 25, currency: "gems" }
];

window.HRB.wheelPrizes = [
  { label: "40", icon: "🪙", type: "coins", amount: 40, weight: 20, color: "#ff3d8b" },
  { label: "80", icon: "🪙", type: "coins", amount: 80, weight: 18, color: "#d7ff4a" },
  { label: "1", icon: "🎟️", type: "passes", amount: 1, weight: 14, color: "#8b5cff" },
  { label: "3", icon: "💎", type: "gems", amount: 3, weight: 14, color: "#ffc94a" },
  { label: "1", icon: "✨", type: "stamps", amount: 1, weight: 12, color: "#6fe3ff" },
  { label: "2", icon: "🎟️", type: "passes", amount: 2, weight: 8, color: "#ff7ba9" },
  { label: "8", icon: "💎", type: "gems", amount: 8, weight: 7, color: "#b999ff" },
  { label: "150", icon: "🪙", type: "coins", amount: 150, weight: 5, color: "#ffc94a" }
];

window.HRB.quests = [
  { id: "marks", icon: "✅", title: "Mark 12 squares", sub: "Any pack. Any card.", metric: "marks", target: 12, coins: 60, seasonXp: 15 },
  { id: "bingos", icon: "🎉", title: "Catch a line", sub: "Five in a row or a full card.", metric: "bingos", target: 1, coins: 90, gems: 1, seasonXp: 20 },
  { id: "power", icon: "✨", title: "Use a chip or share", sub: "Lucky chip, boost or share card.", metric: "power", target: 1, coins: 50, stamps: 1, seasonXp: 15 }
];

window.HRB.passTiers = [
  { tier: 1, xp: 0, free: { coins: 100 }, premium: { gems: 5 } },
  { tier: 2, xp: 80, free: { passes: 1 }, premium: { stamps: 2 } },
  { tier: 3, xp: 200, free: { coins: 250 }, premium: { gems: 10 } },
  { tier: 4, xp: 360, free: { stamps: 1 }, premium: { boost: 1 } },
  { tier: 5, xp: 560, free: { coins: 300 }, premium: { gems: 15 } },
  { tier: 6, xp: 800, free: { shields: 1 }, premium: { gems: 30 } },
  { tier: 7, xp: 1100, free: { passes: 2 }, premium: { passes: 2 } },
  { tier: 8, xp: 1500, free: { coins: 500 }, premium: { skin: "gold" } }
];

window.HRB.plus = {
  name: "Function Plus",
  days: 30,
  price: 120,
  currency: "gems",
  perks: ["2× nightly cut coins", "+1 nightly pass", "+1 nightly spin", "Gold profile badge"]
};

window.HRB.offer = { coins: 500, stamps: 3, passes: 2, price: 99, currency: "gems" };
window.HRB.seasonName = "Season 1: After Hours";

/* --------------------------------------------------------------------------
   The engagement engine — daily, weekly, streak, pot and chest loops
   -------------------------------------------------------------------------- */

window.HRB.loginDays = [
  { day: 1, coins: 60, passes: 1, xp: 15, icon: "🪙", label: "+60 coins" },
  { day: 2, coins: 80, stamps: 1, xp: 20, icon: "✨", label: "+1 stamp" },
  { day: 3, coins: 100, passes: 1, xp: 25, icon: "🎟️", label: "+1 pass" },
  { day: 4, coins: 120, stamps: 2, xp: 30, icon: "✨", label: "+2 stamps" },
  { day: 5, coins: 150, passes: 1, gems: 1, xp: 35, icon: "💎", label: "+1 gem" },
  { day: 6, coins: 180, gems: 2, xp: 40, icon: "💎", label: "+2 gems" },
  { day: 7, coins: 250, passes: 2, gems: 5, xp: 50, icon: "👑", label: "The big score" }
];

window.HRB.weeklyMissions = [
  {
    id: "weekly_rounds",
    icon: "📣",
    title: "Run 7 jobs",
    sub: "Night Shift. Any pack. Keep the city loud.",
    metric: "rounds",
    target: 7,
    coins: 150,
    passes: 1,
    seasonXp: 30
  },
  {
    id: "weekly_golden",
    icon: "🌟",
    title: "Hit 5 big scores",
    sub: "Big scores pay extra and feed the score.",
    metric: "golden",
    target: 5,
    coins: 120,
    gems: 2,
    seasonXp: 25
  },
  {
    id: "weekly_chests",
    icon: "🧰",
    title: "Crack 2 stashes",
    sub: "Every job fills the stash. Wins fill it faster.",
    metric: "chests",
    target: 2,
    coins: 100,
    stamps: 2,
    seasonXp: 25
  }
];

window.HRB.chestRewards = [
  { weight: 30, coins: 100, label: "A clean cut" },
  { weight: 24, coins: 180, label: "A fatter envelope" },
  { weight: 18, stamps: 1, coins: 40, label: "A lucky chip" },
  { weight: 12, passes: 1, label: "One free ticket" },
  { weight: 8, gems: 3, label: "A handful of ice" },
  { weight: 5, gems: 6, coins: 50, label: "The good ice" },
  { weight: 3, boost: 1, coins: 80, label: "Double XP for 15 min" }
];

window.HRB.masteryRewards = [
  { points: 3, coins: 75, label: "3 nights · +75 coins" },
  { points: 7, coins: 100, stamps: 2, label: "7 nights · +100 coins +2 chips" },
  { points: 15, coins: 300, gems: 5, label: "15 nights · +300 coins +5 gems" }
];

window.HRB.loop = {
  potStart: 250,
  potStartGrow: 5,
  potWinGrow: 10,
  potEvery: 5,
  potReset: 200,
  potMax: 5000,
  goldenChance: 0.16,
  goldenPity: 6,
  goldenCoins: 25,
  goldenXp: 10,
  firstWinCoins: 50,
  firstWinXp: 15,
  nearMissCoins: 15,
  heat: [
    { at: 3, coins: 5 },
    { at: 5, coins: 10 },
    { at: 7, stamps: 1 },
    { at: 10, coins: 20, gems: 1 }
  ]
};

window.HRB.achievements.push(
  {
    id: "golden_touch",
    icon: "🌟",
    name: "Big Score",
    desc: "Hit 3 big scores.",
    goal: 3,
    value: (s) => (s.loop ? s.loop.goldenHits : 0)
  },
  {
    id: "heat_wave",
    icon: "🚨",
    name: "Most Wanted",
    desc: "Reach a 10 daub combo.",
    goal: 10,
    value: (s) => s.stats.bestCombo
  },
  {
    id: "chest_hunter",
    icon: "🧰",
    name: "Stash Hunter",
    desc: "Crack 3 stashes.",
    goal: 3,
    value: (s) => (s.loop ? s.loop.chestsOpened : 0)
  },
  {
    id: "pot_luck",
    icon: "💰",
    name: "Score Hunter",
    desc: "Take the score once.",
    goal: 1,
    value: (s) => (s.loop ? s.loop.potWins : 0)
  },
  {
    id: "deck_master",
    icon: "🏆",
    name: "Turf Master",
    desc: "Earn 15 turf points.",
    goal: 15,
    value: (s) => (s.loop ? s.loop.masteryPoints : 0)
  }
);
