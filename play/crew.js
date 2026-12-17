/* The residency. One completed live round is the only settlement boundary. */
(() => {
  "use strict";
  const artists = [
    {name:"Nova", role:"DJ", color:"#67ffdc", skill:"Rewind", text:"Replay the first expired call. Skips still count.", upgrade:"Two rewinds per run", alt:"Start with Spotlight charged"},
    {name:"Ace", role:"Promoter", color:"#ffc55c", skill:"Guest list", text:"The first wrong tap keeps your combo and time.", upgrade:"Forgive two wrong taps", alt:"Four extra crowd points per win"},
    {name:"Vee", role:"Producer", color:"#ff78cb", skill:"Slow jam", text:"Get 0.6 extra seconds on each call.", upgrade:"One extra second per call", alt:"Spotlight charges in three hits"},
    {name:"Kairo", role:"Wheelman", color:"#d7ff4a", skill:"Nitro cash", text:"Every 3-hit streak pays +30 bonus coins.", upgrade:"+60 bonus coins per 3-hit streak", alt:"+20% extra Street Ante payout"},
    {name:"Shade", role:"Hacker", color:"#9b7bff", skill:"Vault bypass", text:"Pre-daubs 1 random board tile at round start.", upgrade:"Pre-daub 2 board tiles at start", alt:"Half-price 5-gem Last-Call Rescue"}
  ];
  const venues = [
    ["function","The Vault","Midnight Run","We got the keys. Get the lights on."],
    ["grill","Corner Kitchen","Hot Sauce","Take the set out to the block party."],
    ["numbers","Club 75","High Roller","The rooftop wants a numbers set."],
    ["shapes","Signal Tower","Airwaves","Take over the airwaves before sunrise."],
    ["party","Skyline","Daybreak","Last set. Make the whole skyline sing."]
  ];
  const cuts=["98.7 FM",...venues.map(v=>v[2])];
  const levels=[0,35,110,225,390,610,900,1260,1700,2240];
  const natural = n => Number.isSafeInteger(n) && n>=0 ? Math.min(1e8,n) : 0;
  function rank(xp) {
    const level=levels.filter(t=>xp>=t).length;
    if(level===levels.length) {
      const extra=Math.floor((xp-levels.at(-1))/650);
      return {level:level+extra,into:(xp-levels.at(-1))%650,need:650};
    }
    return {level,into:xp-levels[level-1],need:levels[level]-levels[level-1]};
  }
  function load(c) {
    const stage=natural(c?.stage);
    const xp=artists.map((_,i)=>natural(c?.xp?.[i]));
    return {stage,solved:Math.min(stage,natural(c?.solved)),progress:Math.min(natural(c?.progress),stage%3===0?5:stage%3===1?1:0),
      active:Math.min(artists.length-1,natural(c?.active)), xp,
      branch:artists.map((_,i)=>rank(xp[i]).level>=3 && c?.branch?.[i]===1?1:0),
      track:Math.min(5,Math.floor(stage/3),natural(c?.track)),
      trialUsed:c?.trialUsed===true,
      firstRun:typeof c?.firstRun==="string" && /^\d{4}-\d{2}-\d{2}$/.test(c.firstRun)?c.firstRun:"",
      dayOne:c?.dayOne===true,daySeven:c?.daySeven===true,
      stats:Object.fromEntries(["starts","finishes","won","replays","shop","offers","trials","trialReturns","buyTaps","purchases","quits"].map(k=>[k,natural(c?.stats?.[k])]))};
  }
  function gig(c) {
    const volume=Math.floor(c.stage/15)+1, stop=Math.floor(c.stage/3)%5, part=c.stage%3;
    const [deck,venue,record,story]=venues[stop];
    const crowdTarget=12+stop*2+Math.min(8,(volume-1)*2);
    const target=[6,2,crowdTarget][part];
    const task=["Land 6 calls","Win a pattern or 2 games","Win with "+target+" crowd"][part];
    const prize=["75 coins","1 ticket + 1 chip",volume===1?record+" • new track":"8 gems + 150 coins"][part];
    return {volume,stop,part,deck,venue,record,story,target,crowdTarget,prize,task};
  }
  function kit(c) {
    const id=c.active, level=rank(c.xp[id]).level, advanced=level>=3, alt=advanced && c.branch[id]===1;
    return {id,level,rewinds:id===0?(advanced&&!alt?2:1):0,guard:id===1?(advanced&&!alt?2:1):0,
      extra:id===2?(advanced&&!alt?1000:600):0, charge:id===0&&alt?4:0,
      threshold:id===2&&alt?3:4, fans:id===1&&alt?4:0,
      nitroCoins:id===3?(advanced&&!alt?60:30):0, anteBoost:id===3&&alt?0.2:0,
      preDaubs:id===4?(advanced&&!alt?2:1):0, halfRescue:id===4&&alt};
  }
  function meter(c,deck,mode,r) {
    const g=gig(c);
    if(g.deck!==deck) return c.progress;
    const manual=Math.max(0,r.hits-r.assists);
    if(g.part===0) return c.progress+manual;
    if(g.part===1) return c.progress+(r.won?(mode==="pattern"?2:1):0);
    return manual + r.fastHits + r.bestCombo + (r.won?kit(c).fans:0);
  }
  function settle(c,deck,mode,r) {
    if(r.settled || !r.finished) return null;
    r.settled=true;
    c.stats.finishes++;
    if(r.won)c.stats.won++;
    const id=c.active, g=gig(c), old=rank(c.xp[id]);
    const points=meter(c,deck,mode,r);
    const cleared=deck===g.deck && points>=g.target && (g.part!==2 || r.won);
    const gain=Math.max(0,r.hits-r.assists)*2+(r.won?20:0)+(cleared?15:0);
    c.xp[id]+=gain;
    const now=rank(c.xp[id]);
    const reward={coins:0,stamps:0,passes:0,gems:0};
    for(let i=old.level+1;i<=now.level;i++) {
      reward.gems+=i%5===0?5:1;
      reward.coins+=25;
    }
    if(cleared) {
      if(g.part===0)reward.coins+=75;
      if(g.part===1){reward.stamps++;reward.passes++;}
      if(g.part===2){
        reward.gems+=8;reward.coins+=150;
        if(g.volume===1)c.track=g.stop+1;
      }
      c.stage++; c.progress=0;
    } else if(g.part!==2)c.progress=points;
    return {id,g,cleared,points,gain,old,now,reward,matched:deck===g.deck};
  }
  // One persistent, non-expiring musical puzzle per cleared gig.
  function riff(c) {
    if(c.solved>=c.stage)return [];
    let seed=Math.imul(c.solved+1,0x9e3779b1), last=-1;
    return Array.from({length:Math.min(5,3+Math.floor(c.solved/3))},()=>{
      seed=(Math.imul(1664525,seed)+1013904223)>>>0;
      const note=(seed>>>8)%3;
      last=note===last ? (last+1+(seed&1))%3 : note;
      return last;
    });
  }
  function finishRiff(c,answer) {
    const notes=riff(c);
    if(!notes.length || notes.length!==answer.length || notes.some((n,i)=>answer[i]!==n))return null;
    c.solved++;
    return {stamps:1,gems:2};
  }
  window.Crew={riff,finishRiff,artists,venues,cuts,load,rank,kit,gig,meter,settle};
})();

/* Original crew artwork. These SVG parts inherit their palette and motion from the scene. */
window.Crew.portrait=function portrait(id) {
  const skin=["#a64b35","#743829","#d0764b","#8c5436","#b87e5c"][id]||"#a64b35", light=["#f59358","#c56643","#ffb06b","#d99466","#f0b88f"][id]||"#f59358";
  const hair=[
    '<path fill="#321646" d="M11 122Q-1 110 10 93Q0 78 15 67Q3 43 23 37Q19 17 44 17Q56 -5 76 10Q97 -4 110 16Q137 12 137 39Q159 52 145 72Q167 90 149 106Q158 129 123 136Z"/><path fill="#693076" d="M13 68Q9 42 29 42Q29 20 49 24Q58 9 75 17Q94 3 112 24Q85 16 68 35Q46 32 40 52Z"/>',
    '<path fill="#190e29" d="M28 85L29 49Q29 12 79 12Q130 15 132 65L125 94Z"/>',
    '<path fill="#ee347e" d="M21 140Q27 105 25 64Q24 16 70 17Q116 6 135 53L148 142L105 151L110 69L42 106L51 145Z"/><path fill="#ff9ac6" d="M25 103L32 45L52 27L40 64L33 109Z"/>',
    '<path fill="#182214" d="M26 78L29 36Q46 8 82 10Q122 10 132 44L129 82Z"/><path fill="#d7ff4a" d="M40 24L98 16L116 32L56 36Z"/>',
    '<path fill="#1b1236" d="M14 142L24 44Q44 6 82 6Q122 8 138 46L146 142L116 148L116 66L44 66L44 148Z"/><path fill="#9b7bff" d="M28 48Q54 14 82 14Q110 14 132 48L118 52Q82 28 42 52Z"/>'
  ][id]||"";
  const headgear=[
    '<path fill="#281133" d="M38 72Q35 21 97 35Q114 40 121 71Q91 64 84 44Q64 68 38 72Z"/><path d="M24 84Q14 14 76 17Q139 10 137 84" fill="none" stroke="#110e26" stroke-width="12"/><path d="M22 68Q26 13 78 15Q128 13 138 68" fill="none" stroke="#76ffe0" stroke-width="4"/>',
    '<path d="M33 63L33 28Q53 -1 103 14L124 34L126 60L88 47Z" fill="#ffab24"/><path fill="#ffe281" d="M35 39L74 16L54 52L29 58Z"/><path fill="#1d1430" d="M125 51Q67 37 12 61L2 72L82 57L129 67Z"/><path fill="#fff6da" d="M81 20L86 28L96 28L89 34L92 43L82 38L74 43L76 34L69 28L78 28Z"/>',
    '<path fill="#d7206e" d="M28 96Q17 7 86 16Q135 13 131 89L101 56L106 70L74 49L81 64L53 56Z"/><path fill="#ff83ac" d="M36 63Q39 21 75 24L60 46L66 32Z"/><path fill="#ffdb82" d="M110 31L125 52L117 53L103 34Z"/>',
    '<path fill="#1b2618" d="M30 56Q52 24 104 28L128 52L96 48Z"/><path fill="#d7ff4a" d="M34 50L120 44L124 52L32 58Z"/>',
    '<path fill="#120b26" d="M22 64Q38 14 80 14Q122 14 138 64L124 68Q108 34 80 34Q52 34 36 68Z"/><path d="M40 52H120" stroke="#5cf2d6" stroke-width="3" stroke-linecap="round"/>'
  ][id]||"";
  return `<svg class="artist art-${id}" viewBox="0 0 160 180" aria-hidden="true">
    ${hair}
    <path fill="#17112e" d="M0 181L6 155L59 129L103 128L154 151L163 181Z"/>
    <path fill="currentColor" d="M4 180L9 154L59 132L39 163L50 180ZM107 130L150 153L157 180L115 174L129 156Z"/>
    <path fill="${skin}" d="M60 109L99 107L102 139Q80 163 56 136Z"/>
    <path fill="#3d152a" d="M60 118L97 114L65 143L58 137Z"/>
    <g class="head-nod">${id===0?'<circle cx="77" cy="81" r="53" fill="#160a22"/>':''}
    <path fill="${skin}" stroke="#210c27" stroke-width="3" d="M34 63Q34 25 84 27Q119 24 126 61L117 109L94 131L72 135L48 118Z"/>
    <path fill="${light}" d="M47 61L75 33L94 42L101 68L86 94L91 99L71 101L78 89L70 76L52 85L41 77Z"/>
    <path fill="#531b32" d="M103 80L124 69L115 106L91 129L101 106L91 100Z"/>
    ${headgear}
    <g class="shades" fill="#140d2a" stroke="currentColor" stroke-width="3">
    <path d="M33 74L72 71L73 80Q70 95 49 92L38 86ZM82 71L124 68L118 86Q91 99 83 80ZM73 76L83 75"/>
    <path opacity=".7" d="M45 85L59 73M57 85L69 74M88 84L102 71M99 86L114 72"/></g>
    <path fill="#44152a" d="M67 98L84 96L77 101Z"/>
    ${id===1?'<path fill="#1b1021" d="M41 91L62 109L76 105L93 109L117 90L113 118L91 139L65 135L46 117Z"/><path fill="#fdf5ed" d="M69 114L90 112L78 118Z"/>':'<path fill="#580d38" d="M60 110Q73 105 77 109L95 106Q80 126 60 110Z"/><path fill="#ffe5da" d="M64 110L91 108L75 114Z"/><ellipse cx="124" cy="111" rx="9" ry="16" fill="none" stroke="#ffca40" stroke-width="4"/>'}
    ${id===0?'<g fill="#160c28" stroke="currentColor" stroke-width="4"><rect x="15" y="65" width="19" height="40" rx="8"/><rect x="126" y="60" width="20" height="43" rx="9"/></g>':''}
    </g><path fill="none" stroke="#ffdc59" stroke-width="4" d="M48 136Q77 187 111 135"/><path fill="#fff8b7" d="M81 154L85 162L94 165L84 168L80 178L77 168L67 164L76 162Z"/>
    </svg>`;
};
