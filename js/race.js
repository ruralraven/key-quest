/* Key Quest - Ghost Race + 1-Minute Test */
(function(){
'use strict';
const KQ = window.KQ, ic = KQ.ic, el = KQ.el;
const MAXRACE = 12;
const ghostWpm = L => 8 + 3*(L-1);

KQ.screens.raceIntro = root => {
  const won = KQ.state.race.maxWon, maxOpen = Math.min(MAXRACE, won+1);
  let lvl = maxOpen;
  root.innerHTML = `<div class="intro card race-intro">
    <div class="ihead"><span class="wtag">Game mode</span><h1>Ghost Race</h1><p class="lead">Race a ghost car. Your car moves when you type the right letters.</p></div>
    <div class="igrid">
      <div class="goalbox"><h3>How to play</h3><ul class="steps">
        <li>Wait for <b>3, 2, 1, GO!</b></li>
        <li>Type the sentence. Each correct key drives your car forward.</li>
        <li>Wrong key? You stay put. Press the right key.</li>
        <li>Cross the finish line before the ghost to <b>win</b> and unlock the next level.</li></ul>
        <div class="best">Levels won: <b>${won}</b> of ${MAXRACE}</div></div>
      <div class="handbox"><h3>Pick a level</h3><div class="lvlpick"></div><div class="ghostinfo"></div></div>
    </div>
    <div class="ibtns"><button class="btn ghost" id="back" type="button">${ic("back")} Home</button><button class="btn primary big" id="start" type="button">Race! <small>(press Enter)</small></button></div></div>`;
  const pick = root.querySelector(".lvlpick"), info = root.querySelector(".ghostinfo");
  const draw = () => {
    pick.innerHTML = "";
    for (let l=1; l<=MAXRACE; l++) { const open = l <= maxOpen; const b = el("button","btn lvlbtn "+(l===lvl?"primary":"ghost"), open ? l : ic("lock")); b.type="button"; b.disabled = !open; b.onclick=()=>{lvl=l; KQ.audio.click(); draw();}; pick.appendChild(b); }
    info.innerHTML = `<div class="ghostrow">${ic("ghost")} Ghost speed: <b>${ghostWpm(lvl)} WPM</b></div>${KQ.state.race.levels[lvl]?`<div class="ghostrow">Your best here: <b>${KQ.state.race.levels[lvl].bestWpm} WPM</b></div>`:""}`;
  };
  draw();
  const go = () => KQ.go("racePlay",{lvl});
  root.querySelector("#start").onclick = go; root.querySelector("#back").onclick = () => KQ.go("home");
  KQ.onKey = e => { if (e.key==="Enter") { e.preventDefault(); go(); } else if (e.key==="Escape") KQ.go("home"); else if (e.key==="ArrowLeft"&&lvl>1){lvl--;draw();} else if (e.key==="ArrowRight"&&lvl<maxOpen){lvl++;draw();} };
  setTimeout(()=>root.querySelector("#start").focus(), 30);
};

KQ.screens.racePlay = (root, {lvl}) => {
  const text = KQ.makeRaceText(lvl), gw = ghostWpm(lvl), gcps = gw*5/60;
  let armed = false, goT = 0, ghostFin = null, iv = 0, cdT = 0, finished = false, n = 3;
  const track = `<div class="track">
     <div class="lane you"><span class="lname">You</span><div class="road"><div class="finish"></div><div class="carwrap" id="me">${KQ.carSvg("#ff4d6d")}</div></div></div>
     <div class="lane gh"><span class="lname">Ghost</span><div class="road"><div class="finish"></div><div class="carwrap" id="gh">${KQ.carSvg("#8fd3ff", true)}</div></div></div>
     <div class="countdown" id="cd"></div></div>`;
  const setCar = (id, p) => {
    const e = root.querySelector("#"+id); if (!e) return;
    const w = e.parentElement.clientWidth - e.offsetWidth - 56;
    e.style.transform = `translateX(${Math.min(1,Math.max(0,p)) * Math.max(0,w)}px)`;
  };
  let run;
  const onResize = () => { if (run) setCar("me", run.T.progress()); };
  const stopAll = () => { clearInterval(iv); clearTimeout(cdT); window.removeEventListener("resize", onResize); };
  run = KQ.runTyping(root, {
    text, title:"Ghost Race: level "+lvl, sub:"Ghost speed "+gw+" WPM", stats:["wpm","acc","time"], extraTop:track, lines:2, cls:"race",
    onKeyOk: T => setCar("me", T.progress()),
    onFinish: T => {
      finished = true; stopAll();
      const myT = (performance.now() - goT)/1000;
      const gT = ghostFin != null ? ghostFin : text.length/gcps;
      setCar("me", 1);
      KQ.go("raceResults", {lvl, win: myT <= gT, myT, gT, wpm:T.wpm(false), acc:T.acc(), len:text.length, combo:T.bestCombo});
    },
    onQuit: async () => {
      const leave = await KQ.modal({title:"Leave the race?", body:"The ghost will win.", buttons:[{label:"Keep racing", primary:true, value:false},{label:"Leave", value:true}]});
      if (leave) { stopAll(); KQ.go("home"); } else KQ.onKey = gated;
    }
  });
  const inner = KQ.onKey;
  const gated = e => { if (armed || e.key === "Escape") inner(e); else if (e.key.length === 1) e.preventDefault(); };
  KQ.onKey = gated;
  const prev = KQ.cleanup; KQ.cleanup = () => { prev && prev(); stopAll(); };
  window.addEventListener("resize", onResize);
  const cd = root.querySelector("#cd");
  const pulse = t => { cd.textContent = t; cd.classList.remove("pulse"); void cd.offsetWidth; cd.classList.add("pulse"); };
  const step = () => {
    if (n > 0) { pulse(n); KQ.audio.beep(); n--; cdT = setTimeout(step, 800); return; }
    pulse("GO!"); KQ.audio.go(); armed = true; goT = performance.now(); setTimeout(() => cd.classList.add("hide"), 700);
    iv = setInterval(() => {
      const t = (performance.now()-goT)/1000;
      const p = gcps*(t + 1.2*Math.sin(0.6*t)) / text.length;
      setCar("gh", p);
      if (ghostFin == null && p >= 1) { ghostFin = t; if (!finished) KQ.toast("<div><b>The ghost finished!</b><br>Keep going to finish your race.</div>"); }
    }, 40);
  };
  setTimeout(() => { setCar("me",0); setCar("gh",0); }, 30);
  cdT = setTimeout(step, 600);
  KQ.raceDebug = { text: () => text };
};

KQ.screens.raceResults = (root, r) => {
  const s = KQ.state, lv = s.race.levels[r.lvl] || {bestWpm:0, bestTime:0, wins:0};
  const wpm = Math.round(r.wpm);
  const firstWin = r.win && s.race.maxWon < r.lvl;
  if (r.win) { s.race.maxWon = Math.max(s.race.maxWon, r.lvl); lv.wins++; }
  lv.bestWpm = Math.max(lv.bestWpm, wpm); if (r.win && (!lv.bestTime || r.myT < lv.bestTime)) lv.bestTime = Math.round(r.myT*10)/10;
  s.race.levels[r.lvl] = lv;
  s.stats.secs += r.myT; s.stats.bestCombo = Math.max(s.stats.bestCombo, r.combo);
  if (r.acc >= 90) s.stats.bestWpm = Math.max(s.stats.bestWpm, wpm);
  let xp = r.win ? 30 + r.lvl*6 : 10; const streakNew = KQ.touchStreak(); if (streakNew) xp += 5;
  const xpRes = KQ.addXp(xp); const fresh = KQ.checkBadges(); KQ.save(); KQ.updateHeader();
  const diff = Math.abs(r.gT - r.myT).toFixed(1);
  const canNext = r.win && r.lvl < MAXRACE;
  root.innerHTML = `<div class="results card ${r.win?"win":"try"}">
    <h1>${r.win ? "You beat the ghost!" : "The ghost won this time."}</h1>
    <div class="bigstars"><div class="finalcars">${KQ.carSvg("#ff4d6d")}${KQ.carSvg("#8fd3ff", true)}</div></div>
    <p class="lead">${r.win ? `You finished ${diff} seconds ahead.` : `The ghost finished ${diff} seconds ahead. You can do it!`}</p>
    <div class="rgrid">
      <div class="rstat"><b>${KQ.fmtTime(r.myT)}</b><small>Your time</small><em>ghost ${KQ.fmtTime(r.gT)}</em></div>
      <div class="rstat"><b>${wpm}</b><small>WPM</small><em>ghost ${ghostWpm(r.lvl)}</em></div>
      <div class="rstat"><b>${r.acc}%</b><small>Accuracy</small><em>&nbsp;</em></div>
      <div class="rstat"><b>${r.combo}</b><small>Best combo</small><em>keys in a row</em></div>
    </div>
    <div class="xprow"><span class="xpgain">+${xp} XP</span>${streakNew?`<span class="chip fire">${ic("flame")} Daily streak: ${s.streak.count}</span>`:""}<small>Level ${xpRes.now} &middot; ${KQ.rankFor(xpRes.now).name}</small></div>
    ${firstWin && r.lvl<MAXRACE ? `<p class="unlock">${ic("lock")} Unlocked: <b>Race level ${r.lvl+1}</b></p>`:""}
    <div class="rbtns"><button class="btn ghost" id="home" type="button">Home</button><button class="btn ${canNext?"ghost":"primary"}" id="again" type="button">Race again</button>${canNext?`<button class="btn primary big" id="next" type="button">Next level <small>(Enter)</small></button>`:""}</div></div>`;
  root.querySelector("#home").onclick = () => KQ.go("home");
  root.querySelector("#again").onclick = () => KQ.go("racePlay",{lvl:r.lvl});
  const nb = root.querySelector("#next"); if (nb) nb.onclick = () => KQ.go("racePlay",{lvl:r.lvl+1});
  KQ.onKey = e => { if (e.key==="Enter") { e.preventDefault(); (nb||root.querySelector("#again")).click(); } else if (e.key==="Escape") KQ.go("home"); };
  if (r.win) { KQ.audio.win(); KQ.confetti(140); } else KQ.audio.lose();
  KQ.announce(xpRes, fresh);
};

/* ---------- 1-minute test ---------- */
const TIERS = [{id:"easy", name:"Easy", desc:"Short lowercase words", lvl:1},{id:"medium", name:"Medium", desc:"Sentences with capitals and punctuation", lvl:3},{id:"hard", name:"Hard", desc:"Facts, numbers, quotes and symbols", lvl:6}];
const ANIMALS = [[0,"Sleepy Snail"],[10,"Busy Bunny"],[20,"Cheetah"],[30,"Falcon"],[40,"Rocket"],[60,"Lightning"]];
const animalFor = w => { let a = ANIMALS[0]; for (const x of ANIMALS) if (w >= x[0]) a = x; return a[1]; };

KQ.screens.testIntro = root => {
  const lvl = KQ.levelFromXp(KQ.state.xp), best = KQ.state.test.best;
  let tier = "easy";
  root.innerHTML = `<div class="intro card test-intro">
    <div class="ihead"><span class="wtag">Game mode</span><h1>1-Minute Test</h1><p class="lead">Type as much as you can in 60 seconds. The timer starts when you press your first key.</p></div>
    <div class="igrid">
      <div class="goalbox"><h3>How it works</h3><ul class="steps"><li>Keep typing until the time runs out.</li><li>Wrong key? The cursor waits. Press the right key.</li><li>Your WPM counts only correct letters.</li><li>Harder tests unlock as your player level grows.</li></ul></div>
      <div class="handbox"><h3>Pick a test</h3><div class="tierpick"></div></div>
    </div>
    <div class="ibtns"><button class="btn ghost" id="back" type="button">${ic("back")} Home</button><button class="btn primary big" id="start" type="button">Start test <small>(press Enter)</small></button></div></div>`;
  const pick = root.querySelector(".tierpick");
  const draw = () => {
    pick.innerHTML = "";
    TIERS.forEach(t => { const open = lvl >= t.lvl; const b = el("button","tier "+(tier===t.id?"sel ":"")+(open?"":"locked"), `<b>${t.name}</b><small>${open?t.desc:"Unlocks at player level "+t.lvl}</small><em>Best: ${best[t.id]||"-"} WPM</em>`); b.type="button"; b.disabled=!open; b.onclick=()=>{tier=t.id;KQ.audio.click();draw();}; pick.appendChild(b); });
  };
  draw();
  const go = () => KQ.go("testPlay",{tier});
  root.querySelector("#start").onclick = go; root.querySelector("#back").onclick = () => KQ.go("home");
  KQ.onKey = e => { if (e.key==="Enter") { e.preventDefault(); go(); } else if (e.key==="Escape") KQ.go("home"); };
  setTimeout(()=>root.querySelector("#start").focus(), 30);
};

KQ.screens.testPlay = (root, {tier}) => {
  const DUR = 60; const text = KQ.makeTestText(tier);
  let finished = false;
  const run = KQ.runTyping(root, {
    text, title:"1-Minute Test", sub:TIERS.find(t=>t.id===tier).name, stats:["wpm","acc","left"], lines:3, cls:"testplay",
    onTick: (T, R) => {
      const left = Math.max(0, DUR - T.elapsed()); R.stat("left", Math.ceil(left)); R.progress(1 - left/DUR);
      if (left <= 0 && !finished) finish(T);
    },
    onKeyOk: (T, R) => { R.progress(T.elapsed()/DUR); },
    onFinish: T => finish(T),
    onQuit: async () => { const leave = await KQ.modal({title:"Leave the test?", body:"This try will not count.", buttons:[{label:"Keep typing", primary:true, value:false},{label:"Leave", value:true}]}); if (leave) KQ.go("home"); else KQ.onKey = keyFn; }
  });
  const keyFn = KQ.onKey;
  function finish(T) {
    if (finished) return; finished = true; run.stop();
    const elapsed = Math.min(T.elapsed(), DUR); T.end = T.start + elapsed*1000; T.done = true;
    const wpm = T.correct/5/(Math.max(elapsed, 1)/60);
    KQ.go("testResults", {tier, wpm, acc:T.acc(), chars:T.correct, errors:T.errors, combo:T.bestCombo, secs:elapsed, early: T.pos >= text.length});
  }
};

KQ.screens.testResults = (root, r) => {
  const s = KQ.state, wpm = Math.round(r.wpm*10)/10, w = Math.round(wpm);
  const prevBest = s.test.best[r.tier]; const newBest = w > prevBest && r.acc >= 80;
  if (newBest) s.test.best[r.tier] = w;
  s.test.count++; s.stats.secs += r.secs; s.stats.bestCombo = Math.max(s.stats.bestCombo, r.combo);
  if (r.acc >= 90) s.stats.bestWpm = Math.max(s.stats.bestWpm, w);
  let xp = Math.round(w*2 + 10) * (r.acc >= 85 ? 1 : 0.5); const streakNew = KQ.touchStreak(); if (streakNew) xp += 5;
  const xpRes = KQ.addXp(xp); const fresh = KQ.checkBadges(); KQ.save(); KQ.updateHeader();
  root.innerHTML = `<div class="results card win">
    <h1>${newBest ? "New personal best!" : "Time's up! Great effort."}</h1>
    <div class="bigstars"><div class="levelbadge animal"><small>YOU TYPE LIKE A</small><b>${animalFor(w)}</b></div></div>
    <div class="rgrid">
      <div class="rstat"><b>${w}</b><small>WPM</small><em>best ${s.test.best[r.tier]||"-"}</em></div>
      <div class="rstat"><b>${r.acc}%</b><small>Accuracy</small><em>${r.errors} mistake${r.errors===1?"":"s"}</em></div>
      <div class="rstat"><b>${r.chars}</b><small>Correct letters</small><em>&nbsp;</em></div>
      <div class="rstat"><b>${r.combo}</b><small>Best combo</small><em>keys in a row</em></div>
    </div>
    ${r.acc < 85 ? `<p class="missed">Tip: slow down a little. Fewer mistakes means more points.</p>`:""}
    <div class="xprow"><span class="xpgain">+${Math.round(xp)} XP</span>${streakNew?`<span class="chip fire">${ic("flame")} Daily streak: ${s.streak.count}</span>`:""}<small>Level ${xpRes.now} &middot; ${KQ.rankFor(xpRes.now).name}</small></div>
    <div class="rbtns"><button class="btn ghost" id="home" type="button">Home</button><button class="btn primary big" id="again" type="button">Try again <small>(Enter)</small></button></div></div>`;
  root.querySelector("#home").onclick = () => KQ.go("home");
  root.querySelector("#again").onclick = () => KQ.go("testPlay",{tier:r.tier});
  KQ.onKey = e => { if (e.key==="Enter") { e.preventDefault(); root.querySelector("#again").click(); } else if (e.key==="Escape") KQ.go("home"); };
  if (newBest) { KQ.audio.win(); KQ.confetti(140); } else KQ.audio.star(1);
  KQ.announce(xpRes, fresh);
};
})();
