/* Real IAP catalog, VIP Lounge, iCloud KVS sync, local reminders, and reward odds */
(() => {
  "use strict";

  const IDS = {
    starter: "com.createshinns.afterhours.starter",
    refill: "com.createshinns.afterhours.ticketrefill",
    backstage: "com.createshinns.afterhours.backstage",
    vip: "com.createshinns.afterhours.vip.monthly",
    chrome: "com.createshinns.afterhours.liquidchrome"
  };

  const GEM_PACKS = [
    { id: "com.createshinns.afterhours.gems60", gems: 60, name: "Pocket of Ice", tag: "" },
    { id: "com.createshinns.afterhours.gems330", gems: 330, name: "Stack of Ice", tag: "+10%" },
    { id: "com.createshinns.afterhours.gems700", gems: 700, name: "Bag of Ice", tag: "Popular" },
    { id: "com.createshinns.afterhours.gems1500", gems: 1500, name: "Case of Ice", tag: "+25%" },
    { id: "com.createshinns.afterhours.gems4000", gems: 4000, name: "Vault of Ice", tag: "Best value" }
  ];

  const LINKS = {
    privacy: "https://createshinnsllc-droid.github.io/after-hours/privacy.html",
    terms: "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/",
    odds: "https://createshinnsllc-droid.github.io/after-hours/odds.html",
    support: "https://createshinnsllc-droid.github.io/after-hours/"
  };

  const GEM_MAP = Object.fromEntries(GEM_PACKS.map((p) => [p.id, p]));
  const KEY_TO_ID = {
    chrome: IDS.chrome,
    starter: IDS.starter,
    ticketrefill: IDS.refill,
    gems60: "com.createshinns.afterhours.gems60",
    gems330: "com.createshinns.afterhours.gems330",
    gems700: "com.createshinns.afterhours.gems700",
    gems1500: "com.createshinns.afterhours.gems1500",
    gems4000: "com.createshinns.afterhours.gems4000",
    backstage: IDS.backstage,
    vip: IDS.vip
  };

  function bridgeHandler() {
    return window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.afterHours;
  }

  function bridgeCall(payload) {
    const h = bridgeHandler();
    if (!h || typeof h.postMessage !== "function") return Promise.resolve(null);
    try {
      return Promise.resolve(h.postMessage(payload)).catch(() => null);
    } catch {
      return Promise.resolve(null);
    }
  }

  function openExternal(url) {
    if (bridgeHandler()) {
      bridgeCall({ op: "link", url });
    } else {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  }

  function esc(str) {
    return String(str == null ? "" : str).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
    }[c]));
  }

  function progressScore(s) {
    if (!s || typeof s !== "object") return 0;
    const crewXp = Array.isArray(s.crew && s.crew.xp)
      ? s.crew.xp.reduce((a, b) => a + (Number(b) || 0), 0)
      : 0;
    return (Number(s.profile && s.profile.xp) || 0)
      + (Number(s.stats && s.stats.rounds) || 0) * 50
      + (Number(s.iap && s.iap.bought) || 0) * 500
      + (Number(s.wallet && s.wallet.gems) || 0) * 5
      + crewXp;
  }

  function start(G) {
    const products = {};
    let webVerifyUrl = "";
    let busy = false;
    let justReset = false;
    let saveDebounce = 0;
    let notifyDebounce = 0;

    function st() {
      const s = G.state;
      if (!s.iap || typeof s.iap !== "object") {
        s.iap = { ledger: [], vipUntil: 0, vipGemDay: "", starter: false, starterSeen: false, notifyAsked: false, notify: true, bought: 0 };
      }
      if (!Array.isArray(s.iap.ledger)) s.iap.ledger = [];
      return s;
    }

    function setNote(text) {
      const el = document.getElementById("vaultNote");
      if (el) el.textContent = text || "";
    }

    function flushCloudSave() {
      if (!bridgeHandler()) return;
      try {
        const payload = JSON.stringify({ ...st(), _savedAt: Date.now() });
        if (payload.length < 850000) {
          bridgeCall({ op: "cloudSave", data: payload });
        }
      } catch {
        /* ignore serialization errors */
      }
    }

    async function loadCloud() {
      if (!bridgeHandler() || justReset) return;
      const raw = await bridgeCall({ op: "cloudLoad" });
      if (typeof raw !== "string" || !raw.trim().startsWith("{")) return;
      let cloud;
      try {
        cloud = JSON.parse(raw);
      } catch {
        return;
      }
      if (!cloud || cloud.v !== 3 || justReset) return;
      const local = st();
      const localFresh = (Number(local.stats && local.stats.rounds) || 0) === 0
        && (Number(local.profile && local.profile.xp) || 0) === 0
        && (Number(local.stats && local.stats.marks) || 0) === 0
        && (Number(local.iap && local.iap.bought) || 0) === 0;
      const cScore = progressScore(cloud);
      const lScore = progressScore(local);
      if ((localFresh && cScore > 0) || cScore > lScore + 25) {
        G.replaceState(cloud);
        renderVault();
        G.pushToast({ icon: "☁️", title: "Progress restored", text: "Loaded your iCloud save." });
      }
    }

    function buildReminders() {
      const s = st();
      const items = [];
      const now = Date.now();
      const maxP = G.passMax();
      if (s.passes && s.passes.count < maxP && s.passes.nextAt > now) {
        const missingAfterNext = Math.max(0, maxP - s.passes.count - 1);
        const fullAt = s.passes.nextAt + missingAfterNext * G.regenMs();
        if (fullAt - now > 90000) {
          items.push({
            id: "tickets",
            at: fullAt,
            title: "Tickets are full",
            body: "Your nightly tickets are recharged. Ready for another set."
          });
        }
      }
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      tomorrow.setHours(10, 0, 0, 0);
      if (tomorrow.getTime() - now > 3600000) {
        items.push({
          id: "daily",
          at: tomorrow.getTime(),
          title: "Your nightly cut is ready",
          body: "Claim your daily streak reward and free wheel spin."
        });
      }
      if (s.season && s.season.endsAt - now > 26 * 3600000) {
        items.push({
          id: "season",
          at: s.season.endsAt - 24 * 3600000,
          title: "Season ends tomorrow",
          body: "Claim any unlocked rewards on the After Hours Pass."
        });
      }
      return items;
    }

    function scheduleNotifications(ask) {
      if (!bridgeHandler()) return;
      const s = st();
      if (!s.iap.notify) {
        bridgeCall({ op: "notify", ask: false, items: [] });
        return;
      }
      bridgeCall({ op: "notify", ask: Boolean(ask), items: buildReminders() });
    }

    function grantDailyVipGems() {
      const s = st();
      if (!G.vipActive()) return;
      const today = G.todayKey();
      if (s.iap.vipGemDay === today) return;
      s.iap.vipGemDay = today;
      G.addGems(25);
      G.saveNow();
      flushCloudSave();
      G.pushToast({ icon: "👑", title: "VIP daily ice", text: "+25 gems added to your stash." });
    }

    function applyConsumableReward(id) {
      const s = st();
      if (id === IDS.starter) {
        G.addGems(250);
        const need = Math.max(1, G.passMax() - s.passes.count);
        G.addPasses(need, { notifyOverflow: false });
        G.addStamps(3);
        G.addShields(3);
        s.iap.starter = true;
        return { icon: "🔥", title: "Opening Night Pack unlocked", text: "+250 gems, full tickets, 3 chips & 3 shields." };
      }
      if (id === IDS.refill) {
        const room = Math.max(0, G.passMax() - s.passes.count);
        const amt = room > 0 ? room : 5;
        G.addPasses(amt);
        return { icon: "🎟️", title: "Tickets refilled", text: room > 0 ? `Back to ${G.passMax()} / ${G.passMax()} tickets.` : "Tickets full — converted to bonus coins." };
      }
      if (id === IDS.backstage) {
        s.season.premium = true;
        return { icon: "👑", title: "Backstage Pass unlocked", text: "Claim every unlocked reward on the gold track." };
      }
      if (id === IDS.chrome) {
        s.finish = "chrome";
        s.iap.chromeWeb = true;
        return { icon: "✨", title: "Liquid Chrome unlocked", text: "Holographic daubs & platinum caller ring equipped." };
      }
      if (id === IDS.vip) {
        const now = Date.now();
        s.iap.vipUntil = Math.max(now, Number(s.iap.vipUntil) || 0) + 31 * 86400000;
        return { icon: "👑", title: "VIP Lounge active", text: "8 max tickets, 8-min refills & +25 daily gems." };
      }
      const pack = GEM_MAP[id];
      if (pack) {
        G.addGems(pack.gems);
        return { icon: "💎", title: `+${G.formatNum(pack.gems)} gems`, text: `${pack.name} added to your stash.` };
      }
      return null;
    }

    async function deliverConsumable(id, txn) {
      if (!id || !txn) return false;
      const s = st();
      let granted = false;
      let toast = null;
      if (!s.iap.ledger.includes(txn)) {
        toast = applyConsumableReward(id);
        if (toast) {
          s.iap.ledger.push(txn);
          if (s.iap.ledger.length > 300) s.iap.ledger = s.iap.ledger.slice(-300);
          s.iap.bought = (Number(s.iap.bought) || 0) + 1;
          granted = true;
          G.saveNow();
          flushCloudSave();
        }
      }
      await bridgeCall({ op: "finish", txn: String(txn) });
      if (granted) {
        if (id === IDS.vip) grantDailyVipGems();
        G.playSound("level");
        G.confetti(55);
        G.refreshPasses();
        G.syncPasses();
        G.syncPlus();
        G.renderStore();
        G.renderPass();
        G.syncAll();
        renderVault();
        if (toast) G.pushToast(toast);
      }
      return granted;
    }

    async function drainUnfinished() {
      const list = await bridgeCall({ op: "unfinished" });
      if (!Array.isArray(list)) return;
      for (const item of list) {
        if (item && item.id && item.txn) {
          await deliverConsumable(item.id, String(item.txn));
        }
      }
    }

    function applyEntitlements(res) {
      if (!res || typeof res !== "object" || !("vipUntil" in res)) return false;
      const s = st();
      const until = Number(res.vipUntil) || 0;
      const prev = Number(s.iap.vipUntil) || 0;
      s.iap.vipUntil = until;
      if (until !== prev) {
        G.saveNow();
        flushCloudSave();
      }
      grantDailyVipGems();
      G.refreshPasses();
      G.syncPasses();
      G.syncPlus();
      G.syncDailyUI();
      G.syncTabDots();
      G.renderStore();
      renderVault();
      return true;
    }

    async function refreshEntitlements() {
      const res = await bridgeCall({ op: "entitlements" });
      applyEntitlements(res);
    }

    async function loadProducts() {
      const list = await bridgeCall({ op: "products" });
      if (!Array.isArray(list)) return;
      for (const item of list) {
        if (item && typeof item.id === "string" && typeof item.price === "string") {
          products[item.id] = item;
        }
      }
      renderVault();
    }

    async function buyProduct(id, closeDialogEl) {
      if (busy || !id || !products[id]) return;
      const s = st();
      if (id === IDS.starter && s.iap.starter) {
        setNote("Opening Night Pack already claimed.");
        return;
      }
      if (id === IDS.backstage && s.season && s.season.premium) {
        setNote("Backstage Pass is already active for this season.");
        return;
      }
      if (!bridgeHandler()) {
        const prod = products[id];
        if (!prod || !prod.url) {
          setNote("Checkout unavailable right now.");
          return;
        }
        if (typeof window.__onWebCheckout === "function") {
          window.__onWebCheckout(prod.url, id);
          return;
        }
        window.location.href = prod.url;
        return;
      }
      busy = true;
      setNote("Connecting to App Store...");
      renderVault();
      try {
        const res = await bridgeCall({ op: "buy", id });
        if (!res || typeof res !== "object") {
          setNote("Store unavailable. Try again later.");
          return;
        }
        if (res.status === "deliver" && res.txn) {
          await deliverConsumable(res.id || id, String(res.txn));
          setNote("Purchase delivered.");
          if (closeDialogEl) G.hideDialog(closeDialogEl);
        } else if (res.status === "owned") {
          applyEntitlements(res);
          G.playSound("level");
          G.confetti(60);
          setNote("VIP Lounge active.");
          G.pushToast({ icon: "👑", title: "VIP Lounge active", text: "8 max tickets, 8-min refills & +25 daily gems." });
          if (closeDialogEl) G.hideDialog(closeDialogEl);
        } else if (res.status === "pending") {
          setNote("Waiting for approval. Your reward arrives automatically once approved.");
        } else if (res.status === "cancelled") {
          setNote("");
        } else if (res.status === "unavailable") {
          setNote("Unavailable in this storefront.");
        } else {
          setNote("Unable to complete purchase. Please try again.");
        }
      } finally {
        busy = false;
        renderVault();
      }
    }

    async function restoreAll() {
      if (busy) return;
      if (!bridgeHandler()) {
        setNote("Web purchases unlock automatically on return from checkout. Need help? Open Support.");
        return;
      }
      busy = true;
      setNote("Restoring purchases...");
      renderVault();
      try {
        const res = await bridgeCall({ op: "restore" });
        const ok = applyEntitlements(res);
        await drainUnfinished();
        window.dispatchEvent(new Event("entitlementsChanged"));
        if (ok) {
          const msg = res.vip || res.chrome ? "Purchases restored." : "No active subscriptions or finishes found for this account.";
          setNote(msg);
          G.pushToast({ icon: "🔄", title: "Restore complete", text: msg });
        } else {
          setNote("Store unavailable. Try again later.");
        }
      } finally {
        busy = false;
        renderVault();
      }
    }

    async function manageSubscription() {
      if (busy) return;
      if (!bridgeHandler()) {
        openExternal(LINKS.support);
        return;
      }
      busy = true;
      try {
        const res = await bridgeCall({ op: "manage" });
        applyEntitlements(res);
      } finally {
        busy = false;
        renderVault();
      }
    }

    function openOdds() {
      const dlg = document.getElementById("oddsDialog");
      if (!dlg) return;
      const wheelBody = document.getElementById("oddsWheelBody");
      const chestBody = document.getElementById("oddsChestBody");
      if (wheelBody && Array.isArray(G.wheel)) {
        const total = G.wheel.reduce((sum, p) => sum + (Number(p.weight) || 0), 0) || 1;
        const typeNames = { coins: "coins", gems: "gems", passes: "ticket", stamps: "lucky chip" };
        wheelBody.innerHTML = G.wheel.map((p) => {
          const pct = ((Number(p.weight) || 0) * 100 / total).toFixed(1);
          const unit = typeNames[p.type] || p.type;
          const plural = Number(p.amount) === 1 || p.type === "coins" || p.type === "gems" ? unit : `${unit}s`;
          return `<tr><td>${esc(p.icon)} ${esc(p.amount)} ${esc(plural)}</td><td>${pct}%</td></tr>`;
        }).join("");
      }
      if (chestBody && Array.isArray(G.chest)) {
        const total = G.chest.reduce((sum, r) => sum + (Number(r.weight) || 1), 0) || 1;
        chestBody.innerHTML = G.chest.map((r) => {
          const pct = ((Number(r.weight) || 1) * 100 / total).toFixed(1);
          const parts = [];
          if (r.coins) parts.push(`${r.coins} coins`);
          if (r.gems) parts.push(`${r.gems} gems`);
          if (r.stamps) parts.push(`${r.stamps} chip${r.stamps === 1 ? "" : "s"}`);
          if (r.passes) parts.push(`${r.passes} ticket${r.passes === 1 ? "" : "s"}`);
          if (r.boost) parts.push("2× XP (15m)");
          return `<tr><td>${esc(r.label)} (${esc(parts.join(" + "))})</td><td>${pct}%</td></tr>`;
        }).join("");
      }
      G.openDialog(dlg, dlg.querySelector("[data-close]"));
    }

    function bindDialogDismiss(dlg) {
      if (!dlg) return;
      dlg.querySelectorAll("[data-close]").forEach((btn) => {
        btn.addEventListener("click", () => G.hideDialog(dlg));
      });
      dlg.addEventListener("click", (e) => {
        if (e.target === dlg) G.hideDialog(dlg);
      });
    }

    function mountUI() {
      const shopView = document.getElementById("view-shop");
      const chromeBox = document.getElementById("chromeBox");
      if (shopView && chromeBox && !document.getElementById("vaultMarket")) {
        const market = document.createElement("div");
        market.id = "vaultMarket";
        market.hidden = true;
        market.innerHTML = `
          <section id="vaultStarter" hidden>
            <span class="vault-badge">One-time welcome drop</span>
            <h2>Opening Night Pack</h2>
            <p class="vault-sub">💎 250 gems · 🎟️ Full tickets · ✨ 3 chips · 🛡️ 3 shields</p>
            <button type="button" class="btn btn--lime btn--wide" id="vaultStarterBtn"></button>
          </section>

          <section id="vaultVip" hidden>
            <div class="plus-card__top">
              <p class="eyebrow">All-access membership</p>
              <span class="plus-badge" id="vaultVipBadge">VIP</span>
            </div>
            <h2>VIP Lounge</h2>
            <p class="vault-sub" id="vaultVipStatus"></p>
            <ul class="vault-vip-perks">
              <li>🎟️ 8 max tickets &amp; faster 8-minute refills</li>
              <li>💎 +25 daily gems every day you open the app</li>
              <li>🎡 Extra free wheel spin &amp; 2× daily streak coins</li>
            </ul>
            <button type="button" class="btn btn--gold btn--wide" id="vaultVipBtn" style="margin-top:14px"></button>
            <p class="vault-disclosure" id="vaultVipDisclosure"></p>
            <div class="vault-legal-links">
              <button type="button" id="vaultRestoreBtn">Restore purchases</button>
              <button type="button" data-open-link="privacy">Privacy Policy</button>
              <button type="button" data-open-link="terms">Terms of Use</button>
              <button type="button" data-open-odds>Reward Odds</button>
            </div>
          </section>

          <section id="vaultGems" hidden>
            <p class="eyebrow">Ice vault</p>
            <h2>Gem packs</h2>
            <div class="vault-gems-grid" id="vaultGemsGrid"></div>
          </section>

          <section id="vaultQuick" hidden>
            <div class="vault-quick-grid" id="vaultQuickGrid"></div>
          </section>

          <p id="vaultNote" role="status"></p>
        `;
        chromeBox.insertAdjacentElement("afterend", market);

        market.addEventListener("click", (e) => {
          const buyBtn = e.target.closest("[data-iap-buy]");
          if (buyBtn) {
            buyProduct(buyBtn.getAttribute("data-iap-buy"));
            return;
          }
          const linkBtn = e.target.closest("[data-open-link]");
          if (linkBtn) {
            const key = linkBtn.getAttribute("data-open-link");
            if (LINKS[key]) openExternal(LINKS[key]);
            return;
          }
          if (e.target.closest("[data-open-odds]")) {
            openOdds();
          }
        });

        document.getElementById("vaultStarterBtn").addEventListener("click", () => buyProduct(IDS.starter));
        document.getElementById("vaultRestoreBtn").addEventListener("click", restoreAll);
        document.getElementById("vaultVipBtn").addEventListener("click", () => {
          if (G.vipActive()) manageSubscription();
          else buyProduct(IDS.vip);
        });
      }

      if (shopView) {
        const fine = shopView.querySelector(":scope > p.fineprint");
        if (fine) {
          fine.innerHTML = 'Coins and gems have no cash value. All purchases are processed securely by the App Store. <button type="button" class="link-btn" data-open-odds style="display:inline;margin-left:6px">Reward odds</button>';
          fine.querySelector("[data-open-odds]").addEventListener("click", openOdds);
        }
      }

      const passOptions = document.querySelector("#passDialog .pass-options");
      if (passOptions && !document.getElementById("passIapBtn")) {
        const btn = document.createElement("button");
        btn.id = "passIapBtn";
        btn.type = "button";
        btn.className = "btn btn--lime btn--wide";
        btn.hidden = true;
        btn.addEventListener("click", () => buyProduct(IDS.refill, document.getElementById("passDialog")));
        passOptions.appendChild(btn);
      }

      const unlockPassBtn = document.getElementById("unlockPassBtn");
      if (unlockPassBtn && !document.getElementById("passBuyRealBtn")) {
        const btn = document.createElement("button");
        btn.id = "passBuyRealBtn";
        btn.type = "button";
        btn.className = "btn btn--lime btn--wide vault-pass-buy";
        btn.hidden = true;
        btn.addEventListener("click", () => buyProduct(IDS.backstage));
        unlockPassBtn.insertAdjacentElement("afterend", btn);
      }

      const spinCard = document.querySelector("#spinDialog .modal-card");
      if (spinCard && !spinCard.querySelector("[data-open-odds]")) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "link-btn vault-odds-trigger";
        btn.setAttribute("data-open-odds", "");
        btn.textContent = "View reward odds";
        btn.addEventListener("click", openOdds);
        spinCard.appendChild(btn);
      }

      const settingsView = document.getElementById("view-settings");
      if (settingsView) {
        const prefList = settingsView.querySelector('[aria-label="Preferences"]');
        if (prefList && !document.getElementById("notifyRow")) {
          const row = document.createElement("button");
          row.className = "setting-row";
          row.id = "notifyRow";
          row.type = "button";
          row.setAttribute("role", "switch");
          row.setAttribute("aria-checked", String(st().iap.notify));
          row.hidden = !bridgeHandler();
          row.innerHTML = `
            <span class="setting-row__icon" aria-hidden="true">🔔</span>
            <span class="setting-row__copy"><strong>Night reminders</strong><small>Alert when tickets refill or your daily cut is ready.</small></span>
            <span class="switch" aria-hidden="true"><span></span></span>
          `;
          row.addEventListener("click", () => {
            const s = st();
            s.iap.notify = !s.iap.notify;
            s.iap.notifyAsked = true;
            row.setAttribute("aria-checked", String(s.iap.notify));
            G.saveNow();
            scheduleNotifications(s.iap.notify);
            G.pushToast({
              icon: "🔔",
              title: s.iap.notify ? "Reminders on" : "Reminders off",
              text: s.iap.notify ? "We'll ping you when tickets refill." : "Scheduled reminders cleared."
            });
          });
          prefList.appendChild(row);
        }

        const actionList = settingsView.querySelector('[aria-label="App actions"]');
        if (actionList && !document.getElementById("oddsRow")) {
          const addRow = (id, icon, title, sub, onClick, hide) => {
            const r = document.createElement("button");
            r.className = "setting-row";
            r.id = id;
            r.type = "button";
            if (hide) r.hidden = true;
            r.innerHTML = `
              <span class="setting-row__icon" aria-hidden="true">${icon}</span>
              <span class="setting-row__copy"><strong>${title}</strong><small>${sub}</small></span>
              <svg class="icon setting-row__chevron" aria-hidden="true"><use href="#i-chevron"></use></svg>
            `;
            r.addEventListener("click", onClick);
            actionList.appendChild(r);
          };
          addRow("oddsRow", "🎲", "Reward odds", "Exact probabilities for the wheel and safe.", openOdds, false);
          addRow("vaultRestoreRow", "🔄", "Restore purchases", "Recover VIP Lounge and Liquid Chrome.", restoreAll, !bridgeHandler());
          addRow("privacyRow", "🔒", "Privacy policy", "How your game data and iCloud saves work.", () => openExternal(LINKS.privacy), false);
          addRow("termsRow", "📄", "Terms of use", "Apple Standard End User License Agreement.", () => openExternal(LINKS.terms), false);
        }

        const setFine = settingsView.querySelector(":scope > p.fineprint");
        if (setFine) {
          setFine.innerHTML = "After Hours: Heist · Createshinns LLC<br>Progress syncs with your private iCloud when enabled.";
        }
      }

      if (!document.getElementById("oddsDialog")) {
        const odds = document.createElement("dialog");
        odds.className = "modal";
        odds.id = "oddsDialog";
        odds.setAttribute("aria-labelledby", "oddsTitle");
        odds.innerHTML = `
          <div class="modal-card">
            <button class="icon-btn modal-close" type="button" data-close aria-label="Close">
              <svg class="icon" aria-hidden="true"><use href="#i-close"></use></svg>
            </button>
            <p class="eyebrow">Transparency</p>
            <h2 class="modal-title" id="oddsTitle">Reward odds</h2>
            <p class="modal-copy">Every wheel spin and vault safe draw uses these exact probabilities.</p>
            <div class="odds-section">
              <h3>Spin the Block (Wheel)</h3>
              <table class="odds-table"><tbody id="oddsWheelBody"></tbody></table>
            </div>
            <div class="odds-section">
              <h3>Vault Safe (3-Win Chest)</h3>
              <table class="odds-table"><tbody id="oddsChestBody"></tbody></table>
            </div>
            <p class="vault-disclosure">No real-money gambling. Virtual coins, gems, tickets and items have no cash value and cannot be redeemed.</p>
            <button class="btn btn--primary btn--wide" type="button" data-close style="margin-top:14px">Got it</button>
          </div>
        `;
        document.body.appendChild(odds);
        bindDialogDismiss(odds);
      }

      if (!document.getElementById("starterDialog")) {
        const dlg = document.createElement("dialog");
        dlg.className = "modal";
        dlg.id = "starterDialog";
        dlg.setAttribute("aria-labelledby", "starterDlgTitle");
        dlg.innerHTML = `
          <div class="modal-card">
            <button class="icon-btn modal-close" type="button" data-close aria-label="Close">
              <svg class="icon" aria-hidden="true"><use href="#i-close"></use></svg>
            </button>
            <p class="eyebrow">First win special · One-time</p>
            <h2 class="modal-title" id="starterDlgTitle">Opening Night Pack</h2>
            <p class="modal-copy">Keep the streak rolling with a full stash at a one-time intro price.</p>
            <ul class="starter-list">
              <li>💎 250 Gems</li>
              <li>🎟️ Full Tickets</li>
              <li>✨ 3 Lucky Chips</li>
              <li>🛡️ 3 Streak Shields</li>
            </ul>
            <button class="btn btn--lime btn--wide" id="starterDlgBuy" type="button"></button>
            <button class="link-btn" type="button" data-close style="margin-top:8px">Maybe later</button>
          </div>
        `;
        document.body.appendChild(dlg);
        bindDialogDismiss(dlg);
        document.getElementById("starterDlgBuy").addEventListener("click", () => buyProduct(IDS.starter, dlg));
      }
    }

    function renderVault() {
      const s = st();
      const market = document.getElementById("vaultMarket");
      if (!market) return;

      const hasAny = Object.keys(products).some((id) => id !== IDS.chrome);
      market.hidden = !hasAny;

      const starterEl = document.getElementById("vaultStarter");
      const starterProd = products[IDS.starter];
      if (starterEl) {
        starterEl.hidden = !starterProd || Boolean(s.iap.starter);
        const btn = document.getElementById("vaultStarterBtn");
        if (btn && starterProd) {
          btn.disabled = busy;
          btn.textContent = `Claim Opening Night Pack · ${starterProd.price}`;
        }
      }

      const vipEl = document.getElementById("vaultVip");
      const vipProd = products[IDS.vip];
      if (vipEl) {
        vipEl.hidden = !vipProd;
        if (vipProd) {
          const active = G.vipActive();
          const period = vipProd.period || "month";
          document.getElementById("vaultVipBadge").textContent = active ? "ACTIVE" : "VIP";
          document.getElementById("vaultVipStatus").textContent = active
            ? `Active through ${new Date(s.iap.vipUntil).toLocaleDateString("en-US", { month: "short", day: "numeric" })}.`
            : "Upgrade your night shift with higher ticket limits, faster refills, and daily gems.";
          const vipBtn = document.getElementById("vaultVipBtn");
          vipBtn.disabled = busy;
          vipBtn.textContent = active ? "Manage subscription" : `Join VIP Lounge · ${vipProd.price} / ${period}`;
          document.getElementById("vaultVipDisclosure").textContent =
            `VIP Lounge (${period}) auto-renews at ${vipProd.price}/${period} unless cancelled at least 24 hours before the end of the current period in App Store Account Settings. Payment is charged to your Apple Account at confirmation of purchase.`;
        }
      }

      const gemsSec = document.getElementById("vaultGems");
      const gemsGrid = document.getElementById("vaultGemsGrid");
      const loadedGems = GEM_PACKS.filter((p) => products[p.id]);
      if (gemsSec && gemsGrid) {
        gemsSec.hidden = loadedGems.length === 0;
        gemsGrid.innerHTML = loadedGems.map((pack) => {
          const prod = products[pack.id];
          return `
            <div class="vault-gem-card">
              <div>
                <div class="vault-gem-card__top">
                  <span class="vault-gem-card__amt">💎 ${G.formatNum(pack.gems)}</span>
                  ${pack.tag ? `<span class="vault-badge">${esc(pack.tag)}</span>` : ""}
                </div>
                <div class="vault-gem-card__name">${esc(pack.name)}</div>
              </div>
              <button type="button" class="btn btn--primary" data-iap-buy="${esc(pack.id)}" ${busy ? "disabled" : ""}>${esc(prod.price)}</button>
            </div>
          `;
        }).join("");
      }

      const quickSec = document.getElementById("vaultQuick");
      const quickGrid = document.getElementById("vaultQuickGrid");
      const refillProd = products[IDS.refill];
      const backProd = products[IDS.backstage];
      if (quickSec && quickGrid) {
        quickSec.hidden = !refillProd && !backProd;
        const cards = [];
        if (refillProd) {
          cards.push(`
            <div class="vault-quick-card">
              <div><strong>🎟️ Ticket Refill</strong><br><small>Fill your nightly tickets right now.</small></div>
              <button type="button" class="btn btn--lime btn--sm btn--wide" data-iap-buy="${esc(IDS.refill)}" ${busy ? "disabled" : ""}>${esc(refillProd.price)}</button>
            </div>
          `);
        }
        if (backProd) {
          const active = Boolean(s.season && s.season.premium);
          cards.push(`
            <div class="vault-quick-card">
              <div><strong>👑 Backstage Pass</strong><br><small>Unlock the gold season track for this season.</small></div>
              <button type="button" class="btn btn--gold btn--sm btn--wide" data-iap-buy="${esc(IDS.backstage)}" ${busy || active ? "disabled" : ""}>${active ? "Active" : esc(backProd.price)}</button>
            </div>
          `);
        }
        quickGrid.innerHTML = cards.join("");
      }

      const passIapBtn = document.getElementById("passIapBtn");
      if (passIapBtn) {
        passIapBtn.hidden = !refillProd;
        if (refillProd) {
          passIapBtn.disabled = busy;
          passIapBtn.textContent = `Full ticket refill · ${refillProd.price}`;
        }
      }

      const passBuyReal = document.getElementById("passBuyRealBtn");
      if (passBuyReal) {
        const active = Boolean(s.season && s.season.premium);
        passBuyReal.hidden = !backProd || active;
        if (backProd) {
          passBuyReal.disabled = busy;
          passBuyReal.textContent = `Unlock Backstage Pass · ${backProd.price}`;
        }
      }

      const notifyRow = document.getElementById("notifyRow");
      if (notifyRow) {
        notifyRow.setAttribute("aria-checked", String(s.iap.notify !== false));
      }
    }

    function maybeShowStarterOffer() {
      const s = st();
      const prod = products[IDS.starter];
      if (!prod || s.iap.starter || s.iap.starterSeen || G.isRoundLive()) return;
      const dlg = document.getElementById("starterDialog");
      const btn = document.getElementById("starterDlgBuy");
      if (!dlg || !btn) return;
      s.iap.starterSeen = true;
      G.saveNow();
      btn.textContent = `Unlock Pack · ${prod.price}`;
      G.openDialog(dlg, btn);
    }

    window.AHVault = {
      saved() {
        justReset = false;
        window.clearTimeout(saveDebounce);
        saveDebounce = window.setTimeout(flushCloudSave, 1500);
        window.clearTimeout(notifyDebounce);
        notifyDebounce = window.setTimeout(() => scheduleNotifications(false), 1500);
      },
      reset() {
        justReset = true;
        window.clearTimeout(saveDebounce);
        window.clearTimeout(notifyDebounce);
        if (bridgeHandler()) {
          bridgeCall({ op: "cloudSave", data: "" });
          bridgeCall({ op: "notify", ask: false, items: [] });
        }
        renderVault();
      },
      openOdds,
      refresh() {
        loadProducts();
        refreshEntitlements();
        drainUnfinished();
      }
    };

    mountUI();
    renderVault();

    window.addEventListener("purchasesPending", () => { drainUnfinished(); });
    window.addEventListener("entitlementsChanged", () => { refreshEntitlements(); });
    window.addEventListener("gameBackground", () => {
      flushCloudSave();
      scheduleNotifications(false);
    });
    window.addEventListener("ahround", (e) => {
      const s = st();
      if (!s.iap.notifyAsked && s.iap.notify) {
        s.iap.notifyAsked = true;
        G.saveNow();
        scheduleNotifications(true);
      }
      if (e && e.detail && e.detail.won) {
        window.setTimeout(maybeShowStarterOffer, 1200);
      }
    });

    async function loadWebStore() {
      let cfg = window.__WEB_STORE__ || null;
      if (!cfg) {
        try {
          const resp = await fetch("web-store.json", { cache: "no-store" });
          if (resp.ok) cfg = await resp.json();
        } catch {
          return;
        }
      }
      if (!cfg || !Array.isArray(cfg.products)) return;
      webVerifyUrl = typeof cfg.verifyUrl === "string" ? cfg.verifyUrl.trim() : "";
      for (const item of cfg.products) {
        if (item && typeof item.id === "string" && typeof item.price === "string"
            && typeof item.url === "string" && /^https:\/\/.+/.test(item.url.trim())) {
          products[item.id] = { ...item, url: item.url.trim() };
        }
      }
      renderVault();
      await claimWebReturn();
    }

    async function claimWebReturn() {
      const params = new URLSearchParams(window.location.search || "");
      const paidKey = (params.get("paid") || "").trim().toLowerCase();
      const sid = (params.get("sid") || "").trim();
      if (!paidKey || !sid) return;
      const id = KEY_TO_ID[paidKey];
      if (!id || !/^[A-Za-z0-9_-]{8,128}$/.test(sid)) return;
      if (webVerifyUrl) {
        try {
          const resp = await fetch(`${webVerifyUrl}?sid=${encodeURIComponent(sid)}&sku=${encodeURIComponent(paidKey)}`);
          const check = resp.ok ? await resp.json() : null;
          if (!check || check.paid !== true) {
            setNote("Payment could not be verified yet. Refresh in a moment or contact support.");
            return;
          }
        } catch {
          setNote("Unable to verify payment right now.");
          return;
        }
      }
      await deliverConsumable(id, `web_${sid}`);
      try {
        params.delete("paid");
        params.delete("sid");
        const clean = params.toString();
        const nextUrl = window.location.pathname + (clean ? `?${clean}` : "") + window.location.hash;
        window.history.replaceState({}, "", nextUrl);
      } catch {
        /* ignore history errors on file:// */
      }
    }

    if (bridgeHandler()) {
      loadCloud().then(() => Promise.all([loadProducts(), refreshEntitlements(), drainUnfinished()]));
    } else {
      loadWebStore();
    }
  }

  if (window.AHGame) {
    start(window.AHGame);
  } else {
    window.addEventListener("ahgameready", () => {
      if (window.AHGame) start(window.AHGame);
    }, { once: true });
  }
})();
