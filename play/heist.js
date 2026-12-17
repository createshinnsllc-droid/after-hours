/* AAA Upgrades: Rival Crew Race, Fever Mode, PULL HEIST Slam + Press-Your-Luck Chain, Turf Empire Passive Vault, High-Roller Dual-Board */
(() => {
  "use strict";

  const TURF_COSTS = [150, 350, 700, 1400, 2800];
  const TURF_RATES = [0, 12, 28, 55, 100, 180]; // coins per hour per district level
  const MAX_OFFLINE_HOURS = 8;
  const TURF_META = {
    function: { name: "The Vault", tag: "District 01", icon: "🏦" },
    grill: { name: "Corner Kitchen", tag: "District 02", icon: "🍔" },
    numbers: { name: "Club 75", tag: "District 03", icon: "🎰" },
    shapes: { name: "Signal Tower", tag: "District 04", icon: "📡" },
    party: { name: "Skyline Penthouse", tag: "District 05", icon: "🌃" }
  };
  const EMPIRE_RANKS = [
    [0, "Street Runner"],
    [2, "Block Boss"],
    [6, "Night Captain"],
    [12, "District Kingpin"],
    [20, "City Legend"]
  ];
  const RIVALS_POOL = [
    { name: "VEX", color: "#ff2e88" },
    { name: "DANTE", color: "#ffd166" },
    { name: "ROXY", color: "#5cf2d6" }
  ];
  const BOSSES = {
    function: {
      id: "function", name: "IRON SAL", role: "Vault Enforcer", hp: 5, speedCut: 450, coins: 250, gems: 8, xp: 100,
      sigName: "Vault Lock", tauntHit: "Not bad, rookie.", tauntAtk: "🔒 Vault Lock! Watch the decoy!", tauntWin: "Vault cracked... respect."
    },
    grill: {
      id: "grill", name: "MAMA ROUX", role: "Block Boss", hp: 6, speedCut: 750, coins: 400, gems: 12, xp: 150,
      sigName: "Heat Wave", tauntHit: "You can take the heat?", tauntAtk: "🔥 Heat Wave! Beat the clock for +40!", tauntWin: "Kitchen's yours tonight."
    },
    numbers: {
      id: "numbers", name: "VELVET KING", role: "High-Roller Shark", hp: 7, speedCut: 950, coins: 600, gems: 18, xp: 220,
      sigName: "Double Stake", tauntHit: "Lucky roll.", tauntAtk: "🎰 Double Stake! Gold tile pays +100!", tauntWin: "You cleaned out the VIP table."
    },
    shapes: {
      id: "shapes", name: "STATIC GHOST", role: "Signal Hacker", hp: 8, speedCut: 1150, coins: 900, gems: 25, xp: 320,
      sigName: "Signal Scramble", tauntHit: "Signal lock slipping...", tauntAtk: "📡 Signal Scramble! Radar jammed!", tauntWin: "Firewall breached."
    },
    party: {
      id: "party", name: "DON VERA", role: "Syndicate Final Boss", hp: 10, speedCut: 1350, coins: 1500, gems: 50, xp: 500,
      sigName: "Syndicate Raid", tauntHit: "Is that all?", tauntAtk: "👑 Syndicate Shield up! Hit 2 in a row!", tauntWin: "The skyline belongs to you."
    }
  };

  function bossPortrait(id) {
    const svg = {
      function: `<svg viewBox="0 0 64 64" class="boss-art" aria-hidden="true"><defs><linearGradient id="bs1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff2e88"/><stop offset="1" stop-color="#3a0a2e"/></linearGradient></defs><rect width="64" height="64" rx="14" fill="url(#bs1)"/><path d="M14 56c2-11 10-16 18-16s16 5 18 16" fill="#170c26"/><circle cx="32" cy="28" r="14" fill="#d99a6c"/><rect x="18" y="21" width="28" height="9" rx="4" fill="#0d0818" stroke="#5cf2d6" stroke-width="2"/><path d="M22 25h8M34 25h8" stroke="#ff2e88" stroke-width="2.5" stroke-linecap="round"/><path d="M26 35h12" stroke="#170c26" stroke-width="2.5" stroke-linecap="round"/><circle cx="44" cy="36" r="2.2" fill="#ffd166"/></svg>`,
      grill: `<svg viewBox="0 0 64 64" class="boss-art" aria-hidden="true"><defs><linearGradient id="bs2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff7a18"/><stop offset="1" stop-color="#47101e"/></linearGradient></defs><rect width="64" height="64" rx="14" fill="url(#bs2)"/><path d="M12 56c3-11 11-16 20-16s17 5 20 16" fill="#1d0d24"/><circle cx="32" cy="29" r="14" fill="#8f5333"/><path d="M20 16l5-6 7 4 7-4 5 6z" fill="#ffd166"/><rect x="19" y="23" width="11" height="7" rx="3" fill="#ff2e88" stroke="#ffd166" stroke-width="1.6"/><rect x="34" y="23" width="11" height="7" rx="3" fill="#ff2e88" stroke="#ffd166" stroke-width="1.6"/><path d="M27 36c3 2.5 7 2.5 10 0" stroke="#ffd166" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>`,
      numbers: `<svg viewBox="0 0 64 64" class="boss-art" aria-hidden="true"><defs><linearGradient id="bs3" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8b5cff"/><stop offset="1" stop-color="#190a3b"/></linearGradient></defs><rect width="64" height="64" rx="14" fill="url(#bs3)"/><path d="M12 56c3-11 11-16 20-16s17 5 20 16" fill="#140929"/><circle cx="32" cy="30" r="13" fill="#c98e63"/><path d="M14 21h36l-5-10H19z" fill="#231247" stroke="#ffd166" stroke-width="1.8"/><rect x="21" y="25" width="22" height="6" rx="3" fill="#0d071c" stroke="#d7ff4a" stroke-width="1.6"/><path d="M26 36h12" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round"/></svg>`,
      shapes: `<svg viewBox="0 0 64 64" class="boss-art" aria-hidden="true"><defs><linearGradient id="bs4" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#00c9a7"/><stop offset="1" stop-color="#0a1633"/></linearGradient></defs><rect width="64" height="64" rx="14" fill="url(#bs4)"/><path d="M12 56c3-12 11-17 20-17s17 5 20 17" fill="#0b1024"/><path d="M18 32c0-10 6-18 14-18s14 8 14 18v7H18z" fill="#18223d" stroke="#5cf2d6" stroke-width="2"/><path d="M22 27h20" stroke="#5cf2d6" stroke-width="3.2" stroke-linecap="round"/><path d="M24 33h16" stroke="#ff2e88" stroke-width="2" stroke-linecap="round"/></svg>`,
      party: `<svg viewBox="0 0 64 64" class="boss-art" aria-hidden="true"><defs><linearGradient id="bs5" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd166"/><stop offset="0.55" stop-color="#ff2e88"/><stop offset="1" stop-color="#1c0628"/></linearGradient></defs><rect width="64" height="64" rx="14" fill="url(#bs5)"/><path d="M10 56c4-12 12-17 22-17s18 5 22 17" fill="#12061e"/><circle cx="32" cy="30" r="13.5" fill="#d49b72"/><path d="M17 18l4-8 6 5 5-7 5 7 6-5 4 8z" fill="#ffd166" stroke="#fff6cc" stroke-width="1.2"/><rect x="19" y="24" width="26" height="7" rx="3" fill="#0a0414" stroke="#ffd166" stroke-width="1.8"/><path d="M27 36c3 2 7 2 10 0" stroke="#12061e" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>`
    };
    return svg[id] || svg.function;
  }

  function mulberry32(seed) {
    let a = seed >>> 0;
    return () => {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function hashSeed(str) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function seededShuffle(arr, rng) {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }

  function buildSeededBoard(deckId, mode, seedKey) {
    const rng = mulberry32(hashSeed(`afterhours:${seedKey}:${deckId}`));
    const groups = [
      { letter: "H", min: 1, max: 15 },
      { letter: "E", min: 16, max: 30 },
      { letter: "I", min: 31, max: 45 },
      { letter: "S", min: 46, max: 60 },
      { letter: "T", min: 61, max: 75 }
    ];
    const cells = new Array(25);
    groups.forEach((group, col) => {
      const pool = Array.from({ length: group.max - group.min + 1 }, (_, o) => group.min + o);
      const vals = seededShuffle(pool, rng).slice(0, 5);
      for (let row = 0; row < 5; row++) {
        const idx = row * 5 + col;
        if (idx === 12) {
          cells[idx] = { text: "Free", free: true };
        } else {
          const val = vals[row];
          cells[idx] = { text: `${group.letter} ${val}`, free: false, number: val, group: group.letter, label: String(val) };
        }
      }
    });
    const calls = seededShuffle(cells.map((c, i) => (c.free ? -1 : i)).filter((i) => i >= 0), rng);
    const num = String(100 + Math.floor(rng() * 900));
    return {
      seedKey,
      card: { deckId, mode: mode === "blackout" ? "blackout" : "classic", cells, marked: [12], scoredLines: [], won: false, blackout: false, paid: true, number: num },
      calls
    };
  }

  function dailyLeaderboard(seedKey, userBest) {
    const rng = mulberry32(hashSeed(`lb:${seedKey}`));
    const names = ["KILLA_V", "NEON_MIRA", "DON_CASH", "DJ_KAI", "LUNA_75"];
    const rows = names.map((name, i) => ({
      name,
      score: Math.round(1480 - i * 165 + rng() * 90),
      me: false
    }));
    if (userBest > 0) rows.push({ name: "YOU", score: userBest, me: true });
    rows.sort((a, b) => b.score - a.score);
    return rows;
  }
  const MISSION_DEFS = [
    {
      key: "streak", icon: "🔥", title: "Hot Hands",
      tiers: [
        { target: 4, desc: "Hit a 4-ball streak", coins: 120, gems: 3, stamps: 0 },
        { target: 7, desc: "Hit a 7-ball streak", coins: 250, gems: 6, stamps: 1 },
        { target: 10, desc: "Hit a 10-ball streak", coins: 500, gems: 12, stamps: 2 }
      ]
    },
    {
      key: "podium", icon: "🥇", title: "Turf Shark",
      tiers: [
        { target: 1, desc: "Take 1st place vs rivals", coins: 150, gems: 3, stamps: 0 },
        { target: 3, desc: "Take 1st place 3 times", coins: 350, gems: 8, stamps: 1 },
        { target: 6, desc: "Take 1st place 6 times", coins: 700, gems: 15, stamps: 2 }
      ]
    },
    {
      key: "bosses", icon: "💀", title: "Boss Slayer",
      tiers: [
        { target: 1, desc: "Defeat a Boss or pull a Fast Slam", coins: 200, gems: 5, stamps: 1 },
        { target: 3, desc: "Defeat 3 Bosses or Fast Slams", coins: 450, gems: 10, stamps: 2 },
        { target: 6, desc: "Defeat 6 Bosses or Fast Slams", coins: 1000, gems: 25, stamps: 3 }
      ]
    }
  ];

  function esc(str) {
    return String(str == null ? "" : str).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
    }[c]));
  }

  function start(G) {
    let rivals = [];
    let fever = false;
    let slamTimer = 0;
    let slamPending = false;
    let slamAwarded = false;
    let chainBonusWon = false;
    let boardB = null;
    let activeBoard = "A";
    let currentCallText = "";
    let boardBMatchedCall = false;
    let ballHistory = [];
    let pendingBossId = null;
    let activeBoss = null;
    let pendingDaily = false;
    let bossTauntText = "";
    let bossLockedIdx = -1;
    let bossJackpotIdx = -1;
    let bossHeatActive = false;
    let bossShield = false;

    function hs() {
      const s = G.state;
      if (!s.heist || typeof s.heist !== "object") {
        s.heist = { turf: {}, vaultAt: Date.now(), boards: 1, firstPlaces: 0, slams: 0, chains: 0 };
      }
      if (!s.heist.turf || typeof s.heist.turf !== "object") s.heist.turf = {};
      G.DECKS.forEach((d) => {
        if (!Number.isInteger(s.heist.turf[d.id])) s.heist.turf[d.id] = 0;
      });
      if (!s.heist.vaultAt) s.heist.vaultAt = Date.now();
      if (!Array.isArray(s.heist.bossesDefeated)) s.heist.bossesDefeated = [];
      if (!s.heist.missions || typeof s.heist.missions !== "object") {
        s.heist.missions = {
          streak: { tier: 0, val: 0, done: false },
          podium: { tier: 0, val: 0, done: false },
          bosses: { tier: 0, val: 0, done: false }
        };
      }
      if (!s.heist.daily || typeof s.heist.daily !== "object") {
        s.heist.daily = { date: "", bestScore: 0, bestRank: 0, runs: 0 };
      }
      return s.heist;
    }

    function renderDailyDialog() {
      const list = document.getElementById("dailyBoardList");
      const meta = document.getElementById("dailyMeta");
      const shareBtn = document.getElementById("dailyShareBtn");
      if (!list) return;
      const key = G.todayKey();
      const d = hs().daily;
      const myBest = d.date === key ? d.bestScore : 0;
      if (meta) {
        meta.textContent = `Seed ${key} · Everyone worldwide gets the exact same 5×5 numbers & ball order today.${myBest > 0 ? ` Your best: ${G.formatNum(myBest)} pts.` : ""}`;
      }
      const rows = dailyLeaderboard(key, myBest);
      list.innerHTML = rows.map((r, i) => `
        <div class="daily-row ${r.me ? "is-me" : ""}">
          <span>#${i + 1} ${esc(r.name)}</span>
          <strong>${G.formatNum(r.score)} pts</strong>
        </div>
      `).join("");
      if (shareBtn) shareBtn.hidden = myBest <= 0;
    }

    function openDaily() {
      const dlg = document.getElementById("dailyHeistDialog");
      if (!dlg) return;
      renderDailyDialog();
      G.openDialog(dlg, dlg.querySelector("[data-close]"));
    }

    function launchDailyHeist() {
      if (G.isRoundLive()) return;
      const dlg = document.getElementById("dailyHeistDialog");
      if (dlg && dlg.open) G.hideDialog(dlg);
      pendingDaily = true;
      pendingBossId = null;
      G.startCallRound(false);
    }

    function clearBossBoardEffects() {
      bossLockedIdx = -1;
      bossJackpotIdx = -1;
      bossHeatActive = false;
      document.body.classList.remove("is-signal-jam");
      const grid = document.getElementById("grid");
      if (grid) {
        Array.from(grid.children).forEach((el) => {
          el.classList.remove("is-boss-locked", "is-boss-jackpot");
        });
      }
    }

    function triggerBossSignature(round, callCellIndex) {
      if (!activeBoss || !round) return;
      clearBossBoardEffects();
      bossTauntText = activeBoss.tauntAtk;
      const grid = document.getElementById("grid");
      const unmarked = (G.state.card.cells || [])
        .map((c, idx) => (!c.free && !G.state.card.marked.includes(idx) && idx !== callCellIndex ? idx : -1))
        .filter((idx) => idx >= 0);

      if (activeBoss.id === "function" && unmarked.length && grid) {
        bossLockedIdx = unmarked[Math.floor(Math.random() * unmarked.length)];
        grid.children[bossLockedIdx]?.classList.add("is-boss-locked");
      } else if (activeBoss.id === "grill") {
        bossHeatActive = true;
        round.deadline = Math.max(Date.now() + 2600, round.deadline - 750);
      } else if (activeBoss.id === "numbers" && grid) {
        bossJackpotIdx = callCellIndex;
        grid.children[bossJackpotIdx]?.classList.add("is-boss-jackpot");
      } else if (activeBoss.id === "shapes") {
        document.body.classList.add("is-signal-jam");
        window.setTimeout(() => document.body.classList.remove("is-signal-jam"), 1200);
      } else if (activeBoss.id === "party") {
        bossShield = true;
      }
      activeBoss.lastSigAt = round.callIndex;
      if (window.AHFX) window.AHFX.shockwave(document.getElementById("bossBar"), "#ff2e88");
      renderBossHud(true);
    }

    function difficultyTier() {
      const lv = G.levelInfo ? G.levelInfo(G.state.profile.xp).level : 1;
      if (lv >= 15) return { tier: 5, mult: 2.5, label: "TIER 5 · LEGEND · 2.5×" };
      if (lv >= 10) return { tier: 4, mult: 2.0, label: "TIER 4 · KINGPIN · 2.0×" };
      if (lv >= 6) return { tier: 3, mult: 1.5, label: "TIER 3 · ENFORCER · 1.5×" };
      if (lv >= 3) return { tier: 2, mult: 1.25, label: "TIER 2 · HUSTLER · 1.25×" };
      return { tier: 1, mult: 1.0, label: "TIER 1 · ROOKIE · 1.0×" };
    }

    function missionProgress(key, amount, setMax) {
      const h = hs();
      const slot = h.missions[key];
      if (!slot || slot.done) return;
      slot.val = setMax ? Math.max(slot.val, amount) : slot.val + amount;
      renderMissionBadge();
    }

    function hasClaimableMission() {
      const h = hs();
      return MISSION_DEFS.some((def) => {
        const slot = h.missions[def.key];
        if (!slot || slot.done) return false;
        const t = def.tiers[Math.min(slot.tier, def.tiers.length - 1)];
        return slot.val >= t.target;
      });
    }

    function claimMission(key) {
      const h = hs();
      const def = MISSION_DEFS.find((d) => d.key === key);
      const slot = h.missions[key];
      if (!def || !slot || slot.done) return;
      const t = def.tiers[Math.min(slot.tier, def.tiers.length - 1)];
      if (slot.val < t.target) return;
      G.addCoins(t.coins);
      G.addGems(t.gems);
      if (t.stamps) G.addStamps(t.stamps);
      G.addXp(35);
      if (slot.tier + 1 < def.tiers.length) {
        slot.tier += 1;
      } else {
        slot.done = true;
      }
      G.saveNow();
      G.syncAll();
      G.playSound("level");
      G.confetti(55);
      G.pushToast({ icon: def.icon, title: `${def.title} Claimed!`, text: `+${G.formatNum(t.coins)} 🪙 · +${t.gems} 💎${t.stamps ? ` · +${t.stamps} ✨` : ""}` });
      renderMissionsDialog();
      renderMissionBadge();
    }

    function renderMissionBadge() {
      const dot = document.getElementById("missionDot");
      if (dot) dot.hidden = !hasClaimableMission();
    }

    function renderMissionsDialog() {
      const list = document.getElementById("missionsList");
      const meta = document.getElementById("missionsMeta");
      if (!list) return;
      const h = hs();
      const diff = difficultyTier();
      if (meta) meta.textContent = `${diff.label} · Clear contracts to earn gems, chips & level up faster.`;
      list.innerHTML = MISSION_DEFS.map((def) => {
        const slot = h.missions[def.key] || { tier: 0, val: 0, done: false };
        const t = def.tiers[Math.min(slot.tier, def.tiers.length - 1)];
        const ready = !slot.done && slot.val >= t.target;
        const pct = slot.done ? 100 : Math.min(100, Math.round((slot.val / t.target) * 100));
        return `
          <div class="empire-row">
            <div class="empire-row__head">
              <span class="empire-row__icon">${def.icon}</span>
              <div class="empire-row__copy">
                <strong>${esc(def.title)} <small>Tier ${slot.tier + 1}/3</small></strong>
                <small>${esc(t.desc)} (${Math.min(slot.val, t.target)}/${t.target}) · +${t.coins} 🪙 +${t.gems} 💎</small>
                <div class="mission-bar"><i style="width:${pct}%"></i></div>
              </div>
              <button type="button" class="btn ${ready ? "btn--lime" : "btn--ghost btn--dark"} btn--sm" data-claim-mission="${esc(def.key)}" ${ready ? "" : "disabled"}>
                ${slot.done ? "DONE" : ready ? "CLAIM" : `${pct}%`}
              </button>
            </div>
          </div>
        `;
      }).join("");
    }

    function openMissions() {
      const dlg = document.getElementById("missionsDialog");
      if (!dlg) return;
      renderMissionsDialog();
      G.openDialog(dlg, dlg.querySelector("[data-close]"));
    }

    function currentDistrictBoss() {
      return BOSSES[G.state.deckId] || BOSSES.function;
    }

    function renderBossLobbyCard() {
      const card = document.getElementById("bossLobbyBar");
      if (!card) return;
      const boss = currentDistrictBoss();
      const defeated = hs().bossesDefeated.includes(boss.id);
      const diff = difficultyTier();
      document.getElementById("bossLobbyName").textContent = `${boss.name} · ${boss.role}`;
      document.getElementById("bossLobbyMeta").textContent = `HP ${boss.hp} · Reward: +${G.formatNum(boss.coins)} 🪙 +${boss.gems} 💎 · ${diff.label}`;
      const btn = document.getElementById("bossFightBtn");
      if (btn) btn.textContent = defeated ? "REMATCH BOSS" : "FIGHT BOSS";
      const art = document.getElementById("bossLobbyArt");
      if (art) art.innerHTML = bossPortrait(boss.id);
    }

    function renderBossHud(recoil = false) {
      const bar = document.getElementById("bossBar");
      if (!bar) return;
      if (!activeBoss || !G.isRoundLive()) {
        bar.hidden = true;
        document.body.classList.remove("is-boss-fight");
        return;
      }
      document.body.classList.add("is-boss-fight");
      bar.hidden = false;
      const pct = Math.max(0, Math.round((activeBoss.hp / activeBoss.maxHp) * 100));
      bar.innerHTML = `
        <div class="boss-bar__wrap">
          <div class="boss-bar__pic ${recoil ? "is-recoil" : ""}">${bossPortrait(activeBoss.id)}</div>
          <div class="boss-bar__main">
            <div class="boss-bar__top">
              <strong>${esc(activeBoss.name)}${bossShield ? " 🛡️" : ""}</strong>
              <span>HP ${activeBoss.hp} / ${activeBoss.maxHp}</span>
            </div>
            <div class="boss-bar__track"><i style="width:${pct}%"></i></div>
            ${bossTauntText ? `<div class="boss-taunt" id="bossTaunt">${esc(bossTauntText)}</div>` : ""}
          </div>
        </div>
      `;
    }

    function launchBossFight() {
      if (G.isRoundLive()) return;
      pendingBossId = currentDistrictBoss().id;
      G.startCallRound(false);
    }

    function totalTurfLevels() {
      const t = hs().turf;
      return Object.values(t).reduce((a, b) => a + (Number(b) || 0), 0);
    }

    function empireRank() {
      const lv = totalTurfLevels();
      let rank = EMPIRE_RANKS[0][1];
      for (const [req, title] of EMPIRE_RANKS) {
        if (lv >= req) rank = title;
      }
      return rank;
    }

    function hourlyIncome() {
      const t = hs().turf;
      return Object.values(t).reduce((sum, lv) => sum + (TURF_RATES[Math.min(5, Math.max(0, Number(lv) || 0))] || 0), 0);
    }

    function pendingVaultCoins() {
      const rate = hourlyIncome();
      if (rate <= 0) return 0;
      const elapsedHrs = Math.min(MAX_OFFLINE_HOURS, Math.max(0, (Date.now() - hs().vaultAt) / 3600000));
      return Math.floor(elapsedHrs * rate);
    }

    function collectVault() {
      const amt = pendingVaultCoins();
      if (amt <= 0) {
        openEmpire();
        return;
      }
      hs().vaultAt = Date.now();
      G.addCoins(amt);
      G.saveNow();
      G.playSound("coin");
      G.confetti(40);
      G.cashBurst(16);
      if (window.AHFX) window.AHFX.flyCoins(document.getElementById("turfCollectBtn"), 10);
      G.pushToast({ icon: "🏦", title: "Empire Vault Collected", text: `+${G.formatNum(amt)} coins from your city turf.` });
      renderTurfBar();
      renderEmpireDialog();
    }

    function upgradeTurf(deckId) {
      const h = hs();
      const lv = Number(h.turf[deckId]) || 0;
      if (lv >= 5) return;
      const cost = TURF_COSTS[lv];
      if (!G.spendCurrency("coins", cost)) return;
      // Collect any pending coins at old rate first so players don't lose accrued vault income
      const banked = pendingVaultCoins();
      if (banked > 0) G.addCoins(banked);
      h.vaultAt = Date.now();
      h.turf[deckId] = lv + 1;
      const gemReward = lv + 1 === 5 ? 10 : 1;
      G.addGems(gemReward);
      G.addXp(25);
      G.saveNow();
      G.syncAll();
      G.playSound("level");
      G.confetti(lv + 1 === 5 ? 70 : 35);
      const meta = TURF_META[deckId] || { name: deckId };
      G.pushToast({
        icon: lv + 1 === 5 ? "👑" : "🏙️",
        title: `${meta.name} Lv ${lv + 1}`,
        text: `+${TURF_RATES[lv + 1]} 🪙/hr passive · +${gemReward} 💎 +25 XP`
      });
      renderTurfBar();
      renderEmpireDialog();
    }

    function syncBoardToggle() {
      const h = hs();
      const isDual = h.boards === 2;
      document.querySelectorAll("[data-board-count]").forEach((btn) => {
        const val = Number(btn.getAttribute("data-board-count"));
        const active = val === h.boards;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });
      const startBtn = document.getElementById("callStartBtn");
      if (startBtn && !G.isRoundLive()) {
        startBtn.textContent = isDual ? "HIGH ROLLER · 2 TICKETS · 2.5×" : "PLAY NOW · 1 TICKET";
      }
    }

    function setFever(on) {
      const next = Boolean(on);
      if (fever === next) return;
      fever = next;
      document.body.classList.toggle("is-fever", fever);
      const tag = document.getElementById("feverTag");
      if (tag) tag.hidden = !fever;
      if (fever) {
        G.playSound("level");
        G.triggerShake("soft");
        if (window.AHVoice) window.AHVoice.hype("__FEVER__");
      }
    }

    function renderRivals() {
      const bar = document.getElementById("rivalBar");
      if (!bar) return;
      if (!G.isRoundLive() || !rivals.length) {
        bar.hidden = true;
        return;
      }
      bar.hidden = false;
      bar.innerHTML = rivals.map((r) => {
        const cls = r.score >= 5 ? "is-done" : r.score === 4 ? "is-hot" : "";
        const label = r.score >= 5 ? "ESCAPED" : r.score === 4 ? "1 AWAY!" : `${r.score}/5`;
        return `<span class="rival-pill ${cls}" style="--rc:${r.color}"><b>${esc(r.name)}</b><i>${label}</i></span>`;
      }).join("");
    }

    function advanceRivals(callIndex) {
      if (!rivals.length || activeBoss) return;
      const diff = difficultyTier();
      const tierBoost = (diff.tier - 1) * 0.04;
      for (const r of rivals) {
        if (r.score >= 5) continue;
        // Scales smoothly with difficulty tier so early levels are welcoming and higher levels stay tense
        const chance = (callIndex < 3 ? 0.12 : r.score === 4 ? 0.14 : 0.25) + tierBoost;
        if (Math.random() < chance) {
          r.score += 1;
          if (r.score === 4) G.playSound("urgent");
        }
      }
      renderRivals();
    }

    function clearSlam() {
      window.clearTimeout(slamTimer);
      slamTimer = 0;
      slamPending = false;
      document.body.classList.remove("is-slam-climax");
      const bar = document.getElementById("heistSlam");
      if (bar) bar.hidden = true;
    }

    function showSlamClimax(round) {
      slamPending = true;
      slamAwarded = false;
      document.body.classList.remove("is-live-round");
      document.body.classList.add("is-slam-climax");
      const bar = document.getElementById("heistSlam");
      if (!bar) return false;
      bar.hidden = false;
      const fill = document.getElementById("slamFill");
      if (fill) {
        fill.style.animation = "none";
        void fill.offsetWidth;
        fill.style.animation = "slam-drain 1.5s linear forwards";
      }
      G.playSound("combo");
      G.buzz([25, 30, 40]);
      slamTimer = window.setTimeout(() => {
        if (!slamPending) return;
        clearSlam();
        round.getawayHold = 0;
        round.skipPaydayMoment = true;
        G.finishCallRound(true);
      }, 1500);
      return true;
    }

    function doFastSlam() {
      if (!slamPending) return;
      const round = G.liveRound;
      clearSlam();
      slamAwarded = true;
      hs().slams = (hs().slams || 0) + 1;
      missionProgress("bosses", 1, false);
      G.addCoins(50);
      G.addXp(15);
      G.playSound("blackout");
      G.confetti(65);
      G.cashBurst(20);
      G.triggerShake("soft");
      if (window.AHFX) {
        window.AHFX.shockwave(document.getElementById("card"), "#d7ff4a");
        window.AHFX.flyCoins(document.getElementById("card"), 12);
      }
      if (round) { round.getawayHold = 0; round.skipPaydayMoment = true; }
      G.finishCallRound(true);
    }

    function startPressYourLuck() {
      const round = G.liveRound;
      if (!slamPending || !round) return;
      clearSlam();
      document.body.classList.add("is-live-round");
      const gw = document.getElementById("getaway");
      if (gw) { gw.classList.remove("is-on"); gw.setAttribute("aria-hidden", "true"); }
      round.chaining = true;
      round.baseLines = (G.state.card.scoredLines || []).length;
      const cashBtn = document.getElementById("chainCashBtn");
      if (cashBtn) cashBtn.hidden = false;
      G.playSound("level");
      G.pushToast({ icon: "🔥", title: "2× Chain Live!", text: "Land a 2nd line for 2× payout + 3 gems, or cash out anytime!" });
      G.updateCallPanel();
      G.scheduleNextCall(260);
    }

    /* ---------------- Dual Board (High Roller 2-Board Mode) ---------------- */

    function createBoardB() {
      const deckId = G.state.deckId;
      const mode = G.state.mode;
      const card = G.createCard(deckId, mode);
      card.won = false;
      return card;
    }

    function checkBoardBWin() {
      if (!boardB) return false;
      const marked = new Set(boardB.marked);
      return G.LINES.some((line) => line.cells.every((idx) => marked.has(idx)));
    }

    function findBoardBMatchIndex(text) {
      if (!boardB || !text) return -1;
      const marked = new Set(boardB.marked);
      return boardB.cells.findIndex((c, i) => !c.free && !marked.has(i) && c.text === text);
    }

    function renderBallHistory() {
      const strip = document.getElementById("ballHistory");
      if (!strip) return;
      if (!G.isRoundLive() || !ballHistory.length) {
        strip.innerHTML = "";
        return;
      }
      strip.innerHTML = ballHistory.slice(-5).map((b, i, arr) => {
        const cls = i === arr.length - 1 ? "is-now" : "";
        return `<span class="hist-ball hist-ball--${esc(b.g)} ${cls}">${esc(b.t)}</span>`;
      }).join("");
    }

    function renderCrossingLines(lines, markedSet) {
      const grid = document.getElementById("grid");
      if (!grid) return;
      let svg = document.getElementById("lineOverlay");
      if (!svg) {
        svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svg.id = "lineOverlay";
        svg.setAttribute("class", "line-overlay");
        svg.setAttribute("viewBox", "0 0 100 100");
        svg.setAttribute("preserveAspectRatio", "none");
        svg.setAttribute("aria-hidden", "true");
        grid.insertAdjacentElement("afterend", svg);
      }
      // Highlight 4/5 near-complete lines subtly on unmarked cells
      const nearCells = new Set();
      if (markedSet && G.LINES) {
        G.LINES.forEach((line) => {
          const unmarked = line.cells.filter((idx) => !markedSet.has(idx));
          if (unmarked.length === 1) nearCells.add(unmarked[0]);
        });
      }
      Array.from(grid.children).forEach((el, idx) => {
        el.classList.toggle("is-near-line", nearCells.has(idx));
      });
      if (!lines || !lines.length) {
        svg.innerHTML = "";
        return;
      }
      // Draw crisp glowing crossing-line vectors across the 5x5 cell centers (10, 30, 50, 70, 90)
      const pt = (idx) => [(idx % 5) * 20 + 10, Math.floor(idx / 5) * 20 + 10];
      const drawn = [];
      lines.forEach((line) => {
        if (!line.cells || line.cells.length < 2) return;
        const [x1, y1] = pt(line.cells[0]);
        const [x2, y2] = pt(line.cells[line.cells.length - 1]);
        drawn.push(`<line class="cross-glow" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`);
        drawn.push(`<line class="cross-core" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`);
      });
      svg.innerHTML = drawn.join("");
    }

    function renderDualBoard() {
      const dock = document.getElementById("dualDock");
      const wrapB = document.getElementById("cardBWrap");
      const cardA = document.getElementById("card");
      if (!dock || !wrapB || !cardA) return;
      if (!boardB || !G.isRoundLive()) {
        dock.hidden = true;
        wrapB.hidden = true;
        const gridB = document.getElementById("gridB");
        if (gridB && gridB.childElementCount) gridB.innerHTML = "";
        cardA.hidden = false;
        activeBoard = "A";
        return;
      }
      dock.hidden = false;
      const matchBIdx = findBoardBMatchIndex(currentCallText);
      const hasBMatch = matchBIdx >= 0 && !boardBMatchedCall;
      const dotB = document.getElementById("dualDotB");
      if (dotB) dotB.hidden = !hasBMatch;
      document.getElementById("dualTabA").classList.toggle("is-active", activeBoard === "A");
      document.getElementById("dualTabB").classList.toggle("is-active", activeBoard === "B");
      cardA.hidden = activeBoard !== "A";
      wrapB.hidden = activeBoard !== "B";

      const gridB = document.getElementById("gridB");
      if (gridB) {
        const markedSet = new Set(boardB.marked);
        const deck = G.deckById(boardB.deckId);
        const isIconDeck = deck && deck.kind !== "number";
        gridB.innerHTML = "";
        boardB.cells.forEach((cell, idx) => {
          const isMarked = cell.free || markedSet.has(idx);
          const isMatch = idx === matchBIdx && !boardBMatchedCall;
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = `cell-b${isMarked ? " is-marked" : ""}${cell.free ? " is-free" : ""}${isMatch ? " is-hot" : ""}`;
          btn.setAttribute("data-b-idx", String(idx));
          if (cell.free) {
            btn.innerHTML = "<strong>FREE</strong><small>CREW</small>";
          } else {
            if (isIconDeck && G.makeNeonIcon) {
              btn.appendChild(G.makeNeonIcon(boardB.deckId, cell.text, "cell-b__icon cell__icon--svg"));
            }
            const lbl = document.createElement("span");
            lbl.className = isIconDeck ? "cell-b__lbl" : "cell-b__num";
            lbl.textContent = (!isIconDeck && cell.number != null) ? String(cell.number) : cell.text;
            btn.appendChild(lbl);
          }
          gridB.appendChild(btn);
        });
      }
    }

    function tapBoardBCell(idx) {
      const round = G.liveRound;
      if (!boardB || !round || !G.isRoundLive()) return;
      const matchIdx = findBoardBMatchIndex(currentCallText);
      if (idx !== matchIdx || boardBMatchedCall) {
        G.playSound("miss");
        return;
      }
      boardBMatchedCall = true;
      boardB.marked.push(idx);
      G.addCoins(20);
      round.points = (round.points || 0) + 15;
      G.playSound("combo");
      G.buzz(14);
      if (!boardB.won && checkBoardBWin()) {
        boardB.won = true;
        G.pushToast({ icon: "⚡", title: "BOARD B HEIST!", text: "High-Roller 2.5× payout locked in!" });
        if (!G.state.card.won) {
          G.state.card.won = true;
          G.finishCallRound(true);
          return;
        }
      }
      renderDualBoard();
    }

    /* ---------------- Turf Empire UI ---------------- */

    function renderTurfBar() {
      const bar = document.getElementById("turfBar");
      if (!bar) return;
      const rankEl = document.getElementById("turfRank");
      const rateEl = document.getElementById("turfRate");
      const btn = document.getElementById("turfCollectBtn");
      const rate = hourlyIncome();
      const ready = pendingVaultCoins();
      if (rankEl) rankEl.textContent = empireRank();
      if (rateEl) rateEl.textContent = rate > 0 ? `+${G.formatNum(rate)} 🪙/hr · ${totalTurfLevels()}/25 turf` : "Upgrade city districts for passive cash";
      if (btn) {
        btn.textContent = ready > 0 ? `COLLECT +${G.formatNum(ready)} 🪙` : "EMPIRE";
        btn.classList.toggle("is-ready", ready > 0);
      }
    }

    function renderEmpireDialog() {
      const list = document.getElementById("empireList");
      const meta = document.getElementById("empireMeta");
      const colBtn = document.getElementById("empireCollectBtn");
      if (!list) return;
      const h = hs();
      const ready = pendingVaultCoins();
      const rate = hourlyIncome();
      if (meta) meta.textContent = `${empireRank()} · ${totalTurfLevels()}/25 levels · ${G.formatNum(rate)} 🪙/hr (max 8h vault)`;
      if (colBtn) {
        colBtn.disabled = ready <= 0;
        colBtn.textContent = ready > 0 ? `Collect Vault (+${G.formatNum(ready)} 🪙)` : "Vault accumulating...";
      }
      list.innerHTML = G.DECKS.map((d) => {
        const info = TURF_META[d.id] || { name: d.name, tag: "", icon: "🏙️" };
        const lv = Number(h.turf[d.id]) || 0;
        const max = lv >= 5;
        const cost = max ? 0 : TURF_COSTS[lv];
        const curRate = TURF_RATES[lv];
        const nextRate = max ? curRate : TURF_RATES[lv + 1];
        const stars = "★".repeat(lv) + "☆".repeat(5 - lv);
        const canAfford = !max && G.state.wallet.coins >= cost;
        return `
          <div class="empire-row">
            <div class="empire-row__head">
              <span class="empire-row__icon">${info.icon}</span>
              <div class="empire-row__copy">
                <strong>${esc(info.name)} <small>${stars}</small></strong>
                <small>${curRate} 🪙/hr${max ? " · MAX KINGPIN" : ` → ${nextRate} 🪙/hr`}</small>
              </div>
              <button type="button" class="btn ${max ? "btn--ghost btn--dark" : canAfford ? "btn--lime" : "btn--primary"} btn--sm" data-turf-up="${esc(d.id)}" ${max ? "disabled" : ""}>
                ${max ? "MAX" : `🪙 ${G.formatNum(cost)}`}
              </button>
            </div>
          </div>
        `;
      }).join("");
    }

    function openEmpire() {
      const dlg = document.getElementById("empireDialog");
      if (!dlg) return;
      renderEmpireDialog();
      G.openDialog(dlg, dlg.querySelector("[data-close]"));
    }

    function mountUI() {
      // 1. High-Roller 1/2 Board toggle right above Play button in #district
      const startBtn = document.getElementById("callStartBtn");
      if (startBtn && !document.getElementById("boardToggle")) {
        const toggle = document.createElement("div");
        toggle.id = "boardToggle";
        toggle.className = "board-toggle";
        toggle.innerHTML = `
          <button type="button" data-board-count="1" aria-pressed="true" class="is-active">1 Board · 1 🎟️</button>
          <button type="button" data-board-count="2" aria-pressed="false">2 Boards · 2 🎟️ <b>2.5×</b></button>
        `;
        startBtn.insertAdjacentElement("beforebegin", toggle);
        toggle.addEventListener("click", (e) => {
          const btn = e.target.closest("[data-board-count]");
          if (!btn || G.isRoundLive()) return;
          hs().boards = Number(btn.getAttribute("data-board-count")) === 2 ? 2 : 1;
          G.saveNow();
          syncBoardToggle();
          G.playSound("tick");
        });
      }

      // 2. Boss Fight Showdown Bar + Turf Empire + Missions Bar on Lobby right above .loop-rail
      const loopRail = document.querySelector(".loop-rail");
      if (loopRail && !document.getElementById("bossLobbyBar")) {
        const bossCard = document.createElement("section");
        bossCard.id = "bossLobbyBar";
        bossCard.className = "boss-lobby";
        bossCard.innerHTML = `
          <div id="bossLobbyArt" class="boss-lobby__art"></div>
          <div class="boss-lobby__copy">
            <strong id="bossLobbyName">IRON SAL · Vault Enforcer</strong>
            <small id="bossLobbyMeta">HP 5 · Reward: +250 🪙 +8 💎</small>
          </div>
          <button type="button" id="bossFightBtn" class="boss-lobby__btn">FIGHT BOSS</button>
        `;
        loopRail.insertAdjacentElement("beforebegin", bossCard);
        document.getElementById("bossFightBtn").addEventListener("click", launchBossFight);
      }
      if (loopRail && !document.getElementById("turfBar")) {
        const bar = document.createElement("section");
        bar.id = "turfBar";
        bar.className = "turf-bar";
        bar.innerHTML = `
          <div class="turf-bar__info" id="turfOpenBtn" role="button" tabindex="0">
            <span class="turf-bar__icon">🏙️</span>
            <div>
              <strong id="turfRank">Street Runner</strong>
              <small id="turfRate">Upgrade city districts for passive cash</small>
            </div>
          </div>
          <div class="turf-bar__actions">
            <button type="button" id="dailyOpenBtn" class="turf-bar__btn turf-bar__btn--daily">DAILY</button>
            <button type="button" id="missionsOpenBtn" class="turf-bar__btn turf-bar__btn--missions">MISSIONS<i id="missionDot" class="mission-dot" hidden></i></button>
            <button type="button" id="turfCollectBtn" class="turf-bar__btn">EMPIRE</button>
          </div>
        `;
        loopRail.insertAdjacentElement("beforebegin", bar);
        document.getElementById("turfOpenBtn").addEventListener("click", openEmpire);
        document.getElementById("turfCollectBtn").addEventListener("click", collectVault);
        document.getElementById("missionsOpenBtn").addEventListener("click", openMissions);
        document.getElementById("dailyOpenBtn").addEventListener("click", openDaily);
      }

      // 3. Rival Crew Race bar + Fever Tag + Dual Board Dock + Board B + Slam Bar inside live play area
      const callPanel = document.getElementById("callPanel");
      if (callPanel && !document.getElementById("rivalBar")) {
        const feverTag = document.createElement("div");
        feverTag.id = "feverTag";
        feverTag.className = "fever-tag";
        feverTag.hidden = true;
        feverTag.textContent = "🔥 HEIST FEVER · 2× POINTS";
        callPanel.appendChild(feverTag);

        const hist = document.createElement("div");
        hist.id = "ballHistory";
        hist.className = "ball-history";
        hist.setAttribute("aria-label", "Recent called balls");
        callPanel.appendChild(hist);

        const rivalBar = document.createElement("div");
        rivalBar.id = "rivalBar";
        rivalBar.className = "rival-bar";
        rivalBar.hidden = true;
        callPanel.insertAdjacentElement("afterend", rivalBar);

        const bossBar = document.createElement("div");
        bossBar.id = "bossBar";
        bossBar.className = "boss-bar";
        bossBar.hidden = true;
        rivalBar.insertAdjacentElement("afterend", bossBar);
      }

      const card = document.getElementById("card");
      if (card && !document.getElementById("dualDock")) {
        const dock = document.createElement("div");
        dock.id = "dualDock";
        dock.className = "dual-dock";
        dock.hidden = true;
        dock.innerHTML = `
          <button type="button" id="dualTabA" class="is-active">BOARD A</button>
          <button type="button" id="dualTabB">BOARD B <span id="dualDotB" class="dual-dot" hidden>● MATCH</span></button>
        `;
        card.insertAdjacentElement("beforebegin", dock);
        document.getElementById("dualTabA").addEventListener("click", () => { activeBoard = "A"; renderDualBoard(); });
        document.getElementById("dualTabB").addEventListener("click", () => { activeBoard = "B"; renderDualBoard(); });

        const wrapB = document.createElement("div");
        wrapB.id = "cardBWrap";
        wrapB.className = "card card--neon card-b-wrap";
        wrapB.hidden = true;
        wrapB.innerHTML = `
          <div class="card__top"><span>HIGH ROLLER</span><span class="card__deck">BOARD B · 2.5×</span><span>LIVE</span></div>
          <div class="card__letters" aria-hidden="true"><span>H</span><span>E</span><span>I</span><span>S</span><span>T</span></div>
          <div class="grid-b" id="gridB"></div>
        `;
        card.insertAdjacentElement("afterend", wrapB);
        wrapB.addEventListener("click", (e) => {
          const btn = e.target.closest("[data-b-idx]");
          if (btn) tapBoardBCell(Number(btn.getAttribute("data-b-idx")));
        });
      }

      if (!document.getElementById("heistSlam")) {
        const slam = document.createElement("div");
        slam.id = "heistSlam";
        slam.className = "heist-slam";
        slam.hidden = true;
        slam.innerHTML = `
          <div class="heist-slam__bar"><i id="slamFill"></i></div>
          <div class="heist-slam__btns">
            <button type="button" id="slamPullBtn" class="btn btn--lime">⚡ PULL HEIST! +50 🪙</button>
            <button type="button" id="slamRiskBtn" class="btn btn--gold">🔥 RISK 2× CHAIN</button>
          </div>
        `;
        document.body.appendChild(slam);
        document.getElementById("slamPullBtn").addEventListener("click", doFastSlam);
        document.getElementById("slamRiskBtn").addEventListener("click", startPressYourLuck);

        const cashBtn = document.createElement("button");
        cashBtn.id = "chainCashBtn";
        cashBtn.type = "button";
        cashBtn.className = "btn btn--lime chain-cash-btn";
        cashBtn.hidden = true;
        cashBtn.textContent = "💰 CASH OUT HEIST NOW";
        cashBtn.addEventListener("click", () => {
          cashBtn.hidden = true;
          if (G.isRoundLive()) G.finishCallRound(true);
        });
        document.body.appendChild(cashBtn);
      }

      // 4. Podium / High-Roller recap pill inside #bingoDialog
      const bingoChips = document.querySelector("#bingoDialog .celebration__meta");
      if (bingoChips && !document.getElementById("heistRecapBadge")) {
        const badge = document.createElement("p");
        badge.id = "heistRecapBadge";
        badge.className = "heist-recap-badge";
        badge.hidden = true;
        bingoChips.insertAdjacentElement("afterend", badge);
      }
      const shareBtn = document.getElementById("bingoShareBtn");
      if (shareBtn && !document.getElementById("challengeFriendBtn")) {
        const ch = document.createElement("button");
        ch.id = "challengeFriendBtn";
        ch.type = "button";
        ch.className = "btn btn--lime btn--wide";
        ch.style.marginTop = "8px";
        ch.textContent = "⚡ Challenge a friend (send link)";
        ch.addEventListener("click", async () => {
          const playUrl = "https://createshinnsllc-droid.github.io/after-hours/play/";
          const recap = document.getElementById("heistRecapBadge")?.textContent || "HEIST CLEARED";
          const text = `I just pulled a Heist in After Hours: Heist (${recap}). Beat my run right in your browser: ${playUrl}`;
          if (navigator.share) {
            try { await navigator.share({ title: "After Hours: Heist", text, url: playUrl }); return; } catch {}
          }
          try {
            await navigator.clipboard.writeText(text);
            G.pushToast({ icon: "🔗", title: "Challenge link copied", text: "Drop it in your group chat." });
          } catch {
            G.pushToast({ icon: "🔗", title: "Share link", text: playUrl });
          }
        });
        shareBtn.closest(".modal-actions")?.insertAdjacentElement("afterend", ch);
      }

      // 5. Empire Upgrade Dialog
      if (!document.getElementById("empireDialog")) {
        const dlg = document.createElement("dialog");
        dlg.className = "modal";
        dlg.id = "empireDialog";
        dlg.setAttribute("aria-labelledby", "empireTitle");
        dlg.innerHTML = `
          <div class="modal-card">
            <button class="icon-btn modal-close" type="button" data-close aria-label="Close">
              <svg class="icon" aria-hidden="true"><use href="#i-close"></use></svg>
            </button>
            <p class="eyebrow">City takeover</p>
            <h2 class="modal-title" id="empireTitle">Turf Empire</h2>
            <p class="modal-copy" id="empireMeta"></p>
            <button type="button" id="empireCollectBtn" class="btn btn--lime btn--wide" style="margin-bottom:12px">Vault accumulating...</button>
            <div id="empireList" class="empire-list"></div>
          </div>
        `;
        document.body.appendChild(dlg);
        dlg.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", () => G.hideDialog(dlg)));
        dlg.addEventListener("click", (e) => { if (e.target === dlg) G.hideDialog(dlg); });
        document.getElementById("empireCollectBtn").addEventListener("click", collectVault);
        document.getElementById("empireList").addEventListener("click", (e) => {
          const btn = e.target.closest("[data-turf-up]");
          if (btn) upgradeTurf(btn.getAttribute("data-turf-up"));
        });
      }

      // 6. Street Missions Dialog
      if (!document.getElementById("missionsDialog")) {
        const mdlg = document.createElement("dialog");
        mdlg.className = "modal";
        mdlg.id = "missionsDialog";
        mdlg.setAttribute("aria-labelledby", "missionsTitle");
        mdlg.innerHTML = `
          <div class="modal-card">
            <button class="icon-btn modal-close" type="button" data-close aria-label="Close">
              <svg class="icon" aria-hidden="true"><use href="#i-close"></use></svg>
            </button>
            <p class="eyebrow">Street contracts</p>
            <h2 class="modal-title" id="missionsTitle">Missions</h2>
            <p class="modal-copy" id="missionsMeta"></p>
            <div id="missionsList" class="empire-list"></div>
          </div>
        `;
        document.body.appendChild(mdlg);
        mdlg.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", () => G.hideDialog(mdlg)));
        mdlg.addEventListener("click", (e) => { if (e.target === mdlg) G.hideDialog(mdlg); });
        document.getElementById("missionsList").addEventListener("click", (e) => {
          const btn = e.target.closest("[data-claim-mission]");
          if (btn) claimMission(btn.getAttribute("data-claim-mission"));
        });
      }

      // 7. Daily Same-Seed Heist Dialog
      if (!document.getElementById("dailyHeistDialog")) {
        const ddlg = document.createElement("dialog");
        ddlg.className = "modal";
        ddlg.id = "dailyHeistDialog";
        ddlg.setAttribute("aria-labelledby", "dailyDlgTitle");
        ddlg.innerHTML = `
          <div class="modal-card">
            <button class="icon-btn modal-close" type="button" data-close aria-label="Close">
              <svg class="icon" aria-hidden="true"><use href="#i-close"></use></svg>
            </button>
            <p class="eyebrow">Same-seed city shootout</p>
            <h2 class="modal-title" id="dailyDlgTitle">Daily Heist</h2>
            <p class="modal-copy" id="dailyMeta"></p>
            <div id="dailyBoardList" class="daily-list"></div>
            <button type="button" id="dailyStartBtn" class="btn btn--lime btn--wide" style="margin-top:12px">RUN TODAY'S SEED · 1 🎟️</button>
            <button type="button" id="dailyShareBtn" class="btn btn--ghost btn--dark btn--wide" style="margin-top:8px" hidden>Share Daily Score</button>
          </div>
        `;
        document.body.appendChild(ddlg);
        ddlg.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", () => G.hideDialog(ddlg)));
        ddlg.addEventListener("click", (e) => { if (e.target === ddlg) G.hideDialog(ddlg); });
        document.getElementById("dailyStartBtn").addEventListener("click", launchDailyHeist);
        document.getElementById("dailyShareBtn").addEventListener("click", async () => {
          const key = G.todayKey();
          const d = hs().daily;
          const text = `After Hours: Heist · Daily ${key}\n🏆 #${d.bestRank || 1} · ${G.formatNum(d.bestScore)} pts\nPlay the exact same board: https://createshinnsllc-droid.github.io/after-hours/play/`;
          if (navigator.share) { try { await navigator.share({ title: "After Hours: Daily Heist", text }); return; } catch {} }
          try { await navigator.clipboard.writeText(text); G.pushToast({ icon: "📋", title: "Daily score copied!", text: "Paste it anywhere." }); } catch {}
        });
      }
      // Refresh boss banner when player switches districts
      document.addEventListener("click", (e) => {
        if (e.target.closest("[data-deck], .tour-item, .pack")) {
          window.setTimeout(renderBossLobbyCard, 40);
        }
      });
    }

    window.AHHeist = {
      prepareSeededRound(deckId, mode) {
        if (!pendingDaily) return null;
        pendingDaily = false;
        return buildSeededBoard(deckId, mode, G.todayKey());
      },
      onRoundStart(round) {
        clearSlam();
        setFever(false);
        clearBossBoardEffects();
        bossTauntText = "";
        bossShield = false;
        chainBonusWon = false;
        slamAwarded = false;
        const cashBtn = document.getElementById("chainCashBtn");
        if (cashBtn) cashBtn.hidden = true;
        const badge = document.getElementById("heistRecapBadge");
        if (badge) badge.hidden = true;
        if (pendingBossId && BOSSES[pendingBossId]) {
          const b = BOSSES[pendingBossId];
          activeBoss = { ...b, maxHp: b.hp, lastSigAt: -1 };
          bossTauntText = `${b.sigName} armed. Show me what you got.`;
          round.boss = activeBoss;
          rivals = [];
          pendingBossId = null;
        } else {
          activeBoss = null;
          rivals = RIVALS_POOL.map((r) => ({ ...r, score: 0 }));
        }
        boardB = round.boardCost === 2 ? createBoardB() : null;
        activeBoard = "A";
        currentCallText = "";
        boardBMatchedCall = false;
        ballHistory = [];
        renderBallHistory();
        renderCrossingLines([], null);
        renderRivals();
        renderBossHud();
        renderDualBoard();
      },
      onCall(round, cellIndex) {
        advanceRivals(round.callIndex);
        const cell = G.state.card && G.state.card.cells && G.state.card.cells[cellIndex];
        currentCallText = cell ? cell.text : "";
        boardBMatchedCall = false;
        if (cell && cell.text) {
          const g = String(cell.group || "h").toLowerCase();
          ballHistory.push({ g, t: cell.group && cell.number != null ? `${cell.group}-${cell.number}` : cell.text });
          renderBallHistory();
        }
        if (activeBoss && round.callIndex > 0 && round.callIndex % 3 === 0) {
          triggerBossSignature(round, cellIndex);
        }
        renderDualBoard();
      },
      onBoardUpdate(lines, markedSet) {
        renderCrossingLines(lines, markedSet);
      },
      onHit(round, cellIndex, button) {
        missionProgress("streak", round.combo || 1, true);
        const isFeverHit = round.combo >= 4;
        if (isFeverHit) {
          setFever(true);
          G.addCoins(15);
          round.points = (round.points || 0) + 10;
        }
        if (window.AHFX) {
          const colColors = ["#ff2e88", "#00c9a7", "#f5b700", "#8b5cff", "#94dc00"];
          window.AHFX.daubBurst(button, colColors[(cellIndex || 0) % 5], isFeverHit);
          if (isFeverHit) window.AHFX.flyCoins(button, 4);
        }
        if (activeBoss) {
          if (bossHeatActive) {
            bossHeatActive = false;
            G.addCoins(40);
            G.pushToast({ icon: "🔥", title: "Heat Wave Cleared!", text: "+40 bonus coins" });
          }
          if (bossJackpotIdx === cellIndex) {
            bossJackpotIdx = -1;
            G.addCoins(100);
            if (window.AHFX) window.AHFX.flyCoins(button, 8);
            G.pushToast({ icon: "🎰", title: "VIP Double Stake Hit!", text: "+100 bonus coins" });
          }
          clearBossBoardEffects();
          if (bossShield) {
            bossShield = false;
            bossTauntText = "Shield cracked! Keep hitting!";
            renderBossHud(true);
          } else {
            const dmg = isFeverHit ? 2 : 1;
            activeBoss.hp = Math.max(0, activeBoss.hp - dmg);
            bossTauntText = activeBoss.hp === 0 ? activeBoss.tauntWin : (dmg >= 2 ? `⚡ CRIT -2 HP! ${activeBoss.tauntHit}` : activeBoss.tauntHit);
            renderBossHud(true);
            if (dmg >= 2) {
              G.triggerShake("soft");
              if (window.AHFX) window.AHFX.shockwave(document.getElementById("bossBar"), "#ffd166");
            }
            if (activeBoss.hp === 0) {
              G.state.card.won = true;
              round.getawayHold = 0;
              round.skipPaydayMoment = true;
              G.playSound("blackout");
              G.confetti(95);
              if (window.AHFX) window.AHFX.flyCoins(document.getElementById("bossBar"), 14);
              G.finishCallRound(true);
              return;
            }
          }
        }
        if (round.chaining) {
          const linesNow = (G.state.card.scoredLines || []).length;
          if (linesNow > (round.baseLines || 1)) {
            chainBonusWon = true;
            hs().chains = (hs().chains || 0) + 1;
            const cashBtn = document.getElementById("chainCashBtn");
            if (cashBtn) cashBtn.hidden = true;
            G.addCoins(120);
            G.addGems(3);
            G.playSound("blackout");
            G.confetti(90);
            G.pushToast({ icon: "💥", title: "DOUBLE HEIST · 2× CHAIN!", text: "+120 coins · +3 gems" });
            G.finishCallRound(true);
          }
        }
      },
      onMiss(round) {
        setFever(false);
        if (activeBoss && activeBoss.hp < activeBoss.maxHp) {
          activeBoss.hp = Math.min(activeBoss.maxHp, activeBoss.hp + 1);
          renderBossHud();
          G.pushToast({ icon: "💀", title: `${activeBoss.name} countered!`, text: "Boss recovered +1 HP." });
        }
        if (round && round.chaining) {
          const cashBtn = document.getElementById("chainCashBtn");
          if (cashBtn) cashBtn.hidden = true;
          G.pushToast({ icon: "🚓", title: "Heat closed in!", text: "Escaped safely with your base Heist payout." });
          G.finishCallRound(true);
        }
      },
      interceptWin(round) {
        if (!round || round.chaining || activeBoss || G.state.mode === "blackout" || slamPending) return false;
        return showSlamClimax(round);
      },
      onRoundFinish(round, won) {
        clearSlam();
        setFever(false);
        const cashBtn = document.getElementById("chainCashBtn");
        if (cashBtn) cashBtn.hidden = true;
        const bar = document.getElementById("rivalBar");
        if (bar) bar.hidden = true;
        const bossDone = activeBoss;
        activeBoss = null;
        renderBossHud();

        const notes = [];
        if (won) {
          const diff = difficultyTier();
          if (diff.mult > 1) {
            const tierCoins = Math.round((round.bonus || 50) * (diff.mult - 1));
            if (tierCoins > 0) {
              G.addCoins(tierCoins);
              round.bonus += tierCoins;
              notes.push(`⚡ ${diff.mult}× TIER BONUS · +${tierCoins} 🪙`);
            }
          }
          if (bossDone) {
            const h = hs();
            if (!h.bossesDefeated.includes(bossDone.id)) h.bossesDefeated.push(bossDone.id);
            missionProgress("bosses", 1, false);
            G.addCoins(bossDone.coins);
            G.addGems(bossDone.gems);
            G.addXp(bossDone.xp);
            round.bonus += bossDone.coins;
            notes.push(`💀 ${bossDone.name} DEFEATED · +${G.formatNum(bossDone.coins)} 🪙 +${bossDone.gems} 💎`);
          } else {
            const beaten = rivals.filter((r) => r.score >= 5).length;
            if (beaten === 0) {
              hs().firstPlaces = (hs().firstPlaces || 0) + 1;
              missionProgress("podium", 1, false);
              G.addCoins(60);
              G.addGems(2);
              round.bonus += 60;
              notes.push("🥇 1ST PLACE · +60 🪙 +2 💎");
            } else if (beaten === 1) {
              G.addCoins(25);
              G.addGems(1);
              round.bonus += 25;
              notes.push("🥈 2ND PLACE · +25 🪙 +1 💎");
            } else {
              G.addCoins(10);
              round.bonus += 10;
              notes.push("🥉 3RD PLACE · +10 🪙");
            }
          }
          if (slamAwarded) notes.push("⚡ FAST SLAM · +50 🪙");
          if (chainBonusWon) notes.push("🔥 2× CHAIN · +120 🪙 +3 💎");
          if (boardB) {
            const bothWon = Boolean(boardB.won && G.state.card.won);
            const multCoins = bothWon ? 250 : 125;
            const multGems = bothWon ? 6 : 3;
            G.addCoins(multCoins);
            G.addGems(multGems);
            round.bonus += multCoins;
            notes.push(bothWon ? `👑 MEGA 4× DUAL · +${multCoins} 🪙 +${multGems} 💎` : `🎲 2.5× HIGH ROLLER · +${multCoins} 🪙 +${multGems} 💎`);
          }
          if (round.dailySeed) {
            const dScore = Math.round((round.points || 0) + (round.bonus || 0) * 2 + (round.bestCombo || 0) * 60);
            const d = hs().daily;
            if (d.date !== round.dailySeed) {
              d.date = round.dailySeed;
              d.bestScore = dScore;
              d.runs = 1;
            } else {
              d.runs = (d.runs || 0) + 1;
              d.bestScore = Math.max(d.bestScore || 0, dScore);
            }
            const lb = dailyLeaderboard(round.dailySeed, d.bestScore);
            const rank = lb.findIndex((r) => r.me) + 1;
            d.bestRank = rank || 1;
            notes.push(`📅 DAILY #${d.bestRank} · ${G.formatNum(dScore)} PTS`);
          }
          if (window.AHFX) window.AHFX.flyCoins(document.getElementById("card"), 12);
          G.saveNow();
        }
        clearBossBoardEffects();
        const badge = document.getElementById("heistRecapBadge");
        if (badge) {
          badge.hidden = notes.length === 0;
          badge.textContent = notes.join(" · ");
        }
        boardB = null;
        renderDualBoard();
        renderTurfBar();
        renderBossLobbyCard();
        renderMissionBadge();
      },
      onRoundStop() {
        clearSlam();
        setFever(false);
        const cashBtn = document.getElementById("chainCashBtn");
        if (cashBtn) cashBtn.hidden = true;
        rivals = [];
        activeBoss = null;
        pendingBossId = null;
        boardB = null;
        ballHistory = [];
        renderBallHistory();
        renderCrossingLines([], null);
        renderRivals();
        renderBossHud();
        renderDualBoard();
        syncBoardToggle();
        renderTurfBar();
        renderBossLobbyCard();
      },
      openEmpire,
      openMissions,
      openDaily,
      launchDailyHeist,
      launchBossFight,
      buildSeededBoard,
      difficultyTier,
      upgradeTurf,
      collectVault,
      pendingVaultCoins,
      hourlyIncome,
      get boardB() { return boardB; },
      get fever() { return fever; },
      get rivals() { return rivals; },
      get activeBoss() { return activeBoss; }
    };

    mountUI();
    syncBoardToggle();
    renderTurfBar();
    renderBossLobbyCard();
    renderMissionBadge();
    window.setInterval(renderTurfBar, 15000);
  }

  if (window.AHGame) {
    start(window.AHGame);
  } else {
    window.addEventListener("ahgameready", () => {
      if (window.AHGame) start(window.AHGame);
    }, { once: true });
  }
})();
