/* Key Quest - Word Rain (falling words arcade) */
(function(){
'use strict';
const KQ = window.KQ, ic = KQ.ic, el = KQ.el;
const WORDS_PER_LEVEL = 8;
const fallSecs = L => Math.max(4.5, 15 - 0.95*(L-1));
const spawnGap = L => Math.max(1.05, 3.4 - 0.2*(L-1));
const lenRange = L => L<=2 ? [3,4] : L<=4 ? [3,5] : L<=6 ? [4,6] : L<=9 ? [5,7] : [5,9];

KQ.screens.arcadeIntro = root => {
  const best = KQ.state.arcade.best;
  let start = Math.max(1, best-1);
  const maxStart = Math.max(1, best);
  root.innerHTML = `<div class="intro card arcade-intro">
    <div class="ihead"><span class="wtag">Game mode</span><h1>Word Rain</h1><p class="lead">Words fall from the sky. Type each word before it lands on the grass.</p></div>
    <div class="igrid">
      <div class="goalbox"><h3>How to play</h3><ul class="steps">
        <li>Type the first letter of a word. It locks on.</li>
        <li>Finish the word to pop it. Points for every word.</li>
        <li>If a word lands, you lose a heart. You have <b>3 hearts</b>.</li>
        <li>Pop <b>${WORDS_PER_LEVEL} words</b> to level up. Words fall faster each level.</li>
        <li><b>Backspace</b> unlocks a word. <b>Esc</b> pauses.</li></ul>
        <div class="best">Best level: <b>${best||"none yet"}</b> &middot; Best score: <b>${KQ.state.arcade.bestScore}</b></div>
      </div>
      <div class="handbox"><h3>Start at level</h3><div class="lvlpick"></div><small>You can start at any level you have reached.</small></div>
    </div>
    <div class="ibtns"><button class="btn ghost" id="back" type="button">${ic("back")} Home</button><button class="btn primary big" id="start" type="button">Play <small>(press Enter)</small></button></div></div>`;
  const pick = root.querySelector(".lvlpick");
  const draw = () => { pick.innerHTML = ""; for (let l=1; l<=maxStart; l++) { const b = el("button","btn "+(l===start?"primary":"ghost")+" lvlbtn", l); b.type="button"; b.onclick=()=>{start=l; KQ.audio.click(); draw();}; pick.appendChild(b); } };
  draw();
  const go = () => KQ.go("arcadePlay",{start});
  root.querySelector("#start").onclick = go; root.querySelector("#back").onclick = () => KQ.go("home");
  KQ.onKey = e => { if (e.key==="Enter") { e.preventDefault(); go(); } else if (e.key==="Escape") KQ.go("home"); else if (e.key==="ArrowLeft"&&start>1){start--;draw();} else if (e.key==="ArrowRight"&&start<maxStart){start++;draw();} };
  setTimeout(()=>root.querySelector("#start").focus(), 30);
};

KQ.screens.arcadePlay = (root, {start}) => {
  let level = start, score = 0, hearts = 3, popped = 0, inLevel = 0, ok = 0, bad = 0, combo = 0, bestCombo = 0;
  let words = [], target = null, spawnT = 0.4, last = performance.now(), paused = false, over = false, raf = 0, playedMs = 0;
  const st = KQ.state.settings;
  root.innerHTML = `<div class="play arcade">
    <div class="playtop">
      <button class="btn small ghost quit" type="button">${ic("back")} Quit</button>
      <div class="ptitle"><small>Word Rain</small><b>Level <span id="lv">${level}</span></b></div>
      <div class="stats"><div class="stat"><b id="sc">0</b><small>Score</small></div><div class="stat"><b id="cb">0</b><small>Combo</small></div><div class="stat hearts" id="hr"></div></div>
    </div>
    <div class="pbar"><i></i></div>
    <div class="field"><div class="clouds"></div><div class="ground"></div><div class="banner" id="banner"></div></div>
    <div class="hintline" id="hint">Type the first letter of any falling word.</div>
    <div class="kbwrap small ${st.keyboard?"":"hide"}"></div>
  </div>`;
  const q = s => root.querySelector(s);
  const field = q(".field"), kb = KQ.makeKeyboard(q(".kbwrap"));
  const drawHearts = () => { q("#hr").innerHTML = [0,1,2].map(i=>`<span class="hrt ${i<hearts?"on":""}">${ic("heart")}</span>`).join(""); };
  const hud = () => { q("#sc").textContent = score; q("#lv").textContent = level; q("#cb").textContent = combo; q(".pbar i").style.width = (inLevel/WORDS_PER_LEVEL*100)+"%"; drawHearts(); };
  hud();
  const banner = txt => { const b = q("#banner"); b.textContent = txt; b.classList.remove("show"); void b.offsetWidth; b.classList.add("show"); };
  banner("Level "+level);
  const dims = () => { const H = field.clientHeight, W = field.clientWidth; return {H, W, G: 40}; };

  function pickWord() {
    const [mn,mx] = lenRange(level);
    let pool = KQ.WORDS.filter(w => w.length>=mn && w.length<=mx);
    const onScreen = new Set(words.map(w=>w.text)), firsts = new Set(words.map(w=>w.text[0]));
    for (let i=0;i<20;i++) { const w = KQ.rand(pool); if (!onScreen.has(w) && !firsts.has(w[0])) return w; }
    for (let i=0;i<20;i++) { const w = KQ.rand(pool); if (!onScreen.has(w)) return w; }
    return KQ.rand(pool);
  }
  function spawn() {
    const text = pickWord(); const e = el("div","fw"); e.innerHTML = `<span class="done"></span><span class="rest">${text}</span>`;
    field.appendChild(e);
    const {W} = dims(); const ww = e.offsetWidth;
    let bx = 0, bd = -1;
    for (let i=0;i<10;i++) { const x = 8 + Math.random()*Math.max(1, W-ww-16); const near = words.filter(w=>w.y<0.3).reduce((m,w)=>Math.min(m,Math.abs(w.x-x)), 9999); if (near>bd) { bd=near; bx=x; } }
    const w = {text, x:bx, y:-0.05, speed: (1/fallSecs(level))*(0.9+Math.random()*0.2), typed:0, el:e, ww};
    words.push(w); place(w);
  }
  function place(w){ const {H,G} = dims(); const hh = w.el.offsetHeight || 40; w.el.style.transform = `translate(${w.x}px, ${w.y*(H-G-hh)}px)`; }
  function render(w){ w.el.querySelector(".done").textContent = w.text.slice(0,w.typed); w.el.querySelector(".rest").textContent = w.text.slice(w.typed); w.el.classList.toggle("locked", w===target); }
  function guide(){ const ch = target ? target.text[target.typed] : ""; kb.next(ch); q("#hint").innerHTML = target ? `Next letter: <b>${ch.toUpperCase()}</b> &middot; Backspace to unlock this word` : "Type the first letter of any falling word."; }
  function popWord(w) {
    words = words.filter(x=>x!==w); target = null;
    const r = w.el.getBoundingClientRect(); KQ.confetti(16,{x:r.left+r.width/2,y:r.top+r.height/2,power:7});
    w.el.classList.add("popped"); setTimeout(()=>w.el.remove(), 260);
    KQ.audio.pop(); popped++; inLevel++; combo++; bestCombo = Math.max(bestCombo, combo);
    score += w.text.length*10 + Math.min(combo,20)*2; KQ.state.arcade.words++;
    if (inLevel >= WORDS_PER_LEVEL) {
      level++; inLevel = 0; if (level % 3 === 1 && hearts < 3) hearts++;
      banner("Level "+level+"!"); KQ.audio.levelUp(); KQ.confetti(80,{y:innerHeight*0.3});
    }
    hud(); guide();
  }
  function land(w) {
    words = words.filter(x=>x!==w); if (target===w) target = null;
    const sp = el("div","splat"); const {H,G} = dims(); sp.style.left = (w.x+w.ww/2-24)+"px"; sp.style.bottom = (G-8)+"px"; field.appendChild(sp); setTimeout(()=>sp.remove(), 700);
    w.el.remove(); hearts--; combo = 0; KQ.audio.miss();
    field.classList.remove("hit"); void field.offsetWidth; field.classList.add("hit");
    hud(); guide(); if (hearts <= 0) end();
  }
  function frame(now) {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.1, (now-last)/1000); last = now;
    if (paused || over) return;
    playedMs += dt*1000;
    spawnT -= dt; if (spawnT <= 0 && words.length < 7) { spawn(); spawnT = spawnGap(level)*(0.85+Math.random()*0.3); }
    for (const w of words.slice()) { w.y += w.speed*dt; place(w); if (w.y >= 1) land(w); }
  }
  function end() {
    over = true; cancelAnimationFrame(raf);
    setTimeout(() => KQ.go("arcadeResults", {level, score, popped, ok, bad, bestCombo, secs: playedMs/1000, start}), 700);
  }
  async function pause() {
    if (over || paused) return; paused = true;
    const leave = await KQ.modal({title:"Paused", body:"Take a breath. Ready?", buttons:[{label:"Resume", primary:true, value:false},{label:"Quit game", value:true}]});
    paused = false; last = performance.now();
    if (leave) { over = true; cancelAnimationFrame(raf); KQ.go("home"); } else KQ.onKey = keyFn;
  }
  const keyFn = e => {
    if (over) return;
    if (e.key === "Escape") { e.preventDefault(); pause(); return; }
    if (paused || e.ctrlKey || e.altKey || e.metaKey) return;
    if (e.key === "Backspace") { e.preventDefault(); if (target) { const t = target; target = null; render(t); guide(); } return; }
    if (e.key.length !== 1) return;
    e.preventDefault();
    const k = e.key.toLowerCase();
    if (!target) {
      const c = words.filter(w => w.text[0] === k).sort((a,b)=>b.y-a.y)[0];
      if (c) { target = c; c.typed = 1; ok++; KQ.audio.click(); kb.flash(k,true); render(c); if (c.text.length===1) popWord(c); else guide(); }
      else { bad++; combo = 0; KQ.audio.error(); kb.flash(k,false); hud(); }
      return;
    }
    if (target.text[target.typed] === k) {
      ok++; target.typed++; KQ.audio.click(); kb.flash(k,true);
      if (target.typed >= target.text.length) popWord(target); else { render(target); guide(); }
    } else {
      bad++; combo = 0; KQ.audio.error(); kb.flash(k,false); target.el.classList.remove("wiggle"); void target.el.offsetWidth; target.el.classList.add("wiggle"); hud();
    }
  };
  KQ.onKey = keyFn;
  q(".quit").onclick = pause;
  KQ.cleanup = () => { over = true; cancelAnimationFrame(raf); };
  raf = requestAnimationFrame(frame);
  guide();
  KQ.arcadeDebug = { words: () => words, target: () => target, state: () => ({level, score, hearts, popped}) };
};

KQ.screens.arcadeResults = (root, r) => {
  const s = KQ.state, a = s.arcade;
  const newBest = r.level > a.best, newScore = r.score > a.bestScore;
  a.best = Math.max(a.best, r.level); a.bestScore = Math.max(a.bestScore, r.score); a.games++;
  s.stats.secs += r.secs; s.stats.bestCombo = Math.max(s.stats.bestCombo, r.bestCombo);
  let xp = Math.max(5, r.popped*3 + (r.level-1)*8); const streakNew = KQ.touchStreak(); if (streakNew) xp += 5;
  const xpRes = KQ.addXp(xp); const fresh = KQ.checkBadges(); KQ.save(); KQ.updateHeader();
  const acc = (r.ok+r.bad) ? Math.round(r.ok/(r.ok+r.bad)*1000)/10 : 100;
  const wpm = r.secs > 5 ? Math.round((r.ok/5)/(r.secs/60)) : 0;
  root.innerHTML = `<div class="results card win">
    <h1>${newBest ? "New best level!" : "Game over. Nice try!"}</h1>
    <div class="bigstars"><div class="levelbadge"><small>LEVEL</small><b>${r.level}</b></div></div>
    <div class="rgrid">
      <div class="rstat"><b>${r.score}</b><small>Score</small><em>${newScore?"New best!":"best "+a.bestScore}</em></div>
      <div class="rstat"><b>${r.popped}</b><small>Words popped</small><em>combo ${r.bestCombo}</em></div>
      <div class="rstat"><b>${acc}%</b><small>Accuracy</small><em>${wpm} WPM</em></div>
      <div class="rstat"><b>${KQ.fmtTime(r.secs)}</b><small>Time</small><em>&nbsp;</em></div>
    </div>
    <div class="xprow"><span class="xpgain">+${xp} XP</span>${streakNew?`<span class="chip fire">${ic("flame")} Daily streak: ${s.streak.count}</span>`:""}<small>Level ${xpRes.now} &middot; ${KQ.rankFor(xpRes.now).name}</small></div>
    <div class="rbtns"><button class="btn ghost" id="home" type="button">Home</button><button class="btn primary big" id="again" type="button">Play again <small>(Enter)</small></button></div></div>`;
  root.querySelector("#home").onclick = () => KQ.go("home");
  root.querySelector("#again").onclick = () => KQ.go("arcadeIntro");
  KQ.onKey = e => { if (e.key==="Enter") { e.preventDefault(); root.querySelector("#again").click(); } else if (e.key==="Escape") KQ.go("home"); };
  if (newBest) { KQ.audio.win(); KQ.confetti(120); } else KQ.audio.lose();
  KQ.announce(xpRes, fresh);
};
})();
