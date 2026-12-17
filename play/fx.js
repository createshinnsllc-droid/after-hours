/* 60fps zero-idle Canvas FX: dauber ink splatters, flying coins to wallet, Boss crit shockwaves */
(() => {
  "use strict";

  const reduced = () => document.body.classList.contains("reduce-motion")
    || (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  let canvas = null;
  let ctx = null;
  let particles = [];
  let rings = [];
  let coins = [];
  let raf = 0;
  let w = 0;
  let h = 0;
  let dpr = 1;
  let stats = { daubs: 0, coins: 0, rings: 0 };

  function ensureCanvas() {
    if (canvas) return true;
    canvas = document.createElement("canvas");
    canvas.id = "fxCanvas";
    canvas.setAttribute("aria-hidden", "true");
    canvas.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9500;";
    document.body.appendChild(canvas);
    ctx = canvas.getContext("2d");
    resize();
    window.addEventListener("resize", resize);
    return Boolean(ctx);
  }

  function resize() {
    if (!canvas || !ctx) return;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    w = Math.max(1, window.innerWidth);
    h = Math.max(1, window.innerHeight);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function kick() {
    if (!raf && !reduced() && ensureCanvas()) {
      raf = requestAnimationFrame(step);
    }
  }

  function rectCenter(el) {
    if (!el || !el.getBoundingClientRect) return { x: w * 0.5, y: h * 0.55 };
    const r = el.getBoundingClientRect();
    if (!r.width && !r.height) return { x: w * 0.5, y: h * 0.55 };
    return { x: r.left + r.width * 0.5, y: r.top + r.height * 0.5 };
  }

  function walletTarget() {
    const el = document.getElementById("coinBalance") || document.getElementById("walletBtn");
    if (el) {
      const r = el.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) return { x: r.left + r.width * 0.5, y: r.top + r.height * 0.5 };
    }
    return { x: w * 0.72, y: 28 };
  }

  function daubBurst(el, color = "#ff2e88", heavy = false) {
    stats.daubs += 1;
    if (reduced() || !ensureCanvas()) return;
    const { x, y } = rectCenter(el);
    const count = heavy ? 22 : 13;
    const palette = heavy ? ["#ffd166", "#ff2e88", "#5cf2d6", "#ffffff"] : [color, "#ffd166", "#ffffff"];
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
      const spd = (heavy ? 3.2 : 2.1) + Math.random() * (heavy ? 5.2 : 3.2);
      particles.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 0.8,
        r: (heavy ? 3.4 : 2.4) + Math.random() * 2.8,
        life: 1,
        decay: 0.032 + Math.random() * 0.025,
        color: palette[i % palette.length]
      });
    }
    rings.push({ x, y, r: 8, maxR: heavy ? 74 : 44, life: 1, color: heavy ? "#ffd166" : color, lw: heavy ? 4 : 2.5 });
    kick();
  }

  function shockwave(el, color = "#ff2e88") {
    stats.rings += 1;
    if (reduced() || !ensureCanvas()) return;
    const { x, y } = rectCenter(el);
    rings.push({ x, y, r: 10, maxR: 120, life: 1, color, lw: 5 });
    rings.push({ x, y, r: 4, maxR: 85, life: 1, color: "#ffd166", lw: 3 });
    kick();
  }

  function flyCoins(el, count = 8) {
    stats.coins += count;
    if (reduced() || !ensureCanvas()) return;
    const from = rectCenter(el);
    const to = walletTarget();
    const n = Math.min(18, Math.max(3, count));
    for (let i = 0; i < n; i++) {
      coins.push({
        sx: from.x + (Math.random() - 0.5) * 34,
        sy: from.y + (Math.random() - 0.5) * 26,
        cx: (from.x + to.x) * 0.5 + (Math.random() - 0.5) * 140,
        cy: Math.min(from.y, to.y) - 60 - Math.random() * 90,
        tx: to.x,
        ty: to.y,
        t: -i * 0.055,
        dur: 0.55 + Math.random() * 0.16,
        r: 7 + Math.random() * 2
      });
    }
    kick();
  }

  function step() {
    raf = 0;
    if (!ctx) return;
    ctx.clearRect(0, 0, w, h);

    // Ink / spark particles
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.16;
      p.vx *= 0.96;
      p.life -= p.decay;
      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * p.life, 0, Math.PI * 2);
      ctx.fill();
    }

    // Shockwave rings
    for (let i = rings.length - 1; i >= 0; i--) {
      const g = rings[i];
      g.r += (g.maxR - g.r) * 0.22;
      g.life -= 0.055;
      if (g.life <= 0) {
        rings.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = Math.max(0, g.life * 0.85);
      ctx.strokeStyle = g.color;
      ctx.lineWidth = g.lw * g.life;
      ctx.beginPath();
      ctx.arc(g.x, g.y, g.r, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Flying gold coins along quadratic Bezier into wallet counter
    for (let i = coins.length - 1; i >= 0; i--) {
      const c = coins[i];
      c.t += 0.032 / c.dur;
      if (c.t < 0) continue;
      if (c.t >= 1) {
        coins.splice(i, 1);
        const pill = document.getElementById("walletBtn");
        if (pill) {
          pill.classList.remove("is-coin-pop");
          void pill.offsetWidth;
          pill.classList.add("is-coin-pop");
        }
        continue;
      }
      const u = 1 - c.t;
      const x = u * u * c.sx + 2 * u * c.t * c.cx + c.t * c.t * c.tx;
      const y = u * u * c.sy + 2 * u * c.t * c.cy + c.t * c.t * c.ty;
      ctx.globalAlpha = 1;
      ctx.fillStyle = "#ffd166";
      ctx.strokeStyle = "#fff8dc";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(x, y, c.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#8a4b00";
      ctx.font = "bold 9px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("$", x, y + 0.5);
    }

    ctx.globalAlpha = 1;
    if (particles.length || rings.length || coins.length) {
      raf = requestAnimationFrame(step);
    }
  }

  window.AHFX = {
    daubBurst,
    shockwave,
    flyCoins,
    get stats() { return { ...stats }; }
  };
})();
