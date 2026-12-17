/* Unlockable 8-Track Urban Jukebox, Numbers/Icons Toggle, Safe Cracker Vault, Street Ante, Last-Call Rescue, 2h Mystery Drop & Kinetic Live Ticker */
(() => {
  "use strict";

  const TRACKS = [
    { id: 0, name: "98.7 FM", genre: "Boom Bap", bpm: 92, costType: "free", cost: 0, unlock: "Starter station" },
    { id: 1, name: "Midnight Run", genre: "G-Funk", bpm: 100, costType: "coins", cost: 200, unlock: "Beat Stop 1 or 200 🪙" },
    { id: 2, name: "Hot Sauce", genre: "808 Trap", bpm: 86, costType: "coins", cost: 300, unlock: "Beat Stop 2 or 300 🪙" },
    { id: 3, name: "High Roller", genre: "Vice Synth", bpm: 116, costType: "coins", cost: 450, unlock: "Beat Stop 3 or 450 🪙" },
    { id: 4, name: "Airwaves", genre: "Dark Drill", bpm: 78, costType: "coins", cost: 600, unlock: "Beat Stop 4 or 600 🪙" },
    { id: 5, name: "Daybreak", genre: "Afrobeats", bpm: 108, costType: "coins", cost: 750, unlock: "Beat Stop 5 or 750 🪙" },
    { id: 6, name: "Neon Phonk", genre: "Drift 808", bpm: 124, costType: "gems", cost: 20, unlock: "20 💎 or VIP free" },
    { id: 7, name: "Penthouse Gold", genre: "Neo-Soul", bpm: 88, costType: "gems", cost: 30, unlock: "30 💎 or VIP free" }
  ];

  const SAFE_MAX = 120;
  const SAFE_MIN_BREAK = 40;
  const SAFE_BREAK_COINS = 500;
  const DROP_COOLDOWN_MS = 2 * 3600000; // 2 hours
  const RESCUE_GEMS = 10;

  const MYSTERY_DROPS = [
    { weight: 45, icon: "🪙", label: "Street Stash (140 Coins)", grant: (G) => G.addCoins(140) },
    { weight: 25, icon: "🎟️", label: "Night Pass (+1 Ticket)", grant: (G) => G.addPasses(1) },
    { weight: 20, icon: "💎", label: "Vault Ice (+4 Gems)", grant: (G) => G.addGems(4) },
    { weight: 10, icon: "✨", label: "Lucky Chip (+1 Chip + 50 Coins)", grant: (G) => { G.addStamps(1); G.addCoins(50); } }
  ];

  const STORY_CHAPTERS = [
    { id: "function", ch: 1, title: "Keys to The Vault", boss: "IRON SAL", line: "Nova tapped a live syndicate cipher on 98.7 FM. Break Iron Sal's vault lock to claim the district keys.", coins: 150, gems: 5 },
    { id: "grill", ch: 2, title: "Heat on the Strip", boss: "MAMA ROUX", line: "Kairo spotted armored vans loading out back at Corner Kitchen. Outlast Mama Roux's heat wave.", coins: 250, gems: 8 },
    { id: "numbers", ch: 3, title: "Velvet High-Stakes", boss: "VELVET KING", line: "Ace got your crew past the velvet rope at Club 75. Take Velvet King's VIP table for everything.", coins: 400, gems: 12 },
    { id: "shapes", ch: 4, title: "Ghost in the Frequency", boss: "STATIC GHOST", line: "Shade traced a jamming pulse to Signal Tower. Crack Static Ghost's firewall before sunrise.", coins: 650, gems: 20 },
    { id: "party", ch: 5, title: "Crown of the Skyline", boss: "DON VERA", line: "All five districts point to the Penthouse. Beat Don Vera and the entire after-hours city is yours.", coins: 1200, gems: 40 }
  ];

  function esc(str) {
    return String(str == null ? "" : str).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
    }[c]));
  }

  function formatRemain(ms) {
    const sec = Math.max(0, Math.ceil(ms / 1000));
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function start(G) {
    let rescueTimer = 0;
    let rescueRound = null;
    let dialRaf = 0;
    let dialState = { open: false, pins: 0, angle: 0, dir: 1, zoneStart: 120, zoneWidth: 68, speed: 2.6, won: false };

    function hs() {
      const s = G.state;
      if (!s.heist) s.heist = {};
      if (!Array.isArray(s.heist.tracks)) s.heist.tracks = [0];
      if (!s.heist.tracks.includes(0)) s.heist.tracks.unshift(0);
      if (s.heist.tileStyle !== "icon") s.heist.tileStyle = "number";
      if (![0, 100, 250, 500].includes(Number(s.heist.ante))) s.heist.ante = 0;
      s.heist.safeGems = Math.max(0, Math.min(SAFE_MAX, Math.round(Number(s.heist.safeGems) || 0)));
      s.heist.dropAt = Number.isFinite(Number(s.heist.dropAt)) ? Math.max(0, Number(s.heist.dropAt)) : 0;
      if (!Number.isInteger(s.heist.activeTrack) || s.heist.activeTrack < 0 || s.heist.activeTrack >= TRACKS.length) {
        s.heist.activeTrack = 0;
      }
      if (!Array.isArray(s.heist.storyClaimed)) s.heist.storyClaimed = [];
      if (!Number.isInteger(s.heist.dialTokens) || s.heist.dialTokens < 0) s.heist.dialTokens = 1;
      return s.heist;
    }

    function currentRescueCost() {
      const kit = window.Crew && G.state.crew ? window.Crew.kit(G.state.crew) : null;
      return kit && kit.halfRescue ? 5 : RESCUE_GEMS;
    }

    /* ---------------- 5-Chapter Non-Obtrusive Storyline ---------------- */

    function renderStoryDialog() {
      const list = document.getElementById("storyList");
      const meta = document.getElementById("storyMeta");
      if (!list) return;
      const h = hs();
      const defeated = Array.isArray(h.bossesDefeated) ? h.bossesDefeated : [];
      const claimed = h.storyClaimed;
      if (meta) meta.textContent = `The Midnight Syndicate · ${defeated.length}/5 Chapters Cleared. Zero forced cutscenes — collect bounties as you conquer each boss.`;
      list.innerHTML = STORY_CHAPTERS.map((ch) => {
        const beat = defeated.includes(ch.id);
        const done = claimed.includes(ch.id);
        return `
          <div class="empire-row ${beat && !done ? "is-playing-track" : ""}">
            <div class="empire-row__head">
              <span class="empire-row__icon">${done ? "✅" : beat ? "🎁" : "📡"}</span>
              <div class="empire-row__copy">
                <strong>CH. ${ch.ch} · ${esc(ch.title)}</strong>
                <small>${esc(ch.line)}</small>
                <small style="color:#ffd166;margin-top:3px">Bounty: +${G.formatNum(ch.coins)} 🪙 · +${ch.gems} 💎 (Defeat ${esc(ch.boss)})</small>
              </div>
              <button type="button" class="btn ${beat && !done ? "btn--lime" : "btn--ghost btn--dark"} btn--sm" data-story-claim="${esc(ch.id)}" ${beat && !done ? "" : "disabled"}>
                ${done ? "CLAIMED" : beat ? "CLAIM" : "ACTIVE"}
              </button>
            </div>
          </div>
        `;
      }).join("");
    }

    function claimStoryChapter(id) {
      const ch = STORY_CHAPTERS.find((c) => c.id === id);
      const h = hs();
      if (!ch || !Array.isArray(h.bossesDefeated) || !h.bossesDefeated.includes(id) || h.storyClaimed.includes(id)) return;
      h.storyClaimed.push(id);
      h.dialTokens = Math.min(20, (h.dialTokens || 0) + 1);
      G.addCoins(ch.coins);
      G.addGems(ch.gems);
      G.addXp(50);
      G.saveNow();
      G.syncAll();
      G.playSound("level");
      G.confetti(65);
      if (window.AHFX) window.AHFX.flyCoins(document.getElementById("storyDialog"), 12);
      G.pushToast({ icon: "📖", title: `Chapter ${ch.ch} Cleared!`, text: `+${G.formatNum(ch.coins)} 🪙 · +${ch.gems} 💎 · +1 Vault Dial crack` });
      renderStoryDialog();
      syncStoryDialChips();
    }

    function openStory() {
      const dlg = document.getElementById("storyDialog");
      if (!dlg) return;
      renderStoryDialog();
      G.openDialog(dlg, dlg.querySelector("[data-close]"));
    }

    /* ---------------- Vault Cracking Dial Minigame ---------------- */

    function stopDialLoop() {
      if (dialRaf) { cancelAnimationFrame(dialRaf); dialRaf = 0; }
    }

    function renderDialUI() {
      const needle = document.getElementById("dialNeedle");
      const zone = document.getElementById("dialZone");
      const pinsEl = document.getElementById("dialPins");
      const status = document.getElementById("dialStatus");
      const btn = document.getElementById("dialStopBtn");
      if (needle) needle.style.transform = `rotate(${dialState.angle}deg)`;
      if (zone) {
        zone.style.background = `conic-gradient(from ${dialState.zoneStart}deg, rgba(215,255,74,.78) 0deg ${dialState.zoneWidth}deg, transparent ${dialState.zoneWidth}deg 360deg)`;
      }
      if (pinsEl) {
        pinsEl.innerHTML = [0, 1, 2].map((i) => `<span class="dial-pin ${i < dialState.pins ? "is-cracked" : ""}">${i < dialState.pins ? "🔓" : "🔒"}</span>`).join("");
      }
      if (status && !dialState.won) {
        status.textContent = hs().dialTokens > 0
          ? `Pin ${dialState.pins + 1} of 3 · Tap STOP DIAL inside the glowing zone!`
          : "Clear any Heist or Boss to earn a free Vault Dial crack token.";
      }
      if (btn) {
        btn.disabled = dialState.won || hs().dialTokens <= 0;
        btn.textContent = dialState.won ? "VAULT CRACKED! ✓" : hs().dialTokens > 0 ? "⚡ STOP DIAL!" : "NO TOKENS (WIN A HEIST)";
      }
    }

    function tickDial() {
      dialRaf = 0;
      if (!dialState.open || dialState.won || hs().dialTokens <= 0) return;
      dialState.angle = (dialState.angle + dialState.speed * dialState.dir + 360) % 360;
      const needle = document.getElementById("dialNeedle");
      if (needle) needle.style.transform = `rotate(${dialState.angle}deg)`;
      dialRaf = requestAnimationFrame(tickDial);
    }

    function openDialMinigame() {
      const dlg = document.getElementById("dialDialog");
      if (!dlg) return;
      dialState = { open: true, pins: 0, angle: 0, dir: 1, zoneStart: 120, zoneWidth: 74, speed: 2.4, won: false };
      renderDialUI();
      G.openDialog(dlg, document.getElementById("dialStopBtn"));
      stopDialLoop();
      if (hs().dialTokens > 0) dialRaf = requestAnimationFrame(tickDial);
    }

    function stopDial(forceHit = false) {
      if (!dialState.open || dialState.won || hs().dialTokens <= 0) return false;
      const norm = ((dialState.angle % 360) + 360) % 360;
      const zEnd = (dialState.zoneStart + dialState.zoneWidth) % 360;
      const inZone = forceHit || (dialState.zoneStart < zEnd
        ? (norm >= dialState.zoneStart && norm <= zEnd)
        : (norm >= dialState.zoneStart || norm <= zEnd));
      const status = document.getElementById("dialStatus");
      if (inZone) {
        dialState.pins += 1;
        G.playSound("combo");
        G.buzz(16);
        if (dialState.pins >= 3) {
          dialState.won = true;
          stopDialLoop();
          hs().dialTokens = Math.max(0, hs().dialTokens - 1);
          G.addCoins(120);
          G.addGems(5);
          G.addStamps(1);
          G.saveNow();
          G.syncAll();
          G.playSound("blackout");
          G.confetti(75);
          if (window.AHFX) window.AHFX.flyCoins(document.getElementById("dialWheel"), 12);
          if (status) status.textContent = "💥 VAULT CRACKED! +120 🪙 · +5 💎 · +1 ✨ Lucky Chip!";
          renderDialUI();
          syncStoryDialChips();
          return true;
        }
        dialState.dir *= -1;
        dialState.speed += 0.9;
        dialState.zoneWidth = Math.max(46, dialState.zoneWidth - 10);
        dialState.zoneStart = (dialState.zoneStart + 135) % 360;
        renderDialUI();
        return true;
      } else {
        dialState.pins = 0;
        dialState.speed = 2.4;
        dialState.zoneWidth = 74;
        G.playSound("miss");
        if (status) status.textContent = "Slipped! Tumblers reset — try again, token still active!";
        renderDialUI();
        return false;
      }
    }

    function syncStoryDialChips() {
      const h = hs();
      const sBtn = document.getElementById("storyOpenBtn");
      const dBtn = document.getElementById("dialOpenBtn");
      const defeated = Array.isArray(h.bossesDefeated) ? h.bossesDefeated : [];
      const nextCh = Math.min(5, defeated.length + 1);
      const claimable = defeated.some((id) => !h.storyClaimed.includes(id));
      if (sBtn) {
        sBtn.textContent = claimable ? `📖 STORY · CLAIM!` : `📖 STORY · CH.${nextCh}`;
        sBtn.classList.toggle("is-ready", claimable);
      }
      if (dBtn) {
        dBtn.textContent = h.dialTokens > 0 ? `🔓 CRACK DIAL (${h.dialTokens})` : "🔓 VAULT DIAL";
        dBtn.classList.toggle("is-ready", h.dialTokens > 0);
      }
    }

    function isTrackUnlocked(id) {
      if (id === 0) return true;
      if (G.vipActive && G.vipActive()) return true;
      const h = hs();
      if (h.tracks.includes(id)) return true;
      const crewUnlocked = Math.min(5, Math.floor((Number(G.state.crew && G.state.crew.stage) || 0) / 3));
      if (id <= crewUnlocked) return true;
      return false;
    }

    function selectTrack(id) {
      const t = TRACKS[id];
      if (!t) return;
      const h = hs();
      if (!isTrackUnlocked(id)) {
        if (t.costType === "coins") {
          if (!G.spendCurrency("coins", t.cost)) return;
        } else if (t.costType === "gems") {
          if (!G.spendCurrency("gems", t.cost)) return;
        }
        if (!h.tracks.includes(id)) h.tracks.push(id);
        G.playSound("level");
        G.confetti(40);
        G.pushToast({ icon: "📻", title: `${t.name} Unlocked!`, text: `${t.genre} (${t.bpm} BPM) added to your deck.` });
      }
      h.activeTrack = id;
      if (G.state.crew && id < 6) G.state.crew.track = id;
      if (G.station && G.station.track) G.station.track(id);
      G.state.settings.music = true;
      if (G.syncAudio) G.syncAudio();
      G.saveNow();
      renderJukeboxDialog();
      syncJukeboxChip();
    }

    function syncJukeboxChip() {
      const lbl = document.getElementById("jukeboxLabel");
      const t = TRACKS[hs().activeTrack] || TRACKS[0];
      if (lbl) lbl.textContent = `${t.name} · ${t.genre}`;
    }

    function renderJukeboxDialog() {
      const list = document.getElementById("jukeboxList");
      if (!list) return;
      const active = hs().activeTrack;
      list.innerHTML = TRACKS.map((t) => {
        const owned = isTrackUnlocked(t.id);
        const on = active === t.id;
        const costLbl = t.costType === "coins" ? `🪙 ${t.cost}` : `💎 ${t.cost}`;
        return `
          <div class="empire-row ${on ? "is-playing-track" : ""}">
            <div class="empire-row__head">
              <span class="empire-row__icon">${on ? "🔊" : owned ? "🎵" : "🔒"}</span>
              <div class="empire-row__copy">
                <strong>${esc(t.name)} <small>${esc(t.genre)} · ${t.bpm} BPM</small></strong>
                <small>${owned ? (on ? "Now spinning on deck" : "Unlocked — tap to spin") : esc(t.unlock)}</small>
              </div>
              <button type="button" class="btn ${on ? "btn--lime" : owned ? "btn--primary" : "btn--gold"} btn--sm" data-track-pick="${t.id}">
                ${on ? "ON AIR" : owned ? "PLAY" : costLbl}
              </button>
            </div>
          </div>
        `;
      }).join("");
    }

    function openJukebox() {
      const dlg = document.getElementById("jukeboxDialog");
      if (!dlg) return;
      renderJukeboxDialog();
      G.openDialog(dlg, dlg.querySelector("[data-close]"));
    }

    /* ---------------- Numbers vs Heist Icons Toggle ---------------- */

    function syncStyleToggle() {
      const style = hs().tileStyle;
      document.querySelectorAll("[data-tile-style]").forEach((btn) => {
        const active = btn.getAttribute("data-tile-style") === style;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });
    }

    function setTileStyle(style) {
      if (G.isRoundLive()) return;
      const next = style === "icon" ? "icon" : "number";
      if (hs().tileStyle === next) return;
      hs().tileStyle = next;
      G.saveNow();
      if (G.dealNewCard) G.dealNewCard();
      syncStyleToggle();
      G.playSound("tick");
      G.pushToast({
        icon: next === "icon" ? "🎨" : "🔢",
        title: next === "icon" ? "Heist Icons Mode" : "1–75 Numbers Mode",
        text: next === "icon" ? "Crime-city icon boards active." : "Crisp classic H-E-I-S-T 1–75 boards active."
      });
    }

    /* ---------------- Street Ante (Virtual Coins Double-or-Nothing) ---------------- */

    function syncAnteBar() {
      const ante = hs().ante;
      document.querySelectorAll("[data-ante-val]").forEach((btn) => {
        const val = Number(btn.getAttribute("data-ante-val"));
        const active = val === ante;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });
    }

    /* ---------------- Safe Cracker Piggy Vault ---------------- */

    function renderSafeBar() {
      const fill = document.getElementById("safeFill");
      const meta = document.getElementById("safeMeta");
      const btn = document.getElementById("safeSmashBtn");
      const gems = hs().safeGems;
      const pct = Math.min(100, Math.round((gems / SAFE_MAX) * 100));
      if (fill) fill.style.width = `${pct}%`;
      if (meta) meta.textContent = `${gems} / ${SAFE_MAX} 💎 stashed${gems >= SAFE_MIN_BREAK ? " · READY TO CRACK!" : ` (${SAFE_MIN_BREAK - gems} more to crack)`}`;
      if (btn) {
        btn.textContent = gems >= SAFE_MIN_BREAK ? `CRACK · 🪙 ${SAFE_BREAK_COINS}` : `${pct}%`;
        btn.classList.toggle("is-ready", gems >= SAFE_MIN_BREAK);
        btn.disabled = gems < SAFE_MIN_BREAK;
      }
    }

    function smashSafe() {
      const h = hs();
      if (h.safeGems < SAFE_MIN_BREAK) {
        G.pushToast({ icon: "🔒", title: "Keep filling the Safe", text: `Play rounds to stash at least ${SAFE_MIN_BREAK} bonus gems.` });
        return;
      }
      if (!G.spendCurrency("coins", SAFE_BREAK_COINS)) return;
      const payout = h.safeGems;
      h.safeGems = 0;
      G.addGems(payout);
      G.saveNow();
      G.syncAll();
      G.playSound("blackout");
      G.confetti(80);
      if (window.AHFX) {
        window.AHFX.shockwave(document.getElementById("safeBar"), "#ffd166");
        window.AHFX.flyCoins(document.getElementById("safeBar"), 12);
      }
      G.pushToast({ icon: "💎", title: "SAFE CRACKED!", text: `+${payout} bonus gems added to your stash!` });
      renderSafeBar();
    }

    /* ---------------- 2-Hour Mystery Drop ---------------- */

    function dropTimeLeft() {
      const last = hs().dropAt;
      if (!last) return 0;
      return Math.max(0, last + DROP_COOLDOWN_MS - Date.now());
    }

    function renderDropBtn() {
      const btn = document.getElementById("mysteryDropBtn");
      if (!btn) return;
      const left = dropTimeLeft();
      if (left <= 0) {
        btn.textContent = "🎁 FREE DROP";
        btn.classList.add("is-ready");
      } else {
        btn.textContent = `🎁 ${formatRemain(left)}`;
        btn.classList.remove("is-ready");
      }
    }

    function claimMysteryDrop() {
      const left = dropTimeLeft();
      if (left > 0) {
        G.pushToast({ icon: "⏳", title: "Next Mystery Drop", text: `Ready in ${formatRemain(left)}.` });
        return;
      }
      const total = MYSTERY_DROPS.reduce((s, d) => s + d.weight, 0);
      let roll = Math.random() * total;
      let pick = MYSTERY_DROPS[0];
      for (const item of MYSTERY_DROPS) {
        roll -= item.weight;
        if (roll <= 0) { pick = item; break; }
      }
      hs().dropAt = Date.now();
      pick.grant(G);
      G.saveNow();
      G.syncAll();
      G.playSound("level");
      G.confetti(55);
      if (window.AHFX) window.AHFX.flyCoins(document.getElementById("mysteryDropBtn"), 10);
      G.pushToast({ icon: pick.icon, title: "2-Hour Mystery Drop!", text: pick.label });
      renderDropBtn();
    }

    /* ---------------- Last-Call Rescue (1-Away Near-Miss Save) ---------------- */

    function clearRescue() {
      window.clearTimeout(rescueTimer);
      rescueTimer = 0;
      rescueRound = null;
      const bar = document.getElementById("rescueBar");
      if (bar) bar.hidden = true;
    }

    function acceptRescue() {
      const round = rescueRound;
      if (!round || !G.isRoundLive()) {
        clearRescue();
        return;
      }
      if (!G.spendCurrency("gems", currentRescueCost())) return;
      clearRescue();
      round.rescued = true;
      round.cutShort = false;
      // Re-queue up to 3 unmarked squares (prioritizing the exact 1-away winning square!)
      const marked = new Set(G.state.card.marked);
      const tension = G.lineTension ? G.lineTension() : { cells: [] };
      const needed = (tension.cells || []).filter((i) => !marked.has(i));
      const others = G.state.card.cells
        .map((c, i) => (!c.free && !marked.has(i) && !needed.includes(i) ? i : -1))
        .filter((i) => i >= 0);
      const extra = [...needed, ...others].slice(0, 3);
      if (extra.length) {
        round.calls = round.calls.slice(0, round.callIndex + 1).concat(extra);
        round.status = round.status.slice(0, round.callIndex + 1).concat(extra.map(() => "pending"));
      }
      G.playSound("level");
      G.confetti(40);
      G.pushToast({ icon: "🛟", title: "LAST-CALL RESCUE!", text: `+${extra.length} fresh balls incoming — finish the line!` });
      G.updateCallPanel();
      G.scheduleNextCall(280);
    }

    function declineRescue() {
      const round = rescueRound;
      clearRescue();
      if (round && G.isRoundLive()) {
        round.cutShort = true;
        G.finishCallRound(false);
      }
    }

    function mountUI() {
      // 1. Live Kinetic City Ticker right below #gigBar
      const gigBar = document.getElementById("gigBar");
      if (gigBar && !document.getElementById("cityTicker")) {
        const ticker = document.createElement("div");
        ticker.id = "cityTicker";
        ticker.className = "city-ticker";
        ticker.setAttribute("aria-hidden", "true");
        ticker.innerHTML = `<div class="city-ticker__track">
          <span>🔥 98.7 FM LIVE BEATS</span>
          <span>💀 5 DISTRICT BOSSES ARMED</span>
          <span>🔒 SAFE CRACKER BONUS GEMS ON EVERY RUN</span>
          <span>🎲 DOUBLE-OR-NOTHING STREET ANTE</span>
          <span>📅 SAME-SEED DAILY HEIST LIVE</span>
          <span>🔥 98.7 FM LIVE BEATS</span>
          <span>💀 5 DISTRICT BOSSES ARMED</span>
          <span>🔒 SAFE CRACKER BONUS GEMS ON EVERY RUN</span>
        </div>`;
        gigBar.insertAdjacentElement("afterend", ticker);
      }

      // 2. Numbers vs Heist Icons Toggle + Street Ante inside #district right above #boardToggle
      const boardToggle = document.getElementById("boardToggle");
      if (boardToggle && !document.getElementById("styleToggle")) {
        const st = document.createElement("div");
        st.id = "styleToggle";
        st.className = "style-toggle";
        st.innerHTML = `
          <button type="button" data-tile-style="number" aria-pressed="true" class="is-active">🔢 1–75 Numbers</button>
          <button type="button" data-tile-style="icon" aria-pressed="false">🎨 Heist Icons</button>
        `;
        boardToggle.insertAdjacentElement("beforebegin", st);
        st.addEventListener("click", (e) => {
          const btn = e.target.closest("[data-tile-style]");
          if (btn) setTileStyle(btn.getAttribute("data-tile-style"));
        });

        const ante = document.createElement("div");
        ante.id = "anteBar";
        ante.className = "ante-bar";
        ante.innerHTML = `
          <span class="ante-bar__lbl">🎲 ANTE <b>2×–3×</b></span>
          <button type="button" data-ante-val="0" class="is-active" aria-pressed="true">FREE</button>
          <button type="button" data-ante-val="100" aria-pressed="false">100 🪙</button>
          <button type="button" data-ante-val="250" aria-pressed="false">250 🪙</button>
          <button type="button" data-ante-val="500" aria-pressed="false">500 🪙</button>
        `;
        boardToggle.insertAdjacentElement("afterend", ante);
        ante.addEventListener("click", (e) => {
          const btn = e.target.closest("[data-ante-val]");
          if (!btn || G.isRoundLive()) return;
          const val = Number(btn.getAttribute("data-ante-val")) || 0;
          if (val > 0 && G.state.wallet.coins < val) {
            G.pushToast({ icon: "🪙", title: "Need more coins", text: `You need ${val} coins for that Street Ante.` });
            return;
          }
          hs().ante = val;
          G.saveNow();
          syncAnteBar();
          G.playSound("tick");
        });
      }

      // 3. Safe Cracker Piggy Vault + Jukebox + 2-Hour Mystery Drop right below #turfBar
      const turfBar = document.getElementById("turfBar");
      if (turfBar && !document.getElementById("safeBar")) {
        const safe = document.createElement("section");
        safe.id = "safeBar";
        safe.className = "safe-bar";
        safe.innerHTML = `
          <div class="safe-bar__top">
            <div class="safe-bar__copy">
              <strong>🔒 Safe Cracker Bonus Vault</strong>
              <small id="safeMeta">0 / 120 💎 stashed</small>
            </div>
            <button type="button" id="safeSmashBtn" class="safe-bar__btn" disabled>0%</button>
          </div>
          <div class="safe-bar__track"><i id="safeFill"></i></div>
          <div class="safe-bar__foot">
            <button type="button" id="jukeboxBtn" class="hook-pill"><span class="eq-bars" aria-hidden="true"><i></i><i></i><i></i></span> <span id="jukeboxLabel">98.7 FM · Boom Bap</span></button>
            <button type="button" id="mysteryDropBtn" class="hook-pill hook-pill--drop is-ready">🎁 FREE DROP</button>
          </div>
          <div class="safe-bar__foot" style="margin-top:6px">
            <button type="button" id="storyOpenBtn" class="hook-pill hook-pill--story">📖 STORY · CH.1</button>
            <button type="button" id="dialOpenBtn" class="hook-pill hook-pill--dial is-ready">🔓 CRACK DIAL (1)</button>
          </div>
        `;
        turfBar.insertAdjacentElement("afterend", safe);
        document.getElementById("safeSmashBtn").addEventListener("click", smashSafe);
        document.getElementById("jukeboxBtn").addEventListener("click", openJukebox);
        document.getElementById("mysteryDropBtn").addEventListener("click", claimMysteryDrop);
        document.getElementById("storyOpenBtn").addEventListener("click", openStory);
        document.getElementById("dialOpenBtn").addEventListener("click", openDialMinigame);
      }

      // 3b. Sync Crew Studio Record Crate directly to 8-Track Jukebox
      const crateInfo = document.getElementById("crateInfo");
      if (crateInfo && !document.getElementById("studioJukeboxBtn")) {
        const jBtn = document.createElement("button");
        jBtn.type = "button";
        jBtn.id = "studioJukeboxBtn";
        jBtn.textContent = "🎧 OPEN 8-TRACK JUKEBOX · ALL BEATS";
        jBtn.addEventListener("click", () => {
          const studio = document.getElementById("studio");
          if (studio && studio.open) studio.close();
          openJukebox();
        });
        crateInfo.insertAdjacentElement("afterend", jBtn);
      }

      // 4. Jukebox Dialog
      if (!document.getElementById("jukeboxDialog")) {
        const dlg = document.createElement("dialog");
        dlg.className = "modal";
        dlg.id = "jukeboxDialog";
        dlg.setAttribute("aria-labelledby", "jukeboxTitle");
        dlg.innerHTML = `
          <div class="modal-card">
            <button class="icon-btn modal-close" type="button" data-close aria-label="Close">
              <svg class="icon" aria-hidden="true"><use href="#i-close"></use></svg>
            </button>
            <p class="eyebrow">Unlockable soundtracks</p>
            <h2 class="modal-title" id="jukeboxTitle">After Hours Radio</h2>
            <p class="modal-copy">8 original reactive beats. Unlock through City Tour stops, coins/gems, or instant all-access with VIP Lounge.</p>
            <div id="jukeboxList" class="empire-list"></div>
          </div>
        `;
        document.body.appendChild(dlg);
        dlg.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", () => G.hideDialog(dlg)));
        dlg.addEventListener("click", (e) => { if (e.target === dlg) G.hideDialog(dlg); });
        document.getElementById("jukeboxList").addEventListener("click", (e) => {
          const btn = e.target.closest("[data-track-pick]");
          if (btn) selectTrack(Number(btn.getAttribute("data-track-pick")));
        });
      }

      // 5. Last-Call Rescue Bar
      if (!document.getElementById("rescueBar")) {
        const bar = document.createElement("div");
        bar.id = "rescueBar";
        bar.className = "heist-slam rescue-bar";
        bar.hidden = true;
        bar.innerHTML = `
          <div class="rescue-bar__title">🛟 1 SQUARE AWAY! SAVE THE HEIST?</div>
          <div class="heist-slam__bar"><i id="rescueFill"></i></div>
          <div class="heist-slam__btns">
            <button type="button" id="rescueAcceptBtn" class="btn btn--lime">💎 ${RESCUE_GEMS} · RESCUE +3 BALLS</button>
            <button type="button" id="rescueSkipBtn" class="btn btn--ghost btn--dark">Let it go</button>
          </div>
        `;
        document.body.appendChild(bar);
        document.getElementById("rescueAcceptBtn").addEventListener("click", acceptRescue);
        document.getElementById("rescueSkipBtn").addEventListener("click", declineRescue);
      }

      // 6. Storyline Dialog
      if (!document.getElementById("storyDialog")) {
        const sdlg = document.createElement("dialog");
        sdlg.className = "modal";
        sdlg.id = "storyDialog";
        sdlg.setAttribute("aria-labelledby", "storyDlgTitle");
        sdlg.innerHTML = `
          <div class="modal-card">
            <button class="icon-btn modal-close" type="button" data-close aria-label="Close">
              <svg class="icon" aria-hidden="true"><use href="#i-close"></use></svg>
            </button>
            <p class="eyebrow">Campaign transmissions</p>
            <h2 class="modal-title" id="storyDlgTitle">The Midnight Syndicate</h2>
            <p class="modal-copy" id="storyMeta"></p>
            <div id="storyList" class="empire-list"></div>
          </div>
        `;
        document.body.appendChild(sdlg);
        sdlg.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", () => G.hideDialog(sdlg)));
        sdlg.addEventListener("click", (e) => { if (e.target === sdlg) G.hideDialog(sdlg); });
        document.getElementById("storyList").addEventListener("click", (e) => {
          const btn = e.target.closest("[data-story-claim]");
          if (btn) claimStoryChapter(btn.getAttribute("data-story-claim"));
        });
      }

      // 7. Vault Cracking Dial Minigame Dialog
      if (!document.getElementById("dialDialog")) {
        const ddlg = document.createElement("dialog");
        ddlg.className = "modal";
        ddlg.id = "dialDialog";
        ddlg.setAttribute("aria-labelledby", "dialDlgTitle");
        ddlg.innerHTML = `
          <div class="modal-card">
            <button class="icon-btn modal-close" type="button" data-close aria-label="Close">
              <svg class="icon" aria-hidden="true"><use href="#i-close"></use></svg>
            </button>
            <p class="eyebrow">Bonus minigame · No ticket needed</p>
            <h2 class="modal-title" id="dialDlgTitle">Vault Dial Crack</h2>
            <p class="modal-copy" id="dialStatus"></p>
            <div class="dial-pins" id="dialPins"></div>
            <div class="dial-wheel" id="dialWheel">
              <div class="dial-zone" id="dialZone"></div>
              <div class="dial-core"></div>
              <div class="dial-needle" id="dialNeedle"><i></i></div>
            </div>
            <button type="button" id="dialStopBtn" class="btn btn--lime btn--wide" style="margin-top:14px">⚡ STOP DIAL!</button>
          </div>
        `;
        document.body.appendChild(ddlg);
        const closeDial = () => { dialState.open = false; stopDialLoop(); G.hideDialog(ddlg); };
        ddlg.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", closeDial));
        ddlg.addEventListener("click", (e) => { if (e.target === ddlg) closeDial(); });
        ddlg.addEventListener("close", () => { dialState.open = false; stopDialLoop(); const p = document.getElementById("dialPins"); if (p) p.innerHTML = ""; });
        document.getElementById("dialStopBtn").addEventListener("click", () => stopDial(false));
      }

      // Lean DOM cleanup on modal close (all lists re-render fresh on open)
      const bindLeanClose = (dlgId, listIds) => {
        const d = document.getElementById(dlgId);
        if (d && !d.dataset.leanBound) {
          d.dataset.leanBound = "1";
          d.addEventListener("close", () => {
            listIds.forEach((id) => {
              const el = document.getElementById(id);
              if (el) el.innerHTML = "";
            });
          });
        }
      };
      bindLeanClose("jukeboxDialog", ["jukeboxList"]);
      bindLeanClose("storyDialog", ["storyList"]);
      bindLeanClose("dailyHeistDialog", ["dailyBoardList"]);
      bindLeanClose("studio", ["roster", "records", "route", "listGoals", "skill"]);
    }

    window.AHHooks = {
      onRoundStart(round) {
        // Shade (Hacker) active role skill: pre-daub 1 (or 2 at Lv3) random board tiles at round start!
        const kit = round && round.kit;
        if (kit && kit.preDaubs > 0 && G.state.card && Array.isArray(G.state.card.marked)) {
          const candidates = round.calls.slice(2); // leave first 2 calls intact
          const picks = candidates.slice(0, kit.preDaubs);
          picks.forEach((idx) => {
            if (!G.state.card.marked.includes(idx)) G.state.card.marked.push(idx);
          });
          round.calls = round.calls.filter((idx) => !picks.includes(idx));
          round.status = new Array(round.calls.length).fill("pending");
          if (G.renderCard) G.renderCard();
          G.pushToast({ icon: "💻", title: "Shade Vault Bypass", text: `Pre-daubed ${picks.length} tile${picks.length === 1 ? "" : "s"} for free!` });
        }
      },
      onHit(round, idx, button) {
        // Kairo (Wheelman) active role skill: every 3-hit combo pays +30 (+60 Lv3) Nitro bonus coins!
        const kit = round && round.kit;
        if (kit && kit.nitroCoins > 0 && round.combo > 0 && round.combo % 3 === 0) {
          G.addCoins(kit.nitroCoins);
          if (window.AHFX) window.AHFX.flyCoins(button, 5);
          G.pushToast({ icon: "🏎️", title: "Kairo Nitro Cash!", text: `+${kit.nitroCoins} bonus coins (${round.combo}× streak)` });
        }
      },
      tryRescue(round) {
        if (!round || round.rescued || round.cutShort) return false;
        const cost = currentRescueCost();
        if (G.state.wallet.gems < cost) return false;
        const tension = G.lineTension ? G.lineTension() : { level: 0 };
        if (tension.level !== 1) return false;
        rescueRound = round;
        const bar = document.getElementById("rescueBar");
        if (!bar) return false;
        const acceptBtn = document.getElementById("rescueAcceptBtn");
        if (acceptBtn) acceptBtn.textContent = `💎 ${cost} · RESCUE +3 BALLS`;
        bar.hidden = false;
        const fill = document.getElementById("rescueFill");
        if (fill) {
          fill.style.animation = "none";
          void fill.offsetWidth;
          fill.style.animation = "slam-drain 3.8s linear forwards";
        }
        G.playSound("urgent");
        rescueTimer = window.setTimeout(declineRescue, 3800);
        return true;
      },
      onRoundFinish(round, won) {
        clearRescue();
        const h = hs();
        // 1. Stash bonus gems into Safe Cracker Piggy Vault on every finished run
        const addSafe = won ? (round.boss ? 15 : 10) : 6;
        h.safeGems = Math.min(SAFE_MAX, (h.safeGems || 0) + addSafe);
        if (won) h.dialTokens = Math.min(20, (h.dialTokens || 0) + 1);

        // 2. Settle Double-or-Nothing Street Ante (with optional Kairo Lv3 +20% boost)
        if (round.ante > 0) {
          if (won) {
            const baseMult = (round.boss || round.boardCost === 2) ? 3 : 2;
            const boost = round.kit && round.kit.anteBoost ? 1 + round.kit.anteBoost : 1;
            const winCoins = Math.round(round.ante * baseMult * boost);
            G.addCoins(winCoins);
            round.bonus = (round.bonus || 0) + winCoins;
            const badge = document.getElementById("heistRecapBadge");
            if (badge) {
              badge.hidden = false;
              badge.textContent = `${badge.textContent ? badge.textContent + " · " : ""}🎲 ${baseMult}× ANTE WIN · +${G.formatNum(winCoins)} 🪙`;
            }
          } else {
            G.pushToast({ icon: "🎲", title: "Ante lost", text: `${round.ante} virtual coins went to the house.` });
          }
        }
        G.saveNow();
        renderSafeBar();
        syncAnteBar();
        syncStoryDialChips();
      },
      onRoundStop() {
        clearRescue();
        renderSafeBar();
        syncAnteBar();
        syncStoryDialChips();
      },
      openJukebox,
      selectTrack,
      setTileStyle,
      smashSafe,
      claimMysteryDrop,
      openStory,
      claimStoryChapter,
      openDialMinigame,
      stopDial,
      tracks: TRACKS,
      mysteryDrops: MYSTERY_DROPS,
      storyChapters: STORY_CHAPTERS
    };

    mountUI();
    if (G.station && G.station.track) G.station.track(hs().activeTrack);
    syncStyleToggle();
    syncAnteBar();
    syncJukeboxChip();
    renderSafeBar();
    renderDropBtn();
    syncStoryDialChips();
    window.setInterval(renderDropBtn, 1000);
  }

  if (window.AHGame) {
    start(window.AHGame);
  } else {
    window.addEventListener("ahgameready", () => {
      if (window.AHGame) start(window.AHGame);
    }, { once: true });
  }
})();
