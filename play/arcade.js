/* After Hours: Heist — Arcade Hub (3 Minigames), Rewarded Sponsor Ads & Legal Free-Tier Prize Vault */
(() => {
  "use strict";

  function boot() {
    const G = window.AHGame;
    if (!G || !G.state) {
      window.setTimeout(boot, 60);
      return;
    }

    let cfg = {
      ads: { provider: "sponsor-preview", adsensePublisherId: "", admobAppId: "", sponsorLabel: "After Hours Sponsor Spot", countdownSec: 5 },
      prizes: { enabled: true, weeklyPoolUsd: 25, prizeLabel: "$25 Digital Gift Card", claimWebhookUrl: "", rulesUrl: "../rules.html" }
    };

    fetch("web-store.json")
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => {
        if (j && j.ads) cfg.ads = Object.assign(cfg.ads, j.ads);
        if (j && j.prizes) cfg.prizes = Object.assign(cfg.prizes, j.prizes);
        syncBar();
      })
      .catch(() => {});

    const MILESTONES = [
      { id: "m100", need: 100, label: "Street Grinder (100 Entries)", rewardText: "+200 Coins · +1 Lucky Chip", grant: () => { G.addCoins(200); G.addStamps(1); } },
      { id: "m250", need: 250, label: "Vault Regular (250 Entries)", rewardText: "+10 Gems · +2 Arcade Tokens", grant: () => { G.addGems(10); ensureState().tokens += 2; } },
      { id: "m500", need: 500, label: "Syndicate Finalist (500 Entries)", rewardText: "+25 Gems · +50 Bonus Entries", grant: () => { G.addGems(25); ensureState().entries += 50; } }
    ];

    function weekKey() {
      const d = new Date();
      const tmp = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
      tmp.setUTCDate(tmp.getUTCDate() + 4 - (tmp.getUTCDay() || 7));
      const yStart = new Date(Date.UTC(tmp.getUTCFullYear(), 0, 1));
      const wk = Math.ceil((((tmp - yStart) / 86400000) + 1) / 7);
      return `${tmp.getUTCFullYear()}-W${String(wk).padStart(2, "0")}`;
    }

    function nextDrawMs() {
      const now = new Date();
      const daysUntilSun = (7 - now.getUTCDay()) % 7 || 7;
      const target = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + daysUntilSun, 23, 59, 59);
      return Math.max(0, target - Date.now());
    }

    function ensureState() {
      if (!G.state.arcade || typeof G.state.arcade !== "object") {
        G.state.arcade = {
          tokens: 3,
          entries: 25,
          week: weekKey(),
          milestonesClaimed: [],
          email: "",
          ageOk: false,
          adsWatched: 0,
          laserWins: 0,
          caseWins: 0,
          lastWinDoubleRound: ""
        };
      }
      const a = G.state.arcade;
      if (typeof a.tokens !== "number" || a.tokens < 0) a.tokens = 2;
      if (typeof a.entries !== "number" || a.entries < 0) a.entries = 25;
      if (!Array.isArray(a.milestonesClaimed)) a.milestonesClaimed = [];
      if (a.week !== weekKey()) {
        a.week = weekKey();
        a.entries = 25;
        a.milestonesClaimed = [];
      }
      return a;
    }

    function notify(msg) {
      if (G.pushToast) G.pushToast({ title: "After Hours", text: String(msg || "") });
    }

    function addFreeEntries(n, reason) {
      const a = ensureState();
      const amt = Math.max(0, Math.floor(Number(n) || 0));
      if (!amt) return;
      a.entries += amt;
      G.saveNow();
      syncBar();
      if (reason) notify(`+${amt} Free Prize Entries (${reason})`);
    }

    function syncBar() {
      const a = ensureState();
      const tEl = document.getElementById("arcadeBarTokens");
      const eEl = document.getElementById("arcadeBarEntries");
      const adEl = document.getElementById("arcadeBarAdSub");
      if (tEl) tEl.textContent = `${a.tokens} FREE TOKENS`;
      if (eEl) eEl.textContent = `🎟️ ${a.entries} · $${cfg.prizes.weeklyPoolUsd} DRAW`;
      if (adEl) adEl.textContent = G.vipActive() ? "VIP INSTANT +2" : "WATCH SPOT · +2";
    }

    /* ---------------- Rewarded Sponsor Ad Engine ---------------- */
    let adTimer = 0;
    let pendingAdReward = null;

    function showRewardedAd(opts) {
      const { placement, rewardLabel, onReward } = opts;
      const a = ensureState();
      // VIP Lounge members skip sponsor spots and claim instantly!
      if (G.vipActive()) {
        a.adsWatched++;
        G.saveNow();
        if (typeof onReward === "function") onReward({ vipSkip: true });
        notify(`VIP Ad-Free Instant Claim: ${rewardLabel}`);
        syncBar();
        return;
      }

      // Native iOS / Android AdMob/AppLovin hook if present
      if (window.webkit?.messageHandlers?.ads) {
        window.__AHAdComplete = (ok) => {
          if (ok) {
            a.adsWatched++;
            G.saveNow();
            onReward({ provider: "native-ios" });
            syncBar();
          }
        };
        window.webkit.messageHandlers.ads.postMessage({ action: "showRewarded", placement });
        return;
      }
      if (window.AndroidAds && typeof window.AndroidAds.showRewarded === "function") {
        window.__AHAdComplete = (ok) => {
          if (ok) {
            a.adsWatched++;
            G.saveNow();
            onReward({ provider: "native-android" });
            syncBar();
          }
        };
        window.AndroidAds.showRewarded(placement);
        return;
      }

      // Google AdSense H5 Games Ads hook if loaded
      if (cfg.ads.adsensePublisherId && typeof window.adBreak === "function") {
        window.adBreak({
          type: "reward",
          name: placement,
          beforeReward: (showAdFn) => showAdFn(),
          adViewed: () => {
            a.adsWatched++;
            G.saveNow();
            onReward({ provider: "adsense-h5" });
            syncBar();
          },
          adDismissed: () => notify("Finish the sponsor spot to claim the reward.")
        });
        return;
      }

      // Built-in Sponsor Spot modal (preview / direct-sponsor mode)
      const dlg = ensureAdSpotDialog();
      if (!dlg) return;
      window.clearInterval(adTimer);
      pendingAdReward = onReward;
      const total = Math.max(1, Number(cfg.ads.countdownSec) || 5);
      let left = total;
      const titleEl = document.getElementById("adSpotReward");
      const countEl = document.getElementById("adSpotCount");
      const barEl = document.getElementById("adSpotFill");
      const claimBtn = document.getElementById("adSpotClaimBtn");
      if (titleEl) titleEl.textContent = rewardLabel;
      if (countEl) countEl.textContent = `Sponsor spot · ${left}s remaining`;
      if (barEl) barEl.style.width = "0%";
      if (claimBtn) {
        claimBtn.disabled = true;
        claimBtn.textContent = `UNLOCKING IN ${left}s...`;
      }
      G.openDialog(dlg, claimBtn);

      adTimer = window.setInterval(() => {
        left--;
        const pct = Math.min(100, Math.round(((total - left) / total) * 100));
        if (barEl) barEl.style.width = `${pct}%`;
        if (left > 0) {
          if (countEl) countEl.textContent = `Sponsor spot · ${left}s remaining`;
          if (claimBtn) claimBtn.textContent = `UNLOCKING IN ${left}s...`;
        } else {
          window.clearInterval(adTimer);
          adTimer = 0;
          if (countEl) countEl.textContent = "Sponsor spot complete! Tap below to claim.";
          if (claimBtn) {
            claimBtn.disabled = false;
            claimBtn.textContent = `✓ CLAIM ${rewardLabel.toUpperCase()}`;
          }
        }
      }, 1000);
    }

    function completeSponsorSpot() {
      const dlg = ensureAdSpotDialog();
      const fn = pendingAdReward;
      pendingAdReward = null;
      window.clearInterval(adTimer);
      adTimer = 0;
      if (dlg && dlg.open) G.hideDialog(dlg);
      if (typeof fn === "function") {
        const a = ensureState();
        a.adsWatched++;
        G.saveNow();
        fn({ provider: cfg.ads.provider || "sponsor-preview" });
        syncBar();
      }
    }

    /* ---------------- Minigame 2: Laser Grid Hack ---------------- */
    const laser = { active: false, stage: 1, seq: [], input: [], accepting: false, timers: [] };

    function stopLaser() {
      laser.active = false;
      laser.accepting = false;
      laser.timers.forEach((t) => window.clearTimeout(t));
      laser.timers = [];
    }

    function openLaserGame() {
      const a = ensureState();
      if (a.tokens <= 0) {
        notify("Need 1 Arcade Token — tap Watch Spot for a free token!");
        return;
      }
      a.tokens--;
      G.saveNow();
      syncBar();
      const hub = document.getElementById("arcadeDialog");
      if (hub && hub.open) G.hideDialog(hub);
      const dlg = ensureLaserDialog();
      if (!dlg) return;
      renderLaserGrid();
      G.openDialog(dlg, dlg.querySelector("[data-close]"));
      startLaserStage(1);
    }

    function renderLaserGrid() {
      const grid = document.getElementById("laserGrid");
      if (!grid) return;
      grid.innerHTML = Array.from({ length: 9 }, (_, i) => `<button type="button" class="laser-node" data-laser="${i}">${i + 1}</button>`).join("");
    }

    function startLaserStage(stage) {
      stopLaser();
      laser.active = true;
      laser.stage = stage;
      laser.input = [];
      const len = 2 + stage; // 3, 4, 5 nodes
      laser.seq = [];
      while (laser.seq.length < len) {
        const n = Math.floor(Math.random() * 9);
        if (laser.seq[laser.seq.length - 1] !== n) laser.seq.push(n);
      }
      const status = document.getElementById("laserStatus");
      if (status) status.textContent = `Stage ${stage}/3 · Watch the ${len}-node laser code...`;
      document.querySelectorAll("#laserGrid .laser-node").forEach((el) => el.classList.remove("is-flash", "is-ok", "is-bad"));

      laser.seq.forEach((idx, step) => {
        const t1 = window.setTimeout(() => {
          if (!laser.active) return;
          const el = document.querySelector(`#laserGrid [data-laser="${idx}"]`);
          if (el) el.classList.add("is-flash");
          if (G.station && G.station.note) G.station.note(idx % 3);
        }, 420 + step * 520);
        const t2 = window.setTimeout(() => {
          const el = document.querySelector(`#laserGrid [data-laser="${idx}"]`);
          if (el) el.classList.remove("is-flash");
        }, 760 + step * 520);
        laser.timers.push(t1, t2);
      });

      const tDone = window.setTimeout(() => {
        if (!laser.active) return;
        laser.accepting = true;
        if (status) status.textContent = `Stage ${stage}/3 · Tap the ${len} nodes in exact order!`;
      }, 520 + laser.seq.length * 520);
      laser.timers.push(tDone);
    }

    function tapLaserNode(idx) {
      if (!laser.active || !laser.accepting) return;
      const pos = laser.input.length;
      const el = document.querySelector(`#laserGrid [data-laser="${idx}"]`);
      if (idx === laser.seq[pos]) {
        laser.input.push(idx);
        if (el) el.classList.add("is-ok");
        G.playSound("mark");
        if (window.AHFX && el) {
          const r = el.getBoundingClientRect();
          window.AHFX.daubBurst(r.left + r.width / 2, r.top + r.height / 2, "#5cf2d6");
        }
        if (laser.input.length === laser.seq.length) {
          laser.accepting = false;
          const status = document.getElementById("laserStatus");
          if (laser.stage < 3) {
            const coins = laser.stage === 1 ? 75 : 150;
            const entries = laser.stage === 1 ? 10 : 15;
            G.addCoins(coins);
            if (laser.stage === 2) G.addGems(2);
            addFreeEntries(entries);
            if (status) status.textContent = `Stage ${laser.stage} hacked! +${coins} coins & +${entries} entries. Next layer...`;
            laser.timers.push(window.setTimeout(() => startLaserStage(laser.stage + 1), 850));
          } else {
            const a = ensureState();
            a.laserWins++;
            G.addCoins(350);
            G.addGems(6);
            addFreeEntries(30);
            G.playSound("line");
            if (window.AHFX) window.AHFX.flyCoins(window.innerWidth / 2, window.innerHeight / 2, 12);
            if (status) status.textContent = "VAULT LASER BREACHED! +350 coins, +6 gems & +30 Free Prize Entries!";
            notify("Laser Grid Cleared! +350 coins · +6 gems · +30 Entries");
            G.saveNow();
          }
        }
      } else {
        laser.accepting = false;
        if (el) el.classList.add("is-bad");
        G.playSound("miss");
        const status = document.getElementById("laserStatus");
        if (status) status.textContent = `Laser tripped on Stage ${laser.stage}! Earned stages banked.`;
        stopLaser();
      }
    }

    /* ---------------- Minigame 3: Briefcase Pick (Deal or Bail) ---------------- */
    const brief = { active: false, deck: [], opened: [], coins: 0, gems: 0, entries: 0, mult: 1, busted: false };

    function openBriefcaseGame() {
      const a = ensureState();
      if (a.tokens <= 0) {
        notify("Need 1 Arcade Token — tap Watch Spot for a free token!");
        return;
      }
      a.tokens--;
      G.saveNow();
      syncBar();
      const hub = document.getElementById("arcadeDialog");
      if (hub && hub.open) G.hideDialog(hub);

      const pool = [
        { type: "coins", val: 100, ico: "💵", lbl: "+100" },
        { type: "coins", val: 175, ico: "💰", lbl: "+175" },
        { type: "coins", val: 250, ico: "🏦", lbl: "+250" },
        { type: "gems", val: 4, ico: "💎", lbl: "+4 Gems" },
        { type: "entries", val: 25, ico: "🎟️", lbl: "+25 Ent" },
        { type: "entries", val: 35, ico: "🏆", lbl: "+35 Ent" },
        { type: "mult", val: 2, ico: "⚡", lbl: "2× BAG" },
        { type: "bomb", val: 0, ico: "🚨", lbl: "ALARM!" },
        { type: "bomb", val: 0, ico: "🚨", lbl: "ALARM!" }
      ];
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      brief.active = true;
      brief.deck = pool;
      brief.opened = [];
      brief.coins = 0;
      brief.gems = 0;
      brief.entries = 0;
      brief.mult = 1;
      brief.busted = false;

      const dlg = ensureBriefDialog();
      if (!dlg) return;
      renderBriefcaseUI();
      G.openDialog(dlg, dlg.querySelector("[data-close]"));
    }

    function renderBriefcaseUI() {
      const grid = document.getElementById("briefGrid");
      const bag = document.getElementById("briefBag");
      const bankBtn = document.getElementById("briefBankBtn");
      const saveBtn = document.getElementById("briefDefuseBtn");
      if (!grid) return;
      grid.innerHTML = brief.deck.map((c, i) => {
        const isOpen = brief.opened.includes(i);
        const cls = isOpen ? (c.type === "bomb" ? "case-tile is-bomb" : "case-tile is-safe") : "case-tile";
        return `<button type="button" class="${cls}" data-case="${i}" ${isOpen || !brief.active ? "disabled" : ""}>
          <span class="case-ico">${isOpen ? c.ico : "💼"}</span>
          <span>${isOpen ? c.lbl : `CASE ${i + 1}`}</span>
        </button>`;
      }).join("");
      const totCoins = brief.coins * brief.mult;
      if (bag) {
        bag.innerHTML = `<span>BAG: 🪙 ${totCoins} · 💎 ${brief.gems} · 🎟️ ${brief.entries}</span><span>${brief.mult > 1 ? `${brief.mult}× ACTIVE` : `${brief.opened.length}/7 SAFE`}</span>`;
      }
      const hasLoot = totCoins > 0 || brief.gems > 0 || brief.entries > 0;
      if (bankBtn) {
        bankBtn.hidden = brief.busted || !brief.active;
        bankBtn.disabled = !hasLoot;
        bankBtn.textContent = hasLoot ? `💰 BANK BAG (🪙 ${totCoins} · 🎟️ ${brief.entries})` : "OPEN A BRIEFCASE FIRST";
      }
      if (saveBtn) {
        saveBtn.hidden = !brief.busted;
      }
    }

    function tapBriefcase(idx) {
      if (!brief.active || brief.opened.includes(idx)) return;
      const item = brief.deck[idx];
      brief.opened.push(idx);
      if (item.type === "bomb") {
        brief.active = false;
        brief.busted = true;
        G.playSound("miss");
        const st = document.getElementById("briefStatus");
        if (st) st.textContent = "🚨 TRIPWIRE ALARM! Defuse via Sponsor Spot to save your bag or walk away.";
      } else {
        if (item.type === "coins") brief.coins += item.val;
        if (item.type === "gems") brief.gems += item.val;
        if (item.type === "entries") brief.entries += item.val;
        if (item.type === "mult") brief.mult = Math.min(4, brief.mult * item.val);
        G.playSound("coin");
        const st = document.getElementById("briefStatus");
        const safeOpened = brief.opened.filter((k) => brief.deck[k].type !== "bomb").length;
        if (safeOpened === 7) {
          if (st) st.textContent = "CLEAN SWEEP! All 7 safe briefcases cracked! Tap BANK BAG!";
          if (window.AHVoice) window.AHVoice.hype("__SWEEP__");
        } else if (st) {
          st.textContent = `Clean pick (${item.lbl})! Open another or BANK IT now.`;
        }
      }
      renderBriefcaseUI();
    }

    function bankBriefcaseBag() {
      const totCoins = brief.coins * brief.mult;
      if (totCoins > 0) G.addCoins(totCoins);
      if (brief.gems > 0) G.addGems(brief.gems);
      if (brief.entries > 0) addFreeEntries(brief.entries);
      ensureState().caseWins++;
      brief.active = false;
      brief.busted = false;
      G.playSound("line");
      if (window.AHFX) window.AHFX.flyCoins(window.innerWidth / 2, window.innerHeight / 2, 10);
      G.saveNow();
      const dlg = ensureBriefDialog();
      if (dlg && dlg.open) G.hideDialog(dlg);
      notify(`Banked 🪙 ${totCoins} · 💎 ${brief.gems} · 🎟️ ${brief.entries} Free Entries!`);
    }

    /* ---------------- Prize Vault Modal ---------------- */
    function renderPrizeDialog() {
      const a = ensureState();
      const ms = nextDrawMs();
      const days = Math.floor(ms / 86400000);
      const hrs = Math.floor((ms % 86400000) / 3600000);
      const mins = Math.floor((ms % 3600000) / 60000);
      const hero = document.getElementById("prizeHeroBox");
      if (hero) {
        hero.innerHTML = `
          <div class="prize-hero__amt">${cfg.prizes.prizeLabel}</div>
          <div class="prize-hero__meta">Weekly Free-Tier Sweepstakes · Draw in <b>${days}d ${hrs}h ${mins}m</b></div>
          <div class="prize-hero__meta" style="margin-top:6px;color:#5cf2d6">Your Free Entries: <b>🎟️ ${a.entries}</b> · Week ${a.week}</div>
        `;
      }
      const list = document.getElementById("prizeMilestoneList");
      if (list) {
        list.innerHTML = MILESTONES.map((m) => {
          const claimed = a.milestonesClaimed.includes(m.id);
          const ready = !claimed && a.entries >= m.need;
          return `
            <div class="empire-row">
              <span class="empire-row__icon">${claimed ? "✅" : ready ? "🎁" : "🎟️"}</span>
              <div class="empire-row__copy">
                <strong>${m.label}</strong>
                <small>${m.rewardText}</small>
              </div>
              <button type="button" class="arcade-card__go" data-prize-ms="${m.id}" ${ready ? "" : "disabled"} style="${ready ? "" : "opacity:.45;background:#2a1f45;color:#bfb5db"}">
                ${claimed ? "CLAIMED" : ready ? "CLAIM" : `${Math.min(a.entries, m.need)}/${m.need}`}
              </button>
            </div>
          `;
        }).join("");
      }
      const emailEl = document.getElementById("prizeEmail");
      const ageEl = document.getElementById("prizeAgeOk");
      if (emailEl && !emailEl.value && a.email) emailEl.value = a.email;
      if (ageEl) ageEl.checked = Boolean(a.ageOk);
    }

    function ensureAdSpotDialog() {
      let dlg = document.getElementById("adSpotDialog");
      if (dlg) return dlg;
      dlg = document.createElement("dialog");
      dlg.className = "modal";
      dlg.id = "adSpotDialog";
      dlg.setAttribute("aria-labelledby", "adSpotTitle");
      dlg.innerHTML = `
        <div class="modal-card">
          <button class="icon-btn modal-close" type="button" data-close aria-label="Close">
            <svg class="icon" aria-hidden="true"><use href="#i-close"></use></svg>
          </button>
          <p class="eyebrow">Opt-in rewarded sponsor</p>
          <h2 class="modal-title" id="adSpotTitle">Sponsor Reward</h2>
          <div class="ad-stage">
            <span class="ad-stage__badge">FREE REWARD · ZERO COST</span>
            <p style="margin:10px 0 4px;font-weight:800;font-size:16px;color:#fff" id="adSpotReward">+2 Free Tickets</p>
            <div class="ad-stage__bar"><i id="adSpotFill"></i></div>
            <p style="margin:0;font-size:12px;color:#cfc5e6" id="adSpotCount">Sponsor spot · 5s remaining</p>
            <p style="margin:8px 0 0;font-size:10.5px;color:#9b90ba">VIP Lounge skips all sponsor spots for instant rewards.</p>
          </div>
          <button type="button" id="adSpotClaimBtn" class="btn btn--lime btn--wide" disabled>UNLOCKING...</button>
        </div>
      `;
      document.body.appendChild(dlg);
      const closeAd = () => { window.clearInterval(adTimer); adTimer = 0; pendingAdReward = null; G.hideDialog(dlg); };
      dlg.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", closeAd));
      dlg.addEventListener("close", () => { window.clearInterval(adTimer); adTimer = 0; });
      document.getElementById("adSpotClaimBtn").addEventListener("click", completeSponsorSpot);
      return dlg;
    }

    function ensureLaserDialog() {
      let dlg = document.getElementById("laserDialog");
      if (dlg) return dlg;
      dlg = document.createElement("dialog");
      dlg.className = "modal";
      dlg.id = "laserDialog";
      dlg.setAttribute("aria-labelledby", "laserDlgTitle");
      dlg.innerHTML = `
        <div class="modal-card">
          <button class="icon-btn modal-close" type="button" data-close aria-label="Close">
            <svg class="icon" aria-hidden="true"><use href="#i-close"></use></svg>
          </button>
          <p class="eyebrow">Heist Arcade · Minigame 2</p>
          <h2 class="modal-title" id="laserDlgTitle">Laser Grid Hack</h2>
          <p class="modal-copy" id="laserStatus"></p>
          <div class="laser-grid" id="laserGrid"></div>
        </div>
      `;
      document.body.appendChild(dlg);
      const closeLaser = () => { stopLaser(); G.hideDialog(dlg); };
      dlg.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", closeLaser));
      dlg.addEventListener("click", (e) => { if (e.target === dlg) closeLaser(); });
      dlg.addEventListener("close", () => { stopLaser(); const g = document.getElementById("laserGrid"); if (g) g.innerHTML = ""; });
      document.getElementById("laserGrid").addEventListener("click", (e) => {
        const btn = e.target.closest("[data-laser]");
        if (btn) tapLaserNode(Number(btn.getAttribute("data-laser")));
      });
      return dlg;
    }

    function ensureBriefDialog() {
      let dlg = document.getElementById("briefDialog");
      if (dlg) return dlg;
      dlg = document.createElement("dialog");
      dlg.className = "modal";
      dlg.id = "briefDialog";
      dlg.setAttribute("aria-labelledby", "briefDlgTitle");
      dlg.innerHTML = `
        <div class="modal-card">
          <button class="icon-btn modal-close" type="button" data-close aria-label="Close">
            <svg class="icon" aria-hidden="true"><use href="#i-close"></use></svg>
          </button>
          <p class="eyebrow">Heist Arcade · Minigame 3</p>
          <h2 class="modal-title" id="briefDlgTitle">Briefcase Pick</h2>
          <p class="modal-copy" id="briefStatus">7 loot cases, 2 Tripwire Alarms. Tap any briefcase or BANK IT anytime!</p>
          <div class="case-bag" id="briefBag"></div>
          <div class="case-grid" id="briefGrid"></div>
          <button type="button" id="briefBankBtn" class="btn btn--lime btn--wide" style="margin-top:8px">OPEN A BRIEFCASE FIRST</button>
          <button type="button" id="briefDefuseBtn" class="win-ad-btn" hidden>📺 WATCH SPONSOR SPOT · DEFUSE ALARM & BANK BAG</button>
        </div>
      `;
      document.body.appendChild(dlg);
      dlg.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", () => G.hideDialog(dlg)));
      dlg.addEventListener("click", (e) => { if (e.target === dlg) G.hideDialog(dlg); });
      dlg.addEventListener("close", () => { const g = document.getElementById("briefGrid"); if (g) g.innerHTML = ""; });
      document.getElementById("briefGrid").addEventListener("click", (e) => {
        const btn = e.target.closest("[data-case]");
        if (btn) tapBriefcase(Number(btn.getAttribute("data-case")));
      });
      document.getElementById("briefBankBtn").addEventListener("click", bankBriefcaseBag);
      document.getElementById("briefDefuseBtn").addEventListener("click", () => {
        showRewardedAd({
          placement: "briefcase_defuse",
          rewardLabel: "Defuse Alarm & Keep Bag",
          onReward: () => bankBriefcaseBag()
        });
      });
      return dlg;
    }

    function ensureArcadeDialog() {
      let dlg = document.getElementById("arcadeDialog");
      if (dlg) return dlg;
      dlg = document.createElement("dialog");
      dlg.className = "modal";
      dlg.id = "arcadeDialog";
      dlg.setAttribute("aria-labelledby", "arcadeDlgTitle");
      dlg.innerHTML = `
        <div class="modal-card">
          <button class="icon-btn modal-close" type="button" data-close aria-label="Close">
            <svg class="icon" aria-hidden="true"><use href="#i-close"></use></svg>
          </button>
          <p class="eyebrow">3 playable minigames · Zero tickets needed</p>
          <h2 class="modal-title" id="arcadeDlgTitle">Heist Arcade</h2>
          <p class="modal-copy" id="arcadeHubTokens"></p>
          <div class="arcade-cards">
            <div class="arcade-card">
              <div class="arcade-card__ico">🔓</div>
              <div class="arcade-card__body">
                <strong>Vault Dial Crack</strong>
                <small>60fps lock-pin timing challenge. Crack 3 pins for Coins, Gems & +15 Free Entries.</small>
              </div>
              <button type="button" id="hubPlayDial" class="arcade-card__go">PLAY</button>
            </div>
            <div class="arcade-card">
              <div class="arcade-card__ico">⚡</div>
              <div class="arcade-card__body">
                <strong>Laser Grid Hack</strong>
                <small>3-stage neon memory sequence. Up to +575 Coins, +8 Gems & +55 Free Entries.</small>
              </div>
              <button type="button" id="hubPlayLaser" class="arcade-card__go">PLAY</button>
            </div>
            <div class="arcade-card">
              <div class="arcade-card__ico">💼</div>
              <div class="arcade-card__body">
                <strong>Briefcase Pick (Deal or Bail)</strong>
                <small>Crack 7 safe cases up to 4× multiplier — Bank anytime before hitting an Alarm!</small>
              </div>
              <button type="button" id="hubPlayBrief" class="arcade-card__go">PLAY</button>
            </div>
          </div>
          <button type="button" id="arcadeFreeTokenAdBtn" class="win-ad-btn">📺 WATCH SPONSOR SPOT · +2 FREE ARCADE TOKENS & +10 ENTRIES</button>
        </div>
      `;
      document.body.appendChild(dlg);
      dlg.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", () => G.hideDialog(dlg)));
      dlg.addEventListener("click", (e) => { if (e.target === dlg) G.hideDialog(dlg); });
      document.getElementById("hubPlayDial").addEventListener("click", () => {
        G.hideDialog(dlg);
        const dBtn = document.getElementById("dialOpenBtn");
        if (dBtn) dBtn.click();
      });
      document.getElementById("hubPlayLaser").addEventListener("click", openLaserGame);
      document.getElementById("hubPlayBrief").addEventListener("click", openBriefcaseGame);
      document.getElementById("arcadeFreeTokenAdBtn").addEventListener("click", () => {
        showRewardedAd({
          placement: "arcade_tokens",
          rewardLabel: "+2 Arcade Tokens & +10 Entries",
          onReward: () => {
            ensureState().tokens += 2;
            addFreeEntries(10);
            G.saveNow();
            openArcadeHub();
          }
        });
      });
      return dlg;
    }

    function ensurePrizeDialog() {
      let dlg = document.getElementById("prizeDialog");
      if (dlg) return dlg;
      dlg = document.createElement("dialog");
      dlg.className = "modal";
      dlg.id = "prizeDialog";
      dlg.setAttribute("aria-labelledby", "prizeDlgTitle");
      dlg.innerHTML = `
        <div class="modal-card">
          <button class="icon-btn modal-close" type="button" data-close aria-label="Close">
            <svg class="icon" aria-hidden="true"><use href="#i-close"></use></svg>
          </button>
          <p class="eyebrow">Free-to-enter sweepstakes · Zero pay-to-win</p>
          <h2 class="modal-title" id="prizeDlgTitle">Midnight Prize Vault</h2>
          <div class="prize-hero" id="prizeHeroBox"></div>
          <div class="prize-legal">
            <strong>NO PURCHASE NECESSARY.</strong> A purchase does not increase your chances of winning. Earn Free Prize Entries strictly through free play, Heist Arcade minigames, or opt-in sponsor spots. Open to US residents 18+. Void where prohibited. <strong>Apple Inc. and Google LLC are not sponsors</strong> and are not involved in any way. <a href="../rules.html" target="_blank" rel="noopener">Official Rules &amp; Free AMOE</a>
          </div>
          <div class="prize-milestones" id="prizeMilestoneList"></div>
          <form class="prize-form" id="prizeClaimForm">
            <input type="email" id="prizeEmail" placeholder="Winner notification email (optional)" autocomplete="email">
            <label><input type="checkbox" id="prizeAgeOk"> I confirm I am 18+ and a US resident (Official Rules)</label>
            <button type="submit" class="btn btn--lime btn--wide">SAVE PRIZE ENTRY PROFILE</button>
          </form>
          <button type="button" id="prizeWatchAdBtn" class="win-ad-btn">📺 WATCH SPONSOR SPOT · +15 FREE PRIZE ENTRIES</button>
        </div>
      `;
      document.body.appendChild(dlg);
      dlg.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", () => G.hideDialog(dlg)));
      dlg.addEventListener("click", (e) => { if (e.target === dlg) G.hideDialog(dlg); });
      dlg.addEventListener("close", () => { const m = document.getElementById("prizeMilestoneList"); if (m) m.innerHTML = ""; });
      document.getElementById("prizeMilestoneList").addEventListener("click", (e) => {
        const btn = e.target.closest("[data-prize-ms]");
        if (!btn) return;
        const id = btn.getAttribute("data-prize-ms");
        const a = ensureState();
        const m = MILESTONES.find((x) => x.id === id);
        if (!m || a.entries < m.need || a.milestonesClaimed.includes(id)) return;
        a.milestonesClaimed.push(id);
        m.grant();
        G.playSound("level");
        G.saveNow();
        renderPrizeDialog();
        syncBar();
        notify(`Claimed ${m.label}!`);
      });
      document.getElementById("prizeClaimForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const email = (document.getElementById("prizeEmail").value || "").trim();
        const ageOk = document.getElementById("prizeAgeOk").checked;
        if (!email || !email.includes("@")) { notify("Enter a valid email for winner notification."); return; }
        if (!ageOk) { notify("Confirm 18+ US eligibility to lock in weekly draw profile."); return; }
        const a = ensureState();
        a.email = email;
        a.ageOk = true;
        G.saveNow();
        if (cfg.prizes.claimWebhookUrl) {
          fetch(cfg.prizes.claimWebhookUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, entries: a.entries, week: a.week })
          }).catch(() => {});
        }
        notify(`Locked in! ${a.entries} Free Entries registered for Week ${a.week}.`);
      });
      document.getElementById("prizeWatchAdBtn").addEventListener("click", () => {
        showRewardedAd({
          placement: "prize_entries",
          rewardLabel: "+15 Free Prize Entries",
          onReward: () => {
            addFreeEntries(15, "Sponsor Bonus");
            renderPrizeDialog();
          }
        });
      });
      return dlg;
    }

    function openPrizeDialog() {
      const dlg = ensurePrizeDialog();
      renderPrizeDialog();
      G.openDialog(dlg, dlg.querySelector("[data-close]"));
    }

    function openArcadeHub() {
      const dlg = ensureArcadeDialog();
      const a = ensureState();
      const sub = document.getElementById("arcadeHubTokens");
      if (sub) sub.textContent = `Free Arcade Tokens: ${a.tokens} · Play rounds or watch a free Sponsor Spot to earn more.`;
      G.openDialog(dlg, dlg.querySelector("[data-close]"));
    }

    /* ---------------- Mount DOM (lean: dialogs lazy-mounted on demand) ---------------- */
    function mount() {
      // 1. Lobby Arcade + Free Prize + Rewarded Ad bar under #safeBar
      const safeBar = document.getElementById("safeBar");
      if (safeBar && !document.getElementById("arcadeBar")) {
        const bar = document.createElement("div");
        bar.id = "arcadeBar";
        bar.className = "arcade-bar";
        bar.innerHTML = `
          <button type="button" id="openArcadeBtn" class="arcade-btn">
            <strong>🎮 ARCADE (3)</strong>
            <small id="arcadeBarTokens">3 FREE TOKENS</small>
          </button>
          <button type="button" id="openPrizeBtn" class="arcade-btn arcade-btn--prize">
            <strong>🏆 FREE PRIZE</strong>
            <small id="arcadeBarEntries">🎟️ 25 · $25 DRAW</small>
          </button>
          <button type="button" id="watchTicketsAdBtn" class="arcade-btn arcade-btn--ad">
            <strong>📺 FREE TICKETS</strong>
            <small id="arcadeBarAdSub">WATCH SPOT · +2</small>
          </button>
        `;
        safeBar.insertAdjacentElement("afterend", bar);
        document.getElementById("openArcadeBtn").addEventListener("click", openArcadeHub);
        document.getElementById("openPrizeBtn").addEventListener("click", openPrizeDialog);
        document.getElementById("watchTicketsAdBtn").addEventListener("click", () => {
          showRewardedAd({
            placement: "free_tickets",
            rewardLabel: "+2 Free Tickets & +10 Entries",
            onReward: () => {
              G.addPasses(2);
              addFreeEntries(10, "Sponsor Bonus");
              notify("+2 Tickets & +10 Free Prize Entries credited!");
            }
          });
        });
      }

      // 2. Win Celebration 2x Payout Rewarded Ad Button inside #bingoDialog
      const bingoActions = document.querySelector("#bingoDialog .modal-actions");
      if (bingoActions && !document.getElementById("winDoubleAdBtn")) {
        const wBtn = document.createElement("button");
        wBtn.type = "button";
        wBtn.id = "winDoubleAdBtn";
        wBtn.className = "win-ad-btn";
        wBtn.textContent = "📺 WATCH SPONSOR SPOT · +150 BONUS COINS & +15 ENTRIES";
        wBtn.addEventListener("click", () => {
          wBtn.disabled = true;
          showRewardedAd({
            placement: "win_double",
            rewardLabel: "+150 Bonus Coins & +15 Entries",
            onReward: () => {
              G.addCoins(150);
              addFreeEntries(15, "Win Bonus");
              wBtn.textContent = "✓ BONUS CLAIMED!";
              if (window.AHFX) window.AHFX.flyCoins(window.innerWidth / 2, window.innerHeight / 2, 10);
            }
          });
        });
        bingoActions.insertAdjacentElement("afterend", wBtn);
      }
    }

    /* ---------------- Crime-City 5-Star Wanted Heat HUD & Radio Toast ---------------- */
    let wantedLevel = 0;
    let radioHudTimer = 0;

    function setWantedLevel(lvl) {
      wantedLevel = Math.max(0, Math.min(5, Math.floor(lvl)));
      const hud = document.getElementById("wantedHud");
      if (hud) {
        hud.classList.toggle("is-hot", wantedLevel >= 4);
        hud.setAttribute("aria-label", `Wanted level ${wantedLevel} of 5 stars`);
        hud.querySelectorAll(".wanted-hud__star").forEach((s, idx) => {
          s.classList.toggle("is-lit", idx < wantedLevel);
        });
      }
      document.body.classList.toggle("is-high-heat", wantedLevel >= 4);
    }

    function showRadioHud(trackName) {
      let el = document.getElementById("radioHudToast");
      if (!el) {
        el = document.createElement("div");
        el.id = "radioHudToast";
        el.className = "radio-hud";
        document.body.appendChild(el);
      }
      el.textContent = `📻 98.7 FM · ${trackName}`;
      el.classList.add("is-show");
      window.clearTimeout(radioHudTimer);
      radioHudTimer = window.setTimeout(() => el.classList.remove("is-show"), 2200);
    }

    // Hook into round finish so every completed round earns Free Prize Entries + Arcade Tokens
    window.AHArcade = {
      onRoundStart() {
        setWantedLevel(1);
        const m = window.NightRadio && window.NightRadio.getMasteringState ? window.NightRadio.getMasteringState() : null;
        if (m && m.trackName) showRadioHud(m.trackName);
      },
      onHit(round) {
        const hits = (round && round.hits) || 0;
        const combo = (round && round.combo) || 0;
        const stars = Math.min(5, 1 + Math.floor(hits / 2) + (combo >= 4 ? 1 : 0));
        if (stars > wantedLevel) setWantedLevel(stars);
      },
      onRoundStop() {
        setWantedLevel(0);
      },
      onRoundEnd(round) {
        const a = ensureState();
        const won = Boolean(round && round.won);
        const heatBonus = won ? wantedLevel * 20 : 0;
        if (won) {
          a.entries += 15 + wantedLevel * 2;
          a.tokens = Math.min(12, a.tokens + 1);
          if (heatBonus > 0) G.addCoins(heatBonus);
        } else {
          a.entries += 5;
        }
        let stamp = document.getElementById("missionStamp");
        const titleEl = document.querySelector("#bingoDialog .celebration__title");
        if (titleEl) {
          if (!stamp) {
            stamp = document.createElement("div");
            stamp.id = "missionStamp";
            titleEl.insertAdjacentElement("beforebegin", stamp);
          }
          if (won) {
            stamp.className = "mission-stamp";
            stamp.textContent = `MISSION PASSED · RESPECT +${wantedLevel * 10}${heatBonus ? ` (+${heatBonus}🪙)` : ""}`;
          } else {
            stamp.className = "mission-stamp mission-stamp--busted";
            stamp.textContent = "BUSTED · HEAT TOO HIGH";
          }
        }
        const wBtn = document.getElementById("winDoubleAdBtn");
        if (wBtn) {
          wBtn.disabled = false;
          wBtn.textContent = G.vipActive()
            ? "👑 VIP INSTANT · +150 BONUS COINS & +15 ENTRIES"
            : "📺 WATCH SPONSOR SPOT · +150 BONUS COINS & +15 ENTRIES";
        }
        setWantedLevel(0);
        G.saveNow();
        syncBar();
      },
      addFreeEntries,
      openArcadeHub,
      openPrizeDialog,
      openLaserGame,
      openBriefcaseGame,
      showRewardedAd,
      showRadioHud,
      getWantedLevel: () => wantedLevel,
      get state() { return ensureState(); },
      get config() { return cfg; }
    };
    window.AHAds = { showRewarded: showRewardedAd, get config() { return cfg.ads; } };

    // Mount 5-star Wanted Heat HUD inside .live-head
    const liveHead = document.querySelector(".live-head");
    if (liveHead && !document.getElementById("wantedHud")) {
      const hud = document.createElement("div");
      hud.id = "wantedHud";
      hud.className = "wanted-hud";
      hud.setAttribute("role", "status");
      hud.innerHTML = `<span class="wanted-hud__stars">${"<i class='wanted-hud__star'>★</i>".repeat(5)}</span>`;
      const musicBtn = document.getElementById("liveMusic");
      if (musicBtn) liveHead.insertBefore(hud, musicBtn);
      else liveHead.appendChild(hud);
    }

    ensureState();
    mount();
    syncBar();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();
