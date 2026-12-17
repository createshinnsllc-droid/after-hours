/* The Function — Bingo for the Whole Function */
(() => {
  "use strict";

  const DATA = window.HRB;
  const DECKS = DATA.decks;
  const ACHIEVEMENTS = DATA.achievements;
  const QUIPS = DATA.quips;
  const BLACKOUT_QUIPS = DATA.blackoutQuips;
  const AVATARS = DATA.avatars;
  const SKINS = DATA.skins || [];
  const POWERUPS = DATA.powerUps || [];
  const WHEEL = DATA.wheelPrizes || [];
  const QUESTS = DATA.quests || [];
  const PASS_TIERS = DATA.passTiers || [];
  const OFFER = DATA.offer;
  const PLUS = DATA.plus;
  const SEASON_NAME = DATA.seasonName || "Season 1: The Function";
  const LOGIN_DAYS = DATA.loginDays || [];
  const WEEKLY_MISSIONS = DATA.weeklyMissions || [];
  const CHEST_REWARDS = DATA.chestRewards || [];
  const MASTERY_REWARDS = DATA.masteryRewards || [];
  const LOOP = DATA.loop || {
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
    heat: []
  };

  const FREE_INDEX = 12;
  const STORAGE_KEY = "the-function-v3";
  const LEGACY_KEY = "hood-ratchet-bingo-v2";
  const OLD_LEGACY_KEY = "ratchet-bingo-v1";
  const DAY_MS = 86400000;
  const PASS_MAX = 5;
  const PASS_REGEN_MS = 12 * 60 * 1000;
  const VIP_PASS_MAX = 8;
  const VIP_REGEN_MS = 8 * 60 * 1000;
  const BOOST_MS = 15 * 60 * 1000;
  const PREMIUM_PRICE = 100;
  const EXTRA_SPIN_PRICE = 15;
  const PASS_GEM_PRICE = 8;
  const PASS_COIN_PRICE = 150;
  const PASS_OVERFLOW_COINS = 50;
  const SVG_NS = "http://www.w3.org/2000/svg";
  const JOB_ICONS = {
    "Score": "job-score",
    "Cash": "job-cash",
    "Diamonds": "job-diamonds",
    "Toolbox": "job-toolbox",
    "Getaway van": "job-van",
    "Bike": "job-bike",
    "Cruiser": "job-cruiser",
    "Chopper": "job-chopper",
    "Mask": "job-mask",
    "Shades": "job-shades",
    "Gloves": "job-gloves",
    "Flashlight": "job-flashlight",
    "Map": "job-map",
    "Scanner": "job-scanner",
    "Keys": "job-keys",
    "Charge": "job-charge",
    "Back door": "job-door",
    "Bank": "job-bank",
    "Terminal": "job-terminal",
    "Briefcase": "job-briefcase",
    "Armor": "job-armor",
    "Boat": "job-boat",
    "Palm": "job-palm",
    "Martini": "job-martini",
    "Slots": "job-slots",
    "Cards": "job-cards",
    "Siren": "job-siren",
    "Cap": "job-cap",
    "Crate": "job-crate",
    "Hook": "job-hook",
    "Fuel": "job-fuel",
    "Toast": "job-toast"
  };

  const GRILL_ICONS = {
    "Burger": "grill-burger",
    "Hot dog": "grill-hotdog",
    "Chicken": "grill-chicken",
    "Ribs": "grill-ribs",
    "Steak": "grill-steak",
    "Pizza": "grill-pizza",
    "Taco": "grill-taco",
    "Burrito": "grill-burrito",
    "Fries": "grill-fries",
    "Popcorn": "grill-popcorn",
    "Corn": "grill-corn",
    "Melon": "grill-melon",
    "Lemon": "grill-lemon",
    "Soda": "grill-soda",
    "Beer": "grill-beer",
    "Cheers": "grill-cheers",
    "Ice": "grill-ice",
    "Salad": "grill-salad",
    "Shrimp": "grill-shrimp",
    "Donut": "grill-donut",
    "Cake": "grill-cake",
    "Pie": "grill-pie",
    "Ice cream": "grill-icecream",
    "Coffee": "grill-coffee",
    "Juice": "grill-juice",
    "Pour": "grill-pour",
    "Seasoning": "grill-seasoning",
    "Grill": "grill-fire",
    "Onion": "grill-onion",
    "Avocado": "grill-avocado",
    "Berry": "grill-berry",
    "Pretzel": "grill-pretzel"
  };

  const PARTY_ICONS = {
    "Disco ball": "party-disco",
    "Music": "party-music",
    "Mic": "party-mic",
    "Headphones": "party-headphones",
    "Dance": "party-dance",
    "Moves": "party-moves",
    "Confetti": "party-confetti",
    "Popper": "party-popper",
    "Sparkle": "party-sparkle",
    "Camera": "party-camera",
    "Toast": "party-toast",
    "Bottle": "party-bottle",
    "Candle": "party-candle",
    "Chair": "party-chair",
    "Car": "party-car",
    "Parking": "party-parking",
    "Lights": "party-lights",
    "Speaker": "party-speaker",
    "Party": "party-party",
    "Cards": "party-cards",
    "Dice": "party-dice",
    "Darts": "party-darts",
    "Piñata": "party-pinata",
    "Gift": "party-gift",
    "Slice": "party-slice",
    "Dizzy": "party-dizzy",
    "Moon": "party-moon",
    "Fire": "party-fire",
    "Drink": "party-drink",
    "Cake": "party-cake",
    "Balloon": "party-balloon",
    "Ticket": "party-ticket"
  };

  const SHAPE_ICONS = {
    "Star": { id: "shape-star", tone: "gold" },
    "Glow star": { id: "shape-glow-star", tone: "gold" },
    "Sparkles": { id: "shape-sparkles", tone: "sky" },
    "Heart": { id: "shape-heart", tone: "red" },
    "Green heart": { id: "shape-heart", tone: "green" },
    "Blue heart": { id: "shape-heart", tone: "blue" },
    "Yellow heart": { id: "shape-heart", tone: "yellow" },
    "Purple heart": { id: "shape-heart", tone: "purple" },
    "Orange heart": { id: "shape-heart", tone: "orange" },
    "Black heart": { id: "shape-heart", tone: "black" },
    "White heart": { id: "shape-heart", tone: "white" },
    "Red circle": { id: "shape-circle", tone: "red" },
    "Orange circle": { id: "shape-circle", tone: "orange" },
    "Yellow circle": { id: "shape-circle", tone: "yellow" },
    "Green circle": { id: "shape-circle", tone: "green" },
    "Blue circle": { id: "shape-circle", tone: "blue" },
    "Purple circle": { id: "shape-circle", tone: "purple" },
    "Black circle": { id: "shape-circle", tone: "black" },
    "White circle": { id: "shape-circle", tone: "white" },
    "Red square": { id: "shape-square", tone: "red" },
    "Orange square": { id: "shape-square", tone: "orange" },
    "Yellow square": { id: "shape-square", tone: "yellow" },
    "Green square": { id: "shape-square", tone: "green" },
    "Blue square": { id: "shape-square", tone: "blue" },
    "Purple square": { id: "shape-square", tone: "purple" },
    "Black square": { id: "shape-square", tone: "black" },
    "White square": { id: "shape-square", tone: "white" },
    "Red triangle": { id: "shape-triangle-up", tone: "red" },
    "Down triangle": { id: "shape-triangle-down", tone: "orange" },
    "Orange diamond": { id: "shape-diamond", tone: "orange" },
    "Blue diamond": { id: "shape-diamond", tone: "blue" },
    "Diamond dot": { id: "shape-diamond-dot", tone: "sky" },
    "Sun": { id: "shape-sun", tone: "gold" },
    "Cloud": { id: "shape-cloud", tone: "sky" },
    "Heart suit": { id: "shape-heart", tone: "pink" },
    "Diamond suit": { id: "shape-diamond", tone: "red" },
    "Club": { id: "shape-club", tone: "green" },
    "Spade": { id: "shape-spade", tone: "white" }
  };

  const DECK_ICONS = {
    grill: GRILL_ICONS,
    party: PARTY_ICONS,
    shapes: SHAPE_ICONS,
    function: JOB_ICONS
  };

  const DECK_MARKS = {
    numbers: "deck-count",
    grill: "deck-grill",
    party: "party-disco",
    shapes: "deck-shapes",
    function: "deck-function"
  };

  const LINES = (() => {
    const lines = [];
    for (let row = 0; row < 5; row += 1) {
      lines.push({
        label: `Row ${row + 1}`,
        cells: [0, 1, 2, 3, 4].map((col) => row * 5 + col)
      });
    }
    for (let col = 0; col < 5; col += 1) {
      lines.push({
        label: `Column ${col + 1}`,
        cells: [0, 1, 2, 3, 4].map((row) => row * 5 + col)
      });
    }
    lines.push({ label: "Down diagonal", cells: [0, 6, 12, 18, 24] });
    lines.push({ label: "Up diagonal", cells: [4, 8, 12, 16, 20] });
    return lines;
  })();

  const $ = (id) => document.getElementById(id);

  const els = {
    app: $("app"),
    brandBtn: $("brandBtn"),
    walletBtn: $("walletBtn"),
    coinBalance: $("coinBalance"),
    gemBalance: $("gemBalance"),
    profileChip: $("profileChip"),
    topRing: $("topRing"),
    topAvatar: $("topAvatar"),
    topLevel: $("topLevel"),
    views: Array.from(document.querySelectorAll("[data-view]")),
    tabs: Array.from(document.querySelectorAll(".tab[data-nav]")),
    helpBtn: $("helpBtn"),
    helpBtn2: $("helpBtn2"),
    packs: $("packs"),
    packTagline: $("packTagline"),
    modeButtons: Array.from(document.querySelectorAll(".seg-btn")),
    modeNote: $("modeNote"),
    markedCount: $("markedCount"),
    lineCount: $("lineCount"),
    lineLabel: $("lineLabel"),
    passPill: $("passPill"),
    passCount: $("passCount"),
    passLabel: $("passLabel"),
    stampCount: $("stampCount"),
    luckyBtn: $("luckyBtn"),
    boostBtn: $("boostBtn"),
    boostLabel: $("boostLabel"),
    shareBtn: $("shareBtn"),
    printBtn: $("printBtn"),
    printBtn2: $("printBtn2"),
    newCardBtn: $("newCardBtn"),
    callPanel: $("callPanel"),
    callEyebrow: $("callEyebrow"),
    callTitle: $("callTitle"),
    callCopy: $("callCopy"),
    callBadge: $("callBadge"),
    callTimer: $("callTimer"),
    callTimerFill: $("callTimerFill"),
    callCombo: $("callCombo"),
    callHype: $("callHype"),
    callHypeFill: $("callHypeFill"),
    callHypeValue: $("callHypeValue"),
    callProgress: $("callProgress"),
    callRing: $("callRing"),
    callRingProgress: $("callRingProgress"),
    callToken: $("callToken"),
    callClock: $("callClock"),
    callSeconds: $("callSeconds"),
    callRingLabel: $("callRingLabel"),
    callPips: $("callPips"),
    callTension: $("callTension"),
    callVignette: $("callVignette"),
    wantedStars: $("wantedStars"),
    moment: $("moment"),
    momentKicker: $("momentKicker"),
    momentTitle: $("momentTitle"),
    momentSub: $("momentSub"),
    getaway: $("getaway"),
    getawayKicker: $("getawayKicker"),
    getawayCoins: $("getawayCoins"),
    getawayXp: $("getawayXp"),
    getawaySkip: $("getawaySkip"),
    callStartBtn: $("callStartBtn"),
    callFreeBtn: $("callFreeBtn"),
    callSkipBtn: $("callSkipBtn"),
    callStopBtn: $("callStopBtn"),
    underCard: $("underCard"),
    card: $("card"),
    cardNo: $("cardNo"),
    cardDeck: $("cardDeck"),
    cardMode: $("cardMode"),
    cardWinNote: $("cardWinNote"),
    grid: $("grid"),
    statsRing: $("statsRing"),
    statsAvatar: $("statsAvatar"),
    statsName: $("statsName"),
    statsLevelLine: $("statsLevelLine"),
    statsStreak: $("statsStreak"),
    statsXpFill: $("statsXpFill"),
    statsXpNote: $("statsXpNote"),
    statsXpTotal: $("statsXpTotal"),
    statBingos: $("statBingos"),
    statLines: $("statLines"),
    statMarks: $("statMarks"),
    statCards: $("statCards"),
    statRounds: $("statRounds"),
    statCombo: $("statCombo"),
    weekTotal: $("weekTotal"),
    activityChart: $("activityChart"),
    chartLabels: $("chartLabels"),
    chartEmpty: $("chartEmpty"),
    achCount: $("achCount"),
    achGrid: $("achGrid"),
    settingsAvatar: $("settingsAvatar"),
    nameInput: $("nameInput"),
    avatarPicker: $("avatarPicker"),
    settingsLevelLine: $("settingsLevelLine"),
    settingsXpNote: $("settingsXpNote"),
    settingsXpFill: $("settingsXpFill"),
    soundRow: $("soundRow"),
    soundRowUse: $("soundRow") ? $("soundRow").querySelector("use") : null,
    hapticsRow: $("hapticsRow"),
    motionRow: $("motionRow"),
    installBtn: $("installBtn"),
    installLabel: $("installLabel"),
    installNote: $("installNote"),
    resetBtn: $("resetBtn"),
    shopCoins: $("shopCoins"),
    shopGems: $("shopGems"),
    shopStamps: $("shopStamps"),
    shopPasses: $("shopPasses"),
    shopDot: $("shopDot"),
    passDot: $("passDot"),
    offerTimer: $("offerTimer"),
    buyOfferBtn: $("buyOfferBtn"),
    spinStatus: $("spinStatus"),
    openSpinBtn: $("openSpinBtn"),
    shopDropBtn: $("shopDropBtn"),
    dropStatus: $("dropStatus"),
    skinGrid: $("skinGrid"),
    skinCount: $("skinCount"),
    powerShop: $("powerShop"),
    plusBadge: $("plusBadge"),
    plusStatus: $("plusStatus"),
    plusBtn: $("plusBtn"),
    themeBtns: Array.from(document.querySelectorAll(".theme-btn")),
    seasonTimer: $("seasonTimer"),
    seasonTier: $("seasonTier"),
    seasonXp: $("seasonXp"),
    seasonFill: $("seasonFill"),
    seasonNext: $("seasonNext"),
    seasonPremiumState: $("seasonPremiumState"),
    unlockPassBtn: $("unlockPassBtn"),
    questCount: $("questCount"),
    questList: $("questList"),
    tierCount: $("tierCount"),
    passTrack: $("passTrack"),
    passDialog: $("passDialog"),
    passDialogCount: $("passDialogCount"),
    passTimer: $("passTimer"),
    passGemBtn: $("passGemBtn"),
    passCoinBtn: $("passCoinBtn"),
    passShopBtn: $("passShopBtn"),
    spinDialog: $("spinDialog"),
    wheel: $("wheel"),
    wheelLabels: $("wheelLabels"),
    spinResult: $("spinResult"),
    spinBtn: $("spinBtn"),
    dailyCoins: $("dailyCoins"),
    dailyPasses: $("dailyPasses"),
    dailyXp: $("dailyXp"),
    dailyGems: $("dailyGems"),
    dailyStamps: $("dailyStamps"),
    dailyGemsChip: $("dailyGemsChip"),
    dailyStampsChip: $("dailyStampsChip"),
    dailyTrack: $("dailyTrack"),
    dailyPassNote: $("dailyPassNote"),
    dailyShieldNote: $("dailyShieldNote"),
    bingoCoins: $("bingoCoins"),
    dailyDialog: $("dailyDialog"),
    dailyStreak: $("dailyStreak"),
    claimDailyBtn: $("claimDailyBtn"),
    bingoDialog: $("bingoDialog"),
    bingoKicker: $("bingoKicker"),
    bingoTitle: $("bingoTitle"),
    bingoText: $("bingoText"),
    bingoLines: $("bingoLines"),
    bingoXp: $("bingoXp"),
    bingoKeepBtn: $("bingoKeepBtn"),
    bingoShareBtn: $("bingoShareBtn"),
    bingoNewBtn: $("bingoNewBtn"),
    helpDialog: $("helpDialog"),
    resetDialog: $("resetDialog"),
    confirmResetBtn: $("confirmResetBtn"),
    installDialog: $("installDialog"),
    installSteps: $("installSteps"),
    toasts: $("toasts"),
    confetti: $("confetti"),
    potChip: $("potChip"),
    potCoins: $("potCoins"),
    potMeta: $("potMeta"),
    chestChip: $("chestChip"),
    chestCount: $("chestCount"),
    chestMeta: $("chestMeta"),
    streakFlame: $("streakFlame"),
    streakChip: $("streakChip"),
    firstWinMeta: $("firstWinMeta"),
    chestDialog: $("chestDialog"),
    chestGraphic: $("chestGraphic"),
    chestCopy: $("chestCopy"),
    chestProgress: $("chestProgress"),
    chestReward: $("chestReward"),
    openChestBtn: $("openChestBtn"),
    weeklyList: $("weeklyList"),
    weeklyCount: $("weeklyCount"),
    weeklyNote: $("weeklyNote"),
    masteryBox: $("masteryBox"),
    masteryDeck: $("masteryDeck"),
    masteryLevel: $("masteryLevel"),
    masteryFill: $("masteryFill"),
    masteryNext: $("masteryNext"),
    statGolden: $("statGolden"),
    statChests: $("statChests")
  };

  let installPrompt = null;
  let lineWinsThisSession = 0;
  let saveTimer = 0;
  let wheelAngle = 0;
  let spinBusy = false;
  let lastRenderedView = "play";
  let liveRound = null;
  let momentTimer = 0;
  let getawayTimer = 0;
  let getawayAudio = null;
  let getawayFadeTimer = 0;
  let paydayTimer = 0;
  let shakeTimer = 0;
  let bingoAction = "card";
  let bingoOpenTimer = 0;
  let chestClaimedThisOpen = false;
  const CALL_MS = 9000;
  const CALL_MIN_MS = 6500;
  const CALL_LOW_MS = 2200;
  const GETAWAY_MS = 2350;
  const GETAWAY_QUICK_MS = 900;
  const CALL_RING_LENGTH = 2 * Math.PI * 42;
  const MOMENT_HOLD_PAD_MS = 150;
  const soundBank = {};
  const SFX = {
    tap: "sfx/tap.wav",
    call: "sfx/call.wav",
    tick: "sfx/tick.wav",
    urgent: "sfx/urgent.wav",
    miss: "sfx/miss.wav",
    heartbeat: "sfx/heartbeat.wav",
    combo: "sfx/combo.wav",
    mark: "sfx/mark.wav",
    unmark: "sfx/unmark.wav",
    line: "sfx/line.wav",
    getaway: "sfx/getaway.wav",
    blackout: "sfx/blackout.wav",
    achievement: "sfx/achievement.wav",
    level: "sfx/level.wav",
    daily: "sfx/daily.wav",
    deal: "sfx/deal.wav",
    share: "sfx/share.wav",
    coin: "sfx/coin.wav",
    spin: "sfx/spin.wav"
  };
  const station = Night.radio();
  let audioStarted=false, chromeOwned=false, storePrice="", storeBusy=false, storeRefresh=false;
  const validMode = value => ["classic","blackout","pattern"].includes(value) ? value : "classic";
  let state = null;
  state = loadState() || freshState();

  init();

  /* ------------------------------------------------------------------ init */

  function init() {
    normalizeState();
    applyTheme();
    refreshPasses();
    refreshQuests();
    refreshSeason();
    preloadSounds();
    initCallRing();
    renderPacks();
    renderAvatarChoices();
    renderCard();
    renderStore();
    renderPass();
    syncAll();
    bindEvents();
    bindNight();
    bindResidency();
    bindEncore();
    initCardParallax();
    checkAchievements(false);
    syncAll();
    saveNow();
    registerServiceWorker();
    updateInstallState();
    startClock();
    window.AHGame = {
      get state() { return state; },
      get liveRound() { return liveRound; },
      replaceState(next) {
        state = next;
        normalizeState();
        refreshPasses();
        refreshQuests();
        refreshSeason();
        applyTheme();
        renderCard();
        renderStore();
        renderPass();
        syncAll();
        saveNow();
      },
      addGems, addCoins, addStamps, addPasses, addShields, addXp, addSeasonXp, spendCurrency,
      passMax, vipActive, refreshPasses, createCard, deckById, DECKS, LINES, levelInfo, startCallRound,
      finishCallRound, scheduleNextCall, updateCallPanel, syncXp, updateStats, buzz,
      saveNow, renderStore, renderPass, syncAll, syncPasses, syncPlus, syncWallet, syncDailyUI,
      syncTabDots, syncStoreFinish, pushToast, confetti, playSound, triggerShake, cashBurst,
      openDialog, hideDialog, isRoundLive, formatNum, todayKey, makeNeonIcon,
      station, lineTension, dealNewCard, renderCard, syncAudio,
      wheel: WHEEL, chest: CHEST_REWARDS, regenMs: passRegenMs
    };
    window.dispatchEvent(new Event("ahgameready"));
  }

  function starCount(bits) {
    return [1,2,4].filter(bit => bits & bit).length;
  }

  function tourStars() {
    return DECKS.reduce((sum,d) => sum+starCount(state.tour[d.id].stars),0);
  }

  function badges(bits) {
    return [1,2,4].map(bit => bits & bit ? "★" : "☆").join("");
  }

  function setArtist(host,id){
    if(host.dataset.star===String(id))return;
    host.style.color=Crew.artists[id].color;
    host.innerHTML=Crew.portrait(id);
    host.dataset.star=String(id);
  }

  function syncResidency(){
    const c=state.crew, g=Crew.gig(c), artist=Crew.artists[c.active];
    const here=g.deck===state.deckId;
    document.body.classList.toggle("headliner-rank",Crew.rank(c.xp[c.active]).level>=5);
    $("gigBar").classList.toggle("has-encore",c.stage>c.solved);
    document.body.style.setProperty("--artist",artist.color);
    setArtist($("starArt"),c.active);
    $("starName").textContent=artist.name+" • LV "+Crew.rank(c.xp[c.active]).level+"  ›";
    $("gigTag").textContent=g.venue+"  /  "+["Soundcheck","Main set","Headliner"][g.part];
    $("gigTask").textContent=g.task+(g.part!==2 ? "  ·  "+c.progress+"/"+g.target : "");
    $("gigFill").style.width=c.progress/g.target*100+"%";
    $("gigReward").textContent=here?["75 coins ›","+1 ticket ›","Finale ›"][g.part]:"Go to gig ›";
    $("gigBar").classList.toggle("away",!here);
    station.track(c.track);
    $("radio").lastChild.textContent=" "+Crew.cuts[c.track];
    $("radio").title=Crew.cuts[c.track]+" · Toggle music";
  }

  function studioPage(){
    const c=state.crew, g=Crew.gig(c), artist=Crew.artists[c.active], xp=Crew.rank(c.xp[c.active]);
    $("encoreStart").hidden=c.solved>=c.stage;
    $("encoreStart").textContent="♫  Play the encore  ·  "+(c.stage-c.solved)+" waiting";
    $("vol").textContent="Volume "+g.volume+" • Stop "+(g.stop+1)+" / 5";
    $("route").innerHTML=Crew.venues.map(([id,title],n)=>`<span class="${n===g.stop?'here':n<g.stop?'done':''}" style="background-image:url(${deckById(id).art})" title="${title}"><b>${n<g.stop?'✓':n+1}</b></span>`).join("");
    $("gigName").textContent=g.venue+" · "+deckById(g.deck).name;
    $("story").textContent=g.story;
    const tasks=["Land six calls over any number of runs","Win one Pattern or two games in any mode","Win with "+g.crowdTarget+" crowd points"];
    const prizes=["75 coins","1 ticket + 1 chip","150 coins + 8 gems"+(g.volume===1?" + "+g.record:"")];
    $("listGoals").innerHTML=tasks.map((task,i)=>`<div class="${i===g.part?'current':''}"><b>${i<g.part?'✓':i+1}</b><span>${task}<small>${prizes[i]}</small></span></div>`).join("")+
      '<p>Earn crowd points from manual hits, fast taps and your best combo. Only live runs in this district count.</p>';
    $("book").textContent="Select "+deckById(g.deck).name+"  ›";
    $("roster").innerHTML=Crew.artists.map((a,i)=>`<button type="button" data-artist="${i}" aria-pressed="${i===c.active}" style="--tone:${a.color}">${Crew.portrait(i)}<strong>${a.name}</strong><small>${a.role} · Lv ${Crew.rank(c.xp[i]).level}</small></button>`).join("");
    const next=xp.level+1;
    $("skill").innerHTML=`<div class="rank"><strong>${artist.skill}</strong><span>${xp.into} / ${xp.need} XP</span></div>
      <span class="rail"><i style="width:${xp.into/xp.need*100}%"></i></span>
      <p>${artist.text} ${xp.level<3?'Choose a perk at level 3.':'Switch perks between runs.'}</p>
      <div class="builds">${[artist.upgrade,artist.alt].map((desc,i)=>`<button type="button" data-branch="${i}" ${xp.level<3?'disabled':''} aria-pressed="${xp.level>=3 && c.branch[c.active]===i}">${desc}</button>`).join("")}</div>
      <small>Next level +25 coins and ${next%5===0?'5 gems':'1 gem'}. Earn 2 XP per manual hit, 20 per win and 15 per gig. ${xp.level<5?"Gold stage lights unlock at level 5.":"Gold stage lights unlocked."}</small>`;
    const unlocked=Math.min(Math.floor(c.stage/3),5);
    $("records").innerHTML=Crew.cuts.map((name,i)=>`<button type="button" data-cut="${i}" aria-label="${name}" ${i>unlocked?'disabled':''} aria-pressed="${i===c.track}"><i class="record"></i><small>${i>unlocked?'Stop '+i:name}</small></button>`).join("");
    $("crateInfo").textContent=Crew.cuts[c.track]+" selected. "+(unlocked<5?"Finish each stop to unlock its track.":"All five tracks collected. Replay the circuit for higher crowd goals.");
  }

  function showStudio(lower){
    studioPage();
    openDialog($("studio"),$("studio").querySelector("[data-close]"));
    requestAnimationFrame(()=>{
      const modal=$("studio"),inner=modal.firstElementChild;
      inner.scrollTop=lower ? $("roster").offsetTop-$("studioHeader").offsetHeight-54 : 0;
    });
  }

  function liveGig(){
    const c=state.crew, g=Crew.gig(c), r=liveRound, artist=Crew.artists[c.active];
    setArtist($("sidekick"),c.active);
    const perk=[r.kit.rewinds+(r.kit.rewinds===1?" rewind":" rewinds"),r.kit.guard+(r.kit.guard===1?" save":" saves"),"+"+r.kit.extra/1000+"s"][c.active];
    $("liveSkill").textContent=artist.name+" • "+perk;
    const here=state.deckId===g.deck;
    const tally=Crew.meter(c,state.deckId,state.mode,r);
    const progress=here?Math.min(g.target,tally):Math.max(0,r.hits-r.assists)*2;
    $("liveTask").textContent=here ? [progress+" / 6 calls",g.task,progress+" / "+g.target+" crowd • win"][g.part] : "+"+progress+" crew XP";
    $("liveFill").style.width=(here?progress/g.target:progress/48)*100+"%";
    $("gigLive").classList.toggle("charged",here && progress>=g.target);
  }

  function settleGig(r){
    const receipt=Crew.settle(state.crew,state.deckId,state.mode,r);
    if(!receipt)return;
    const {id,g,cleared,points,gain,old,now,reward,matched}=receipt;
    const award=grantReward(reward);
    const next=Crew.gig(state.crew);
    const label=cleared ? g.part===2&&g.volume===1 ? g.record+" unlocked" : "Gig cleared" :
      !matched ? "Next gig • "+g.venue : g.part===2 ? points+" crowd • "+(r.won?"need "+g.target:"win required") : g.task;
    const box=$("gigRecap");
    box.hidden=false;
    $("encoreWin").hidden=!cleared;
    box.innerHTML=`<span style="color:${Crew.artists[id].color}">${Crew.portrait(id)}</span><span class="cue">
      <small>${Crew.artists[id].name} · ${now.level>old.level?'Level up!':'Lv'} ${now.level} · +${gain} XP</small>
      <strong>${label} ›</strong><span class="rail"><i style="width:${100*now.into/now.need}%"></i></span>
      <span>${cleared||now.level>old.level ? award : "Next • "+next.task}</span></span>`;
    box.classList.toggle("cleared",cleared);
    if(cleared || now.level>old.level)station.fanfare();
  }

  function bindEncore(){
    const dialog=$("encore"), pads=Array.from($("pads").children);
    let sequence=[], timer, position=0, listening=false;
    function light(index){
      pads.forEach((pad,i)=>pad.classList.toggle("sounding",i===index));
      if(index>=0)station.note(index);
    }
    function stop(){
      clearTimeout(timer);
      light(-1);
      listening=false;
    }
    function cue(){
      stop();
      position=0;
      sequence=Crew.riff(state.crew);
      if(!sequence.length)return;
      $("riffNumber").textContent="Encore "+(state.crew.solved+1)+" • "+sequence.length+" beats";
      $("riffHint").textContent="";
      $("riffHelp").hidden=false;
      $("riffReplay").textContent="Replay";
      $("riffReplay").hidden=false;
      listening=true;
      pads.forEach(pad=>pad.disabled=true);
      $("riffStatus").textContent="Watch the pads…";
      let beat=0;
      function next(){
        if(!dialog.open)return;
        if(beat===sequence.length){
          listening=false;
          pads.forEach(pad=>pad.disabled=false);
          $("riffStatus").textContent="Your turn • 0 / "+sequence.length;
          return;
        }
        const i=sequence[beat++];
        $("riffStatus").textContent="Beat "+beat+" • Pad "+(i+1);
        light(i);
        timer=setTimeout(()=>{light(-1);timer=setTimeout(next,175)},455);
      }
      timer=setTimeout(next,530);
    }
    function open(){
      if(isRoundLive() || !Crew.riff(state.crew).length)return;
      openDialog(dialog,$("riffReplay"));
      cue();
    }
    $("encoreStart").onclick=$("encoreWin").onclick=open;
    dialog.addEventListener("close",stop);
    $("riffHelp").onclick=()=>{$("riffHint").textContent=sequence.map(n=>n+1).join("   •   ")};
    $("riffReplay").onclick=cue;
    pads.forEach((pad,i)=>pad.onclick=()=>{
      if(!dialog.open || listening || !sequence.length)return;
      stop();light(i);timer=setTimeout(()=>light(-1),210);
      if(i!==sequence[position]){
        position=0;
        $("riffStatus").textContent="Try again from beat 1";
        return;
      }
      buzz(9);
      $("riffStatus").textContent="Your turn • "+(++position)+" / "+sequence.length;
      if(position!==sequence.length)return;
      const reward=Crew.finishRiff(state.crew,sequence);
      if(!reward)return;
      sequence=[];
      grantReward(reward);
      saveNow();syncResidency();station.fanfare();
      pads.forEach(pad=>pad.disabled=true);
      $("riffStatus").textContent="In sync! +1 Lucky chip  ·  +2 gems";
      $("riffHint").textContent="";
      $("riffHelp").hidden=true;
      $("riffReplay").hidden=!Crew.riff(state.crew).length;
      $("riffReplay").textContent="Next encore";
    });
  }

  function bindResidency(){
    $("headliner").onclick=()=>showStudio(true);
    $("gigBar").onclick=()=>showStudio(false);
    $("gigRecap").onclick=()=>showStudio(false);
    $("studio").onclick=e=>{
      if(e.target.closest("#encoreStart"))return;
      const btn=e.target.closest("button");
      if(!btn || btn.disabled || btn.hasAttribute("data-close"))return;
      const c=state.crew;
      if(btn.id==="book"){
        const g=Crew.gig(c);
        hideDialog($("studio"));
        selectDeck(g.deck);
        setMode(g.part===1?"pattern":"classic");
        window.scrollTo({top:0,behavior:"instant"});
        return;
      }
      if(btn.hasAttribute("data-artist"))c.active=Number(btn.dataset.artist);
      if(btn.hasAttribute("data-branch") && Crew.rank(c.xp[c.active]).level>=3)c.branch[c.active]=Number(btn.dataset.branch);
      if(btn.hasAttribute("data-cut")){
        c.track=Number(btn.dataset.cut);state.settings.music=true;audioStarted=true;syncAudio();
      }
      const choice=["artist","branch","cut"].find(key=>key in btn.dataset);
      saveNow();syncResidency();studioPage();playSound("tap");
      if(choice)$("studio").querySelector(`[data-${choice}="${btn.dataset[choice]}"]`)?.focus({preventScroll:true});
    };
    $("trialEnd").onclick=()=>{
      state.crew.stats.trialReturns++;
      hideDialog(els.bingoDialog);showView("shop");
    };
    $("tryChrome").onclick=()=>{
      if(chromeOwned || !storePrice || state.crew.trialUsed || isRoundLive())return;
      if(!state.passes.count){openPassDialog();return;}
      showView("play");
      startCallRound(true);
    };
    $("playLog").ontoggle=()=>{
      if(!$("playLog").open)return;
      const {stats,firstRun,dayOne,daySeven,solved}=state.crew;
      const returned=(date,played)=>played?"Yes":!firstRun || todayKey()<=addDaysKey(firstRun,date)?"Pending":"No";
      $("logData").innerHTML=Object.entries({starts:"Runs started",finishes:"Finished",won:"Wins",replays:"Immediate replays",quits:"Manual quits",shop:"Shop visits",offers:"Shop visits with price",trials:"Chrome trials",trialReturns:"Trial to shop taps",buyTaps:"Purchase taps",purchases:"Unlocks on purchase return"}).map(([k,v])=>`<div>${v}<b>${stats[k]}</b></div>`).join("")+`
        <div>Encores completed<b>${solved}</b></div>
        <div>First run in 1.2<b>${firstRun || "Pending"}</b></div>
        <div>Played on day 1<b>${returned(1,dayOne)}</b></div>
        <div>Played on day 7<b>${returned(7,daySeven)}</b></div>
        <small>Local totals since 1.2. Returns count a run on the exact calendar day after your first run. No data sent. Resets with progress.</small>`;
    };
    syncResidency();
  }

  function syncTour() {
    syncResidency();
    const deck = deckById(state.deckId);
    document.body.style.setProperty("--venue","url("+deck.art+")");
    const goal = Night.goal(deck.id,state.mode);
    $("street").dataset.room=deck.id;
    const best = state.tour[deck.id][state.mode];
    $("district").textContent = deck.name;
    $("street").style.setProperty("--accent",deck.accent);
    $("trophy").textContent = "★  " + tourStars() + " / 15  ›";
    els.modeNote.textContent = goal.label;
    $("best").textContent = best ? "Best " + formatNum(best) + " pts" :
      state.mode==="pattern" ? "Match the gold tiles" : state.mode==="classic" ? "Row, column or diagonal" : "Don’t miss a call";
    $("mini").innerHTML = Array.from({length:25},(_,i)=>goal.cells.includes(i) ? "<i class=lit></i>" : "<i></i>").join("");
    for (const button of els.packs.children) {
      const bits=state.tour[button.dataset.deck].stars;
      button.querySelector(".stars").textContent=badges(bits);
      button.setAttribute("aria-label",deckById(button.dataset.deck).name + ", " + starCount(bits) + " of 3 stars");
    }
    $("aurora").hidden=tourStars()<15;
    $("aurora").textContent=state.finish==="aurora" ? "Remove Aurora" : "Wear Aurora";
    document.body.dataset.finish = isRoundLive() && liveRound.trial ? "chrome" : state.finish==="chrome" ? (chromeOwned ? "chrome" : "") :
      state.finish==="aurora" && tourStars()===15 ? "aurora" : "";
  }

  function syncStage() {
    const live=isRoundLive();
    const free=!live && state.settings.playMode==="free";
    document.body.classList.toggle("manual",free);
    els.luckyBtn.disabled=free || (live && !state.wallet.stamps);
    $("lobbyBtn").hidden=!free;
    if (!live) {
      els.callStartBtn.textContent = !state.passes.count ? "Get a ticket" :
        liveRound?.finished ? "Run it back  ·  1 ticket" : "Play now  ·  1 ticket";
      return;
    }
    liveGig();
    const {label,cells}=Night.goal(state.deckId,state.mode);
    const remaining=cells.filter(i=>!state.card.marked.includes(i)).length;
    const guide=liveRound.tutorial && liveRound.hits<2;
    $("target").textContent=guide ? "Tap the glowing tile" : state.mode==="classic" ? label : label+" · "+remaining+" left";
    const target=liveRound.calls[liveRound.callIndex];
    const hint=guide || liveRound.revealed;
    els.grid.querySelector(".hint")?.classList.remove("hint");
    if(hint && !liveRound.locked) els.grid.children[target]?.classList.add("hint");
    const focus=$("focus"), maxCharge=liveRound.kit.threshold;
    focus.disabled=liveRound.charge<maxCharge || liveRound.locked || liveRound.paused;
    focus.firstElementChild.style.width=liveRound.charge/maxCharge*100+"%";
    focus.lastElementChild.textContent=liveRound.charge===maxCharge ? "✦ Spotlight · Reveal +2s" : "✦ Spotlight   "+liveRound.charge+" / "+maxCharge;
    station.combo(liveRound.combo);
  }

  function matchFeedback(button) {
    liveRound.charge=Math.min(liveRound.kit.threshold,liveRound.charge+1);
    station.hit(liveRound.combo);
    if(!button || motionReduced()) return;
    const box=button.getBoundingClientRect();
    for(let i=0;i<10;i++) {
      const spark=document.createElement("i");
      spark.className="hit-spark";
      spark.style.left=(box.left+box.width/2)+"px";
      spark.style.top=(box.top+box.height/2)+"px";
      document.body.appendChild(spark);
      const ray="rotate("+(36*i)+"deg)";
      const a=spark.animate([{transform:ray+" translateX(8px)"},{transform:ray+" translateX("+(38+Math.random()*35)+"px) scale(.2)",opacity:0}],{duration:380,easing:"ease-out"});
      a.onfinish=()=>spark.remove();
    }
  }

  function syncAudio() {
    const on=state.settings.music;
    $("musicRow").setAttribute("aria-checked",String(on));
    for(const id of ["radio","liveMusic"]) $(id).setAttribute("aria-pressed",String(on));
    station.set(audioStarted && on && !document.hidden && !liveRound?.paused);
  }

  function syncStoreFinish(note="") {
    const bridge=window.webkit?.messageHandlers?.afterHours;
    $("chromeBox").hidden=!bridge || (!chromeOwned && !storePrice && !note);
    $("chromeBuy").hidden=!chromeOwned && !storePrice;
    $("tryChrome").hidden=chromeOwned || !storePrice || state.crew.trialUsed;
    $("chromeBuy").textContent=chromeOwned ? (state.finish==="chrome" ? "Remove chrome" : "Wear chrome") : "Unlock · "+storePrice;
    $("storeNote").textContent=note;
    syncTour();
  }

  async function storeAction(action) {
    const bridge=window.webkit?.messageHandlers?.afterHours;
    if (!bridge || storeBusy) return;
    if(action==="buy"){state.crew.stats.buyTaps++;saveNow();}
    storeBusy=true;
    $("chromeBuy").disabled=$("restore").disabled=true;
    try {
      const result=await bridge.postMessage(action);
      if (typeof result.owned==="boolean") chromeOwned=result.owned;
      storePrice=result.price || "";
      if (chromeOwned && action==="buy") { state.crew.stats.purchases++; state.finish="chrome"; saveNow(); }
      syncStoreFinish(result.message || "");
    } catch {
      syncStoreFinish("Store unavailable. Try again later.");
    } finally {
      storeBusy=false;
      $("chromeBuy").disabled=$("restore").disabled=false;
      if (storeRefresh) { storeRefresh=false; storeAction("check"); }
    }
  }

  function bindNight() {
    document.addEventListener("pointerdown",()=>{audioStarted=true;syncAudio();},{once:true});
    for (const id of ["radio","musicRow","liveMusic"]) $(id).onclick=()=>{
      audioStarted=true;
      state.settings.music=!state.settings.music;
      syncAudio(); saveNow();
    };
    const marquee=document.querySelector(".marquee");
    marquee.addEventListener("pointerdown",event=>{
      if(event.target.closest("button") || motionReduced()) return;
      station.hit(1+Math.floor(Math.random()*5));
      const bounds=marquee.getBoundingClientRect();
      const direction=event.clientX < bounds.left+bounds.width/2 ? 1 : -1;
      marquee.querySelectorAll(".orb").forEach((ball,i)=>{
        const offset=direction * [22,38,14][i];
        ball.animate([
          {translate:"0 0",rotate:"0deg"},
          {translate:offset+"px -24px",rotate:offset*3+"deg",offset:.32},
          {translate:"0 5px",rotate:"-6deg",offset:.72},
          {translate:"0 0",rotate:"0deg"}
        ],{duration:650,delay:i*50,easing:"ease-out"});
      });
    });
    window.addEventListener("gameBackground",()=>{pauseCallRound();station.set(false);saveNow();});
    window.addEventListener("gameForeground",handleVisibilityChange);
    $("trophy").onclick=()=>{
      $("tourList").innerHTML=DECKS.map(d=>'<div><img alt="" src="'+d.art+'"><strong>'+d.name+'</strong><b>'+badges(state.tour[d.id].stars)+'</b></div>').join("");
      openDialog($("tourDialog"));
    };
    $("aurora").onclick=()=>{
      if(tourStars()===15) {state.finish=state.finish==="aurora" ? "" : "aurora"; saveNow();syncStoreFinish();}
    };
    $("chromeBuy").onclick=()=>{
      if (!chromeOwned) return storeAction("buy");
      state.finish=state.finish==="chrome" ? "" : "chrome";
      saveNow();syncStoreFinish();
    };
    $("restore").onclick=()=>storeAction("restore");
    window.addEventListener("entitlementsChanged",()=>{
      if(storeBusy) storeRefresh=true;
      else storeAction("check");
    });
    $("lobbyBtn").onclick=()=>{state.settings.playMode="call";saveNow();updateCallPanel();window.scrollTo(0,0);};
    $("focus").onclick=()=>{
      if (!isRoundLive() || liveRound.paused || liveRound.locked || liveRound.charge<liveRound.kit.threshold) return;
      liveRound.charge=0; liveRound.revealed=true;
      liveRound.deadline+=2000; liveRound.windowMs+=2000;
      playSound("spin"); buzz(12); updateCallPanel();
    };
    const pause=()=>{
      if(!isRoundLive() || liveRound.cutShort) return;
      pauseCallRound();syncAudio();openDialog($("pauseDialog"),$("resume"));
    };
    $("pauseGame").onclick=els.callStopBtn.onclick=pause;
    $("quit").onclick=()=>{hideDialog($("pauseDialog"));stopCallRound();syncAudio();};
    $("resume").onclick=()=>{hideDialog($("pauseDialog"));resumeCallRound();syncAudio();};
    if(location.hostname==="appassets.androidplatform.net"){
      els.installBtn.hidden=els.printBtn.hidden=els.printBtn2.hidden=true;
    }
    syncAudio();syncStoreFinish();storeAction("check");
  }

  /* ------------------------------------------------------------- state I/O */

  function freshState() {
    const deck = DECKS.find((item) => item.id === "function") || DECKS[0];
    const card = createCard(deck.id, "classic");
    return {
      v: 3,
      profile: { name: "Night Runner", avatar: AVATARS[0], xp: 0 },
      crew: Crew.load(), tour: Night.loadTour(), finish:"",
      iap: normalizeIap(),
      heist: normalizeHeist(),
      settings: { music:true, sound: true, haptics: true, reduceMotion: false, theme: "dark", playMode: "call" },
      wallet: { coins: 300, gems: 25, stamps: 2, shields: 0 },
      passes: { count: PASS_MAX, nextAt: 0 },
      boosts: { xpUntil: 0 },
      season: { xp: 0, premium: false, freeClaimed: [], premiumClaimed: [], endsAt: Date.now() + 30 * DAY_MS },
      quests: { date: todayKey(), marks: 0, bingos: 0, power: 0, claimed: [] },
      store: { spinDate: null, spins: 0, bonusSpins: 0, offerDate: null, plusUntil: 0 },
      skins: { owned: ["classic"], equipped: "classic" },
      stats: {
        cards: 1,
        marks: 0,
        bingos: 0,
        lines: 0,
        blackouts: 0,
        bestLines: 0,
        shared: 0,
        rounds: 0,
        roundsWon: 0,
        roundStreak: 0,
        bestRoundStreak: 0,
        bestCombo: 0,
        callsHit: 0,
        dailyStreak: 0,
        lastDailyClaim: null,
        decksPlayed: [deck.id],
        history: {},
        nightOwl: false,
        earlyBird: false
      },
      achievements: {},
      flags: { onboarded: false },
      loop: {
        pot: LOOP.potStart,
        chestProgress: 0,
        chestsOpened: 0,
        goldenHits: 0,
        potWins: 0,
        masteryPoints: 0,
        firstWinDate: null,
        comebackDate: null
      },
      weekly: { key: weekKey(), rounds: 0, golden: 0, chests: 0, claimed: [] },
      mastery: Object.fromEntries(DECKS.map((item) => [item.id, { points: 0, claimed: [] }])),
      deckId: deck.id,
      mode: "classic",
      card
    };
  }

  function normalizeIap(raw) {
    const open = raw && typeof raw === "object" ? raw : {};
    const ledger = Array.isArray(open.ledger) ? open.ledger.filter((id) => typeof id === "string" && /^[0-9A-Za-z._-]{1,64}$/.test(id)).slice(-300) : [];
    const count = (value) => Number.isSafeInteger(value) && value >= 0 ? Math.min(1e6, value) : 0;
    return {
      ledger,
      vipUntil: Number.isFinite(Number(open.vipUntil)) ? Math.max(0, Number(open.vipUntil)) : 0,
      vipGemDay: typeof open.vipGemDay === "string" ? open.vipGemDay : "",
      starter: open.starter === true,
      starterSeen: open.starterSeen === true,
      notifyAsked: open.notifyAsked === true,
      notify: open.notify !== false,
      bought: count(open.bought)
    };
  }

  function normalizeHeist(raw) {
    const open = raw && typeof raw === "object" ? raw : {};
    const tIn = open.turf && typeof open.turf === "object" ? open.turf : {};
    const turf = {};
    DECKS.forEach((d) => {
      const lv = Number(tIn[d.id]);
      turf[d.id] = Number.isInteger(lv) && lv >= 0 ? Math.min(5, lv) : 0;
    });
    const vaultAt = Number.isFinite(Number(open.vaultAt)) && Number(open.vaultAt) > 0 ? Number(open.vaultAt) : Date.now();
    const bossesDefeated = Array.isArray(open.bossesDefeated)
      ? open.bossesDefeated.filter((id) => DECKS.some((d) => d.id === id))
      : [];
    const mIn = open.missions && typeof open.missions === "object" ? open.missions : {};
    const mItem = (k) => {
      const x = mIn[k] && typeof mIn[k] === "object" ? mIn[k] : {};
      return {
        tier: Math.max(0, Math.min(2, Math.round(Number(x.tier) || 0))),
        val: Math.max(0, Math.round(Number(x.val) || 0)),
        done: x.done === true
      };
    };
    const dIn = open.daily && typeof open.daily === "object" ? open.daily : {};
    const daily = {
      date: typeof dIn.date === "string" ? dIn.date : "",
      bestScore: Math.max(0, Math.round(Number(dIn.bestScore) || 0)),
      bestRank: Math.max(0, Math.round(Number(dIn.bestRank) || 0)),
      runs: Math.max(0, Math.round(Number(dIn.runs) || 0))
    };
    const tracks = Array.isArray(open.tracks)
      ? [...new Set([0, ...open.tracks.map(Number).filter((n) => Number.isInteger(n) && n >= 0 && n < 8)])]
      : [0];
    const anteVal = [0, 100, 250, 500].includes(Number(open.ante)) ? Number(open.ante) : 0;
    const storyClaimed = Array.isArray(open.storyClaimed)
      ? open.storyClaimed.filter((id) => DECKS.some((d) => d.id === id))
      : [];
    const dialTokens = Number.isInteger(Number(open.dialTokens)) && Number(open.dialTokens) >= 0
      ? Math.min(20, Number(open.dialTokens)) : 1;
    return {
      turf,
      vaultAt,
      boards: open.boards === 2 ? 2 : 1,
      tileStyle: open.tileStyle === "icon" ? "icon" : "number",
      ante: anteVal,
      safeGems: Math.max(0, Math.min(120, Math.round(Number(open.safeGems) || 0))),
      dropAt: Number.isFinite(Number(open.dropAt)) ? Math.max(0, Number(open.dropAt)) : 0,
      tracks,
      activeTrack: Number.isInteger(Number(open.activeTrack)) && Number(open.activeTrack) >= 0 && Number(open.activeTrack) < 8 ? Number(open.activeTrack) : 0,
      storyClaimed,
      dialTokens,
      firstPlaces: Math.max(0, Math.round(Number(open.firstPlaces) || 0)),
      slams: Math.max(0, Math.round(Number(open.slams) || 0)),
      chains: Math.max(0, Math.round(Number(open.chains) || 0)),
      bossesDefeated,
      daily,
      missions: {
        streak: mItem("streak"),
        podium: mItem("podium"),
        bosses: mItem("bosses")
      }
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const data = JSON.parse(raw);
        if (data && data.v === 3) {
          return data;
        }
      }
      const legacy = localStorage.getItem(LEGACY_KEY);
      if (!legacy) {
        return null;
      }
      const old = JSON.parse(legacy);
      if (!old || old.v !== 2) {
        return null;
      }
      old.v = 3;
      return old;
    } catch (error) {
      return null;
    }
  }

  function normalizeState() {
    const base = freshState();
    if (!state || typeof state !== "object") {
      state = base;
      return;
    }

    const profile = state.profile && typeof state.profile === "object" ? state.profile : {};
    const settings = state.settings && typeof state.settings === "object" ? state.settings : {};
    const stats = state.stats && typeof state.stats === "object" ? state.stats : {};
    const flags = state.flags && typeof state.flags === "object" ? state.flags : {};
    const achievementsOpen = state.achievements && typeof state.achievements === "object" ? state.achievements : {};
    const walletOpen = state.wallet && typeof state.wallet === "object" ? state.wallet : {};
    const passesOpen = state.passes && typeof state.passes === "object" ? state.passes : {};
    const boostOpen = state.boosts && typeof state.boosts === "object" ? state.boosts : {};
    const seasonOpen = state.season && typeof state.season === "object" ? state.season : {};
    const questsOpen = state.quests && typeof state.quests === "object" ? state.quests : {};
    const storeOpen = state.store && typeof state.store === "object" ? state.store : {};
    const skinsOpen = state.skins && typeof state.skins === "object" ? state.skins : {};
    const loopOpen = state.loop && typeof state.loop === "object" ? state.loop : {};
    const weeklyOpen = state.weekly && typeof state.weekly === "object" ? state.weekly : {};
    const masteryOpen = state.mastery && typeof state.mastery === "object" ? state.mastery : {};

    const name = typeof profile.name === "string" && profile.name.trim() ? profile.name.trim().slice(0, 18) : base.profile.name;
    const avatar = AVATARS.includes(profile.avatar) ? profile.avatar : base.profile.avatar;
    const xp = Number.isFinite(Number(profile.xp)) ? Math.max(0, Math.round(Number(profile.xp))) : 0;

    const safeNumber = (value, fallback = 0) => {
      const number = Number(value);
      return Number.isFinite(number) && number >= 0 ? Math.round(number) : fallback;
    };

    const decksPlayed = Array.isArray(stats.decksPlayed)
      ? [...new Set(stats.decksPlayed.filter((id) => DECKS.some((deck) => deck.id === id)))]
      : [];

    const history = {};
    if (stats.history && typeof stats.history === "object") {
      Object.entries(stats.history).forEach(([key, value]) => {
        if (/^\d{4}-\d{2}-\d{2}$/.test(key)) {
          const count = safeNumber(value, 0);
          if (count > 0) {
            history[key] = count;
          }
        }
      });
    }

    const cleanAchievements = {};
    ACHIEVEMENTS.forEach((achievement) => {
      if (achievementsOpen[achievement.id]) {
        cleanAchievements[achievement.id] = String(achievementsOpen[achievement.id]);
      }
    });

    const mastery = {};
    DECKS.forEach((deck) => {
      const raw = masteryOpen[deck.id] && typeof masteryOpen[deck.id] === "object" ? masteryOpen[deck.id] : {};
      const points = Number.isFinite(Number(raw.points)) ? Math.max(0, Math.round(Number(raw.points))) : 0;
      const claimed = Array.isArray(raw.claimed)
        ? [...new Set(raw.claimed.map(Number).filter((value) => MASTERY_REWARDS.some((reward) => reward.points === value)))]
        : [];
      mastery[deck.id] = { points, claimed };
    });
    const masteryPoints = Object.values(mastery).reduce((total, item) => total + item.points, 0);
    const safeDate = (value) => (typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) ? value : null);
    const loop = {
      pot: Math.min(LOOP.potMax, safeNumber(loopOpen.pot, LOOP.potStart)),
      chestProgress: Math.min(3, safeNumber(loopOpen.chestProgress, 0)),
      chestsOpened: safeNumber(loopOpen.chestsOpened, 0),
      goldenHits: safeNumber(loopOpen.goldenHits, 0),
      potWins: safeNumber(loopOpen.potWins, 0),
      masteryPoints,
      firstWinDate: safeDate(loopOpen.firstWinDate),
      comebackDate: safeDate(loopOpen.comebackDate)
    };

    const loadedCard = state.card;

    state = {
      v: 3,
      profile: { name, avatar, xp },
      crew: Crew.load(state.crew), tour: Night.loadTour(state.tour),
      iap: normalizeIap(state.iap),
      heist: normalizeHeist(state.heist),
      finish: ["chrome","aurora"].includes(state.finish) ? state.finish : "",
      settings: {
        music: settings.music!==false,
        sound: settings.sound !== false,
        haptics: settings.haptics !== false,
        reduceMotion: settings.reduceMotion === true,
        theme: settings.theme === "light" ? "light" : "dark",
        playMode: settings.playMode === "free" ? "free" : "call"
      },
      wallet: {
        coins: safeNumber(walletOpen.coins, base.wallet.coins),
        gems: safeNumber(walletOpen.gems, base.wallet.gems),
        stamps: safeNumber(walletOpen.stamps, base.wallet.stamps),
        shields: safeNumber(walletOpen.shields, base.wallet.shields)
      },
      passes: {
        count: Math.min(VIP_PASS_MAX, safeNumber(passesOpen.count, PASS_MAX)),
        nextAt: Number.isFinite(Number(passesOpen.nextAt)) ? Math.max(0, Number(passesOpen.nextAt)) : 0
      },
      boosts: {
        xpUntil: Number.isFinite(Number(boostOpen.xpUntil)) ? Math.max(0, Number(boostOpen.xpUntil)) : 0
      },
      season: normalizeSeason(seasonOpen, base.season),
      quests: normalizeQuests(questsOpen, base.quests),
      store: {
        spinDate: typeof storeOpen.spinDate === "string" ? storeOpen.spinDate : null,
        spins: safeNumber(storeOpen.spins, 0),
        bonusSpins: safeNumber(storeOpen.bonusSpins, 0),
        offerDate: typeof storeOpen.offerDate === "string" ? storeOpen.offerDate : null,
        plusUntil: Number.isFinite(Number(storeOpen.plusUntil)) ? Math.max(0, Number(storeOpen.plusUntil)) : 0
      },
      skins: normalizeSkins(skinsOpen, base.skins),
      stats: {
        cards: Math.max(1, safeNumber(stats.cards, 1)),
        marks: safeNumber(stats.marks),
        bingos: safeNumber(stats.bingos),
        lines: safeNumber(stats.lines),
        blackouts: safeNumber(stats.blackouts),
        bestLines: safeNumber(stats.bestLines),
        shared: safeNumber(stats.shared),
        rounds: safeNumber(stats.rounds),
        roundsWon: safeNumber(stats.roundsWon),
        roundStreak: safeNumber(stats.roundStreak),
        bestRoundStreak: safeNumber(stats.bestRoundStreak),
        bestCombo: safeNumber(stats.bestCombo),
        callsHit: safeNumber(stats.callsHit),
        dailyStreak: safeNumber(stats.dailyStreak),
        lastDailyClaim: typeof stats.lastDailyClaim === "string" ? stats.lastDailyClaim : null,
        decksPlayed,
        history,
        nightOwl: stats.nightOwl === true,
        earlyBird: stats.earlyBird === true
      },
      achievements: cleanAchievements,
      flags: { onboarded: flags.onboarded === true },
      loop,
      weekly: normalizeWeekly(weeklyOpen),
      mastery,
      deckId: DECKS.some((deck) => deck.id === state.deckId) ? state.deckId : DECKS[0].id,
      mode: validMode(state.mode),
      card: null
    };

    const savedCard = validateCard(loadedCard);
    state.card = savedCard || createCard(state.deckId, state.mode);

    if (state.card.deckId && DECKS.some((deck) => deck.id === state.card.deckId)) {
      state.deckId = state.card.deckId;
    }
    state.mode = state.card.mode;
    if (!state.stats.decksPlayed.includes(state.deckId)) {
      state.stats.decksPlayed.push(state.deckId);
    }

    pruneHistory();
  }

  function normalizeSeason(raw, base) {
    const endsAt = Number(raw.endsAt);
    if (!Number.isFinite(endsAt) || endsAt <= Date.now()) {
      return { ...base, endsAt: Date.now() + 30 * DAY_MS };
    }
    const tierNumbers = PASS_TIERS.map((tier) => tier.tier);
    const clean = (value) => Array.isArray(value)
      ? [...new Set(value.map(Number).filter((tier) => tierNumbers.includes(tier)))]
      : [];
    return {
      xp: Number.isFinite(Number(raw.xp)) ? Math.max(0, Math.round(Number(raw.xp))) : 0,
      premium: raw.premium === true,
      freeClaimed: clean(raw.freeClaimed),
      premiumClaimed: clean(raw.premiumClaimed),
      endsAt
    };
  }

  function normalizeQuests(raw, base) {
    if (raw.date !== todayKey()) {
      return { ...base, date: todayKey() };
    }
    const questIds = QUESTS.map((quest) => quest.id);
    return {
      date: raw.date,
      marks: Math.max(0, Math.round(Number(raw.marks) || 0)),
      bingos: Math.max(0, Math.round(Number(raw.bingos) || 0)),
      power: Math.max(0, Math.round(Number(raw.power) || 0)),
      claimed: Array.isArray(raw.claimed) ? [...new Set(raw.claimed.filter((id) => questIds.includes(id)))] : []
    };
  }

  function normalizeSkins(raw, base) {
    const validIds = SKINS.map((skin) => skin.id);
    const owned = Array.isArray(raw.owned)
      ? [...new Set(raw.owned.filter((id) => validIds.includes(id)))]
      : [];
    if (!owned.includes("classic")) {
      owned.unshift("classic");
    }
    return {
      owned,
      equipped: owned.includes(raw.equipped) ? raw.equipped : base.equipped
    };
  }

  function normalizeWeekly(raw) {
    const key = weekKey();
    if (!raw || raw.key !== key) {
      return { key, rounds: 0, golden: 0, chests: 0, claimed: [] };
    }
    const ids = WEEKLY_MISSIONS.map((mission) => mission.id);
    const valid = (value) => (Number.isFinite(Number(value)) ? Math.max(0, Math.round(Number(value))) : 0);
    return {
      key,
      rounds: valid(raw.rounds),
      golden: valid(raw.golden),
      chests: valid(raw.chests),
      claimed: Array.isArray(raw.claimed) ? [...new Set(raw.claimed.filter((id) => ids.includes(id)))] : []
    };
  }

  function refreshWeeklies() {
    if (!state.weekly || state.weekly.key !== weekKey()) {
      state.weekly = normalizeWeekly(null);
      saveSoon();
    }
  }

  function weeklyProgress(mission) {
    refreshWeeklies();
    return Math.min(mission.target, Math.max(0, state.weekly[mission.metric] || 0));
  }

  function weeklyRewardText(mission) {
    const parts = [];
    if (mission.coins) parts.push(`🪙 ${formatNum(mission.coins)}`);
    if (mission.gems) parts.push(`💎 ${mission.gems}`);
    if (mission.stamps) parts.push(`✨ ${mission.stamps}`);
    if (mission.passes) {
      const pass = passRewardInfo(mission.passes);
      if (pass.granted) parts.push(`🎟️ ${pass.granted}`);
      if (pass.overflow) parts.push(`🪙 ${formatNum(pass.coins)} (tickets full)`);
    }
    return parts.join(" · ");
  }

  function recordWeekly(metric, amount = 1) {
    refreshWeeklies();
    const mission = WEEKLY_MISSIONS.find((item) => item.metric === metric);
    if (!mission || state.weekly.claimed.includes(mission.id)) {
      return;
    }
    const before = state.weekly[metric] || 0;
    state.weekly[metric] = before + amount;
    if (before < mission.target && state.weekly[metric] >= mission.target) {
      pushToast({ icon: "🗓️", title: "Job ready", text: mission.title });
      playSound("achievement");
    }
    saveSoon();
    syncTabDots();
    if (lastRenderedView === "pass") renderWeeklies();
  }

  function renderWeeklies() {
    refreshWeeklies();
    if (!els.weeklyList) {
      return;
    }
    let claimed = 0;
    els.weeklyList.innerHTML = WEEKLY_MISSIONS.map((mission) => {
      const progress = weeklyProgress(mission);
      const done = state.weekly.claimed.includes(mission.id);
      const ready = progress >= mission.target && !done;
      if (done) claimed += 1;
      return `
        <article class="quest quest--weekly${done ? " is-claimed" : ""}">
          <span class="quest__icon" aria-hidden="true">${mission.icon}</span>
          <div class="quest__body">
            <p class="quest__title">${mission.title}<span>${progress}/${mission.target}</span></p>
            <p class="quest__sub">${mission.sub} · ${weeklyRewardText(mission)}</p>
            <div class="quest__bar"><span style="width:${Math.min(100, (progress / mission.target) * 100)}%"></span></div>
          </div>
          <button class="btn ${ready ? "btn--lime" : "btn--ghost btn--dark"}" type="button" data-weekly="${mission.id}" ${ready ? "" : "disabled"}>${done ? "Done" : ready ? "Claim" : "In progress"}</button>
        </article>
      `;
    }).join("");
    if (els.weeklyCount) els.weeklyCount.textContent = `${claimed} / ${WEEKLY_MISSIONS.length}`;
    if (els.weeklyNote) els.weeklyNote.textContent = `Resets Monday · ${WEEKLY_MISSIONS.length} jobs. ${WEEKLY_MISSIONS.length} paydays.`;
  }

  function claimWeekly(id) {
    const mission = WEEKLY_MISSIONS.find((item) => item.id === id);
    if (!mission || state.weekly.claimed.includes(id) || weeklyProgress(mission) < mission.target) {
      return;
    }
    const label = grantReward({ coins: mission.coins, gems: mission.gems, stamps: mission.stamps, passes: mission.passes });
    state.weekly.claimed.push(id);
    addSeasonXp(mission.seasonXp || 15);
    saveNow();
    renderWeeklies();
    renderPass();
    syncWallet();
    syncLoopHud();
    checkAchievements(true);
    playSound("coin");
    confetti(32);
    pushToast({ icon: "🗓️", title: "Job paid", text: label });
  }

  function masteryFor(deckId) {
    if (!state.mastery[deckId]) {
      state.mastery[deckId] = { points: 0, claimed: [] };
    }
    return state.mastery[deckId];
  }

  function recordMastery(deckId, amount = 1) {
    const deck = deckById(deckId) || DECKS[0];
    const item = masteryFor(deck.id);
    item.points += amount;
    state.loop.masteryPoints = Object.values(state.mastery).reduce((total, deckItem) => total + deckItem.points, 0);
    const newlyClaimed = MASTERY_REWARDS.filter((reward) => item.points >= reward.points && !item.claimed.includes(reward.points));
    newlyClaimed.forEach((reward) => {
      item.claimed.push(reward.points);
      const label = grantReward(reward);
      pushToast({ icon: "🏆", title: `${deck.name} turf locked`, text: `${reward.label} · ${label}` });
      playSound("level");
      confetti(24);
    });
    saveSoon();
    syncMastery();
    checkAchievements(true);
  }

  function syncMastery() {
    if (!state || !state.mastery) {
      return;
    }
    Array.from(els.packs.querySelectorAll("[data-mastery]")).forEach((badge) => {
      const deckId = badge.dataset.mastery;
      const item = state.mastery[deckId] || { points: 0 };
      badge.textContent = item.points > 0 ? `★${item.points}` : "";
      badge.hidden = item.points <= 0;
    });
    const deck = deckById(state.deckId) || DECKS[0];
    const item = masteryFor(deck.id);
    const next = MASTERY_REWARDS.find((reward) => !item.claimed.includes(reward.points));
    const previous = item.claimed.length ? item.claimed[item.claimed.length - 1] : 0;
    if (els.masteryDeck) els.masteryDeck.textContent = `${deck.name} turf`;
    if (els.masteryLevel) els.masteryLevel.textContent = `${item.points} pts`;
    if (els.masteryFill) {
      const ratio = next
        ? Math.min(1, Math.max(0, (item.points - previous) / Math.max(1, next.points - previous)))
        : 1;
      els.masteryFill.style.width = `${(ratio * 100).toFixed(1)}%`;
    }
    if (els.masteryNext) {
      els.masteryNext.textContent = next
        ? `${next.label} · ${next.points - item.points} more`
        : "Maxed out. The city knows your name.";
    }
  }

  function syncLoopHud() {
    if (!state || !state.loop) {
      return;
    }
    const wins = state.stats.roundsWon || 0;
    const mod = wins % LOOP.potEvery;
    const nextDrop = mod === 0 ? LOOP.potEvery : LOOP.potEvery - mod;
    if (els.potCoins) els.potCoins.textContent = formatNum(state.loop.pot);
    if (els.potMeta) {
      els.potMeta.textContent = nextDrop === 1 ? "Next win takes it" : `${nextDrop} wins to drop`;
    }
    if (els.potChip) {
      els.potChip.classList.toggle("is-ready", nextDrop === 1);
      els.potChip.setAttribute("aria-label", `The score: ${formatNum(state.loop.pot)} coins. ${nextDrop} wins until the next drop.`);
    }
    const chest = state.loop.chestProgress;
    const chestReady = chest >= 3;
    if (els.chestCount) els.chestCount.textContent = chestReady ? "READY" : `${chest} / 3`;
    if (els.chestMeta) els.chestMeta.textContent = chestReady ? "Open now" : `${3 - chest} more`;
    if (els.chestChip) {
      els.chestChip.classList.toggle("is-ready", chestReady);
      els.chestChip.setAttribute("aria-label", chestReady ? "Getaway stash ready to crack" : `Getaway stash: ${chest} of 3`);
    }
    const dailyDoneToday = state.stats.lastDailyClaim === todayKey();
    const streakValue = dailyDoneToday ? Math.max(1, state.stats.dailyStreak || 1) : projectedStreak();
    if (els.streakFlame) {
      els.streakFlame.textContent = `${streakValue} day${streakValue === 1 ? "" : "s"}`;
    }
    if (els.streakChip) {
      els.streakChip.classList.toggle("is-ready", !dailyDoneToday);
      els.streakChip.setAttribute("aria-label", `Rep streak: ${streakValue} day${streakValue === 1 ? "" : "s"}. ${dailyDoneToday ? "Cut taken today." : "Nightly cut ready."}`);
    }
    if (els.firstWinMeta) {
      els.firstWinMeta.textContent = state.loop.firstWinDate === todayKey()
        ? "First score banked"
        : `+${LOOP.firstWinCoins} first score`;
    }
  }

  function growPot(amount) {
    state.loop.pot = Math.min(LOOP.potMax, Math.max(0, state.loop.pot + Math.round(Number(amount) || 0)));
    syncLoopHud();
    saveSoon();
  }

  function awardPot() {
    const amount = Math.round(state.loop.pot);
    if (amount <= 0) {
      return 0;
    }
    addCoins(amount);
    state.loop.potWins += 1;
    state.loop.pot = LOOP.potReset;
    syncLoopHud();
    saveNow();
    confetti(56);
    playSound("level");
    pushToast({ icon: "💰", title: "The score is yours", text: `+${formatNum(amount)} coins · score reset to ${formatNum(LOOP.potReset)}` });
    cashBurst(28);
    triggerShake("hard");
    return amount;
  }

  function showPotRules() {
    const wins = state.stats.roundsWon || 0;
    const mod = wins % LOOP.potEvery;
    const nextDrop = mod === 0 ? LOOP.potEvery : LOOP.potEvery - mod;
    pushToast({
      icon: "💰",
      title: `The score: ${formatNum(state.loop.pot)} coins`,
      text: `Win ${nextDrop} more or clear Lockdown to collect the score.`
    });
    playSound("tap");
  }

  function chestReady() {
    return Boolean(state.loop && state.loop.chestProgress >= 3);
  }

  function chooseChestReward() {
    const pool = CHEST_REWARDS;
    const total = pool.reduce((sum, reward) => sum + (reward.weight || 1), 0);
    let roll = Math.random() * total;
    for (const reward of pool) {
      roll -= reward.weight || 1;
      if (roll <= 0) return reward;
    }
    return pool[0] || { coins: 100 };
  }

  function openChestDialog() {
    if (!chestReady()) {
      pushToast({ icon: "💼", title: "Getaway stash", text: `${3 - state.loop.chestProgress} more points. A win adds 2 and a loss adds 1.` });
      return;
    }
    chestClaimedThisOpen = false;
    if (els.chestGraphic) els.chestGraphic.classList.remove("is-open");
    if (els.chestReward) {
      els.chestReward.textContent = "";
      els.chestReward.hidden = true;
    }
    if (els.chestCopy) els.chestCopy.textContent = "Every run fills it. Crack it and see what fell in.";
    if (els.chestProgress) els.chestProgress.textContent = "3 / 3 · ready";
    if (els.openChestBtn) {
      els.openChestBtn.disabled = false;
      els.openChestBtn.textContent = "Crack the stash";
    }
    openDialog(els.chestDialog, els.openChestBtn);
    playSound("level");
  }

  function claimChest() {
    if (!chestReady() || chestClaimedThisOpen) {
      return;
    }
    const reward = chooseChestReward();
    const label = grantReward(reward);
    state.loop.chestProgress = Math.max(0, state.loop.chestProgress - 3);
    state.loop.chestsOpened += 1;
    chestClaimedThisOpen = true;
    recordWeekly("chests");
    if (els.chestGraphic) els.chestGraphic.classList.add("is-open");
    if (els.chestReward) {
      els.chestReward.textContent = label;
      els.chestReward.hidden = false;
    }
    if (els.chestCopy) els.chestCopy.textContent = reward.label || "That is in the bag.";
    if (els.chestProgress) els.chestProgress.textContent = "Next stash: 0 / 3";
    if (els.openChestBtn) els.openChestBtn.textContent = "Collect";
    syncLoopHud();
    updateStats();
    checkAchievements(true);
    saveNow();
    confetti(46);
    playSound("achievement");
    pushToast({ icon: "💼", title: "Stash cracked", text: label });
  }

  function applyHeatBonus(button) {
    if (!isRoundLive()) {
      return;
    }
    if (!(liveRound.heatClaimed instanceof Set)) {
      liveRound.heatClaimed = new Set();
    }
    const milestone = LOOP.heat.find((item) => item.at === liveRound.combo && !liveRound.heatClaimed.has(item.at));
    if (!milestone) {
      return;
    }
    liveRound.heatClaimed.add(milestone.at);
    const parts = [];
    if (milestone.coins) { addCoins(milestone.coins); parts.push(`+${milestone.coins} 🪙`); }
    if (milestone.stamps) { addStamps(milestone.stamps); parts.push(`+${milestone.stamps} ✨`); }
    if (milestone.gems) { addGems(milestone.gems); parts.push(`+${milestone.gems} 💎`); }
    const label = parts.join(" · ");
    if (button) floatXp(button, label || "Wanted");
    if (els.callCombo) {
      els.callCombo.textContent = `WANTED ×${liveRound.combo} · ${label}`;
      els.callCombo.hidden = false;
      window.clearTimeout(liveRound.heatBannerTimer);
      liveRound.heatBannerTimer = window.setTimeout(() => {
        liveRound.heatBannerUntil = 0;
        if (els.callCombo) els.callCombo.hidden = true;
      }, 1800);
    }
    playSound("combo");
    buzz([8, 25, 8]);
    if (milestone.at >= 7) confetti(14);
    setWanted(liveRound.combo || 0, true);
    if (milestone.at >= 5) {
      showMoment(
        milestone.at >= 10 ? "Most wanted" : "Heat is up",
        `Wanted ×${milestone.at}`,
        label || "The city is watching",
        milestone.at >= 10 ? "is-max" : "is-wanted",
        700
      );
      triggerShake(milestone.at >= 10 ? "hard" : "soft");
    }
    syncLoopHud();
    saveSoon();
  }

  function grantGoldenCall(button) {
    state.loop.goldenHits += 1;
    state.loop.pot = Math.min(LOOP.potMax, state.loop.pot + 5);
    addCoins(LOOP.goldenCoins);
    addXp(LOOP.goldenXp);
    recordWeekly("golden");
    if (button) floatXp(button, `BIG SCORE +${LOOP.goldenCoins} 🪙`);
    playSound("coin");
    confetti(18);
    showMoment("Big score", `+${formatNum(LOOP.goldenCoins)}`, "Golden hit · cash in", "is-gold", 800);
    cashBurst(16);
    triggerShake("soft");
    syncLoopHud();
    updateStats();
    saveSoon();
    pushToast({ icon: "🌟", title: "Big score", text: `+${LOOP.goldenCoins} coins · +${LOOP.goldenXp} XP` });
  }

  function dailyRewardFor(streak) {
    const day = Math.min(7, Math.max(1, Math.round(Number(streak) || 1)));
    const base = LOGIN_DAYS[day - 1] || { day, coins: 60, passes: 1, xp: 15 };
    const plus = plusActive();
    return {
      day,
      coins: (base.coins || 0) * (plus ? 2 : 1),
      passes: (base.passes || 0) + (plus ? 1 : 0),
      gems: base.gems || 0,
      stamps: base.stamps || 0,
      xp: base.xp || 15
    };
  }

  function dailyRewardLabel(reward, passGrant) {
    const parts = [`🪙 ${formatNum(reward.coins)}`];
    if (reward.passes) {
      const pass = passGrant || passRewardInfo(reward.passes);
      if (pass.granted) parts.push(`🎟️ ${pass.granted}`);
      if (pass.overflow) parts.push(`🪙 ${formatNum(pass.coins)} (tickets full)`);
    }
    if (reward.gems) parts.push(`💎 ${reward.gems}`);
    if (reward.stamps) parts.push(`✨ ${reward.stamps}`);
    return parts.join(" · ");
  }

  function renderDailyTrack() {
    if (!els.dailyTrack) {
      return;
    }
    const streak = projectedStreak();
    const claimedToday = state.stats.lastDailyClaim === todayKey();
    const current = Math.min(7, Math.max(1, streak));
    els.dailyTrack.innerHTML = LOGIN_DAYS.map((day) => {
      const done = day.day < current || (day.day === current && claimedToday);
      const today = day.day === current && !claimedToday;
      return `
        <div class="daily-day${done ? " is-done" : ""}${today ? " is-today" : ""}">
          <span class="daily-day__label">Day ${day.day}</span>
          <strong aria-hidden="true">${day.icon}</strong>
          <small>${day.label}</small>
          ${done ? '<span class="daily-day__check" aria-hidden="true">✓</span>' : today ? '<span class="daily-day__now">Today</span>' : ""}
        </div>
      `;
    }).join("");
  }

  function validateCard(card) {
    if (!card || !Array.isArray(card.cells) || card.cells.length !== 25) {
      return null;
    }

    const deck = DECKS.find((item) => item.id === card.deckId);
    if (!deck) {
      return null;
    }

    const ranges = { H: [1, 15], E: [16, 30], I: [31, 45], S: [46, 60], T: [61, 75] };
    const useIcons = Boolean(state && state.heist && state.heist.tileStyle === "icon");
    const iconPool = Array.isArray(deck.items) && deck.items.length >= 24 ? deck.items : (DECKS[0].items || []);
    const cells = card.cells.map((cell) => {
      if (cell && cell.free) {
        return { text: "Free", free: true };
      }
      if (!useIcons && deck.kind === "number") {
        const number = Number(cell && cell.number);
        const group = String((cell && cell.group) || "");
        const range = ranges[group];
        if (!range || !Number.isInteger(number) || number < range[0] || number > range[1]) {
          return null;
        }
        return {
          text: `${group} ${number}`,
          free: false,
          number,
          group,
          label: String(number)
        };
      }
      const icon = cell && typeof cell.icon === "string" ? cell.icon.slice(0, 12) : "";
      const label = cell && typeof cell.label === "string" ? cell.label.slice(0, 40) : "";
      const known = iconPool.some((item) => item.icon === icon && item.label === label);
      if (!icon || !label || !known) {
        return null;
      }
      return { text: label, free: false, icon, label };
    });

    if (cells.some((cell) => !cell)) {
      return null;
    }
    if (!cells[FREE_INDEX].free || cells.filter((cell) => cell.free).length !== 1) {
      return null;
    }

    const marked = Array.isArray(card.marked)
      ? [...new Set(card.marked.map(Number).filter((index) => Number.isInteger(index) && index >= 0 && index < 25))]
      : [];
    if (!marked.includes(FREE_INDEX)) {
      marked.push(FREE_INDEX);
    }

    const mode = validMode(card.mode);
    const validLineLabels = new Set([...LINES.map((line) => line.label), Night.goal(deck.id,mode).label]);
    const scoredLines = Array.isArray(card.scoredLines)
      ? [...new Set(card.scoredLines.filter((label) => validLineLabels.has(label)))]
      : [];

    return {
      cells,
      marked,
      scoredLines,
      mode,
      deckId: card.deckId,
      won: card.won === true,
      blackout: card.blackout === true,
      paid: card.paid === true || marked.length > 1,
      number: /^\d{3}$/.test(String(card.number)) ? String(card.number) : randomCardNumber()
    };
  }

  function saveNow() {
    window.clearTimeout(saveTimer);
    pruneHistory();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      /* The game keeps working without storage. */
    }
    if (window.AHVault && window.AHVault.saved) window.AHVault.saved();
  }

  function saveSoon() {
    window.clearTimeout(saveTimer);
    saveTimer = window.setTimeout(saveNow, 120);
  }

  function pruneHistory() {
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - 60);
    const cutoffKey = todayKey(cutoff);
    Object.keys(state.stats.history).forEach((key) => {
      if (key < cutoffKey) {
        delete state.stats.history[key];
      }
    });
  }

  /* --------------------------------------------------------------- helpers */

  function createCard(deckId, mode) {
    const deck = deckById(deckId) || DECKS[0];
    const cells = new Array(25);
    const useIcons = Boolean(state && state.heist && state.heist.tileStyle === "icon");

    if (!useIcons && deck.kind === "number") {
      const groups = [
        { letter: "H", min: 1, max: 15 },
        { letter: "E", min: 16, max: 30 },
        { letter: "I", min: 31, max: 45 },
        { letter: "S", min: 46, max: 60 },
        { letter: "T", min: 61, max: 75 }
      ];

      groups.forEach((group, column) => {
        const values = shuffle(
          Array.from({ length: group.max - group.min + 1 }, (_, offset) => group.min + offset)
        ).slice(0, 5);
        for (let row = 0; row < 5; row += 1) {
          const index = row * 5 + column;
          if (index === FREE_INDEX) {
            cells[index] = { text: "Free", free: true };
          } else {
            const value = values[row];
            cells[index] = {
              text: `${group.letter} ${value}`,
              free: false,
              number: value,
              group: group.letter,
              label: String(value)
            };
          }
        }
      });
    } else {
      const iconSource = Array.isArray(deck.items) && deck.items.length >= 24 ? deck.items : (DECKS[0].items || []);
      const items = shuffle(iconSource).slice(0, 24);
      let pickIndex = 0;
      for (let index = 0; index < 25; index += 1) {
        if (index === FREE_INDEX) {
          cells[index] = { text: "Free", free: true };
        } else {
          const item = items[pickIndex] || { icon: "⭐", label: "Star" };
          cells[index] = {
            text: item.label,
            free: false,
            icon: item.icon,
            label: item.label
          };
          pickIndex += 1;
        }
      }
    }

    return {
      cells,
      marked: [FREE_INDEX],
      scoredLines: [],
      won: false,
      blackout: false,
      paid: false,
      number: randomCardNumber(),
      deckId: deck.id,
      mode: validMode(mode)
    };
  }

  function randomCardNumber() {
    return String(Math.floor(Math.random() * 899) + 100);
  }

  function shuffle(items) {
    const copy = items.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function deckById(id) {
    return DECKS.find((deck) => deck.id === id) || null;
  }

  function completedLines() {
    const marked = new Set(state.card.marked);
    if(state.card.mode==="pattern") {
      const goal=Night.goal(state.card.deckId,"pattern");
      return goal.cells.every(i=>marked.has(i)) ? [goal] : [];
    }
    return LINES.filter((line) => line.cells.every((index) => marked.has(index)));
  }

  function levelInfo(xp) {
    let level = 1;
    let into = Math.max(0, Math.round(xp));
    let need = 100;

    while (into >= need && level < 99) {
      into -= need;
      level += 1;
      need = 100 + (level - 1) * 25;
    }

    return {
      level,
      into,
      need,
      progress: need > 0 ? Math.min(1, into / need) : 0
    };
  }

  function todayKey(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  function weekKey(date = new Date()) {
    const start = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 12);
    const offset = (start.getDay() + 6) % 7;
    start.setDate(start.getDate() - offset);
    return todayKey(start);
  }

  function dateFromKey(key) {
    const [year, month, day] = key.split("-").map(Number);
    return new Date(year, month - 1, day, 12);
  }

  function addDaysKey(key, days) {
    const date = dateFromKey(key);
    date.setDate(date.getDate() + days);
    return todayKey(date);
  }

  function isYesterday(key) {
    return Boolean(key) && addDaysKey(todayKey(), -1) === key;
  }

  function motionReduced() {
    return state.settings.reduceMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function setUse(useEl, id) {
    if (useEl) {
      useEl.setAttribute("href", `#${id}`);
    }
  }

  function iconSpec(deckId, label) {
    const table = DECK_ICONS[deckId];
    const spec = table ? table[label] : null;
    if (!spec) {
      return null;
    }
    return typeof spec === "string" ? { id: spec } : spec;
  }

  function makeNeonIcon(deckId, label, className = "cell__icon cell__icon--svg") {
    const spec = iconSpec(deckId, label);
    const icon = document.createElementNS(SVG_NS, "svg");
    icon.setAttribute("class", className);
    icon.setAttribute("viewBox", "0 0 24 24");
    icon.setAttribute("aria-hidden", "true");
    if (spec && spec.tone) {
      icon.dataset.tone = spec.tone;
    }
    const use = document.createElementNS(SVG_NS, "use");
    setUse(use, spec ? spec.id : DECK_MARKS[deckId] || "deck-function");
    icon.appendChild(use);
    return icon;
  }

  function makeDeckMark(deckId) {
    const icon = document.createElementNS(SVG_NS, "svg");
    icon.setAttribute("class", "card__deck-icon");
    icon.setAttribute("viewBox", "0 0 24 24");
    icon.setAttribute("aria-hidden", "true");
    const use = document.createElementNS(SVG_NS, "use");
    setUse(use, DECK_MARKS[deckId] || "deck-function");
    icon.appendChild(use);
    return icon;
  }

  function randomQuip(list) {
    return list[Math.floor(Math.random() * list.length)];
  }

  /* ---------------------------------------------------------------- render */

  function renderPacks() {
    els.packs.innerHTML = DECKS.map((deck) => `
      <button class="room" type="button" data-deck="${deck.id}" aria-pressed="false" style="--deck:${deck.accent}">
        <img src="${deck.art}" alt="">
        <span class="stars"></span>
      </button>
    `).join("");
  }

  function renderAvatarChoices() {
    els.avatarPicker.innerHTML = AVATARS.map((avatar) => `
      <button class="avatar-choice" type="button" data-avatar="${avatar}" aria-pressed="false" aria-label="Use ${avatar} as your avatar">${avatar}</button>
    `).join("");
  }

  function renderCard() {
    const deck = deckById(state.card.deckId) || DECKS[0];
    els.card.dataset.skin = state.skins.equipped;
    els.card.dataset.kind = deck.kind;
    els.card.dataset.deck = deck.id;
    els.card.classList.toggle("card--neon", deck.kind === "icon" || deck.kind === "number");
    els.grid.replaceChildren();

    state.card.cells.forEach((cell, index) => {
      if (cell.free) {
        const free = document.createElement("div");
        free.className = "cell cell--free";
        free.setAttribute("role", "img");
        free.setAttribute("aria-label", "Free space: you made the crew");

        const wrap = document.createElement("span");
        wrap.className = "free";

        const star = document.createElement("span");
        star.className = "free__star";
        star.setAttribute("aria-hidden", "true");
        star.textContent = "★";

        const big = document.createElement("span");
        big.className = "free__big";
        big.textContent = "Free";

        const small = document.createElement("span");
        small.className = "free__small";
        small.textContent = "crew";

        wrap.append(star, big, small);
        free.appendChild(wrap);
        els.grid.appendChild(free);
        return;
      }

      const button = document.createElement("button");
      button.type = "button";
      button.className = "cell";
      button.dataset.index = String(index);
      button.setAttribute("aria-pressed", "false");
      button.setAttribute("aria-label", cell.text);

      if (cell.number != null) {
        button.classList.add("cell--number", `cell--group-${String(cell.group).toLowerCase()}`);
        const group = document.createElement("span");
        group.className = "cell__group";
        group.textContent = cell.group;
        group.setAttribute("aria-hidden", "true");
        const number = document.createElement("span");
        number.className = "cell__number";
        number.textContent = String(cell.number);
        number.setAttribute("aria-hidden", "true");
        button.append(group, number);
      } else if (cell.icon) {
        button.classList.add("cell--icon");
        if (deck.id === "shapes") {
          button.classList.add("cell--shape");
        }
        const icon = makeNeonIcon(deck.id, cell.label);
        const label = document.createElement("span");
        label.className = "cell__label";
        label.textContent = cell.label;
        label.setAttribute("aria-hidden", "true");
        button.append(icon, label);
      } else {
        const text = document.createElement("span");
        text.className = "cell__text";
        text.textContent = cell.text;
        button.appendChild(text);
      }

      button.addEventListener("click", (event) => handleCell(index, button, event));
      els.grid.appendChild(button);
    });

    els.cardNo.textContent = `#${state.card.number}`;
    const deckName = document.createElement("span");
    deckName.className = "card__deck-name";
    deckName.textContent = deck.name;
    els.cardDeck.replaceChildren(makeDeckMark(deck.id), deckName);
    els.cardMode.textContent = state.card.mode === "blackout" ? "Lockdown" : state.mode==="pattern" ? "Pattern" : "Street";
    els.cardWinNote.textContent = Night.goal(deck.id,state.mode).label;
    els.grid.setAttribute("aria-label", `${deck.name} neon heist board`);
    els.card.style.setProperty("--deck", deck.accent);
    els.card.classList.remove("is-dealt");
    void els.card.offsetWidth;
    els.card.classList.add("is-dealt");
    updateBoard();
  }

  function syncAll() {
    syncPacks();
    syncModes();
    updateBoard();
    updateTop();
    syncXp();
    updateStats();
    syncSettings();
    applyMotion();
    syncWallet();
    syncPasses();
    syncPlus();
    syncTabDots();
    syncDailyUI();
    syncLoopHud();
    syncMastery();
    updateBoostUI();
  }

  function syncPacks() {
    const activeDeck = deckById(state.deckId) || DECKS[0];
    Array.from(els.packs.children).forEach((button) => {
      const active = button.dataset.deck === state.deckId;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    els.packTagline.textContent = activeDeck.tagline;
    syncMastery();

    const activeButton = els.packs.querySelector(".room.is-active");
    if (activeButton && els.packs.scrollWidth > els.packs.clientWidth) {
      const railRect = els.packs.getBoundingClientRect();
      const buttonRect = activeButton.getBoundingClientRect();
      const relativeLeft = buttonRect.left - railRect.left + els.packs.scrollLeft;
      if (relativeLeft < els.packs.scrollLeft || relativeLeft + buttonRect.width > els.packs.scrollLeft + els.packs.clientWidth) {
        els.packs.scrollTo({
          left: Math.max(0, relativeLeft - 10),
          behavior: motionReduced() ? "auto" : "smooth"
        });
      }
    }
  }

  function syncModes() {
    els.modeButtons.forEach((button) => {
      const active = button.dataset.mode === state.mode;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-checked", String(active));
    });
    syncTour();
  }

  function updateBoard() {
    const marked = new Set(state.card.marked);
    const lines = completedLines();
    const pattern=state.mode==="pattern" ? Night.goal(state.deckId,state.mode).cells : [];
    const lineCells = new Set(lines.flatMap((line) => line.cells));

    Array.from(els.grid.children).forEach((cell, index) => {
      const isFree = Boolean(state.card.cells[index].free);
      const isMarked = marked.has(index);
      const inLine = lineCells.has(index);
      cell.classList.toggle("is-in-line", inLine);
      cell.classList.toggle("aim",pattern.includes(index));
      if(!isFree) cell.setAttribute("aria-label",state.card.cells[index].text+(pattern.includes(index)?", target":""));
      if (!isFree) {
        cell.classList.toggle("is-marked", isMarked);
        cell.setAttribute("aria-pressed", String(isMarked));
      }
    });

    const markedCount = state.card.marked.filter((index) => index !== FREE_INDEX).length;
    els.markedCount.textContent = String(markedCount);
    els.lineCount.textContent = String(lines.length);
    els.lineLabel.textContent = lines.length === 1 ? "line" : "lines";
    if (window.AHHeist && window.AHHeist.onBoardUpdate) window.AHHeist.onBoardUpdate(lines, marked);
  }

  function updateTop() {
    const info = levelInfo(state.profile.xp);
    els.topAvatar.textContent = state.profile.avatar;
    els.topLevel.textContent = String(info.level);
    els.topRing.style.setProperty("--p", String(info.progress * 100));
    els.statsRing.style.setProperty("--p", String(info.progress * 100));
    els.statsAvatar.textContent = state.profile.avatar;
    els.settingsAvatar.textContent = state.profile.avatar;
    els.profileChip.setAttribute("aria-label", `Level ${info.level}, ${state.profile.xp} XP. Open your stats.`);
    syncPlus();
    setUse(els.soundRowUse, state.settings.sound ? "i-sound" : "i-mute");
  }

  function syncXp() {
    const info = levelInfo(state.profile.xp);
    const percent = `${(info.progress * 100).toFixed(1)}%`;

    els.statsLevelLine.textContent = `Level ${info.level} · ${state.profile.xp} XP`;
    const streak = projectedStreak();
    els.statsStreak.textContent = `🔥 ${streak}`;
    els.statsStreak.title = streak === 1 ? "1 day streak" : `${streak} day streak`;
    els.statsXpFill.style.width = percent;
    els.statsXpNote.textContent = `${info.need - info.into} XP to Level ${info.level + 1}`;
    els.statsXpTotal.textContent = `${state.profile.xp} XP`;

    els.settingsLevelLine.textContent = `Level ${info.level} · ${info.need - info.into} XP to next`;
    els.settingsXpNote.textContent = `${info.into} / ${info.need} XP`;
    els.settingsXpFill.style.width = percent;

    els.statsName.textContent = state.profile.name;
    if (document.activeElement !== els.nameInput) {
      els.nameInput.value = state.profile.name;
    }
  }

  function updateStats() {
    els.statBingos.textContent = String(state.stats.bingos);
    els.statLines.textContent = String(state.stats.lines);
    els.statMarks.textContent = String(state.stats.marks);
    els.statCards.textContent = String(state.stats.cards);
    if (els.statRounds) els.statRounds.textContent = String(state.stats.roundsWon || 0);
    if (els.statCombo) els.statCombo.textContent = String(state.stats.bestCombo || 0);
    if (els.statGolden) els.statGolden.textContent = String(state.loop ? state.loop.goldenHits : 0);
    if (els.statChests) els.statChests.textContent = String(state.loop ? state.loop.chestsOpened : 0);
    const streak = projectedStreak();
    els.statsStreak.textContent = `🔥 ${streak}`;
    els.statsStreak.title = streak === 1 ? "1 day streak" : `${streak} day streak`;

    renderChart();
    renderAchievements();
  }

  function renderChart() {
    const labels = ["S", "M", "T", "W", "T", "F", "S"];
    const days = [];
    const today = todayKey();

    for (let offset = 6; offset >= 0; offset -= 1) {
      const key = addDaysKey(today, -offset);
      const date = dateFromKey(key);
      days.push({
        key,
        label: labels[date.getDay()],
        count: state.stats.history[key] || 0,
        today: key === today
      });
    }

    const max = Math.max(1, ...days.map((day) => day.count));
    const total = days.reduce((sum, day) => sum + day.count, 0);
    els.weekTotal.textContent = `${total} square${total === 1 ? "" : "s"}`;
    els.chartEmpty.hidden = total > 0;

    els.activityChart.innerHTML = days.map((day) => `
      <div class="chart__bar${day.today ? " is-today" : ""}" title="${day.count} square${day.count === 1 ? "" : "s"}">
        <span class="chart__fill" style="height:${day.count === 0 ? 0 : Math.max(6, (day.count / max) * 100)}%"></span>
      </div>
    `).join("");

    els.chartLabels.innerHTML = days.map((day) => `
      <span class="${day.today ? "is-today" : ""}">${day.label}</span>
    `).join("");
  }

  function renderAchievements() {
    const unlocked = ACHIEVEMENTS.filter((achievement) => state.achievements[achievement.id]).length;
    els.achCount.textContent = `${unlocked} / ${ACHIEVEMENTS.length}`;

    els.achGrid.innerHTML = ACHIEVEMENTS.map((achievement) => {
      const isUnlocked = Boolean(state.achievements[achievement.id]);
      const value = achievement.value(state, { levelInfo });
      const progress = Math.min(value, achievement.goal);
      const progressLabel = isUnlocked
        ? "Unlocked"
        : achievement.goal > 1
          ? `${progress} / ${achievement.goal}`
          : "Locked";

      return `
        <article class="ach${isUnlocked ? " is-unlocked" : ""}">
          <div class="ach__top">
            <span class="ach__icon" aria-hidden="true">${achievement.icon}</span>
            <span class="ach__state" aria-label="${isUnlocked ? "Unlocked" : "Locked"}">
              ${isUnlocked
                ? '<svg class="icon" aria-hidden="true"><use href="#i-check"></use></svg>'
                : '<svg class="icon" aria-hidden="true"><use href="#i-lock"></use></svg>'}
            </span>
          </div>
          <h3 class="ach__name">${achievement.name}</h3>
          <p class="ach__desc">${achievement.desc}</p>
          <span class="ach__progress">${progressLabel}</span>
        </article>
      `;
    }).join("");
  }

  function syncSettings() {
    els.statsName.textContent = state.profile.name;
    els.nameInput.value = document.activeElement === els.nameInput ? els.nameInput.value : state.profile.name;
    els.settingsAvatar.textContent = state.profile.avatar;
    els.statsAvatar.textContent = state.profile.avatar;
    els.topAvatar.textContent = state.profile.avatar;

    Array.from(els.avatarPicker.children).forEach((button) => {
      const active = button.dataset.avatar === state.profile.avatar;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });

    els.soundRow.setAttribute("aria-checked", String(state.settings.sound));
    els.hapticsRow.setAttribute("aria-checked", String(state.settings.haptics));
    els.motionRow.setAttribute("aria-checked", String(state.settings.reduceMotion));
    setUse(els.soundRowUse, state.settings.sound ? "i-sound" : "i-mute");
    els.themeBtns.forEach((button) => {
      const active = button.dataset.theme === state.settings.theme;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-checked", String(active));
    });
    updateInstallState();
  }

  function applyMotion() {
    document.body.classList.toggle("reduce-motion", state.settings.reduceMotion);
  }

  /* --------------------------------------------------------------- economy */

  function formatNum(value) {
    return Math.round(Number(value) || 0).toLocaleString("en-US");
  }

  function formatClock(ms) {
    const total = Math.max(0, Math.ceil(ms / 1000));
    const minutes = Math.floor(total / 60);
    const seconds = String(total % 60).padStart(2, "0");
    if (minutes >= 60) {
      const hours = Math.floor(minutes / 60);
      return `${hours}:${String(minutes % 60).padStart(2, "0")}:${seconds}`;
    }
    return `${minutes}:${seconds}`;
  }

  function vipActive() {
    return Boolean(state && state.iap && Number(state.iap.vipUntil) > Date.now());
  }

  function passMax() {
    return vipActive() ? VIP_PASS_MAX : PASS_MAX;
  }

  function passRegenMs() {
    return vipActive() ? VIP_REGEN_MS : PASS_REGEN_MS;
  }

  function plusActive() {
    return Number(state.store.plusUntil) > Date.now() || vipActive();
  }

  function boostActive() {
    return Number(state.boosts.xpUntil) > Date.now();
  }

  function xpMultiplier() {
    return boostActive() ? 2 : 1;
  }

  function syncWallet() {
    if (!state || !state.wallet) {
      return;
    }
    const coins = formatNum(state.wallet.coins);
    const gems = formatNum(state.wallet.gems);
    if (els.coinBalance) els.coinBalance.textContent = coins;
    if (els.gemBalance) els.gemBalance.textContent = gems;
    if (els.shopCoins) els.shopCoins.textContent = coins;
    if (els.shopGems) els.shopGems.textContent = gems;
    if (els.shopStamps) els.shopStamps.textContent = formatNum(state.wallet.stamps);
    if (els.stampCount) els.stampCount.textContent = String(state.wallet.stamps);
    if (els.walletBtn) {
      els.walletBtn.setAttribute("aria-label", `Open the shop. ${coins} coins and ${gems} gems.`);
    }
  }

  function addCoins(amount) {
    const value = Math.round(Number(amount) || 0);
    if (!value) return;
    state.wallet.coins = Math.max(0, state.wallet.coins + value);
    syncWallet();
    saveSoon();
  }

  function addGems(amount) {
    const value = Math.round(Number(amount) || 0);
    if (!value) return;
    state.wallet.gems = Math.max(0, state.wallet.gems + value);
    syncWallet();
    saveSoon();
  }

  function addStamps(amount) {
    const value = Math.round(Number(amount) || 0);
    if (!value) return;
    state.wallet.stamps = Math.max(0, state.wallet.stamps + value);
    syncWallet();
    saveSoon();
  }

  function addShields(amount) {
    const value = Math.round(Number(amount) || 0);
    if (!value) return;
    state.wallet.shields = Math.max(0, state.wallet.shields + value);
    saveSoon();
  }

  function spendCurrency(currency, amount) {
    if (currency !== "coins" && currency !== "gems") {
      return false;
    }
    if (state.wallet[currency] < amount) {
      pushToast({
        icon: currency === "coins" ? "🪙" : "💎",
        title: `Not enough ${currency}`,
        text: currency === "coins" ? "Win lines and finish missions for more." : "Earn gems from daily jobs and the pass."
      });
      return false;
    }
    state.wallet[currency] -= amount;
    syncWallet();
    saveSoon();
    return true;
  }

  function refreshPasses() {
    const passes = state.passes;
    let changed = false;
    if (passes.count >= passMax()) {
      if (passes.nextAt !== 0) {
        passes.nextAt = 0;
        changed = true;
      }
      return changed;
    }
    if (!passes.nextAt) {
      passes.nextAt = Date.now() + passRegenMs();
      changed = true;
    }
    while (passes.count < passMax() && passes.nextAt && Date.now() >= passes.nextAt) {
      passes.count += 1;
      passes.nextAt += passRegenMs();
      changed = true;
    }
    if (passes.count >= passMax()) {
      passes.nextAt = 0;
      changed = true;
    }
    return changed;
  }

  function passRewardInfo(amount) {
    const value = Math.max(0, Math.round(Number(amount) || 0));
    const room = Math.max(0, passMax() - state.passes.count);
    const granted = Math.min(value, room);
    const overflow = Math.max(0, value - granted);
    return { granted, overflow, coins: overflow * PASS_OVERFLOW_COINS };
  }

  function addPasses(amount, options = {}) {
    const value = Math.max(0, Math.round(Number(amount) || 0));
    const result = passRewardInfo(value);
    if (!result.granted && !result.overflow) {
      return result;
    }
    state.passes.count += result.granted;
    if (result.overflow) {
      addCoins(result.coins);
      if (options.notifyOverflow !== false) {
        pushToast({
          icon: "🎟️",
          title: "Tickets full",
          text: `+${formatNum(result.coins)} coins instead of ${result.overflow} extra ticket${result.overflow === 1 ? "" : "s"}.`
        });
      }
    }
    if (state.passes.count >= passMax()) {
      state.passes.nextAt = 0;
    } else if (!state.passes.nextAt) {
      state.passes.nextAt = Date.now() + passRegenMs();
    }
    syncPasses();
    syncTabDots();
    saveSoon();
    return result;
  }

  function syncPasses() {
    if (!state || !state.passes) {
      return;
    }
    refreshPasses();
    const count = state.passes.count;
    if (els.passCount) els.passCount.textContent = String(count);
    if (els.passLabel) els.passLabel.textContent = count === 1 ? "ticket" : "tickets";
    if (els.shopPasses) els.shopPasses.textContent = String(count);
    if (els.passDialogCount) els.passDialogCount.textContent = `${count} / ${passMax()}`;
    if (els.passPill) {
      els.passPill.classList.toggle("is-empty", count === 0);
      els.passPill.setAttribute("aria-label", count === 0 ? "No nightly tickets. Open the ticket refill." : `${count} nightly tickets`);
    }
    if (els.passTimer) {
      els.passTimer.textContent = count >= passMax()
        ? "Tickets are full."
        : `Next ticket in ${formatClock(state.passes.nextAt - Date.now())}`;
    }
    updateCallPanel();
  }

  function openPassDialog() {
    refreshPasses();
    syncPasses();
    openDialog(els.passDialog, els.passGemBtn);
  }

  function buyPassRefill(kind) {
    if (state.passes.count >= passMax()) {
      pushToast({ icon: "🎟️", title: "Tickets are full", text: "You are ready for the next night." });
      return;
    }
    if (kind === "gems") {
      if (!spendCurrency("gems", PASS_GEM_PRICE)) return;
      addPasses(1);
      pushToast({ icon: "🎟️", title: "+1 nightly ticket", text: `-${PASS_GEM_PRICE} gems` });
    } else if (kind === "coins") {
      if (!spendCurrency("coins", PASS_COIN_PRICE)) return;
      addPasses(1);
      pushToast({ icon: "🎟️", title: "+1 nightly ticket", text: `-${formatNum(PASS_COIN_PRICE)} coins` });
    }
    playSound("coin");
    syncPasses();
    syncDailyUI();
    renderStore();
    hideDialog(els.passDialog);
  }

  function ensureSpinDay() {
    const key = todayKey();
    if (state.store.spinDate !== key) {
      state.store.spinDate = key;
      state.store.spins = 0;
      state.store.bonusSpins = 0;
      saveSoon();
    }
  }

  function freeSpinsAllowed() {
    return 1 + (plusActive() ? 1 : 0);
  }

  function freeSpinsLeft() {
    ensureSpinDay();
    const free = Math.max(0, freeSpinsAllowed() - state.store.spins);
    return free + state.store.bonusSpins;
  }

  function syncPlus() {
    if (!state || !state.store) {
      return;
    }
    const active = plusActive();
    if (els.plusBadge) els.plusBadge.textContent = active ? "ACTIVE" : "PLUS";
    if (els.plusStatus) {
      els.plusStatus.textContent = active
        ? `Active until ${new Date(state.store.plusUntil).toLocaleDateString("en-US", { month: "short", day: "numeric" })}. 2× daily coins, +1 daily pass and an extra spin.`
        : "2× daily coins. Extra spin. Extra daily pass. Gold profile badge.";
    }
    if (els.plusBtn) {
      els.plusBtn.textContent = active ? `Extend · 💎 ${PLUS.price}` : `Unlock · 💎 ${PLUS.price}`;
    }
    if (els.profileChip) {
      els.profileChip.classList.toggle("is-plus", active);
    }
  }

  function buyPlus() {
    if (!spendCurrency("gems", PLUS.price)) {
      return;
    }
    const now = Date.now();
    state.store.plusUntil = Math.max(now, state.store.plusUntil) + PLUS.days * DAY_MS;
    syncPlus();
    syncDailyUI();
    syncSpinStatus();
    syncTabDots();
    saveNow();
    renderStore();
    playSound("level");
    confetti(60);
    pushToast({
      icon: "👑",
      title: "Function Plus active",
      text: `${PLUS.days} nights of bonus drops.`
    });
  }

  function syncDailyUI() {
    const reward = dailyRewardFor(projectedStreak());
    const pass = passRewardInfo(reward.passes);
    if (els.dailyCoins) els.dailyCoins.textContent = formatNum(reward.coins);
    if (els.dailyPasses) els.dailyPasses.textContent = String(reward.passes);
    if (els.dailyPassNote) {
      els.dailyPassNote.hidden = pass.overflow <= 0;
      els.dailyPassNote.textContent = pass.overflow
        ? `Tickets are full: ${pass.overflow} extra ticket${pass.overflow === 1 ? "" : "s"} ${pass.overflow === 1 ? "becomes" : "become"} 🪙 ${formatNum(pass.coins)}.`
        : "";
    }
    if (els.dailyXp) els.dailyXp.textContent = `+${reward.xp} XP`;
    if (els.dailyGems) els.dailyGems.textContent = String(reward.gems);
    if (els.dailyStamps) els.dailyStamps.textContent = String(reward.stamps);
    if (els.dailyGemsChip) els.dailyGemsChip.hidden = reward.gems <= 0;
    if (els.dailyStampsChip) els.dailyStampsChip.hidden = reward.stamps <= 0;
    renderDailyTrack();
    const last = state.stats.lastDailyClaim;
    const broken = Boolean(last) && last !== todayKey() && !isYesterday(last);
    if (els.dailyShieldNote) {
      els.dailyShieldNote.hidden = !(broken && state.wallet.shields > 0);
    }
    const claimed = last === todayKey();
    if (els.claimDailyBtn) {
      els.claimDailyBtn.disabled = claimed;
      els.claimDailyBtn.textContent = claimed ? "Claimed today" : "Take the cut";
    }
    if (els.shopDropBtn) {
      els.shopDropBtn.disabled = claimed;
      els.shopDropBtn.textContent = claimed ? "Claimed" : "Take it";
    }
    if (els.dropStatus) {
      els.dropStatus.textContent = claimed
        ? "Back tomorrow for the next cut."
        : `Cash, ${plusActive() ? "2 tickets" : "a ticket"} and XP.`;
    }
  }

  function syncTabDots() {
    if (!state) {
      return;
    }
    const free = freeSpinsLeft();
    const dailyDue = state.stats.lastDailyClaim !== todayKey();
    if (els.shopDot) {
      els.shopDot.classList.toggle("is-on", free > 0 || dailyDue);
    }
    if (els.passDot) {
      const tierReady = PASS_TIERS.some((tier) => canClaimTier(tier, "free") || canClaimTier(tier, "premium"));
      const questReady = QUESTS.some((quest) => questProgress(quest) >= quest.target && !state.quests.claimed.includes(quest.id));
      const weeklyReady = WEEKLY_MISSIONS.some((mission) => weeklyProgress(mission) >= mission.target && !state.weekly.claimed.includes(mission.id));
      els.passDot.classList.toggle("is-on", tierReady || questReady || weeklyReady || chestReady());
    }
  }

  /* ----------------------------------------------------------------- quests */

  function refreshQuests() {
    if (state.quests.date !== todayKey()) {
      state.quests = { date: todayKey(), marks: 0, bingos: 0, power: 0, claimed: [] };
      saveSoon();
    }
  }

  function questProgress(quest) {
    refreshQuests();
    return Math.min(quest.target, Math.max(0, state.quests[quest.metric] || 0));
  }

  function recordQuest(metric, amount = 1) {
    refreshQuests();
    const quest = QUESTS.find((item) => item.metric === metric);
    if (!quest || state.quests.claimed.includes(quest.id)) {
      return;
    }
    const before = state.quests[metric] || 0;
    state.quests[metric] = before + amount;
    if (before < quest.target && state.quests[metric] >= quest.target) {
      pushToast({ icon: "🎯", title: "Job ready", text: quest.title });
      playSound("achievement");
      if (lastRenderedView === "pass") renderQuests();
    }
    saveSoon();
    syncTabDots();
  }

  function questRewardText(quest) {
    const parts = [`🪙 ${formatNum(quest.coins)}`];
    if (quest.gems) parts.push(`💎 ${quest.gems}`);
    if (quest.stamps) parts.push(`✨ ${quest.stamps}`);
    return parts.join(" · ");
  }

  function renderQuests() {
    refreshQuests();
    let claimed = 0;
    els.questList.innerHTML = QUESTS.map((quest) => {
      const progress = questProgress(quest);
      const done = state.quests.claimed.includes(quest.id);
      const ready = progress >= quest.target && !done;
      if (done) claimed += 1;
      return `
        <article class="quest${done ? " is-claimed" : ""}">
          <span class="quest__icon" aria-hidden="true">${quest.icon}</span>
          <div class="quest__body">
            <p class="quest__title">${quest.title}<span>${progress}/${quest.target}</span></p>
            <p class="quest__sub">${quest.sub} · ${questRewardText(quest)}</p>
            <div class="quest__bar"><span style="width:${Math.min(100, (progress / quest.target) * 100)}%"></span></div>
          </div>
          <button class="btn ${ready ? "btn--lime" : "btn--ghost btn--dark"}" type="button" data-quest="${quest.id}" ${ready ? "" : "disabled"}>${done ? "Done" : ready ? "Claim" : "In progress"}</button>
        </article>
      `;
    }).join("");
    els.questCount.textContent = `${claimed} / ${QUESTS.length}`;
  }

  function claimQuest(id) {
    const quest = QUESTS.find((item) => item.id === id);
    if (!quest || state.quests.claimed.includes(id) || questProgress(quest) < quest.target) {
      return;
    }
    const reward = { coins: quest.coins, gems: quest.gems, stamps: quest.stamps };
    const label = grantReward(reward);
    state.quests.claimed.push(id);
    addSeasonXp(quest.seasonXp || 10);
    saveNow();
    renderPass();
    syncWallet();
    syncTabDots();
    playSound("coin");
    confetti(28);
          pushToast({ icon: "🎯", title: "Job complete", text: label });
  }

  /* ----------------------------------------------------------------- season */

  function refreshSeason() {
    if (Number(state.season.endsAt) > Date.now()) {
      return;
    }
    state.season = {
      xp: 0,
      premium: false,
      freeClaimed: [],
      premiumClaimed: [],
      endsAt: Date.now() + 30 * DAY_MS
    };
    saveSoon();
  }

  function seasonInfo() {
    const xp = state.season.xp;
    let current = PASS_TIERS[0] || { tier: 1, xp: 0 };
    PASS_TIERS.forEach((tier) => {
      if (xp >= tier.xp) current = tier;
    });
    const next = PASS_TIERS.find((tier) => tier.xp > xp) || null;
    const ratio = next ? Math.min(1, Math.max(0, (xp - current.xp) / (next.xp - current.xp))) : 1;
    return { current, next, ratio, xp };
  }

  function addSeasonXp(amount, options = {}) {
    const value = Math.max(0, Math.round(Number(amount) || 0));
    if (!value) return;
    const before = seasonInfo().current.tier;
    state.season.xp += value;
    const after = seasonInfo().current.tier;
    if (after > before && !options.silent) {
      pushToast({
        icon: "🎟️",
        title: `Pass tier ${after} ready`,
        text: "Open the Pass tab and claim the plate."
      });
      playSound("achievement");
    }
    syncTabDots();
    if (lastRenderedView === "pass") {
      syncSeason();
    }
    saveSoon();
  }

  function syncSeason() {
    refreshSeason();
    const info = seasonInfo();
    const daysLeft = Math.max(1, Math.ceil((state.season.endsAt - Date.now()) / DAY_MS));
    if (els.seasonTimer) els.seasonTimer.textContent = `Ends in ${daysLeft} day${daysLeft === 1 ? "" : "s"}`;
    if (els.seasonTier) els.seasonTier.textContent = `Tier ${info.current.tier}`;
    if (els.seasonXp) els.seasonXp.textContent = `${formatNum(info.xp)} XP`;
    if (els.seasonFill) els.seasonFill.style.width = `${(info.ratio * 100).toFixed(1)}%`;
    if (els.seasonNext) {
      els.seasonNext.textContent = info.next
        ? `${formatNum(info.next.xp - info.xp)} XP to Tier ${info.next.tier}`
        : "Top tier reached";
    }
    if (els.seasonPremiumState) {
      els.seasonPremiumState.textContent = state.season.premium ? "Premium track on" : "Free track";
    }
    if (els.unlockPassBtn) {
      els.unlockPassBtn.disabled = state.season.premium;
      els.unlockPassBtn.textContent = state.season.premium
        ? "Premium active"
        : `Unlock premium · 💎 ${PREMIUM_PRICE}`;
    }
  }

  function rewardLabel(reward) {
    if (!reward) return "-";
    if (reward.skin) {
      const skin = SKINS.find((item) => item.id === reward.skin);
      return skin ? `Skin: ${skin.name}` : "Skin";
    }
    if (reward.coins) return `🪙 ${formatNum(reward.coins)}`;
    if (reward.gems) return `💎 ${formatNum(reward.gems)}`;
    if (reward.passes) return `🎟️ ${reward.passes}`;
    if (reward.stamps) return `✨ ${reward.stamps}`;
    if (reward.shields) return `🛡️ ${reward.shields}`;
    if (reward.boost) return `⚡ ${reward.boost * 15}m XP`;
    return "-";
  }

  function grantReward(reward) {
    if (!reward) return "Nothing";
    const labels = [];
    if (reward.skin) {
      const skin = SKINS.find((item) => item.id === reward.skin);
      if (!skin) return "Nothing";
      if (state.skins.owned.includes(reward.skin)) {
        addCoins(200);
        labels.push("🪙 200 (skin owned)");
      } else {
        state.skins.owned.push(reward.skin);
        labels.push(`Skin: ${skin.name}`);
        renderSkins();
      }
    }
    if (reward.coins) { addCoins(reward.coins); labels.push(`🪙 ${formatNum(reward.coins)}`); }
    if (reward.gems) { addGems(reward.gems); labels.push(`💎 ${formatNum(reward.gems)}`); }
    if (reward.passes) {
      const pass = addPasses(reward.passes, { notifyOverflow: false });
      if (pass.granted) labels.push(`🎟️ ${pass.granted}`);
      if (pass.overflow) labels.push(`🪙 ${formatNum(pass.coins)} (passes full)`);
    }
    if (reward.stamps) { addStamps(reward.stamps); labels.push(`✨ ${reward.stamps}`); }
    if (reward.shields) { addShields(reward.shields); labels.push(`🛡️ ${reward.shields}`); }
    if (reward.boost) {
      state.boosts.xpUntil = Math.max(Date.now(), state.boosts.xpUntil) + reward.boost * BOOST_MS;
      updateBoostUI();
      labels.push(`⚡ ${reward.boost * 15}m 2× XP`);
    }
    syncWallet();
    saveSoon();
    return labels.join(" · ");
  }

  function canClaimTier(tier, track) {
    if (state.season.xp < tier.xp) return false;
    if (track === "premium") {
      if (!state.season.premium) return false;
      return !state.season.premiumClaimed.includes(tier.tier);
    }
    return !state.season.freeClaimed.includes(tier.tier);
  }

  function renderPassTrack() {
    let claimedCount = 0;
    els.passTrack.innerHTML = PASS_TIERS.map((tier) => {
      const reached = state.season.xp >= tier.xp;
      const freeDone = state.season.freeClaimed.includes(tier.tier);
      const premDone = state.season.premiumClaimed.includes(tier.tier);
      if (freeDone) claimedCount += 1;
      if (premDone) claimedCount += 1;
      const freeReady = canClaimTier(tier, "free");
      const premReady = canClaimTier(tier, "premium");
      const premLocked = !state.season.premium;
      return `
        <article class="pass-tier${reached ? " is-reached" : ""}">
          <div class="pass-tier__no">${tier.tier}<small>${formatNum(tier.xp)} XP</small></div>
          <div class="tier-reward">
            <span class="tier-reward__label">Free</span>
            <span class="tier-reward__value">${rewardLabel(tier.free)}</span>
            <button class="btn ${freeReady ? "btn--lime" : "btn--ghost btn--dark"}" type="button" data-tier="${tier.tier}" data-track="free" ${freeReady ? "" : "disabled"}>${freeDone ? "Claimed" : freeReady ? "Claim" : reached ? "Claimed" : "Locked"}</button>
          </div>
          <div class="tier-reward is-premium">
            <span class="tier-reward__label">Plus</span>
            <span class="tier-reward__value">${premLocked ? "🔒 " : ""}${rewardLabel(tier.premium)}</span>
            <button class="btn ${premReady ? "btn--gold" : "btn--ghost btn--dark"}" type="button" data-tier="${tier.tier}" data-track="premium" ${premReady ? "" : "disabled"}>${premDone ? "Claimed" : premLocked ? "Get pass" : premReady ? "Claim" : reached ? "Claimed" : "Locked"}</button>
          </div>
        </article>
      `;
    }).join("");
    els.tierCount.textContent = `${claimedCount} / ${PASS_TIERS.length * 2}`;
  }

  function renderPass() {
    syncSeason();
    renderQuests();
    renderWeeklies();
    renderPassTrack();
    syncTabDots();
  }

  function claimTier(tierNumber, track) {
    const tier = PASS_TIERS.find((item) => item.tier === Number(tierNumber));
    if (!tier || !canClaimTier(tier, track)) {
      return;
    }
    const reward = track === "premium" ? tier.premium : tier.free;
    const label = grantReward(reward);
    if (track === "premium") {
      state.season.premiumClaimed.push(tier.tier);
    } else {
      state.season.freeClaimed.push(tier.tier);
    }
    saveNow();
    renderPass();
    syncWallet();
    playSound("coin");
    confetti(30);
    pushToast({ icon: track === "premium" ? "👑" : "🎁", title: `Tier ${tier.tier} claimed`, text: label });
  }

  function unlockPremium() {
    if (state.season.premium) {
      pushToast({ icon: "👑", title: "Premium already on", text: "Go claim the gold track." });
      return;
    }
    if (!spendCurrency("gems", PREMIUM_PRICE)) {
      return;
    }
    state.season.premium = true;
    saveNow();
    renderPass();
    syncWallet();
    playSound("level");
    confetti(50);
    pushToast({ icon: "👑", title: "Premium track unlocked", text: "Collect your unlocked rewards." });
  }

  /* ------------------------------------------------------------------ store */

  function renderStore() {
    syncWallet();
    syncPasses();
    syncPlus();
    syncSpinStatus();
    syncDailyUI();
    syncOffer();
    renderSkins();
    renderPowerShop();
    renderWheel();
  }

  function updateBoostUI() {
    if (!els.boostLabel || !els.boostBtn) {
      return;
    }
    const active = boostActive();
    els.boostLabel.textContent = active
      ? `2× XP · ${formatClock(state.boosts.xpUntil - Date.now())}`
      : "2× XP";
    els.boostBtn.classList.toggle("is-active", active);
    els.boostBtn.setAttribute("aria-label", active
      ? `Double XP is on for ${formatClock(state.boosts.xpUntil - Date.now())}. Open the shop.`
      : "Open the shop to buy double XP.");
  }

  function syncSpinStatus() {
    if (!els.spinStatus) return;
    const left = freeSpinsLeft();
          els.spinStatus.textContent = left > 0
      ? `${left} free spin${left === 1 ? "" : "s"} tonight.`
      : "Free spin used. Open the wheel for another.";
    if (els.openSpinBtn) {
      els.openSpinBtn.textContent = left > 0 ? "Spin free" : "Open wheel";
    }
    if (els.spinBtn) {
      els.spinBtn.disabled = spinBusy;
      els.spinBtn.textContent = spinBusy
        ? "Spinning..."
        : left > 0
          ? "Spin free"
          : state.wallet.gems >= EXTRA_SPIN_PRICE
            ? `Spin · 💎 ${EXTRA_SPIN_PRICE}`
            : "Get gems";
    }
  }

  function offerTimeLeft() {
    const now = new Date();
    const end = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0);
    return end.getTime() - now.getTime();
  }

  function syncOffer() {
    if (!els.buyOfferBtn || !els.offerTimer) return;
    const bought = state.store.offerDate === todayKey();
    els.buyOfferBtn.disabled = bought;
    els.buyOfferBtn.textContent = bought ? "Bought tonight" : `💎 ${OFFER.price}`;
    els.offerTimer.textContent = bought ? "Back tomorrow" : `Ends in ${formatClock(offerTimeLeft())}`;
  }

  function buyOffer() {
    if (state.store.offerDate === todayKey()) {
      pushToast({ icon: "💼", title: "Already got the drop", text: "The next bundle lands tomorrow." });
      return;
    }
    if (!spendCurrency("gems", OFFER.price)) {
      return;
    }
    state.store.offerDate = todayKey();
    addCoins(OFFER.coins);
    addStamps(OFFER.stamps);
    addPasses(OFFER.passes);
    saveNow();
    renderStore();
    playSound("coin");
    confetti(36);
    pushToast({
      icon: "💼",
      title: "Corner drop claimed",
      text: `🪙 ${formatNum(OFFER.coins)} · ✨ ${OFFER.stamps} · 🎟️ ${OFFER.passes}`
    });
  }

  function renderSkins() {
    if (!els.skinGrid) return;
    const palettes = {
      classic: ["#f6e8d3", "#fffaf1", "#ff3d8b"],
      pink: ["#ffd3e3", "#ffe8f1", "#ff3d8b"],
      lime: ["#e7f5b7", "#f3fbd8", "#6d8d00"],
      midnight: ["#1b1322", "#2a1e34", "#d7ff4a"],
      gold: ["#eac25c", "#fff6d7", "#7c3b09"]
    };
    els.skinGrid.innerHTML = SKINS.map((skin) => {
      const owned = state.skins.owned.includes(skin.id);
      const equipped = state.skins.equipped === skin.id;
      const pal = palettes[skin.id] || palettes.classic;
      const price = skin.currency === "coins"
        ? `🪙 ${formatNum(skin.price)}`
        : skin.currency === "gems"
          ? `💎 ${formatNum(skin.price)}`
          : skin.currency === "exclusive"
            ? "Pass reward"
            : "Free";
      let action = "";
      if (equipped) {
        action = '<button class="btn btn--ghost btn--dark" type="button" disabled>Wearing</button>';
      } else if (owned) {
        action = '<button class="btn btn--lime" type="button" data-skin-action="equip">Equip</button>';
      } else if (skin.currency === "exclusive") {
        action = '<button class="btn btn--ghost btn--dark" type="button" disabled>Pass reward</button>';
      } else {
        action = `<button class="btn btn--primary" type="button" data-skin-action="buy">Get</button>`;
      }
      return `
        <article class="skin-card${equipped ? " is-equipped" : ""}" data-skin-id="${skin.id}">
          <div class="skin-preview" style="--preview-paper:${pal[0]};--preview-cell:${pal[1]};--preview-mark:${pal[2]}" aria-hidden="true">
            ${Array.from({ length: 25 }, (_, i) => `<span class="${[0, 6, 18, 24].includes(i) ? "is-stamp" : ""}"></span>`).join("")}
          </div>
          <h3 class="skin-card__name">${skin.name}</h3>
          <p class="skin-card__desc">${skin.desc}</p>
          <div class="skin-card__foot">
            <span class="skin-card__price">${price}</span>
            ${action}
          </div>
        </article>
      `;
    }).join("");
    if (els.skinCount) {
      els.skinCount.textContent = `${state.skins.owned.length} / ${SKINS.length}`;
    }
  }

  function setSkin(id) {
    const skin = SKINS.find((item) => item.id === id);
    if (!skin) return;
    const owned = state.skins.owned.includes(id);
    if (!owned) {
      if (skin.currency === "exclusive") {
        pushToast({ icon: "🔒", title: "Pass exclusive", text: "Claim the Plus track to unlock this skin." });
        return;
      }
      if (skin.currency === "coins" || skin.currency === "gems") {
        if (!spendCurrency(skin.currency, skin.price)) return;
        state.skins.owned.push(id);
        playSound("coin");
      }
    }
    state.skins.equipped = id;
    if (els.card) els.card.dataset.skin = id;
    saveNow();
    renderSkins();
    pushToast({ icon: "👕", title: `${skin.name} equipped`, text: "The card changed up." });
    playSound("tap");
  }

  function renderPowerShop() {
    if (!els.powerShop) return;
    els.powerShop.innerHTML = POWERUPS.map((power) => {
      let actions = "";
      if (power.id === "stamp") {
        actions = `
          <button class="btn btn--lime" type="button" data-power="stamp" data-qty="1">1 · 🪙 ${power.price}</button>
          <button class="btn btn--ghost btn--dark" type="button" data-power="stamp" data-qty="5">5 · 🪙 ${formatNum(power.bundlePrice)}</button>
        `;
      } else if (power.id === "boost") {
        actions = `<button class="btn btn--gold" type="button" data-power="boost">Get · 💎 ${power.price}</button>`;
      } else if (power.id === "shield") {
        actions = `<button class="btn btn--ghost btn--dark" type="button" data-power="shield">Get · 💎 ${power.price}</button>`;
      }
      const owned = power.id === "stamp"
        ? `You have ${state.wallet.stamps}.`
        : power.id === "shield"
          ? `You have ${state.wallet.shields}.`
          : power.desc;
      return `
        <article class="power-card">
          <span class="power-card__icon" aria-hidden="true">${power.icon}</span>
          <div class="power-card__copy">
            <strong>${power.name}</strong>
            <small>${owned}</small>
          </div>
          <div class="power-card__actions">${actions}</div>
        </article>
      `;
    }).join("");
  }

  function buyPower(id, qty = 1) {
    const power = POWERUPS.find((item) => item.id === id);
    if (!power) return;
    if (id === "stamp") {
      const amount = Number(qty) === 5 ? 5 : 1;
      const price = amount === 5 ? power.bundlePrice : power.price;
      if (!spendCurrency("coins", price)) return;
      addStamps(amount);
      pushToast({ icon: "✨", title: `+${amount} Lucky Stamp${amount === 1 ? "" : "s"}`, text: `-${formatNum(price)} coins` });
    } else if (id === "boost") {
      if (!spendCurrency("gems", power.price)) return;
      state.boosts.xpUntil = Math.max(Date.now(), state.boosts.xpUntil) + BOOST_MS;
      updateBoostUI();
      recordQuest("power");
      pushToast({ icon: "⚡", title: "2× XP on", text: "15 minutes. Go get your XP." });
    } else if (id === "shield") {
      if (!spendCurrency("gems", power.price)) return;
      addShields(1);
      pushToast({ icon: "🛡️", title: "Streak Shield added", text: "One saved streak in the bag." });
    }
    saveNow();
    renderStore();
    updateBoostUI();
    playSound("coin");
  }

  function renderWheel() {
    if (!els.wheel || !els.wheelLabels || els.wheelLabels.childElementCount) return;
    els.wheelLabels.innerHTML = WHEEL.map((prize, index) => `
      <span style="--a:${index * 45 + 22.5}deg"><span><em>${prize.icon}</em>${prize.label}</span></span>
    `).join("");
  }

  function pickWheelIndex() {
    const total = WHEEL.reduce((sum, prize) => sum + prize.weight, 0);
    let roll = Math.random() * total;
    for (let index = 0; index < WHEEL.length; index += 1) {
      roll -= WHEEL[index].weight;
      if (roll <= 0) return index;
    }
    return WHEEL.length - 1;
  }

  function openSpin() {
    renderWheel();
    syncSpinStatus();
    if (els.spinResult) els.spinResult.textContent = "One free spin today. Make it count.";
    openDialog(els.spinDialog, els.spinBtn);
    playSound("tap");
  }

  function startSpin() {
    if (spinBusy) return;
    ensureSpinDay();
    if (freeSpinsLeft() <= 0 && state.wallet.gems < EXTRA_SPIN_PRICE) {
      pushToast({ icon: "💎", title: "Need gems for a spin", text: "Earn gems from daily jobs and the pass." });
      hideDialog(els.spinDialog);
      showView("shop");
      return;
    }
    if (state.store.bonusSpins > 0) {
      state.store.bonusSpins -= 1;
    } else if (state.store.spins < freeSpinsAllowed()) {
      state.store.spins += 1;
    } else if (!spendCurrency("gems", EXTRA_SPIN_PRICE)) {
      return;
    }
    spinBusy = true;
    syncSpinStatus();
    if (els.spinResult) els.spinResult.textContent = "Round and round...";
    playSound("spin");
    const index = pickWheelIndex();
    const targetMod = (360 - (index * 45 + 22.5)) % 360;
    const currentMod = ((wheelAngle % 360) + 360) % 360;
    const delta = (targetMod - currentMod + 360) % 360;
    wheelAngle += 360 * 6 + delta;
    if (els.wheel) els.wheel.style.transform = `rotate(${wheelAngle}deg)`;
    window.setTimeout(() => {
      const prize = WHEEL[index];
      const reward = { [prize.type]: prize.amount };
      grantReward(reward);
      spinBusy = false;
      if (els.spinResult) els.spinResult.textContent = `You got ${prize.icon} ${prize.label === "1" || prize.label === "2" ? `${prize.label} ` : ""}${prize.type === "coins" ? "coins" : prize.type === "gems" ? "gems" : prize.type === "passes" ? `pass${prize.amount === 1 ? "" : "es"}` : "Lucky Stamp"}.`;
      syncSpinStatus();
      syncWallet();
      syncTabDots();
      saveNow();
      renderStore();
      playSound("coin");
      confetti(38);
    }, 3500);
  }

  /* -------------------------------------------------------------------- ads */

  function applyTheme() {
    const theme = state.settings.theme === "light" ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "light" ? "#f3e4cd" : "#150a1c");
  }

  function setTheme(theme) {
    if (!["light", "dark"].includes(theme) || state.settings.theme === theme) {
      return;
    }
    state.settings.theme = theme;
    applyTheme();
    syncSettings();
    saveNow();
    playSound("tap");
  }

  /* ------------------------------------------------------------- live city */

  function showMoment(kicker, title, sub, kind, duration) {
    if (!els.moment) {
      return 0;
    }
    const hold = Math.max(0, Number(duration) || 1800);
    window.clearTimeout(momentTimer);
    if (els.momentKicker) els.momentKicker.textContent = kicker;
    if (els.momentTitle) els.momentTitle.textContent = title;
    if (els.momentSub) els.momentSub.textContent = sub;
    els.moment.classList.remove("is-on", "is-gold", "is-wanted", "is-max", "is-payday", "is-near");
    void els.moment.offsetWidth;
    els.moment.classList.add("is-on");
    if (kind) els.moment.classList.add(kind);
    document.body.classList.add("is-moment");
    momentTimer = window.setTimeout(() => {
      if (els.moment) els.moment.classList.remove("is-on");
      document.body.classList.remove("is-moment");
    }, hold);
    if (liveRound) {
      liveRound.momentUntil = Math.max(liveRound.momentUntil || 0, Date.now() + hold + MOMENT_HOLD_PAD_MS);
    }
    return hold;
  }

  function triggerShake(strength) {
    if (!els.app || motionReduced()) {
      return;
    }
    window.clearTimeout(shakeTimer);
    els.app.classList.remove("is-shaking", "is-shaking-hard");
    void els.app.offsetWidth;
    els.app.classList.add(strength === "hard" ? "is-shaking-hard" : "is-shaking");
    shakeTimer = window.setTimeout(() => {
      if (els.app) els.app.classList.remove("is-shaking", "is-shaking-hard");
    }, 430);
  }

  function cashBurst(count) {
    if (!els.confetti || motionReduced()) {
      return;
    }
    const total = Math.max(6, Math.min(42, Number(count) || 16));
    for (let index = 0; index < total; index += 1) {
      const bill = document.createElement("span");
      bill.className = "cash-bill";
      bill.textContent = index % 3 === 0 ? "+" : "$";
      bill.style.setProperty("--x", `${(Math.random() - 0.5) * 78}vw`);
      bill.style.setProperty("--r", `${(Math.random() - 0.5) * 220}deg`);
      bill.style.setProperty("--d", `${2.2 + Math.random() * 1.4}s`);
      bill.style.setProperty("--delay", `${Math.random() * 0.22}s`);
      els.confetti.appendChild(bill);
      window.setTimeout(() => bill.remove(), 3900);
    }
  }

  function setWanted(combo, active) {
    const value = active ? Math.max(0, Number(combo) || 0) : 0;
    const level = active && value >= 10 ? "max" : active && value >= 5 ? "hot" : active && value > 0 ? "on" : "";
    if (document.body.dataset.wanted !== level) {
      document.body.dataset.wanted = level;
    }
    if (els.callHype) {
      els.callHype.classList.toggle("is-hot", active && value >= 5);
      els.callHype.classList.toggle("is-max", active && value >= 10);
    }
    if (!els.wantedStars) {
      return;
    }
    const lit = active ? Math.min(5, Math.ceil(value / 2)) : 0;
    Array.from(els.wantedStars.children).forEach((star, index) => {
      star.classList.toggle("is-lit", index < lit);
    });
  }

  function initCardParallax() {
    const card = els.card;
    if (!card || motionReduced() || !window.matchMedia("(pointer: fine)").matches) {
      return;
    }
    let frame = 0;
    const setTilt = (event) => {
      if (motionReduced()) return;
      if (frame) window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const x = Math.max(-1, Math.min(1, (event.clientX - rect.left) / rect.width * 2 - 1));
        const y = Math.max(-1, Math.min(1, (event.clientY - rect.top) / rect.height * 2 - 1));
        card.style.setProperty("--tilt-y", `${(x * 2.2).toFixed(2)}deg`);
        card.style.setProperty("--tilt-x", `${(-y * 1.7).toFixed(2)}deg`);
      });
    };
    const resetTilt = () => {
      card.style.setProperty("--tilt-y", "0deg");
      card.style.setProperty("--tilt-x", "0deg");
    };
    card.addEventListener("pointermove", setTilt, { passive: true });
    card.addEventListener("pointerleave", resetTilt, { passive: true });
    card.addEventListener("pointercancel", resetTilt, { passive: true });
  }

  /* ------------------------------------------------------------------ clock */

  function startClock() {
    window.setInterval(tickClock, 1000);
    tickClock();
  }

  function tickClock() {
    const passesBefore = state.passes.count;
    refreshPasses();
    if (!isRoundLive()) syncPasses();
    updateBoostUI();
    syncOffer();
    if (passesBefore !== state.passes.count) {
      syncTabDots();
      saveSoon();
    }
    if (lastRenderedView === "pass") {
      syncSeason();
    }
  }

  /* ------------------------------------------------------------------ sound */

  function preloadSounds() {
    Object.entries(SFX).forEach(([name, src]) => {
      const audio = new Audio(src);
      audio.preload = "auto";
      audio.load();
      soundBank[name] = audio;
    });
  }

  /* ------------------------------------------------------------- navigation */

  function showView(name) {
    if (!["play", "shop", "pass", "stats", "settings"].includes(name)) {
      return;
    }

    lastRenderedView = name;
    els.views.forEach((view) => {
      view.classList.toggle("is-active", view.dataset.view === name);
    });

    if (name === "shop") {
      state.crew.stats.shop++;
      if(!chromeOwned && storePrice)state.crew.stats.offers++;
      saveSoon();syncStoreFinish($("storeNote").textContent);
      renderStore();
    }
    if (name === "pass") {
      renderPass();
    }
    if (name === "play") {
      syncPasses();
      syncDailyUI();
    }

    els.tabs.forEach((tab) => {
      const active = tab.dataset.nav === name;
      tab.classList.toggle("is-active", active);
      if (active) {
        tab.setAttribute("aria-current", "page");
      } else {
        tab.removeAttribute("aria-current");
      }
    });

    if (name === "stats") {
      updateStats();
    }
    if (name === "settings") {
      syncSettings();
    }

    if (name !== "play") {
      pauseCallRound();
    } else {
      resumeCallRound();
    }

    window.scrollTo({ top: 0, behavior: motionReduced() ? "auto" : "smooth" });
    playSound("tap");
  }

  /* --------------------------------------------------------------- dealing */

  function dealNewCard() {
    if (isRoundLive()) {
      pushToast({ icon: "📣", title: "Round in progress", text: "Stop the round before you deal a new card." });
      return;
    }
    cancelBingoResult();
    if (liveRound && !liveRound.active) {
      liveRound = null;
    }
    state.card = createCard(state.deckId, state.mode);
    state.stats.cards += 1;
    if (!state.stats.decksPlayed.includes(state.deckId)) {
      state.stats.decksPlayed.push(state.deckId);
    }
    hideDialog(els.bingoDialog);
    saveNow();
    renderCard();
    syncPacks();
    syncModes();
    syncXp();
    updateStats();
    playSound("deal");
    buzz(6);
    checkAchievements(true);
    syncAll();
    saveNow();
  }

  function selectDeck(deckId) {
    if (!deckById(deckId) || deckId === state.deckId) {
      return;
    }
    if (isRoundLive()) {
      pushToast({ icon: "📣", title: "Round in progress", text: "Stop the round before you switch packs." });
      return;
    }
    state.deckId = deckId;
    saveNow();
    dealNewCard();
    if(!motionReduced()) $("district").animate([{transform:"translateX(-12px)",opacity:.3},{transform:"none",opacity:1}],{duration:260});
  }

  function setMode(mode) {
    if (validMode(mode)!==mode || mode === state.mode) {
      return;
    }
    if (isRoundLive()) {
      pushToast({ icon: "📣", title: "Round in progress", text: "Stop the round before you switch modes." });
      return;
    }
    state.mode = mode;
    saveNow();
    dealNewCard();
  }

  /* --------------------------------------------------------------- gameplay */

  function handleCell(index, button) {
    const cellData = state.card.cells[index];
    if (!cellData || cellData.free) {
      return;
    }

    if (isRoundLive()) {
      handleCallTap(index, button);
      return;
    }

    if (state.settings.playMode === "call") {
      pushToast({ icon: "📣", title: "Start a round first", text: "One pass. The caller shows the items." });
      if (els.callPanel) {
        els.callPanel.scrollIntoView({ behavior: motionReduced() ? "auto" : "smooth", block: "center" });
      }
      return;
    }

    const alreadyMarked = state.card.marked.includes(index);
    if (alreadyMarked) {
      state.card.marked = state.card.marked.filter((item) => item !== index);
      updateBoard();
      saveSoon();
      playSound("unmark");
      buzz(5);
      return;
    }

    markSquare(index, button);
  }

  function markSquare(index, button, options = {}) {
    const cellData = state.card.cells[index];
    if (!cellData || cellData.free || state.card.marked.includes(index)) {
      return false;
    }
    const showXpFloat = options.floatXp !== false;
    if(!isRoundLive() && state.settings.playMode==="free"){
      state.card.marked.push(index);
      updateBoard();saveNow();playSound("mark");buzz(8);
      const full=state.card.marked.length===25;
      const lines=completedLines();
      if(!state.card.won && (full || (state.mode!=="blackout" && lines.length))){
        state.card.won=true;
        els.bingoKicker.textContent="Free play";
        els.bingoTitle.textContent=state.mode==="blackout"?"Lockdown!":"Heist!";
        els.bingoText.textContent="Practice complete. Play a live run for crew XP and rewards.";
        els.bingoLines.textContent=state.mode==="blackout"?"Full card":lines[0].label;
        els.bingoCoins.textContent="Free play";els.bingoXp.textContent="Practice";
        $("trialEnd").hidden=$("encoreWin").hidden=$("gigRecap").hidden=$("rating").hidden=true;
        bingoAction="card";els.bingoNewBtn.textContent="New free card";
        saveNow();openBingoResultSoon(0);
      }
      return true;
    }

    const levelBefore = levelInfo(state.profile.xp).level;
    const key = todayKey();
    const hour = new Date().getHours();
    const markXp = 2 * xpMultiplier();

    state.card.marked.push(index);
    state.stats.marks += 1;
    state.stats.history[key] = (state.stats.history[key] || 0) + 1;
    if (hour >= 0 && hour < 5) {
      state.stats.nightOwl = true;
    }
    if (hour >= 5 && hour < 9) {
      state.stats.earlyBird = true;
    }
    addXp(2);
    addSeasonXp(1);
    recordQuest("marks");

    const allLines = completedLines();
    const newlyScored = allLines.filter((line) => !state.card.scoredLines.includes(line.label));
    let coinsEarned = 0;
    let lineXp = 0;
    if (newlyScored.length) {
      newlyScored.forEach((line) => state.card.scoredLines.push(line.label));
      state.stats.lines += newlyScored.length;
      state.stats.bestLines = Math.max(state.stats.bestLines, state.card.scoredLines.length);
      lineXp = newlyScored.length * 15 * xpMultiplier();
      addXp(newlyScored.length * 15);
      addCoins(newlyScored.length * 25);
      addSeasonXp(newlyScored.length * 8);
      coinsEarned += newlyScored.length * 25;
    }

    const fullCard = state.card.marked.length === 25;
    let justBlackedOut = false;

    if (state.mode === "blackout" && fullCard && !state.card.blackout) {
      state.card.blackout = true;
      state.stats.blackouts += 1;
      justBlackedOut = true;
      addXp(100);
      addCoins(100);
      addSeasonXp(40);
      coinsEarned += 100;
      if (!state.card.won) {
        state.card.won = true;
        state.stats.bingos += 1;
        recordQuest("bingos");
      }
    }

    if (!justBlackedOut && state.mode !== "blackout" && !state.card.won && allLines.length > 0) {
      state.card.won = true;
      state.stats.bingos += 1;
      recordQuest("bingos");
    }

    updateBoard();
    saveNow();
    updateTop();
    syncXp();
    updateStats();
    syncWallet();
    syncTabDots();
    const unlocked = checkAchievements(true);
    if (unlocked) {
      updateTop();
      syncXp();
      updateStats();
      saveNow();
    }
    const levelAfter = levelInfo(state.profile.xp).level;
    const leveledUp = levelAfter > levelBefore;

    const liveWin = isRoundLive();
    if (justBlackedOut) {
      playSound("blackout");
      buzz([35, 50, 35, 50, 90]);
      if (showXpFloat) floatXp(button, `+${markXp}`);
      celebrateBlackout(100 * xpMultiplier(), coinsEarned, leveledUp ? levelAfter : 0, !liveWin);
      return true;
    }

    if (state.mode !== "blackout" && newlyScored.length) {
      buzz([18, 28, 18]);
      if (showXpFloat) floatXp(button, `+${markXp}`);
      celebrateLines(newlyScored, lineXp, coinsEarned, leveledUp ? levelAfter : 0, !liveWin);
      return true;
    }

    playSound("mark");
    buzz(8);
    if (showXpFloat) floatXp(button, `+${markXp}`);
    return true;
  }

  function useLucky() {
    if (!isRoundLive() || !state.wallet.stamps) return;
    if (liveRound.locked || liveRound.paused) {
      return;
    }
    const index = liveRound.calls[liveRound.callIndex];
    const target = index == null ? null : els.grid.querySelector(`[data-index="${index}"]`);
    if (!target) {
      return;
    }
    liveRound.locked = true;
    liveRound.hits += 1;
    liveRound.combo += 1;
    liveRound.bestCombo = Math.max(liveRound.bestCombo, liveRound.combo);
    liveRound.assists++;
    liveRound.status[liveRound.callIndex]="hit";
    liveRound.lastResult="hit";
    matchFeedback(target);
    state.wallet.stamps -= 1;
    syncWallet();
    recordQuest("power");
    if (liveRound.golden) {
      grantGoldenCall(target);
      liveRound.golden = false;
    }
    applyHeatBonus(target);
    awardCallPoints(target,true);
    saveNow();
    renderStore();
    markSquare(index, target, { floatXp: false });
    if (state.card.won || state.card.blackout) {
      finishCallRound(true);
      return;
    }
    updateCallPanel();
    scheduleNextCall(380);
    pushToast({ icon: "✨", title: "Lucky stamp", text: "The called square daubed itself." });
  }

  /* ------------------------------------------------------------ call night */

  function isRoundLive() {
    return Boolean(liveRound && liveRound.active);
  }

  function callWindowFor(round = liveRound) {
    if (!round || !Array.isArray(round.calls)) {
      return CALL_MS;
    }
    if(round.tutorial && round.hits<2) return 10500+(round.kit?.extra || 0);
    const combo = round.combo || 0;
    const callsLeft = round.calls.length - (round.callIndex + 1);
    const lv = levelInfo(state.profile.xp).level;
    const distIdx = Math.max(0, DECKS.findIndex((d) => d.id === state.deckId));
    const lvCut = Math.min(2200, Math.max(0, lv - 1) * 200);
    const distCut = distIdx * 220;
    const bossCut = round.boss && round.boss.speedCut ? round.boss.speedCut : 0;
    let windowMs = CALL_MS;
    if (combo >= 12) {
      windowMs = 7000;
    } else if (combo >= 8) {
      windowMs = 7600;
    } else if (combo >= 4) {
      windowMs = 8200;
    }
    if (callsLeft <= 4) {
      windowMs = Math.min(windowMs, 7200);
    }
    const floor = round.boss ? 4600 : 5200;
    return Math.max(floor, windowMs - lvCut - distCut - bossCut) + (round.kit?.extra || 0);
  }

  function rushBonusFor(points) {
    return Math.min(30, Math.floor((Number(points) || 0) / 150));
  }

  function floatCallPoints(button, points, fast) {
    if (!button || motionReduced()) {
      return;
    }
    const rect = button.getBoundingClientRect();
    const floater = document.createElement("span");
    floater.className = `call-points${fast ? " is-fast" : ""}`;
    floater.textContent = `+${formatNum(points)} PTS${fast ? " · FAST" : ""}`;
    floater.style.left = `${Math.max(70,Math.min(window.innerWidth-70,rect.left+rect.width/2))}px`;
    floater.style.top = `${rect.top + rect.height * 0.4}px`;
    document.body.appendChild(floater);
    window.setTimeout(() => floater.remove(), 900);
  }

  function awardCallPoints(button,assisted=false) {
    if (!isRoundLive()) {
      return 0;
    }
    const windowMs = liveRound.windowMs || CALL_MS;
    const left = Math.max(0, liveRound.deadline - Date.now());
    const speed = liveRound.noFast ? 0 : Math.max(0, Math.min(1, left / windowMs));
    const fast = !assisted && speed >= 0.55;
    const points = 100 + Math.round(speed * 120) + Math.min(240, (liveRound.combo || 0) * 20);
    liveRound.points = (liveRound.points || 0) + points;
    if (fast) {
      liveRound.fastHits = (liveRound.fastHits || 0) + 1;
    }
    floatCallPoints(button, points, fast);
    return points;
  }

  function clearRoundTimers(round) {
    if (!round) {
      return;
    }
    window.clearTimeout(round.timeout);
    round.timeout = 0;
    window.clearTimeout(round.dangerTimer);
    round.dangerTimer = 0;
    window.clearTimeout(round.callAnimTimer);
    round.callAnimTimer = 0;
    window.clearTimeout(round.heatBannerTimer);
    round.heatBannerTimer = 0;
    window.clearTimeout(round.cardHitTimer);
    round.cardHitTimer = 0;
    window.clearInterval(round.interval);
    round.interval = 0;
    setCallUrgency(false);
    if (els.callPanel) {
      els.callPanel.classList.remove("is-calling", "is-golden");
    }
    stopVoice();
  }

  /* Studio Neural DJ Voice Sprite Player (strictly monolingual English US default, optional Spanish/Off) */
  const voiceEngine = {
    ctx: null,
    packs: {},
    loading: {},
    activeSrc: null,
    activeGain: null,
    lang: "en",
    voice: "en-US-ChristopherNeural"
  };

  function getVoiceLang() {
    const l = state && state.settings && state.settings.voiceLang;
    return l === "es" || l === "off" ? l : "en";
  }

  function stopVoice() {
    try {
      if (voiceEngine.activeSrc) {
        voiceEngine.activeSrc.stop();
        voiceEngine.activeSrc.disconnect();
      }
    } catch (_) {}
    voiceEngine.activeSrc = null;
    if (voiceEngine.activeGain) {
      try { voiceEngine.activeGain.disconnect(); } catch (_) {}
      voiceEngine.activeGain = null;
    }
  }

  function ensureVoiceLoaded(langOverride) {
    const lang = langOverride || getVoiceLang();
    if (lang === "off") return Promise.resolve(false);
    if (voiceEngine.packs[lang]) return Promise.resolve(true);
    if (voiceEngine.loading[lang]) return voiceEngine.loading[lang];
    const base = lang === "es" ? "sfx/announcer-es" : "sfx/announcer";
    voiceEngine.loading[lang] = (async () => {
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return false;
        if (!voiceEngine.ctx) voiceEngine.ctx = new AC();
        const [metaRes, audioRes] = await Promise.all([
          fetch(`${base}.json?v=63`),
          fetch(`${base}.mp3?v=63`)
        ]);
        if (!metaRes.ok || !audioRes.ok) {
          voiceEngine.loading[lang] = null;
          return false;
        }
        const meta = await metaRes.json();
        const raw = await audioRes.arrayBuffer();
        const buffer = await voiceEngine.ctx.decodeAudioData(raw);
        voiceEngine.packs[lang] = {
          buffer,
          clips: meta.clips || {},
          voice: meta.voice || (lang === "es" ? "es-US-AlonsoNeural" : "en-US-ChristopherNeural")
        };
        if (lang === getVoiceLang()) {
          voiceEngine.lang = lang;
          voiceEngine.voice = voiceEngine.packs[lang].voice;
        }
        return true;
      } catch (_) {
        voiceEngine.loading[lang] = null;
        return false;
      }
    })();
    return voiceEngine.loading[lang];
  }

  function playVoiceKey(rawKey, vol = 0.96) {
    const lang = getVoiceLang();
    if (!state.settings.sound || lang === "off" || !rawKey) return false;
    const key = String(rawKey).trim().toLowerCase().replace(/\s+/g, " ");
    const fire = (useLang) => {
      const pack = voiceEngine.packs[useLang] || voiceEngine.packs.en;
      if (!pack || !pack.buffer || !pack.clips) return false;
      const norm = key.replace(/^([heist])-(\d+)$/, "$1 $2");
      const slice = pack.clips[key] || pack.clips[norm];
      if (!slice) {
        // If optional Spanish pack doesn't have an English icon name, fall back to English sprite cleanly
        if (useLang !== "en" && voiceEngine.packs.en) return fire("en");
        return false;
      }
      try {
        if (voiceEngine.ctx.state === "suspended") {
          voiceEngine.ctx.resume().catch(() => {});
        }
        stopVoice();
        const src = voiceEngine.ctx.createBufferSource();
        const gain = voiceEngine.ctx.createGain();
        src.buffer = pack.buffer;
        gain.gain.value = vol;
        src.connect(gain).connect(voiceEngine.ctx.destination);
        const start = Math.max(0, slice[0] - 0.008);
        const dur = Math.min(pack.buffer.duration - start, slice[1] + 0.035);
        src.start(0, start, dur);
        voiceEngine.activeSrc = src;
        voiceEngine.activeGain = gain;
        src.onended = () => {
          if (voiceEngine.activeSrc === src) {
            voiceEngine.activeSrc = null;
            voiceEngine.activeGain = null;
          }
        };
        return true;
      } catch (_) {
        return false;
      }
    };
    if (voiceEngine.packs[lang]) return fire(lang);
    ensureVoiceLoaded(lang).then((ok) => { if (ok) fire(lang); });
    return true;
  }

  function syncVoiceLangUI() {
    const lang = getVoiceLang();
    document.querySelectorAll("[data-voice-lang]").forEach((btn) => {
      const on = btn.getAttribute("data-voice-lang") === lang;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-checked", String(on));
    });
  }

  function setVoiceLang(lang) {
    const next = lang === "es" || lang === "off" ? lang : "en";
    state.settings.voiceLang = next;
    voiceEngine.lang = next;
    stopVoice();
    saveNow();
    syncVoiceLangUI();
    if (next !== "off") {
      ensureVoiceLoaded(next).then((ok) => {
        if (ok) playVoiceKey("__READY__", 0.9);
      });
    }
  }

  // Preload English US studio voice sprite on first user touch/click for zero-latency first call
  window.addEventListener("pointerdown", () => { ensureVoiceLoaded(getVoiceLang()); }, { once: true, passive: true });
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-voice-lang]");
    if (btn) setVoiceLang(btn.getAttribute("data-voice-lang"));
  });
  window.addEventListener("DOMContentLoaded", () => { syncVoiceLangUI(); }, { once: true });
  setTimeout(syncVoiceLangUI, 120);

  window.AHVoice = {
    play: (text) => playVoiceKey(text, 0.96),
    hype: (code) => playVoiceKey(code, 1.0),
    preload: (l) => ensureVoiceLoaded(l || getVoiceLang()),
    setLang: setVoiceLang,
    stop: stopVoice,
    status: () => {
      const lang = getVoiceLang();
      const pack = voiceEngine.packs[lang];
      return {
        engine: "neural-sprite",
        lang,
        voice: (pack && pack.voice) || (lang === "es" ? "es-US-AlonsoNeural" : "en-US-ChristopherNeural"),
        loaded: Boolean(pack),
        clipCount: pack && pack.clips ? Object.keys(pack.clips).length : 0,
        robotTtsRemoved: true
      };
    }
  };

  function scheduleNextCall(delay) {
    if (!isRoundLive()) {
      return;
    }
    window.clearTimeout(liveRound.timeout);
    const momentWait = Math.max(0, (liveRound.momentUntil || 0) - Date.now());
    const wait = Math.max(Number(delay) || 0, momentWait);
    liveRound.timeout = window.setTimeout(() => {
      if (!isRoundLive()) {
        return;
      }
      nextCall();
    }, wait);
  }

  function speakCall(text) {
    if (!state.settings.sound || !text) {
      return;
    }
    playVoiceKey(text, 0.96);
  }

  function startCallRound(preview=false) {
    if (isRoundLive()) {
      return;
    }
    cancelBingoResult();
    refreshPasses();
    const boardCost = (preview !== true && state.heist && state.heist.boards === 2) ? 2 : 1;
    if (state.passes.count < boardCost) {
      updateCallPanel();
      openPassDialog();
      return;
    }

    const trial=preview===true && !state.crew.trialUsed && !chromeOwned && Boolean(storePrice);
    if(trial){state.crew.trialUsed=true;state.crew.stats.trials++;}
    $("trialEnd").hidden=true;
    const today=todayKey();
    if(!state.crew.firstRun)state.crew.firstRun=today;
    if(today===addDaysKey(state.crew.firstRun,1))state.crew.dayOne=true;
    if(today===addDaysKey(state.crew.firstRun,7))state.crew.daySeven=true;
    state.crew.stats.starts++;
    const kit=Crew.kit(state.crew);
    const initialCoins=state.wallet.coins, initialXp=state.profile.xp;
    const tutorial=!state.flags.onboarded;
    if(tutorial) { state.flags.onboarded=true; addXp(15); }
    const ante = (preview !== true && state.heist && state.heist.ante > 0 && state.wallet.coins >= state.heist.ante)
      ? state.heist.ante : 0;
    if (ante > 0) {
      state.wallet.coins -= ante;
      syncWallet();
    }
    state.passes.count -= boardCost;
    if (!state.passes.nextAt) {
      state.passes.nextAt = Date.now() + passRegenMs();
    }
    state.settings.playMode = "call";
    syncPasses();
    syncTabDots();
    dealNewCard();
    let calls = shuffle(
      state.card.cells
        .map((cell, index) => (cell.free ? -1 : index))
        .filter((index) => index >= 0)
    );
    let dailySeed = "";
    if (window.AHHeist && window.AHHeist.prepareSeededRound) {
      const seeded = window.AHHeist.prepareSeededRound(state.deckId, state.mode);
      if (seeded && seeded.card && Array.isArray(seeded.calls)) {
        state.card = seeded.card;
        calls = seeded.calls;
        dailySeed = seeded.seedKey || "";
        renderCard();
      }
    }
    state.card.paid = true;
    state.stats.rounds += 1;
    recordWeekly("rounds");
    growPot(LOOP.potStartGrow);
    recordMastery(state.card.deckId, 1);

    liveRound = {
      tutorial, trial, kit, charge:kit.charge, assists:0, revealed:false,
      boardCost, dailySeed, ante, rescued: false,
      initialCoins, initialXp,
      active: true,
      finished: false,
      won: false,
      calls,
      callIndex: -1,
      hits: 0,
      misses: 0,
      wrongPenaltyUsed: false,
      combo: 0,
      bestCombo: 0,
      points: 0,
      fastHits: 0,
      rushBonus: 0,
      golden: false,
      callsSinceGolden: 0,
      momentUntil: 0,
      heatClaimed: new Set(),
      bonus: 0,
      streak: 0,
      streakBonus: 0,
      passEarned: 0,
      locked: true,
      paused: false,
      deadline: 0,
      windowMs: CALL_MS,
      timeout: 0,
      interval: 0,
      dangerTimer: 0,
      lastResult: null,
      lastTick: 0,
      tensionSoundPlayed: false,
      getawayHold: 0,
      status: new Array(calls.length).fill("pending"),
      startedAt: Date.now()
    };

    syncTour();
    setPlayFocus(true);
    liveRound.interval = window.setInterval(tickCallRound, 100);
    updateCallPanel();
    scheduleNextCall(300);
    playSound("deal");
    saveNow();
    window.scrollTo({top:0,behavior:"instant"});
    if (window.AHHeist && window.AHHeist.onRoundStart) window.AHHeist.onRoundStart(liveRound);
    if (window.AHHooks && window.AHHooks.onRoundStart) window.AHHooks.onRoundStart(liveRound);
    if (window.AHArcade && window.AHArcade.onRoundStart) window.AHArcade.onRoundStart(liveRound);
  }

  function nextCall() {
    if (!isRoundLive()) {
      return;
    }
    window.clearTimeout(liveRound.timeout);
    liveRound.timeout = 0;
    els.callPanel.classList.remove("is-danger");

    if (liveRound.callIndex >= 0 && liveRound.status[liveRound.callIndex] === "pending") {
      liveRound.status[liveRound.callIndex] = "miss";
    }

    if (liveRound.callIndex + 1 >= liveRound.calls.length) {
      finishCallRound(false);
      return;
    }

    liveRound.callIndex += 1;
    while (
      liveRound.callIndex < liveRound.calls.length &&
      state.card.marked.includes(liveRound.calls[liveRound.callIndex])
    ) {
      liveRound.status[liveRound.callIndex] = "hit";
      liveRound.callIndex += 1;
    }
    if (liveRound.callIndex >= liveRound.calls.length) {
      finishCallRound(false);
      return;
    }

    liveRound.revealed=false;liveRound.noFast=false;
    liveRound.locked = false;
    liveRound.lastResult = null;
    liveRound.lastTick = 0;
    liveRound.wrongPenaltyUsed = false;
    liveRound.callsSinceGolden = (liveRound.callsSinceGolden || 0) + 1;
    liveRound.golden = liveRound.callsSinceGolden >= LOOP.goldenPity || Math.random() < LOOP.goldenChance;
    if (liveRound.golden) liveRound.callsSinceGolden = 0;
    liveRound.windowMs = callWindowFor(liveRound);
    liveRound.deadline = Date.now() + liveRound.windowMs;
    updateCallPanel();
    if (els.callPanel) {
      els.callPanel.classList.remove("is-calling");
      void els.callPanel.offsetWidth;
      els.callPanel.classList.add("is-calling");
      window.clearTimeout(liveRound.callAnimTimer);
      liveRound.callAnimTimer = window.setTimeout(() => {
        if (els.callPanel) els.callPanel.classList.remove("is-calling");
      }, 700);
    }
    if (els.callTimerFill) {
      els.callTimerFill.style.width = "100%";
    }
    if (els.callTimer) {
      els.callTimer.classList.remove("is-low");
    }
    const phrase = state.card.cells[liveRound.calls[liveRound.callIndex]].text;
    playSound("call");
    speakCall(phrase);
    if (window.AHHeist && window.AHHeist.onCall) window.AHHeist.onCall(liveRound, liveRound.calls[liveRound.callIndex]);
  }

  function roundStillWinnable() {
    if (!liveRound || !Array.isArray(liveRound.status)) {
      return true;
    }
    const missed = new Set();
    liveRound.status.forEach((status, index) => {
      if (status === "miss") {
        missed.add(liveRound.calls[index]);
      }
    });
    if (!missed.size) {
      return true;
    }
    if (state.card.mode === "blackout") {
      return false;
    }
    if (state.mode==="pattern") return !Night.goal(state.deckId,state.mode).cells.some(i=>missed.has(i));
    return LINES.some((line) => line.cells.every((index) => !missed.has(index)));
  }

  function endDeadRound() {
    const round = liveRound;
    if (window.AHHooks && window.AHHooks.tryRescue && window.AHHooks.tryRescue(round)) {
      return;
    }
    round.cutShort = true;
    window.setTimeout(() => {
      if (liveRound === round && isRoundLive()) {
        finishCallRound(false);
      }
    }, 650);
  }

  function tickCallRound() {
    if (!isRoundLive() || liveRound.paused || liveRound.locked) {
      return;
    }
    const windowMs = liveRound.windowMs || CALL_MS;
    const left = liveRound.deadline - Date.now();
    const percent = Math.max(0, Math.min(1, left / windowMs));
    if (els.callTimerFill) {
      els.callTimerFill.style.width = `${(percent * 100).toFixed(1)}%`;
    }
    if (els.callTimer) {
      els.callTimer.classList.toggle("is-low", left <= CALL_LOW_MS);
    }
    updateCallRing(left);

    const seconds = Math.max(0, Math.ceil(left / 1000));
    if (seconds > 0 && seconds <= 2 && seconds !== liveRound.lastTick) {
      liveRound.lastTick = seconds;
      playSound(seconds <= 1 ? "urgent" : "tick");
      buzz(seconds <= 1 ? 18 : 6);
    }

    if (left <= 0) {
      if(liveRound.kit.rewinds>0){
        liveRound.kit.rewinds--;
        liveRound.deadline=Date.now()+liveRound.windowMs;
        liveRound.lastTick=0;
        liveRound.noFast=true;
        playSound("spin");updateCallPanel();
        $("liveTask").textContent="Rewind • try again";
        return;
      }
      liveRound.locked = true;
      liveRound.lastResult = "miss";
      liveRound.status[liveRound.callIndex] = "miss";
      liveRound.combo = 0;
      liveRound.misses += 1;
      setCallUrgency(false);
      playSound("miss");
      buzz([20, 30, 20]);
      if (window.AHHeist && window.AHHeist.onMiss) window.AHHeist.onMiss(liveRound);
      if (!isRoundLive()) return;
      updateCallPanel();
      if (!roundStillWinnable()) {
        endDeadRound();
        return;
      }
      scheduleNextCall(260);
    }
  }

  function handleCallTap(index, button) {
    if (!isRoundLive() || liveRound.paused) {
      return;
    }
    if (liveRound.locked) {
      return;
    }

    if (index !== liveRound.calls[liveRound.callIndex]) {
      if(liveRound.kit.guard>0){
        liveRound.kit.guard--;liveRound.misses++;
        playSound("tick");updateCallPanel();
        $("liveTask").textContent="Saved • combo kept";
        return;
      }
      liveRound.combo = 0;
      liveRound.misses += 1;
      liveRound.lastResult = null;
      const cut = !liveRound.wrongPenaltyUsed;
      if (cut) {
        liveRound.wrongPenaltyUsed = true;
        liveRound.deadline = Math.max(Date.now() + 450, liveRound.deadline - 900);
      }
      if (button) {
        button.classList.remove("is-wrong");
        void button.offsetWidth;
        button.classList.add("is-wrong");
        window.setTimeout(() => button.classList.remove("is-wrong"), 380);
        floatXp(button, cut ? "-0.9s" : "×0");
      }
      flashCallDanger();
      playSound("miss");
      buzz([16, 28, 16]);
      if (window.AHHeist && window.AHHeist.onMiss) window.AHHeist.onMiss(liveRound);
      if (!isRoundLive()) return;
      updateCallPanel();
      return;
    }

    liveRound.locked = true;
    liveRound.hits += 1;
    liveRound.combo += 1;
    liveRound.bestCombo = Math.max(liveRound.bestCombo, liveRound.combo);
    liveRound.lastResult = "hit";
    liveRound.status[liveRound.callIndex] = "hit";
    if (liveRound.golden) {
      grantGoldenCall(button);
      liveRound.golden = false;
    }
    applyHeatBonus(button);
    awardCallPoints(button);
    matchFeedback(button);
    if (button) {
      button.classList.add("is-call-hit");
      window.setTimeout(() => button.classList.remove("is-call-hit"), 480);
    }
    if (els.card && !motionReduced()) {
      els.card.classList.remove("is-rush-hit");
      void els.card.offsetWidth;
      els.card.classList.add("is-rush-hit");
      window.clearTimeout(liveRound.cardHitTimer);
      liveRound.cardHitTimer = window.setTimeout(() => els.card?.classList.remove("is-rush-hit"), 520);
    }
    markSquare(index, button, { floatXp: false });
    if ([3, 5, 8, 12].includes(liveRound.combo)) {
      playSound("combo");
    }
    if (window.AHHeist && window.AHHeist.onHit) window.AHHeist.onHit(liveRound, index, button);
    if (window.AHHooks && window.AHHooks.onHit) window.AHHooks.onHit(liveRound, index, button);
    if (window.AHArcade && window.AHArcade.onHit) window.AHArcade.onHit(liveRound);

    if (state.card.won || state.card.blackout) {
      if (window.AHHeist && window.AHHeist.interceptWin && window.AHHeist.interceptWin(liveRound)) {
        return;
      }
      finishCallRound(true);
      return;
    }
    updateCallPanel();
    scheduleNextCall(380);
  }

  function skipCall() {
    if (!isRoundLive() || liveRound.paused || liveRound.locked) {
      return;
    }
    liveRound.locked = true;
    liveRound.combo = 0;
    liveRound.misses += 1;
    liveRound.lastResult = "miss";
    liveRound.status[liveRound.callIndex] = "miss";
    setCallUrgency(false);
    updateCallPanel();
    playSound("tick");
    if (!roundStillWinnable()) {
      endDeadRound();
      return;
    }
    scheduleNextCall(180);
  }

  function stopCallRound(message = "") {
    if (!liveRound) {
      updateCallPanel();
      return;
    }
    const wasLive = isRoundLive();
    const refund = wasLive && !liveRound.trial && liveRound.callIndex < 2 && liveRound.hits === 0;
    const refundQty = (liveRound && liveRound.boardCost) || 1;
    const refundAnte = (liveRound && liveRound.ante) || 0;
    clearRoundTimers(liveRound);
    liveRound = null;
    if (window.AHHeist && window.AHHeist.onRoundStop) window.AHHeist.onRoundStop();
    if (window.AHHooks && window.AHHooks.onRoundStop) window.AHHooks.onRoundStop();
    if (window.AHArcade && window.AHArcade.onRoundStop) window.AHArcade.onRoundStop();
    if (refund) {
      addPasses(refundQty, { notifyOverflow: false });
      if (refundAnte > 0) addCoins(refundAnte);
      message = "";
      pushToast({ icon: "🎟️", title: "Ticket returned", text: "You left before the second call, so this run was free." });
    }
    setPlayFocus(false);
    updateCallPanel();
    saveNow();
    if (wasLive) {state.crew.stats.quits++;syncTour();saveNow();stopVoice();}
    if (wasLive && message) {
      pushToast({ icon: "⏹️", title: "Night stopped", text: message });
    }
  }

  function setFreePlay() {
    cancelBingoResult();
    if (isRoundLive()) {
      stopCallRound("No rewards. The night is spent.");
    } else if (liveRound) {
      liveRound = null;
    }
    state.settings.playMode = "free";
    if (state.card.won) dealNewCard();
    window.scrollTo({top:0,behavior:"instant"});
    saveNow();
    updateCallPanel();
    playSound("tap");
    pushToast({ icon: "✍️", title: "Free run is on", text: "Practice only. No tickets spent or rewards earned." });
  }

  function pauseCallRound() {
    if (!isRoundLive() || liveRound.paused) {
      return;
    }
    liveRound.remaining=Math.max(0,liveRound.deadline-Date.now());
    stopVoice();
    liveRound.paused = true;
    window.clearTimeout(liveRound.timeout);
    liveRound.timeout = 0;
    setCallUrgency(false);
    if (els.callPanel) {
      els.callPanel.classList.remove("is-urgent", "is-danger");
    }
  }

  function resumeCallRound() {
    if (!isRoundLive() || !liveRound.paused) {
      return;
    }
    const playView = document.querySelector('[data-view="play"]');
    if ($("pauseDialog").open || document.hidden || !playView || !playView.classList.contains("is-active")) {
      return;
    }
    liveRound.paused = false;
    if (liveRound.cutShort) return;
    if (liveRound.locked) {
      scheduleNextCall(250);
    } else {
      liveRound.deadline = Date.now() + liveRound.remaining;
    }
    updateCallPanel();
  }

  function handleVisibilityChange() {
    if (document.hidden) {
      pauseCallRound();
    } else {
      resumeCallRound();
    }
    syncAudio();
  }

  function finishCallRound(won) {
    if (!liveRound || !liveRound.active) {
      return;
    }

    const round = liveRound;
    round.active = false;
    round.finished = true;
    round.won = Boolean(won);
    window.setTimeout(() => window.dispatchEvent(new CustomEvent("ahround", { detail: { won: Boolean(won) } })), 2600);
    setPlayFocus(false);
    clearRoundTimers(round);

    const nearly = !won && lineTension().level===1;
    round.almost = nearly;
    const chestBefore = state.loop.chestProgress;
    round.rushBonus = rushBonusFor(round.points);
    if (round.rushBonus) {
      addCoins(round.rushBonus);
    }

    state.stats.bestCombo = Math.max(state.stats.bestCombo || 0, round.bestCombo);
    state.stats.callsHit = (state.stats.callsHit || 0) + round.hits;

    if (won) {
      state.stats.roundsWon = (state.stats.roundsWon || 0) + 1;
      state.stats.roundStreak = (state.stats.roundStreak || 0) + 1;
      state.stats.bestRoundStreak = Math.max(state.stats.bestRoundStreak || 0, state.stats.roundStreak);
      const streakBonus = Math.min(100, Math.max(0, (state.stats.roundStreak - 1) * 25));
      let firstWin = 0;
      if (state.loop.firstWinDate !== todayKey()) {
        state.loop.firstWinDate = todayKey();
        firstWin = LOOP.firstWinCoins;
        round.firstWin = firstWin;
        addXp(LOOP.firstWinXp);
      }
      const bonus = 50 + streakBonus + (state.card.blackout ? 100 : 0) + firstWin;
      round.streak = state.stats.roundStreak;
      round.streakBonus = streakBonus;

      addCoins(bonus);
      addXp(30);
      addSeasonXp(8);
      if (state.stats.roundStreak % 3 === 0 && state.passes.count < passMax()) {
        addPasses(1);
        round.passEarned = 1;
      }

      growPot(LOOP.potWinGrow);
      if (state.stats.roundsWon % LOOP.potEvery === 0 || state.card.blackout) {
        const potWin = awardPot();
        if (potWin) {
          round.potWin = potWin;
        }
      }
      round.bonus = bonus + (round.potWin || 0) + round.rushBonus;
      if (window.AHHeist && window.AHHeist.onRoundFinish) window.AHHeist.onRoundFinish(round, true);
      if (window.AHHooks && window.AHHooks.onRoundFinish) window.AHHooks.onRoundFinish(round, true);
      if (window.AHArcade && window.AHArcade.onRoundEnd) window.AHArcade.onRoundEnd(round);

      bingoAction = "round";
      pushToast({
        icon: state.stats.roundStreak >= 3 ? "🔥" : "📣",
        title: state.stats.roundStreak > 1 ? `Score cleared · ${state.stats.roundStreak} streak` : "Score cleared",
        text: `+${formatNum(round.bonus)} coins${round.passEarned ? " · +1 ticket" : ""}${streakBonus ? ` · +${formatNum(streakBonus)} streak bonus` : ""}${round.potWin ? ` · SCORE +${formatNum(round.potWin)}` : ""}`,
        kind: "level",
        duration: 4800
      });
      const awayHold = Math.max(0, Number(round.getawayHold) || 0);
      round.getawayHold = 0;
      if (awayHold > 0) {
        window.clearTimeout(paydayTimer);
        paydayTimer = window.setTimeout(() => {
          paydayTimer = 0;
          playSound("coin");
          cashBurst(22);
          triggerShake("soft");
          openBingoResultSoon(0);
        }, awayHold);
      } else if (round.skipPaydayMoment) {
        playSound("coin");
        openBingoResultSoon(0);
        cashBurst(22);
        triggerShake("soft");
      } else {
        const paydaySub = round.potWin ? `Score +${formatNum(round.potWin)} · cash in` : "Night shift cleared";
        playSound("coin");
        const paydayHold = showMoment("Payday", `+${formatNum(round.bonus)}`, paydaySub, "is-payday", 1900);
        openBingoResultSoon(paydayHold);
        cashBurst(22);
        triggerShake("soft");
      }
    } else {
      state.stats.roundStreak = 0;
      round.bonus = 10 + round.rushBonus;
      bingoAction = "card";
      addCoins(10);
      addXp(5);
      if (nearly) {
        addCoins(LOOP.nearMissCoins);
        round.nearBonus = LOOP.nearMissCoins;
        round.bonus += LOOP.nearMissCoins;
      }
      if (state.passes.count === 0 && state.loop.comebackDate !== todayKey()) {
        state.loop.comebackDate = todayKey();
        addPasses(1);
        round.comeback = 1;
      }
      if (window.AHHeist && window.AHHeist.onRoundFinish) window.AHHeist.onRoundFinish(round, false);
      if (window.AHHooks && window.AHHooks.onRoundFinish) window.AHHooks.onRoundFinish(round, false);
      if (window.AHArcade && window.AHArcade.onRoundEnd) window.AHArcade.onRoundEnd(round);
      const lossBits = [];
      if (round.rushBonus) lossBits.push(`rush +${round.rushBonus} coins`);
      if (round.nearBonus) lossBits.push(`one square short · +${round.nearBonus} coins`);
      if (round.comeback) lossBits.push("bailout · +1 ticket");
      pushToast({
        icon: round.comeback ? "🛟" : nearly ? "😤" : "📻",
        title: round.comeback ? "Bailout" : nearly ? "Close call" : "No score this time",
        text: lossBits.length ? lossBits.join(" · ") : `+${formatNum(round.bonus)} coins for the run. Run it back?`
      });
      if (nearly) {
        showMoment("Close call", "One away", "Run it back", "is-near", 1450);
      }
    }

    state.loop.chestProgress = Math.min(3, state.loop.chestProgress + (won ? 2 : 1));
    if (chestBefore < 3 && state.loop.chestProgress >= 3) {
      pushToast({ icon: "💼", title: "Stash ready", text: "Crack it for a random drop." });
      playSound("achievement");
    }

    updateCallPanel();
    updateTop();
    syncXp();
    updateStats();
    syncWallet();
    syncPasses();
    syncTabDots();
    syncLoopHud();
    syncMastery();
    if (lastRenderedView === "pass") renderWeeklies();
    checkAchievements(true);
    updateTop();
    syncXp();
    updateStats();
    const record=state.tour[state.deckId];
    const result=Night.scoreRun(record,state.mode,round);
    $("trialEnd").hidden=!round.trial || chromeOwned || !storePrice;
    settleGig(round);
    syncTour();
    $("rating").hidden=false;
    $("rating").textContent=badges(record.stars);
    els.bingoKicker.textContent=deckById(state.deckId).name + (result.high ? " · Personal best" : " · City tour");
    els.bingoText.textContent=formatNum(round.points)+" pts   ·   "+round.bestCombo+"× combo   ·   "+round.fastHits+" fast"+
      (result.added ? "   ·   +"+starCount(result.added)+" ★" : "");
    els.bingoCoins.textContent="+"+formatNum(state.wallet.coins-round.initialCoins)+" coins";
    els.bingoXp.textContent="+"+formatNum(state.profile.xp-round.initialXp)+" XP";
    els.bingoNewBtn.textContent=state.passes.count?"Run it back · 1 ticket":"Get a ticket";
    bingoAction="round";
    if(!won) {
      els.bingoTitle.textContent=nearly?"One away":"Run over";
      els.bingoLines.textContent=round.hits+" hits";
      window.clearTimeout(bingoOpenTimer);
      bingoOpenTimer=window.setTimeout(()=>openDialog(els.bingoDialog,els.bingoKeepBtn),nearly?1500:100);
    }
    saveNow();
  }

  function initCallRing() {
    if (els.callRingProgress) {
      els.callRingProgress.style.strokeDasharray = String(CALL_RING_LENGTH);
      els.callRingProgress.style.strokeDashoffset = "0";
    }
  }

  function setRingDisplay(token, label, options = {}) {
    if (!els.callRing || !els.callToken || !els.callRingLabel) {
      return;
    }
    els.callToken.replaceChildren();
    els.callToken.classList.toggle("is-icon", Boolean(options.icon));
    if (options.icon) {
      els.callToken.appendChild(options.icon);
    } else {
      els.callToken.textContent = token;
    }
    els.callRingLabel.textContent = label;
    els.callRing.classList.remove("is-hit", "is-miss");
    if (options.result === "hit") {
      els.callRing.classList.add("is-hit");
    } else if (options.result === "miss") {
      els.callRing.classList.add("is-miss");
    }
    if (els.callRingProgress) {
      els.callRingProgress.style.strokeDashoffset = "0";
    }
  }

  function renderCallPips() {
    if (!els.callPips) {
      return;
    }
    if (!isRoundLive()) {
      els.callPips.hidden = true;
      els.callPips.innerHTML = "";
      return;
    }
    const status = Array.isArray(liveRound.status) ? liveRound.status : [];
    els.callPips.hidden = false;
    els.callPips.innerHTML = status.map((state, index) => {
      const result = state === "hit" ? " is-hit" : state === "miss" ? " is-miss" : "";
      const now = index === liveRound.callIndex && state === "pending" && !liveRound.locked ? " is-now" : "";
      return `<span class="call-pip${result}${now}"></span>`;
    }).join("");
  }

  function lineTension() {
    const marked = new Set(state.card.marked);
    if(state.mode!=="classic") {
      const left=Night.goal(state.deckId,state.mode).cells.filter(i=>!marked.has(i)).length;
      return {level:left<=2?left:0,count:1};
    }
    let one = 0;
    let two = 0;
    LINES.forEach((line) => {
      const count = line.cells.reduce((total, index) => total + (marked.has(index) ? 1 : 0), 0);
      if (count === 4) {
        one += 1;
      } else if (count === 3) {
        two += 1;
      }
    });
    if (one > 0) {
      return { level: 1, count: one };
    }
    if (two > 0) {
      return { level: 2, count: two };
    }
    return { level: 0, count: 0 };
  }

  function updateCallTension() {
    if (!els.callTension) {
      return;
    }
    if (!isRoundLive()) {
      els.callTension.hidden = true;
      return;
    }
    const tension = lineTension();
    if (!tension.level) {
      els.callTension.hidden = true;
      return;
    }
    els.callTension.hidden = false;
    els.callTension.textContent = tension.level === 1
      ? `ONE AWAY${tension.count > 1 ? ` ×${tension.count}` : ""}`
      : "TWO AWAY";
    if (tension.level === 1 && !liveRound.tensionSoundPlayed) {
      liveRound.tensionSoundPlayed = true;
      playSound("heartbeat");
      buzz([12, 70, 22]);
    }
  }

  function setCallUrgency(active) {
    if (els.callPanel) {
      els.callPanel.classList.toggle("is-urgent", Boolean(active));
    }
    if (els.callVignette) {
      els.callVignette.classList.toggle("is-on", Boolean(active));
    }
  }

  function setPlayFocus(active) {
    const playView = document.querySelector('[data-view="play"]');
    if (playView) {
      playView.classList.toggle("is-live-round", Boolean(active));
    }
    document.body.classList.toggle("is-live-round", Boolean(active));
  }

  function setGetawayFocusLock(active) {
    const nodes = [document.querySelector(".appbar"), els.app, document.querySelector(".tabbar")];
    nodes.forEach((node) => {
      if (!node) {
        return;
      }
      if (active) {
        node.setAttribute("inert", "");
      } else {
        node.removeAttribute("inert");
      }
    });
  }

  function updateCallRing(left) {
    if (!isRoundLive() || !els.callRing || !els.callRingProgress) {
      return;
    }
    const safeLeft = Math.max(0, left);
    const windowMs = liveRound.windowMs || CALL_MS;
    const percent = Math.max(0, Math.min(1, safeLeft / windowMs));
    const locked = liveRound.locked;
    const result = liveRound.lastResult;
    els.callRingProgress.style.strokeDashoffset = String(CALL_RING_LENGTH * (1 - percent));
    els.callRing.classList.remove("is-hit", "is-miss");
    if (locked && result === "hit") {
      els.callRing.classList.add("is-hit");
    } else if (locked && result === "miss") {
      els.callRing.classList.add("is-miss");
    }
    if (els.callSeconds) {
      els.callSeconds.textContent = locked && result === "hit"
        ? "✓"
        : locked && result === "miss"
          ? "×"
          : String(Math.max(0, Math.ceil(safeLeft / 1000)));
    }
    if (els.callClock) {
      els.callClock.hidden = false;
      els.callClock.classList.toggle("is-low", !locked && safeLeft <= CALL_LOW_MS);
      els.callClock.classList.toggle("is-result", locked && Boolean(result));
    }
    setCallUrgency(!locked && safeLeft <= CALL_LOW_MS);
  }

  function flashCallDanger() {
    if (!isRoundLive() || !els.callPanel) {
      return;
    }
    els.callPanel.classList.remove("is-danger");
    void els.callPanel.offsetWidth;
    els.callPanel.classList.add("is-danger");
    window.clearTimeout(liveRound.dangerTimer);
    liveRound.dangerTimer = window.setTimeout(() => {
      if (els.callPanel) {
        els.callPanel.classList.remove("is-danger");
      }
    }, 360);
  }

  function updateCallPanel() {
    if (!els.callPanel || !state || !state.passes) {
      return;
    }

    const deck = deckById(state.card.deckId) || DECKS[0];
    const live = isRoundLive();
    syncStage();
    const free = !live && state.settings.playMode === "free";

    setWanted(live ? liveRound.combo || 0 : 0, live);
    setPlayFocus(live);
    els.callPanel.classList.toggle("is-live", live);
    if(!live) {
      setCallUrgency(false);
      els.callPanel.classList.remove("is-urgent","is-danger","is-golden","is-calling","is-rush");
      els.callRing.classList.remove("is-golden");
      els.callFreeBtn.hidden=free; els.callStartBtn.hidden=false;
      station.combo(0);
      return;
    }

    els.callPanel.classList.toggle("is-rush", live && (liveRound.windowMs || CALL_MS) < CALL_MS);
    els.callBadge.classList.remove("is-final");
    els.callClock.hidden = !live;

    {
      const index = liveRound.calls[liveRound.callIndex];
      const cell = index == null ? null : state.card.cells[index];
      const callMs = liveRound.windowMs || CALL_MS;
      const left = liveRound.callIndex < 0 ? callMs : Math.max(0, liveRound.deadline - Date.now());
      const total = liveRound.calls.length;
      const callNumber = Math.max(1, liveRound.callIndex + 1);
      const callsLeft = Math.max(1, total - callNumber + 1);

      const golden = Boolean(liveRound.golden);
      els.callPanel.classList.toggle("is-golden", golden);
      if (els.callRing) els.callRing.classList.toggle("is-golden", golden);
      els.callEyebrow.textContent = golden ? "Big score" : "Scanner live";
      if (cell) {
        if (cell.number != null) {
          setRingDisplay(String(cell.number), cell.group);
          if (els.callRing) els.callRing.dataset.group = String(cell.group || "").toLowerCase();
        } else {
          const icon = makeNeonIcon(deck.id, cell.label, "call-token__icon");
          setRingDisplay("", deck.label, { icon });
          if (els.callRing) els.callRing.dataset.group = "";
        }
        els.callTitle.textContent = cell.text;
      } else {
        setRingDisplay("GO", "eyes up");
        if (els.callRing) els.callRing.dataset.group = "";
        els.callTitle.textContent = "Eyes on the card…";
      }
      if (els.callRing) els.callRing.classList.toggle("is-golden", golden);
      els.callCopy.textContent = golden ? "Big score. Hit it for bonus cash." : "Find it on your card.";
      const compact = window.innerWidth <= 350;
      els.callBadge.textContent = callsLeft <= 5
        ? `FINAL ${callsLeft}`
        : compact ? `${callNumber}/${total}` : `CALL ${callNumber} / ${total}`;
      els.callBadge.classList.toggle("is-final", callsLeft <= 5);
      els.callProgress.textContent = `${liveRound.hits}/${total} · ${formatNum(liveRound.points || 0)} PTS · ${(callMs / 1000).toFixed(1)}s`;
      const combo = liveRound.combo || 0;
      const banner = liveRound.heatBannerUntil > Date.now();
      els.callCombo.hidden = !banner;
      if (els.callHype) {
        els.callHype.hidden = combo < 1;
        els.callHype.classList.toggle("is-hot", combo >= 5);
        if (els.callHypeValue) els.callHypeValue.textContent = `×${combo}`;
        const nextHeat = LOOP.heat.find((item) => item.at > combo);
        const previousHeat = LOOP.heat.filter((item) => item.at <= combo).pop();
        const low = previousHeat ? previousHeat.at : 0;
        const high = nextHeat ? nextHeat.at : combo + 1;
        const ratio = nextHeat ? Math.min(1, Math.max(0, (combo - low) / Math.max(1, high - low))) : 1;
        if (els.callHypeFill) els.callHypeFill.style.width = `${(ratio * 100).toFixed(1)}%`;
      }
      els.callFreeBtn.hidden = true;
      els.callSkipBtn.hidden = false;
      els.callStopBtn.hidden = false;
      els.callTimer.hidden = false;
      els.callTimerFill.style.width = `${(Math.max(0, Math.min(1, left / callMs)) * 100).toFixed(1)}%`;
      els.callTimer.classList.toggle("is-low", left <= CALL_LOW_MS);
      els.callClock.hidden = false;
      renderCallPips();
      updateCallTension();
      updateCallRing(left);
      if (els.underCard) {
        els.underCard.textContent = "Hit the call. Fast taps score more. A wrong tap cuts 0.9s, once per call.";
      }
      return;
    }

  }

  function celebrateGetaway(lines, xp, coins) {
    playSound("line");
    playGetawaySound();
    buzz([22, 36, 22, 40, 60]);

    const firstLine = lineWinsThisSession === 0;
    lineWinsThisSession += 1;
    const duration = firstLine ? GETAWAY_MS : GETAWAY_QUICK_MS;

    if (motionReduced() || !els.getaway) {
      return 0;
    }

    const count = Math.max(1, lines.length);
    if (els.getawayKicker) {
      const label = count > 1 ? `${count} lines cleared` : "Line cleared";
      els.getawayKicker.textContent = firstLine ? label : `${label} · quick`;
    }
    if (els.getawayCoins) {
      els.getawayCoins.textContent = `+${formatNum(coins)} coins`;
    }
    if (els.getawayXp) {
      els.getawayXp.textContent = `+${formatNum(xp)} XP`;
    }

    window.clearTimeout(getawayTimer);
    els.getaway.dataset.payout = isRoundLive() ? "round" : "line";
    els.getaway.style.setProperty("--getaway-ms", `${duration}ms`);
    els.getaway.classList.remove("is-on", "is-quick");
    void els.getaway.offsetWidth;
    els.getaway.classList.add("is-on");
    els.getaway.classList.toggle("is-quick", !firstLine);
    els.getaway.setAttribute("aria-hidden", "false");
    setGetawayFocusLock(true);
    window.requestAnimationFrame(() => {
      if (els.getaway.classList.contains("is-on") && els.getawaySkip) {
        els.getawaySkip.focus({ preventScroll: true });
      }
    });
    getawayTimer = window.setTimeout(hideGetawayScene, duration);
    return duration;
  }

  function hideGetawayScene() {
    window.clearTimeout(getawayTimer);
    getawayTimer = 0;
    setGetawayFocusLock(false);
    if (!els.getaway) {
      return;
    }
    const quick = els.getaway.classList.contains("is-quick");
    if (els.getaway.contains(document.activeElement)) {
      document.activeElement.blur();
    }
    els.getaway.classList.remove("is-on", "is-quick");
    els.getaway.setAttribute("aria-hidden", "true");
    if (quick) {
      fadeGetawaySound();
    }
  }

  function skipGetaway() {
    if (!els.getaway || !els.getaway.classList.contains("is-on")) {
      return;
    }
    const roundPayout = els.getaway.dataset.payout === "round";
    hideGetawayScene();
    fadeGetawaySound();
    if (els.bingoDialog && els.bingoDialog.open) {
      return;
    }
    if (roundPayout && liveRound && liveRound.finished) {
      window.clearTimeout(paydayTimer);
      paydayTimer = 0;
      playSound("coin");
      cashBurst(22);
      triggerShake("soft");
      openBingoResultSoon(0);
      return;
    }
    openBingoResultSoon(0);
  }

  function celebrateLines(lines, xp, coins, levelUp, openNow = true) {
    const names = lines.map((line) => line.label).join(" + ");
    const quip = randomQuip(QUIPS);
    const title = lines.length > 1 ? `Heist ×${lines.length}` : "Heist!";
    let text = `${names} ${lines.length === 1 ? "is" : "are"} done. ${quip}`;
    if (levelUp) {
      text += ` Level ${levelUp} unlocked.`;
    }

    $("gigRecap").hidden=true;
    $("rating").hidden=true;
    els.bingoKicker.textContent = "Line complete";
    els.bingoTitle.textContent = title;
    els.bingoText.textContent = text;
    els.bingoLines.textContent = names;
    els.bingoXp.textContent = `+${formatNum(xp)} XP`;
    els.bingoCoins.textContent = `+${formatNum(coins)} 🪙`;
    bingoAction = isRoundLive() ? "round" : "card";
    els.bingoNewBtn.textContent = bingoAction === "round" ? "Run it back" : "Run a new card";
    const getawayHold = celebrateGetaway(lines, xp, coins);
    if (isRoundLive()) {
      liveRound.getawayHold = getawayHold;
    }
    if (openNow) {
      openBingoResultSoon(getawayHold);
    }
  }

  function celebrateBlackout(xp, coins, levelUp, openNow = true) {
    const quip = randomQuip(BLACKOUT_QUIPS);
    let text = quip;
    if (levelUp) {
      text += ` Level ${levelUp} unlocked.`;
    }

    $("gigRecap").hidden=true;
    $("rating").hidden=true;
    els.bingoKicker.textContent = "Full card";
    els.bingoTitle.textContent = "Lockdown!";
    els.bingoText.textContent = text;
    els.bingoLines.textContent = "25 / 25";
    els.bingoXp.textContent = `+${formatNum(xp)} XP`;
    els.bingoCoins.textContent = `+${formatNum(coins)} 🪙`;
    bingoAction = isRoundLive() ? "round" : "card";
    els.bingoNewBtn.textContent = bingoAction === "round" ? "Run it back" : "Run a new card";
    if (openNow) {
      openDialog(els.bingoDialog, els.bingoKeepBtn);
      confetti(100, els.bingoDialog);
    }
  }

  function addXp(amount, options = {}) {
    const gain = Number(amount);
    if (!Number.isFinite(gain) || gain <= 0) {
      return;
    }

    const before = levelInfo(state.profile.xp);
    state.profile.xp += Math.round(gain * xpMultiplier());
    const after = levelInfo(state.profile.xp);

    updateTop();
    syncXp();

    if (after.level > before.level) {
      const levels = after.level - before.level;
      addCoins(50 * levels);
      addPasses(levels);
      if (!options.silent) {
        pushToast({
          icon: "⭐",
          title: `Level ${after.level} unlocked`,
          text: `+${levels} ticket${levels === 1 ? "" : "s"} · +${formatNum(50 * levels)} coins`,
          kind: "level",
          duration: 5200
        });
        playSound("level");
        confetti(44);
      }
    }
  }

  function checkAchievements(notify) {
    let changed = false;

    for (let pass = 0; pass < 5; pass += 1) {
      let unlockedThisPass = false;

      ACHIEVEMENTS.forEach((achievement) => {
        if (state.achievements[achievement.id]) {
          return;
        }
        if (achievement.value(state, { levelInfo }) >= achievement.goal) {
          state.achievements[achievement.id] = todayKey();
          addXp(25, { silent: !notify });
          addCoins(50);
          addSeasonXp(10, { silent: !notify });
          if (notify) {
            pushToast({
              icon: achievement.icon,
              title: "Achievement unlocked",
              text: `${achievement.name} · +25 XP · +50 coins`
            });
            playSound("achievement");
          }
          unlockedThisPass = true;
          changed = true;
        }
      });

      if (!unlockedThisPass) {
        break;
      }
    }

    if (changed) {
      saveNow();
    }
    return changed;
  }

  /* -------------------------------------------------------------- daily flow */

  function handleDailyButton() {
    if (state.stats.lastDailyClaim === todayKey()) {
      pushToast({
        icon: "🎁",
        title: "Cut already taken",
        text: "Come back tomorrow for the next drop."
      });
      return;
    }
    showDaily();
  }

  function showDailyCalendar() {
    syncDailyUI();
    const claimed = state.stats.lastDailyClaim === todayKey();
    const streak = claimed ? Math.max(1, state.stats.dailyStreak || 1) : projectedStreak();
    if (els.dailyStreak) els.dailyStreak.textContent = String(streak);
    openDialog(els.dailyDialog, claimed ? els.dailyDialog.querySelector("[data-close]") : els.claimDailyBtn);
    playSound("daily");
  }

  function showDaily() {
    if (state.stats.lastDailyClaim === todayKey()) {
      return;
    }
    showDailyCalendar();
  }

  function projectedStreak() {
    const last = state.stats.lastDailyClaim;
    if (!last) {
      return 1;
    }
    if (last === todayKey()) {
      return Math.max(1, state.stats.dailyStreak);
    }
    if (isYesterday(last)) {
      return state.stats.dailyStreak + 1;
    }
    return state.wallet.shields > 0 ? state.stats.dailyStreak + 1 : 1;
  }

  function claimDaily() {
    const key = todayKey();
    if (state.stats.lastDailyClaim === key) {
      hideDialog(els.dailyDialog);
      return;
    }

    const last = state.stats.lastDailyClaim;
    const broken = Boolean(last) && last !== key && !isYesterday(last);
    let usedShield = false;
    if (broken && state.wallet.shields > 0) {
      state.wallet.shields -= 1;
      usedShield = true;
    }
    state.stats.dailyStreak = broken
      ? usedShield
        ? Math.max(1, state.stats.dailyStreak + 1)
        : 1
      : projectedStreak();
    state.stats.lastDailyClaim = key;

    const reward = dailyRewardFor(state.stats.dailyStreak);
    addCoins(reward.coins);
    const passGrant = addPasses(reward.passes, { notifyOverflow: false });
    if (reward.gems) addGems(reward.gems);
    if (reward.stamps) addStamps(reward.stamps);
    addXp(reward.xp);
    addSeasonXp(10);
    hideDialog(els.dailyDialog);
    updateTop();
    syncXp();
    updateStats();
    checkAchievements(true);
    syncAll();
    syncDailyUI();
    renderStore();
    saveNow();
    pushToast({
      icon: usedShield ? "🛡️" : "💼",
      title: usedShield ? "Rep shield held" : "Nightly cut taken",
      text: `${dailyRewardLabel(reward, passGrant)} · +${reward.xp} XP · Day ${state.stats.dailyStreak}`
    });
    playSound("daily");
    buzz([12, 30, 12]);
    confetti(40);
  }

  /* --------------------------------------------------------------- settings */

  function toggleSound() {
    state.settings.sound = !state.settings.sound;
    if (!state.settings.sound) stopVoice();
    if (state.settings.sound) {
      playSound("tap");
    }
    updateTop();
    syncSettings();
    saveSoon();
  }

  function toggleHaptics() {
    state.settings.haptics = !state.settings.haptics;
    if (state.settings.haptics) {
      buzz(12);
    }
    syncSettings();
    saveSoon();
  }

  function toggleMotion() {
    state.settings.reduceMotion = !state.settings.reduceMotion;
    applyMotion();
    syncSettings();
    saveSoon();
  }

  function setAvatar(avatar) {
    if (!AVATARS.includes(avatar)) {
      return;
    }
    state.profile.avatar = avatar;
    updateTop();
    syncSettings();
    saveNow();
    playSound("tap");
  }

  function handleNameInput() {
    const raw = els.nameInput.value.trim();
    if (raw) {
      state.profile.name = raw.slice(0, 18);
      els.statsName.textContent = state.profile.name;
      saveSoon();
    }
  }

  function normalizeName() {
    if (!els.nameInput.value.trim()) {
      els.nameInput.value = state.profile.name;
    } else {
      state.profile.name = els.nameInput.value.trim().slice(0, 18);
      els.nameInput.value = state.profile.name;
      els.statsName.textContent = state.profile.name;
      saveNow();
    }
  }

  /* --------------------------------------------------------------- dialogs */

  function cancelBingoResult() {
    window.clearTimeout(bingoOpenTimer);
    bingoOpenTimer = 0;
    window.clearTimeout(paydayTimer);
    paydayTimer = 0;
    stopGetawaySound();
    hideGetawayScene();
    document.body.classList.remove("is-bingo-handoff");
  }

  function openBingoResultSoon(delay) {
    window.clearTimeout(bingoOpenTimer);
    const ms = Math.max(0, Number(delay) || 0);
    const show = () => {
      bingoOpenTimer = 0;
      document.body.classList.remove("is-bingo-handoff");
      if (!els.bingoDialog || els.bingoDialog.open) {
        return;
      }
      openDialog(els.bingoDialog, els.bingoKeepBtn);
      confetti(32, els.bingoDialog);
    };
    if (ms === 0) {
      show();
      return;
    }
    document.body.classList.add("is-bingo-handoff");
    bingoOpenTimer = window.setTimeout(show, ms);
  }

  function openDialog(dialog, focusTarget) {
    if (!dialog) {
      return;
    }
    document.querySelectorAll("dialog[open]").forEach((open) => {
      if (open !== dialog) {
        open.close();
      }
    });
    if(dialog===els.bingoDialog) els.bingoKeepBtn.textContent=bingoAction==="round" ? "Back to city" : "Keep playing";
    if (!dialog.open) {
      if (typeof dialog.showModal === "function") {
        dialog.showModal();
      } else {
        dialog.setAttribute("open", "");
      }
    }
    document.body.classList.add("is-locked");
    window.requestAnimationFrame(() => {
      const target = focusTarget || dialog.querySelector("button, input, [tabindex]");
      if (target) {
        target.focus({ preventScroll: true });
      }
    });
  }

  function hideDialog(dialog) {
    if (!dialog || !dialog.open) {
      return;
    }
    dialog.close();
    syncBodyLock();
  }

  function syncBodyLock() {
    const anyOpen = Boolean(document.querySelector("dialog[open]"));
    document.body.classList.toggle("is-locked", anyOpen);
  }

  /* ------------------------------------------------------------------ share */

  async function shareResult() {
    try {
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }

      const card = state.card;
      const deck = deckById(card.deckId) || DECKS[0];
      const playerName = state.profile.name;
      const cardLines = completedLines().length;
      const blob = await renderShareImage(card);
      const filename = `after-hours-${deck.id}-${card.number}.png`;
      const file = new File([blob], filename, { type: "image/png" });
      const text = `${playerName} ran the ${deck.name} card #${card.number} — ${cardLines} line${cardLines === 1 ? "" : "s"} paid. Can you take the night?`;
      let shared = false;

      try {
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({
            files: [file],
            title: "The Function · After Hours",
            text
          });
          shared = true;
        }
      } catch (error) {
        if (error && error.name === "AbortError") {
          return;
        }
      }

      if (!shared && (location.protocol==="afterhours:" || location.hostname==="appassets.androidplatform.net")) {
        openDialog($("receiptDialog"));
        const receipt=$("receiptImage");
        if(receipt.src) URL.revokeObjectURL(receipt.src);
        receipt.src=URL.createObjectURL(blob);
        return;
      }
      if (!shared) {
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 5000);
        pushToast({
          icon: "📸",
          title: "Result card saved",
          text: "Check your downloads."
        });
      }

      state.stats.shared += 1;
      recordQuest("power");
      addSeasonXp(5);
      saveNow();
      playSound("share");
      buzz(10);
      checkAchievements(true);
      updateTop();
      updateStats();
      saveNow();
    } catch (error) {
      pushToast({
        icon: "⚠️",
        title: "Could not make the picture",
        text: "Try that one more time.",
        kind: "error"
      });
    }
  }

  function roundRectPath(ctx, x, y, width, height, radius) {
    ctx.beginPath();
    if (typeof ctx.roundRect === "function") {
      ctx.roundRect(x, y, width, height, radius);
      return;
    }
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + width, y, x + width, y + height, radius);
    ctx.arcTo(x + width, y + height, x, y + height, radius);
    ctx.arcTo(x, y + height, x, y, radius);
    ctx.arcTo(x, y, x + width, y, radius);
    ctx.closePath();
  }

  function drawStar(ctx, x, y, radius, color) {
    ctx.save();
    ctx.fillStyle = color;
    ctx.beginPath();
    for (let point = 0; point < 10; point += 1) {
      const angle = (Math.PI / 5) * point - Math.PI / 2;
      const distance = point % 2 === 0 ? radius : radius * 0.43;
      const px = x + Math.cos(angle) * distance;
      const py = y + Math.sin(angle) * distance;
      if (point === 0) {
        ctx.moveTo(px, py);
      } else {
        ctx.lineTo(px, py);
      }
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawCheck(ctx, x, y, size) {
    ctx.save();
    ctx.strokeStyle = "#150f17";
    ctx.lineWidth = Math.max(6, size * 0.09);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(x + size * 0.14, y + size * 0.52);
    ctx.lineTo(x + size * 0.4, y + size * 0.78);
    ctx.lineTo(x + size * 0.86, y + size * 0.22);
    ctx.stroke();
    ctx.restore();
  }

  async function loadShareIcons(deck, card) {
    const labels = [...new Set(card.cells.filter((cell) => cell && cell.icon).map((cell) => cell.label))];
    const loaded = await Promise.all(labels.map(async (label) => {
      const spec = iconSpec(deck.id, label);
      const symbol = spec ? document.getElementById(spec.id) : null;
      if (!symbol) {
        return null;
      }
      const color = "#150f17";
      const svg = `<svg xmlns="${SVG_NS}" viewBox="0 0 24 24" width="72" height="72" color="${color}" fill="none" stroke="${color}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${symbol.innerHTML}</svg>`;
      const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
      const image = new Image();
      try {
        await new Promise((resolve, reject) => {
          image.onload = resolve;
          image.onerror = reject;
          image.src = url;
        });
      } catch (error) {
        URL.revokeObjectURL(url);
        return null;
      }
      return [label, { image, url }];
    }));
    return {
      images: new Map(loaded.filter(Boolean)),
      urls: loaded.filter(Boolean).map((entry) => entry[1].url)
    };
  }

  async function renderShareImage(card = state.card) {
    const deck = deckById(card.deckId) || DECKS[0];
    const playerName = state.profile.name;
    const info = levelInfo(state.profile.xp);
    const lines = completedLines();
    const pattern=state.mode==="pattern" ? Night.goal(state.deckId,state.mode).cells : [];
    const lineCells = new Set(lines.flatMap((line) => line.cells));
    const marked = new Set(card.marked);
    const shareIcons = await loadShareIcons(deck, card);
    return new Promise((resolve, reject) => {
      const canvas = document.createElement("canvas");
      canvas.width = 1080;
      canvas.height = 1350;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        reject(new Error("Canvas unavailable"));
        return;
      }

      const bg = ctx.createLinearGradient(0, 0, 1080, 1350);
      bg.addColorStop(0, "#1a0c2c");
      bg.addColorStop(0.55, "#0d0717");
      bg.addColorStop(1, "#05040c");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 1080, 1350);

      let glow = ctx.createRadialGradient(130, 80, 10, 130, 80, 700);
      glow.addColorStop(0, "rgba(255, 46, 136, 0.36)");
      glow.addColorStop(1, "rgba(255, 46, 136, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, 1080, 1350);

      glow = ctx.createRadialGradient(980, 1240, 10, 980, 1240, 620);
      glow.addColorStop(0, "rgba(92, 242, 214, 0.28)");
      glow.addColorStop(1, "rgba(92, 242, 214, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, 1080, 1350);

      ctx.fillStyle = "rgba(255, 245, 231, 0.07)";
      for (let x = 24; x < 1080; x += 32) {
        for (let y = 24; y < 1350; y += 32) {
          ctx.fillRect(x, y, 2, 2);
        }
      }

      ctx.fillStyle = "#5cf2d6";
      ctx.font = "800 24px Arial, sans-serif";
      ctx.fillText("THE FUNCTION · AFTER HOURS", 78, 96);

      ctx.fillStyle = "#fff8ec";
      ctx.font = '900 62px "Futura Condensed ExtraBold", "Arial Black", Arial, sans-serif';
      ctx.fillText("THE FUNCTION", 78, 180);

      ctx.font = '900 196px "Futura Condensed ExtraBold", "Arial Black", Arial, sans-serif';
      ctx.fillStyle = "#5cf2d6";
      ctx.fillText("HEIST", 94, 356);
      ctx.fillStyle = "#05040c";
      ctx.fillText("HEIST", 86, 348);
      ctx.fillStyle = "#ff2e88";
      ctx.fillText("HEIST", 78, 340);

      drawStar(ctx, 918, 190, 32, "#ffd166");

      roundRectPath(ctx, 78, 402, 924, 800, 40);
      ctx.fillStyle = "#fff8ec";
      ctx.fill();
      ctx.strokeStyle = "#05040c";
      ctx.lineWidth = 8;
      ctx.stroke();

      roundRectPath(ctx, 106, 428, 868, 62, 16);
      ctx.fillStyle = "#150f17";
      ctx.fill();

      ctx.fillStyle = "#ffd166";
      ctx.font = "800 22px Arial, sans-serif";
      ctx.fillText(`CARD #${card.number}`, 130, 468);

      ctx.fillStyle = deck.accent;
      ctx.fillText(deck.name.toUpperCase(), 390, 468);

      ctx.fillStyle = "#5cf2d6";
      ctx.textAlign = "right";
      ctx.fillText(card.mode.toUpperCase(), 946, 468);
      ctx.textAlign = "left";

      const cellSize = 120;
      const gap = 8;
      const gridWidth = cellSize * 5 + gap * 4;
      const gridHeight = gridWidth;
      const gridX = (1080 - gridWidth) / 2;
      const gridY = 512;

      for (let index = 0; index < 25; index += 1) {
        const row = Math.floor(index / 5);
        const col = index % 5;
        const x = gridX + col * (cellSize + gap);
        const y = gridY + row * (cellSize + gap);
        const isMarked = marked.has(index);
        const inLine = lineCells.has(index);
        const isFree = Boolean(card.cells[index].free);

        roundRectPath(ctx, x, y, cellSize, cellSize, 14);
        ctx.fillStyle = isFree ? "#080611" : inLine ? "#5cf2d6" : isMarked ? "#ff2e88" : "#f6e8d3";
        ctx.fill();
        ctx.strokeStyle = "rgba(21, 15, 23, 0.25)";
        ctx.lineWidth = 2;
        ctx.stroke();

        if (!isFree) {
          const content = card.cells[index];
          ctx.textAlign = "center";
          if (content.number != null) {
            ctx.fillStyle = isMarked || inLine ? "rgba(21, 15, 23, 0.68)" : "rgba(21, 15, 23, 0.5)";
            ctx.font = "800 18px Arial, sans-serif";
            ctx.fillText(content.group, x + cellSize / 2, y + 35);
            ctx.fillStyle = isMarked || inLine ? "#150f17" : "#3a2c24";
            ctx.font = '400 54px "Futura Condensed ExtraBold", "Arial Black", Arial, sans-serif';
            ctx.fillText(String(content.number), x + cellSize / 2, y + 88);
          } else if (content.icon) {
            const icon = shareIcons.images.get(content.label);
            if (icon) {
              ctx.drawImage(icon.image, x + (cellSize - 62) / 2, y + 20, 62, 62);
            } else {
              ctx.strokeStyle = "#150f17";
              ctx.lineWidth = 3;
              ctx.strokeRect(x + 43, y + 35, 34, 34);
            }
            ctx.fillStyle = isMarked || inLine ? "rgba(21, 15, 23, 0.8)" : "rgba(21, 15, 23, 0.62)";
            ctx.font = "800 13px Arial, sans-serif";
            ctx.fillText(String(content.label).toUpperCase(), x + cellSize / 2, y + 98);
          }
          ctx.textAlign = "left";
        }

        if (isFree) {
          drawStar(ctx, x + cellSize / 2, y + 38, 17, "#ffd166");
          ctx.fillStyle = "#5cf2d6";
          ctx.font = '900 26px "Futura Condensed ExtraBold", "Arial Black", Arial, sans-serif';
          ctx.textAlign = "center";
          ctx.fillText("FREE", x + cellSize / 2, y + 88);
          ctx.textAlign = "left";
        } else if (isMarked) {
          drawCheck(ctx, x, y, cellSize);
        }
      }

      ctx.fillStyle = "rgba(21, 15, 23, 0.55)";
      ctx.font = "800 16px Arial, sans-serif";
      ctx.fillText("FREE SPACE = YOU MADE THE CREW", 128, 1200);
      ctx.textAlign = "right";
      ctx.fillText("5 IN A ROW = PAYDAY", 942, 1200);
      ctx.textAlign = "left";

      ctx.fillStyle = "#fff5e7";
      ctx.font = '900 54px "Futura Condensed ExtraBold", "Arial Black", Arial, sans-serif';
      ctx.fillText(`${lines.length} ${lines.length === 1 ? "LINE" : "LINES"}`, 78, 1272);

      ctx.textAlign = "center";
      ctx.fillStyle = "#5cf2d6";
      ctx.fillText(`${marked.size - 1} / 24 MARKED`, 540, 1272);

      ctx.textAlign = "right";
      ctx.fillStyle = "#ffd166";
      ctx.fillText(`LEVEL ${info.level}`, 1002, 1272);
      ctx.textAlign = "left";

      ctx.fillStyle = "rgba(255, 245, 231, 0.45)";
      ctx.font = "700 17px Arial, sans-serif";
      ctx.fillText(`${playerName.toUpperCase()} · ${todayKey()}`, 78, 1312);

      ctx.textAlign = "right";
      ctx.fillText("THE FUNCTION · AFTER HOURS", 1002, 1312);
      ctx.textAlign = "left";

      canvas.toBlob((blob) => {
        shareIcons.urls.forEach((url) => URL.revokeObjectURL(url));
        if (blob) {
          resolve(blob);
        } else {
          reject(new Error("Could not export image"));
        }
      }, "image/png");
    });
  }

  /* ------------------------------------------------------------------ reset */

  function resetProgress() {
    hideDialog(els.resetDialog);
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(LEGACY_KEY);
      localStorage.removeItem(OLD_LEGACY_KEY);
    } catch (error) {
      /* no-op */
    }

    state = freshState();
    if (window.AHVault && window.AHVault.reset) window.AHVault.reset();
    syncAudio(); syncStoreFinish();
    lineWinsThisSession = 0;
    applyTheme();
    renderCard();
    renderStore();
    renderPass();
    syncAll();
    saveNow();
    showView("play");
    pushToast({
      icon: "🫡",
      title: "Fresh start",
      text: "New card, new stash, same function."
    });
  }

  /* ------------------------------------------------------------------ sound */

  function playSound(name) {
    if (!state.settings.sound || !SFX[name]) {
      return;
    }
    try {
      const audio = new Audio(SFX[name]);
      audio.volume = 0.66;
      const result = audio.play();
      if (result && typeof result.catch === "function") {
        result.catch(() => undefined);
      }
    } catch (error) {
      /* Sound is a bonus. The game keeps working. */
    }
  }

  function playGetawaySound() {
    stopGetawaySound();
    if (!state.settings.sound || !SFX.getaway) {
      return;
    }
    try {
      const audio = new Audio(SFX.getaway);
      audio.volume = 0.66;
      getawayAudio = audio;
      audio.addEventListener("ended", () => {
        if (getawayAudio === audio) {
          getawayAudio = null;
        }
      }, { once: true });
      const result = audio.play();
      if (result && typeof result.catch === "function") {
        result.catch(() => undefined);
      }
    } catch (error) {
      getawayAudio = null;
    }
  }

  function fadeGetawaySound() {
    const audio = getawayAudio;
    if (!audio) {
      return;
    }
    window.clearInterval(getawayFadeTimer);
    const startVolume = audio.volume;
    const steps = 12;
    let step = 0;
    getawayFadeTimer = window.setInterval(() => {
      step += 1;
      if (getawayAudio !== audio || audio.paused) {
        window.clearInterval(getawayFadeTimer);
        getawayFadeTimer = 0;
        return;
      }
      audio.volume = Math.max(0, startVolume * (1 - step / steps));
      if (step >= steps) {
        window.clearInterval(getawayFadeTimer);
        getawayFadeTimer = 0;
        audio.pause();
        if (getawayAudio === audio) {
          getawayAudio = null;
        }
      }
    }, 20);
  }

  function stopGetawaySound() {
    window.clearInterval(getawayFadeTimer);
    getawayFadeTimer = 0;
    const audio = getawayAudio;
    getawayAudio = null;
    if (!audio) {
      return;
    }
    try {
      audio.pause();
      audio.currentTime = 0;
    } catch (error) {
      /* The reward sound is optional. */
    }
  }

  function buzz(pattern) {
    if (!state.settings.haptics) return;
    if (window.webkit?.messageHandlers?.afterHours) {
      window.webkit.messageHandlers.afterHours.postMessage(Array.isArray(pattern)?"success":"tap").catch(()=>{});
      return;
    }
    if (typeof navigator.vibrate !== "function") {
      return;
    }
    try {
      navigator.vibrate(pattern);
    } catch (error) {
      /* Vibration is a bonus, not a requirement. */
    }
  }

  /* -------------------------------------------------------------- confetti */

  function confetti(count = 50, host = els.confetti) {
    if (motionReduced()) {
      return;
    }

    const colors = ["#ff3d8b", "#d7ff4a", "#8b5cff", "#ffc94a", "#6fe3ff", "#fff5e7"];
    const fragment = document.createDocumentFragment();

    for (let index = 0; index < count; index += 1) {
      const piece = document.createElement("span");
      piece.className = "confetti__piece";
      piece.style.setProperty("--x", `${Math.random() * 100}vw`);
      piece.style.setProperty("--dx", `${(Math.random() - 0.5) * 280}px`);
      piece.style.setProperty("--r", `${Math.random() * 360}deg`);
      piece.style.setProperty("--t", `${1.5 + Math.random() * 1.4}s`);
      piece.style.setProperty("--d", `${Math.random() * 0.22}s`);
      piece.style.setProperty("--c", colors[index % colors.length]);
      piece.style.width = `${6 + Math.random() * 8}px`;
      piece.style.height = `${8 + Math.random() * 10}px`;
      piece.style.borderRadius = Math.random() > 0.62 ? "50%" : "2px";
      fragment.appendChild(piece);
      window.setTimeout(() => piece.remove(), 3400);
    }

    host.appendChild(fragment);
  }

  function floatXp(button, label) {
    if (motionReduced() || !button) {
      return;
    }
    const rect = button.getBoundingClientRect();
    const float = document.createElement("span");
    float.className = "xp-float";
    float.textContent = label;
    float.style.left = `${rect.left + rect.width / 2}px`;
    float.style.top = `${rect.top + rect.height / 2}px`;
    document.body.appendChild(float);
    window.setTimeout(() => float.remove(), 950);
  }

  /* ------------------------------------------------------------------ toasts */

  function pushToast({ icon = "✦", title = "", text = "", kind = "", duration = 4200 }) {
    if (!els.toasts) {
      return;
    }

    const toast = document.createElement("div");
    toast.className = `toast${kind ? ` is-${kind}` : ""}`;
    toast.setAttribute("role", "status");

    const iconEl = document.createElement("span");
    iconEl.className = "toast__icon";
    iconEl.setAttribute("aria-hidden", "true");
    iconEl.textContent = icon;

    const copy = document.createElement("div");
    copy.className = "toast__copy";
    const titleEl = document.createElement("p");
    titleEl.className = "toast__title";
    titleEl.textContent = title;
    const textEl = document.createElement("p");
    textEl.className = "toast__text";
    textEl.textContent = text;
    copy.append(titleEl, textEl);

    const close = document.createElement("button");
    close.type = "button";
    close.className = "toast__close";
    close.setAttribute("aria-label", "Dismiss");
    close.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-close"></use></svg>';
    close.addEventListener("click", () => toast.remove());

    toast.append(iconEl, copy, close);
    els.toasts.appendChild(toast);

    while (els.toasts.children.length > 3) {
      els.toasts.firstElementChild.remove();
    }

    window.setTimeout(() => toast.remove(), duration);
  }

  /* ----------------------------------------------------------------- install */

  function isStandalone() {
    return window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  }

  function isIos() {
    return /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  }

  function updateInstallState() {
    if (isStandalone()) {
      els.installLabel.textContent = "App installed";
      els.installNote.textContent = "You are already at the function.";
      return;
    }
    if (installPrompt) {
      els.installLabel.textContent = "Install app";
      els.installNote.textContent = "Add it to your home screen. Works offline.";
      return;
    }
    if (isIos()) {
      els.installLabel.textContent = "Add to Home Screen";
      els.installNote.textContent = "Open it full screen, like a real app.";
      return;
    }
    els.installLabel.textContent = "Install app";
    els.installNote.textContent = "Add it to your home screen. Works offline.";
  }

  function openInstallHelp() {
    if (isStandalone()) {
      pushToast({ icon: "✅", title: "Already installed", text: "You are at the function." });
      return;
    }

    const steps = isIos()
      ? [
          "Open this page in <b>Safari</b>.",
          "Tap the <b>Share</b> button at the bottom.",
          "Choose <b>Add to Home Screen</b>, then tap <b>Add</b>."
        ]
      : [
          "Open your browser menu (<b>⋮</b> or <b>…</b>).",
          "Choose <b>Install app</b> or <b>Add to Home screen</b>.",
          "Confirm. It opens full screen and works offline."
        ];

    els.installSteps.innerHTML = steps.map((step, index) => `
      <div class="install-step"><span>${index + 1}</span><div>${step}</div></div>
    `).join("");
    openDialog(els.installDialog);
  }

  async function handleInstallClick() {
    if (isStandalone()) {
      pushToast({ icon: "✅", title: "Already installed", text: "You are at the function." });
      return;
    }

    if (installPrompt) {
      installPrompt.prompt();
      const choice = await installPrompt.userChoice;
      if (choice && choice.outcome === "accepted") {
        pushToast({ icon: "🏠", title: "Installed", text: "Now it lives on your home screen." });
      }
      installPrompt = null;
      updateInstallState();
      return;
    }

    openInstallHelp();
  }

  /* ------------------------------------------------------------------- print */

  function printCard() {
    window.print();
  }

  /* ------------------------------------------------------------------- SW */

  function registerServiceWorker() {
    if (!("serviceWorker" in navigator) || location.hostname==="appassets.androidplatform.net" || !/^https?:$/.test(location.protocol)) {
      return;
    }
    const register = () => navigator.serviceWorker.register("sw.js").catch(() => undefined);
    if (document.readyState === "complete") {
      register();
    } else {
      window.addEventListener("load", register, { once: true });
    }
  }

  /* ------------------------------------------------------------------ events */

  function bindEvents() {
    els.brandBtn.addEventListener("click", () => showView("play"));
    els.profileChip.addEventListener("click", () => showView("stats"));
    els.walletBtn.addEventListener("click", () => showView("shop"));
    els.soundRow.addEventListener("click", toggleSound);
    els.hapticsRow.addEventListener("click", toggleHaptics);
    els.motionRow.addEventListener("click", toggleMotion);

    els.themeBtns.forEach((button) => {
      button.addEventListener("click", () => setTheme(button.dataset.theme));
    });

    els.tabs.forEach((tab) => {
      tab.addEventListener("click", () => showView(tab.dataset.nav));
    });

    els.packs.addEventListener("click", (event) => {
      const pack = event.target.closest(".room");
      if (pack) {
        selectDeck(pack.dataset.deck);
      }
    });

    els.modeButtons.forEach((button) => {
      button.addEventListener("click", () => setMode(button.dataset.mode));
    });

    els.avatarPicker.addEventListener("click", (event) => {
      const choice = event.target.closest(".avatar-choice");
      if (choice) {
        setAvatar(choice.dataset.avatar);
      }
    });

    els.nameInput.addEventListener("input", handleNameInput);
    els.nameInput.addEventListener("blur", normalizeName);

    [els.helpBtn, els.helpBtn2].forEach((button) => {
      button.addEventListener("click", () => openDialog(els.helpDialog));
    });

    els.newCardBtn.addEventListener("click", dealNewCard);
    els.bingoNewBtn.addEventListener("click", () => {
      const action = bingoAction;
      hideDialog(els.bingoDialog);
      bingoAction = "card";
      if (action === "round") {
        if(state.passes.count) state.crew.stats.replays++;
        startCallRound();
      } else {
        dealNewCard();
      }
    });
    els.callStartBtn.addEventListener("click", startCallRound);
    els.callFreeBtn.addEventListener("click", setFreePlay);
    els.callSkipBtn.addEventListener("click", skipCall);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    [els.shareBtn, els.bingoShareBtn].forEach((button) => {
      button.addEventListener("click", shareResult);
    });

    [els.printBtn, els.printBtn2].forEach((button) => {
      button.addEventListener("click", printCard);
    });

    els.bingoKeepBtn.addEventListener("click", () => hideDialog(els.bingoDialog));

    if (els.getaway) {
      els.getaway.addEventListener("click", skipGetaway);
    }
    document.addEventListener("keydown", (event) => {
      if (!els.getaway || !els.getaway.classList.contains("is-on")) {
        return;
      }
      if (event.key === "Tab") {
        event.preventDefault();
        if (els.getawaySkip) {
          els.getawaySkip.focus({ preventScroll: true });
        }
        return;
      }
      if (event.key !== "Enter" && event.key !== " " && event.key !== "Spacebar") {
        return;
      }
      event.preventDefault();
      skipGetaway();
    });

    if (els.potChip) {
      els.potChip.addEventListener("click", showPotRules);
    }
    if (els.chestChip) {
      els.chestChip.addEventListener("click", openChestDialog);
    }
    if (els.streakChip) {
      els.streakChip.addEventListener("click", showDailyCalendar);
    }
    if (els.openChestBtn) {
      els.openChestBtn.addEventListener("click", () => {
        if (chestClaimedThisOpen) {
          hideDialog(els.chestDialog);
          syncLoopHud();
        } else {
          claimChest();
        }
      });
    }
    if (els.weeklyList) {
      els.weeklyList.addEventListener("click", (event) => {
        const button = event.target.closest("[data-weekly]");
        if (button && !button.disabled) {
          claimWeekly(button.dataset.weekly);
        }
      });
    }

    els.claimDailyBtn.addEventListener("click", claimDaily);
    els.shopDropBtn.addEventListener("click", handleDailyButton);

    els.passPill.addEventListener("click", openPassDialog);
    els.passGemBtn.addEventListener("click", () => buyPassRefill("gems"));
    els.passCoinBtn.addEventListener("click", () => buyPassRefill("coins"));
    els.passShopBtn.addEventListener("click", () => {
      hideDialog(els.passDialog);
      showView("shop");
    });

    els.luckyBtn.addEventListener("click", useLucky);
    els.boostBtn.addEventListener("click", () => {
      if (boostActive()) {
        pushToast({ icon: "⚡", title: "2× XP is on", text: `${formatClock(state.boosts.xpUntil - Date.now())} left.` });
        return;
      }
      showView("shop");
      window.setTimeout(() => {
        if (els.powerShop) {
          els.powerShop.scrollIntoView({ behavior: motionReduced() ? "auto" : "smooth", block: "center" });
        }
      }, 350);
    });

    els.openSpinBtn.addEventListener("click", openSpin);
    els.buyOfferBtn.addEventListener("click", buyOffer);
    els.plusBtn.addEventListener("click", buyPlus);
    els.unlockPassBtn.addEventListener("click", unlockPremium);
    els.spinBtn.addEventListener("click", startSpin);

    els.skinGrid.addEventListener("click", (event) => {
      const button = event.target.closest("[data-skin-action]");
      const card = event.target.closest("[data-skin-id]");
      if (button && card) {
        setSkin(card.dataset.skinId);
      }
    });

    els.powerShop.addEventListener("click", (event) => {
      const button = event.target.closest("[data-power]");
      if (button) {
        buyPower(button.dataset.power, Number(button.dataset.qty || 1));
      }
    });

    els.questList.addEventListener("click", (event) => {
      const button = event.target.closest("[data-quest]");
      if (button && !button.disabled) {
        claimQuest(button.dataset.quest);
      }
    });

    els.passTrack.addEventListener("click", (event) => {
      const button = event.target.closest("[data-tier][data-track]");
      if (button && !button.disabled) {
        claimTier(button.dataset.tier, button.dataset.track);
      }
    });

    els.installBtn.addEventListener("click", handleInstallClick);
    els.resetBtn.addEventListener("click", () => openDialog(els.resetDialog, els.confirmResetBtn));
    els.confirmResetBtn.addEventListener("click", resetProgress);

    document.querySelectorAll("[data-close]").forEach((button) => {
      button.addEventListener("click", () => {
        const dialog = button.closest("dialog");
        if (dialog) {
          dialog.close();
          syncBodyLock();
        }
      });
    });

    document.querySelectorAll("dialog").forEach((dialog) => {
      dialog.addEventListener("click", (event) => {
        if (event.target !== dialog) {
          return;
        }
        if (dialog.hasAttribute("data-permanent")) {
          return;
        }
        dialog.close();
        syncBodyLock();
      });

      dialog.addEventListener("cancel", (event) => {
        if (dialog.hasAttribute("data-permanent")) {
          event.preventDefault();
        }
      });

      dialog.addEventListener("close", syncBodyLock);
    });

    window.addEventListener("beforeinstallprompt", (event) => {
      event.preventDefault();
      installPrompt = event;
      updateInstallState();
    });

    window.addEventListener("appinstalled", () => {
      installPrompt = null;
      updateInstallState();
      pushToast({ icon: "🏠", title: "Installed", text: "Now it lives on your home screen." });
    });

    window.addEventListener("pagehide", saveNow);
  }
})();
