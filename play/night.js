/* After Hours • district goals, tour records and the 98.7 FM sequencer */
(() => {
  "use strict";
  const patterns = {
    numbers: ["Four corners", [0,4,20,24]],
    grill: ["Hot plate", [6,7,8,11,13,16,17,18]],
    party: ["Disco diamond", [2,6,8,10,14,16,18,22]],
    shapes: ["Crossroads", [2,7,10,11,13,14,17,22]],
    function: ["Double cross", [0,4,6,8,16,18,20,24]]
  };
  function goal(deck, mode) {
    if (mode === "pattern") return {label:patterns[deck][0], cells:patterns[deck][1]};
    if (mode === "blackout") return {label:"Fill all 24", cells:Array.from({length:25},(_,i)=>i).filter(i=>i!==12)};
    return {label:"Five in a row", cells:[0,6,12,18,24]};
  }
  function loadTour(saved) {
    const tour = {};
    for (const id of Object.keys(patterns)) {
      const data = saved?.[id];
      const score = mode => Number.isSafeInteger(data?.[mode]) ? Math.max(0,data[mode]) : 0;
      tour[id] = {stars:score("stars") & 7, classic:score("classic"), pattern:score("pattern"), blackout:score("blackout")};
    }
    return tour;
  }
  function scoreRun(record, mode, round) {
    const before = record.stars;
    const best = record[mode];
    if (round.won) {
      record.stars |= 1;
      if (round.bestCombo>=5) record.stars |= 2;
      if (!round.misses && !round.assists) record.stars |= 4;
      record[mode] = Math.max(best,round.points);
    }
    return {added:record.stars & ~before, high:round.won && round.points>best};
  }

  // 8-track urban sequencer with studio mastering bus (compressor, warm tape
  // saturation, stereo hall reverb send, BPM-synced echo delay & stereo panning).
  function radio() {
    let ctx, mix, revSend, dlySend, dlyNode, masterNodes = null, noise, timer, next, step, heat = 0, enabled = false;
    const note = n => 440 * Math.pow(2,(n-69)/12);
    let track=0;
    const mixes=[
      [92,0,[0,7,10],[3,6,13],"sine","Boom Bap"],
      [100,-2,[0,3,7,10,15],[1,5,8,14],"sawtooth","G-Funk"],
      [86,3,[0,6,8,11],[2,4,10,15],"triangle","808 Trap"],
      [116,5,[0,4,8,12],[3,7,11,15],"sawtooth","Vice Synth"],
      [78,-5,[0,3,6,10],[2,5,10],"triangle","Dark Drill"],
      [108,2,[0,5,8,13],[1,6,9,12,14],"sine","Afrobeats"],
      [124,-3,[0,4,7,10,12],[2,6,9,14],"square","Neon Phonk"],
      [88,4,[0,7,11],[1,4,8,12,15],"sine","Penthouse Soul"]
    ];
    const chords = [[50,53,57,60,64],[46,50,53,57,60],[48,52,55,59,62],[45,52,55,58,61]];
    function makeTapeCurve() {
      const n = 256, curve = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        const x = (i * 2) / n - 1;
        curve[i] = Math.tanh(x * 1.45) / Math.tanh(1.45);
      }
      return curve;
    }
    function makeHallImpulse(audioCtx) {
      const len = Math.floor(audioCtx.sampleRate * 1.15);
      const ir = audioCtx.createBuffer(2, len, audioCtx.sampleRate);
      for (let ch = 0; ch < 2; ch++) {
        const d = ir.getChannelData(ch);
        for (let i = 0; i < len; i++) {
          const decay = Math.pow(1 - i / len, 2.7);
          d[i] = (Math.random() * 2 - 1) * decay * 0.42;
        }
      }
      return ir;
    }
    function voice(at,hz,length,volume,type="sine",endHz=0,attack=.006,opts=null) {
      const gain=ctx.createGain();
      const source=type==="noise" ? ctx.createBufferSource() : ctx.createOscillator();
      if (type==="noise") source.buffer=noise;
      else {
        source.type=type;
        source.frequency.setValueAtTime(hz,at);
        if (endHz) source.frequency.exponentialRampToValueAtTime(endHz,at+length*.55);
      }
      gain.gain.setValueAtTime(0,at);
      gain.gain.linearRampToValueAtTime(volume,at+attack);
      gain.gain.exponentialRampToValueAtTime(.0001,at+length);
      let head = source;
      if (opts?.lp) {
        const filt = ctx.createBiquadFilter();
        filt.type = "lowpass";
        filt.frequency.setValueAtTime(opts.lp, at);
        filt.Q.value = opts.q || 1.2;
        head.connect(filt);
        head = filt;
      } else if (opts?.hp) {
        const filt = ctx.createBiquadFilter();
        filt.type = "highpass";
        filt.frequency.setValueAtTime(opts.hp, at);
        head.connect(filt);
        head = filt;
      }
      head.connect(gain);
      let tail = gain;
      if (opts?.pan && typeof ctx.createStereoPanner === "function") {
        const panner = ctx.createStereoPanner();
        panner.pan.setValueAtTime(opts.pan, at);
        tail.connect(panner);
        tail = panner;
      }
      tail.connect(mix);
      if (opts?.wet && revSend) tail.connect(revSend);
      if (opts?.echo && dlySend) tail.connect(dlySend);
      source.start(at); source.stop(at+length+.02);
    }
    function playStep(t,s) {
      const [tempo,shift,kicks,lead,leadWave]=mixes[track] || mixes[0];
      if (dlyNode) {
        try { dlyNode.delayTime.setValueAtTime(Math.min(0.65, 60 / tempo * 0.75), t); } catch {}
      }
      const j=s%16, bar=Math.floor(s/16)%4, chord=chords[(bar+track)%4].map(n=>n+shift);
      if(j%4===0 && !document.hidden && !document.body.classList.contains("reduce-motion") && !matchMedia("(prefers-reduced-motion:reduce)").matches){
        const eq=document.querySelector("body.is-live-round .eq-live") || document.querySelector("#gigBar .record");
        eq?.animate([{scale:"1.14",filter:"brightness(1.7)"},{scale:"1",filter:"brightness(1)"}],{duration:280});
      }
      const swing=t+(j%2 ? .022 : 0);
      if (kicks.includes(j) || (heat>=5 && j===14)) {
        voice(t,track===6?185:155,.32,.78,"sine",track===4?34:40,.003);
        voice(t+.024,note(chord[0]-12),j===0 ? 1.24 : .60,.40,track===3?"sawtooth":"triangle",0,.008,{lp:track===3?520:320});
      }
      if (j===4 || j===12) {
        voice(t,track===5?240:182,.16,.24,"triangle",98,.003,{wet:true});
        voice(t,0,.17,.25,"noise",0,.002,{hp:1200,wet:true,pan:j===4?-.08:.08});
        voice(t+.014,0,.11,.14,"noise",0,.003,{hp:2800,pan:j===4?.12:-.12});
      }
      if (j%2===0 || heat>=4 || (track===2 && (j===11 || j===15))) {
        voice(swing,0,j===14?.112:.044,j%2?.045:.088,"noise",0,.002,{hp:5800,pan:j%4===0?-.24:.24});
      }
      if (j===0 || j===11 || (track===7 && j===6)) {
        chord.forEach((n,i)=>voice(swing+i*.012,note(n+12),j===0?2.05:.72,track===7?.105:.086,"sine",0,.032,{lp:3400,wet:true,pan:(i-2)*0.16}));
      }
      if (lead.includes(j) && (track || heat>=2 || bar%2)) {
        const f=note(chord[(j+bar+track)%5]+12);
        const vol=leadWave==="square"?.055:leadWave==="sawtooth"?.068:.1;
        const p = (j % 2 === 0 ? -0.28 : 0.28);
        voice(swing,f,.44,vol,leadWave||"sine",0,.008,{lp:2800,q:2.2,wet:true,echo:true,pan:p});
        voice(swing+30/tempo,f,.44,vol*.34,"sine",0,.01,{wet:true,pan:-p});
      }
    }
    function fill(){
      if (!enabled || ctx.state!=="running") return;
      if (next<ctx.currentTime) next=ctx.currentTime+.02;
      while(next<ctx.currentTime+.14) { playStep(next,step++); next+=60/mixes[track][0]/4; }
    }
    function initGraph() {
      if (ctx) return;
      const AC = window.AudioContext || window.webkitAudioContext;
      ctx = new AC();
      mix = ctx.createGain(); mix.gain.value = 0.26;
      const saturator = ctx.createWaveShaper();
      saturator.curve = makeTapeCurve();
      saturator.oversample = "2x";
      const air = ctx.createBiquadFilter();
      air.type = "highshelf"; air.frequency.value = 8500; air.gain.value = 2.4;
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -16; comp.knee.value = 12; comp.ratio.value = 4;
      comp.attack.value = 0.006; comp.release.value = 0.14;
      mix.connect(saturator);
      saturator.connect(air);
      air.connect(comp);
      comp.connect(ctx.destination);

      // Stereo hall reverb bus
      revSend = ctx.createGain(); revSend.gain.value = 0.24;
      const convolver = ctx.createConvolver();
      convolver.buffer = makeHallImpulse(ctx);
      revSend.connect(convolver);
      convolver.connect(comp);

      // BPM-synced damped echo bus
      dlySend = ctx.createGain(); dlySend.gain.value = 0.22;
      dlyNode = ctx.createDelay(1.0);
      dlyNode.delayTime.value = 0.36;
      const dlyFb = ctx.createGain(); dlyFb.gain.value = 0.32;
      const dlyLp = ctx.createBiquadFilter(); dlyLp.type = "lowpass"; dlyLp.frequency.value = 2200;
      dlySend.connect(dlyNode);
      dlyNode.connect(dlyLp);
      dlyLp.connect(dlyFb);
      dlyFb.connect(dlyNode);
      dlyLp.connect(comp);

      masterNodes = { compressor: true, saturator: true, reverb: true, delay: true, airShelf: true, stereoPanner: typeof ctx.createStereoPanner === "function" };

      noise = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * .25), ctx.sampleRate);
      const samples = noise.getChannelData(0);
      let prev = 0;
      for (let i = 0; i < samples.length; i++) {
        const n = Math.random() - .5; samples[i] = n - prev; prev = n;
      }
      step = 0; next = 0;
    }
    function set(on) {
      enabled=on;
      if (!on) {
        clearInterval(timer); timer=null;
        if (ctx) ctx.suspend().catch(()=>{});
        return;
      }
      try {
        initGraph();
        if(ctx.state!=="running") ctx.resume().catch(()=>{});
        if(!timer) {fill(); timer=setInterval(fill,55);}
      } catch { /* The game is still playable without Web Audio. */ }
    }
    const api = {set, note(i){
      if(!ctx || !enabled)return;
      const f=note([62,67,72][i]+mixes[track][1]), t=ctx.currentTime;
      voice(t,f,.43,.5,"triangle",0,.005,{wet:true});voice(t,f*2,.22,.15,"sine",0,.005,{wet:true});voice(t+.105,f,.27,.09,"sine",0,.005,{echo:true});
    }, track(i){ const idx=Math.max(0,Math.min(mixes.length-1,Number(i)||0)); if(idx!==track){track=idx;step=0;} },
      get currentTrack(){ return track; },
      getMasteringState(){
        if (!ctx) { try { initGraph(); } catch {} }
        return {
          mastered: Boolean(masterNodes),
          nodes: masterNodes || {},
          trackCount: mixes.length,
          currentTrack: track,
          trackName: (mixes[track] && mixes[track][5]) || "Boom Bap"
        };
      },
      fanfare(){if(ctx && enabled)[62,69,74,77,81].forEach((n,i)=>voice(ctx.currentTime+i*.09,note(n),.85,.3,"sine",0,.008,{wet:true,echo:true,pan:(i-2)*0.18}));},
      combo(n){heat=n;}, hit(n){
      if(!enabled || !ctx) return;
      const pitch=note([62,65,69,72,76,81][(n-1)%6]);
      voice(ctx.currentTime,pitch,.32,.24,"sine",0,.004,{wet:true});voice(ctx.currentTime+.041,pitch*2,.18,.07,"sine",0,.004,{echo:true});
    }};
    window.NightRadio = api;
    return api;
  }
  window.Night = {goal,loadTour,scoreRun,radio};
})();
