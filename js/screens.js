/* Key Quest - screens: home, map, lessons, results, badges, settings */
(function(){
'use strict';
const KQ = window.KQ, ic = KQ.ic, el = KQ.el;
KQ.screens = KQ.screens || {};
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
KQ.esc = esc;
const stars = (n, max=3, cls="") => Array.from({length:max}, (_,i) => `<span class="st ${i<n?"on":""} ${cls}">${ic("star")}</span>`).join("");
KQ.starsHtml = stars;

KQ.askName = () => KQ.modal({title:"Welcome to Key Quest!", cls:"namebox", body:`<p>Type your name, then press Enter.</p><input id="nameinp" class="textinp" maxlength="14" autocomplete="off" placeholder="Your name">`, buttons:[{label:"Let's go!", primary:true, value:()=>{const v=(document.getElementById("nameinp")||{}).value||""; return v.trim();}}]});

/* ---------- HOME ---------- */
KQ.screens.home = root => {
  const s = KQ.state, lvl = KQ.levelFromXp(s.xp), rank = KQ.rankFor(lvl);
  const lo = KQ.xpForLevel(lvl), hi = KQ.xpForLevel(lvl+1), pct = Math.round((s.xp-lo)/(hi-lo)*100);
  const nx = KQ.nextLesson(), nl = nx >= 0 ? KQ.LESSONS[nx] : null;
  const streak = KQ.currentStreak();
  const badges = Object.keys(s.badges).length;
  const tips = ["Keep your eyes on the screen, not on your fingers.","Sit up tall and keep your wrists relaxed.","Accuracy first. Speed comes after.","Use all ten fingers. Thumbs hit the space bar.","If you make a mistake, stay calm and press the right key.","Practice a little every day. Streaks grow fast!"];
  root.innerHTML = `
  <div class="home">
    <section class="hero card">
      <div class="herotext">
        <h1>${s.name ? "Hi, "+esc(s.name)+"!" : "Hi there!"}</h1>
        <p class="lead">${nl ? "Your next lesson is waiting." : "You finished the whole quest. You are a Keyboard Legend!"}</p>
        ${nl ? `<button class="btn primary big" id="cont" type="button">${ic("play")}<span>Continue: Lesson ${nx+1}<small>${esc(nl.title)}</small></span></button>` : `<button class="btn primary big" id="cont" type="button">${ic("trophy")}<span>Replay a lesson<small>Open the Quest Map</small></span></button>`}
      </div>
      <div class="playercard">
        <div class="lvlring" style="--p:${pct}"><div><small>LEVEL</small><b>${lvl}</b></div></div>
        <div class="pinfo">
          <div class="rank">${esc(rank.name)}</div>
          <div class="xpbar"><i style="width:${pct}%"></i></div>
          <small>${s.xp-lo} / ${hi-lo} XP to level ${lvl+1}</small>
          <div class="pstats">
            <span class="chip fire">${ic("flame")} ${streak} day${streak===1?"":"s"}</span>
            <span class="chip gold">${ic("star")} ${KQ.totalStars()}</span>
            <span class="chip purple">${ic("medal")} ${badges}/${KQ.BADGES.length}</span>
          </div>
        </div>
      </div>
    </section>
    <section class="modes">
      <button class="mode m-quest" data-go="map" type="button"><span class="mi">${ic("keyboard")}</span><b>Quest Map</b><small>${KQ.LESSONS.filter((l,i)=>KQ.passed(i)).length} of ${KQ.LESSONS.length} lessons passed</small></button>
      <button class="mode m-rain" data-go="arcadeIntro" type="button"><span class="mi">${ic("cloud")}</span><b>Word Rain</b><small>Pop falling words. Best level: ${s.arcade.best||"none yet"}</small></button>
      <button class="mode m-race" data-go="raceIntro" type="button"><span class="mi">${ic("flag")}</span><b>Ghost Race</b><small>Race a ghost car. Won: ${s.race.maxWon} of 12</small></button>
      <button class="mode m-test" data-go="testIntro" type="button"><span class="mi">${ic("clock")}</span><b>1-Minute Test</b><small>Best: ${Math.max(s.test.best.easy,s.test.best.medium,s.test.best.hard)||"-"} WPM</small></button>
      <button class="mode m-badge" data-go="badges" type="button"><span class="mi">${ic("medal")}</span><b>Badges</b><small>${badges} of ${KQ.BADGES.length} earned</small></button>
    </section>
    <div class="tip"><b>Tip:</b> ${KQ.rand(tips)}</div>
  </div>`;
  root.querySelector("#cont").onclick = () => nl ? KQ.go("lessonIntro",{i:nx}) : KQ.go("map");
  root.querySelectorAll(".mode").forEach(b => b.onclick = () => { KQ.audio.click(); KQ.go(b.dataset.go); });
  KQ.onKey = e => { if (e.key === "Enter") { e.preventDefault(); root.querySelector("#cont").click(); } };
};

/* ---------- QUEST MAP ---------- */
KQ.screens.map = root => {
  const nx = KQ.nextLesson();
  root.innerHTML = `<div class="mapscreen"><div class="pagehead"><h1>Quest Map</h1><p>Pass a lesson to unlock the next one. Pass = <b>90% accuracy</b> and the WPM goal.</p></div><div class="worlds"></div></div>`;
  const host = root.querySelector(".worlds");
  KQ.WORLDS.forEach(w => {
    const ls = KQ.LESSONS.filter(l => l.world === w.id);
    const done = ls.filter(l => KQ.passed(l.idx)).length;
    const card = el("section","world card"); card.style.setProperty("--wc", w.color);
    card.innerHTML = `<header><span class="wnum">${w.id}</span><div><h2>${w.name}</h2><small>${w.tip}</small></div><span class="wprog">${done}/${ls.length}</span></header><div class="nodes"></div>`;
    const nodes = card.querySelector(".nodes");
    ls.forEach(l => {
      const open = KQ.unlocked(l.idx), r = KQ.state.lessons[l.id], p = KQ.passed(l.idx);
      const b = el("button","node "+(p?"done ":"")+(open?"open ":"locked ")+(l.idx===nx?"current":"")+(l.boss?" boss":""));
      b.type = "button"; b.disabled = !open;
      b.innerHTML = `<span class="ncirc">${open ? (l.boss?ic("trophy"):l.idx+1) : ic("lock")}</span><span class="ntitle">${esc(l.title)}</span><span class="nstars">${stars(r?r.stars:0)}</span>`;
      b.title = open ? l.title : "Pass the lesson before this one to unlock it.";
      b.onclick = () => { KQ.audio.click(); KQ.go("lessonIntro",{i:l.idx}); };
      nodes.appendChild(b);
    });
    host.appendChild(card);
  });
  const cur = root.querySelector(".node.current"); if (cur) setTimeout(()=>cur.scrollIntoView({block:"center", behavior:"smooth"}), 100);
  KQ.onKey = e => { if (e.key==="Escape") KQ.go("home"); else if (e.key==="Enter" && nx>=0) KQ.go("lessonIntro",{i:nx}); };
};

/* ---------- LESSON INTRO ---------- */
KQ.screens.lessonIntro = (root, {i}) => {
  const les = KQ.LESSONS[i], w = KQ.WORLDS[les.world-1], r = KQ.state.lessons[les.id];
  const focus = les.focus || "";
  const keysHtml = focus ? `<div class="newkeys"><small>${les.type==="letters"?"New keys":"Practice keys"}</small>${[...focus].map(c=>{const inf=KQ.charInfo(c); return `<span class="keycap" style="--kc:${inf?KQ.FINGERS[inf.finger].color:'#ccc'}">${c.toUpperCase()}</span>`;}).join("")}</div>` : "";
  root.innerHTML = `
  <div class="intro card" style="--wc:${w.color}">
    <div class="ihead"><span class="wtag">${w.name} &middot; Lesson ${les.numInWorld} of ${les.worldCount}</span><h1>${esc(les.title)}</h1><p class="lead">${esc(les.blurb)}</p></div>
    <div class="igrid">
      <div class="goalbox">
        <h3>How to pass</h3>
        <ul class="steps">
          <li>Type the letters you see.</li>
          <li>Wrong key? The cursor <b>waits</b>. Press the right key.</li>
          <li>Get <b>${les.minAcc}%</b> accuracy and <b>${les.goal} WPM</b>.</li>
        </ul>
        ${keysHtml}
        ${r ? `<div class="best">Your best: ${stars(r.stars)} <span>${r.bestWpm} WPM, ${r.bestAcc}%</span></div>` : ""}
      </div>
      <div class="handbox"><h3>Home row fingers</h3><div class="introhands"></div><small>Rest your fingers here. Use the bumps on F and J to find them.</small></div>
    </div>
    <div class="ibtns"><button class="btn ghost" id="back" type="button">${ic("back")} Map</button><button class="btn primary big" id="start" type="button">Start <small>(press Enter)</small></button></div>
  </div>`;
  const h = KQ.makeHands(root.querySelector(".introhands")); h.labelHome();
  if (focus) { const fs = [...new Set([...focus].map(c => (KQ.charInfo(c)||{}).finger).filter(Boolean))]; h.set(fs); }
  root.querySelector("#back").onclick = () => KQ.go("map");
  const go = () => KQ.go("lessonPlay",{i});
  root.querySelector("#start").onclick = go;
  KQ.onKey = e => { if (e.key === "Enter") { e.preventDefault(); go(); } else if (e.key === "Escape") KQ.go("map"); };
  setTimeout(()=>root.querySelector("#start").focus(), 30);
};

/* ---------- shared typing runner ---------- */
KQ.runTyping = (root, o) => {
  // o: {text, title, sub, stats, onFinish(T, extra), cls, extraTop, onTick(T,R), onFirstKey(T,R), onPause, lines}
  const R = KQ.buildPlay(root, o);
  const missed = {};
  let timer = null;
  const tick = () => { R.stat("wpm", Math.round(T.wpm(true))); R.stat("acc", T.acc()+"%"); R.stat("time", KQ.fmtTime(T.elapsed())); R.stat("combo", T.combo); if (o.onTick) o.onTick(T, R); };
  const T = KQ.Typer(R.typerHost, o.text, {
    lines: o.lines || 4,
    onStart(){ timer = setInterval(tick, 200); if (o.onFirstKey) o.onFirstKey(T, R); },
    onCorrect(ch){
      KQ.audio.click(); R.kb.flash(ch, true); R.progress(T.progress()); R.guide(T.cur() || "");
      if (T.combo > 0 && T.combo % 25 === 0) { KQ.audio.combo(); const p = el("div","combo-pop", `${T.combo} in a row!`); R.root.querySelector(".textcard").appendChild(p); setTimeout(()=>p.remove(), 1100); }
      if (o.onKeyOk) o.onKeyOk(T, R);
    },
    onWrong(k, want){
      KQ.audio.error(); R.kb.flash(k, false); missed[want] = (missed[want]||0)+1;
      const c = R.root.querySelector(".textcard"); c.classList.remove("shake"); void c.offsetWidth; c.classList.add("shake");
    },
    onFinish(){ clearInterval(timer); tick(); if (o.onFinish) o.onFinish(T, {missed}); }
  });
  T.missed = missed;
  R.guide(T.cur()); R.progress(0);
  const stop = () => clearInterval(timer);
  KQ.cleanup = stop;
  KQ.onKey = e => {
    if (e.key === "Escape") { e.preventDefault(); (o.onQuit || (()=>KQ.go("home")))(); return; }
    const res = T.handle(e);
    if (res === "ok" || res === "bad") { /* handled in callbacks */ }
  };
  R.quit.onclick = () => (o.onQuit || (()=>KQ.go("home")))();
  return {R, T, stop, tick};
};

/* ---------- LESSON PLAY ---------- */
KQ.screens.lessonPlay = (root, {i}) => {
  const les = KQ.LESSONS[i], w = KQ.WORLDS[les.world-1];
  const text = KQ.makeLessonText(les);
  const run = KQ.runTyping(root, {
    text, title: les.title, sub: `Lesson ${i+1} &middot; goal ${les.goal} WPM`, stats:["wpm","acc","time","combo"], cls:"lessonplay",
    onQuit: async () => { const leave = await KQ.modal({title:"Leave this lesson?", body:"Your progress in this try will be lost.", buttons:[{label:"Keep typing", primary:true, value:false},{label:"Leave", value:true}]}); if (leave) KQ.go("map"); else KQ.onKey = keyFn; },
    onFinish: (T, x) => { KQ.go("lessonResults", {i, res:{wpm:T.wpm(false), acc:T.acc(), secs:T.elapsed(), errors:T.errors, combo:T.bestCombo, len:text.length, missed:x.missed}}); }
  });
  const keyFn = KQ.onKey;
  run.R.root.querySelector(".play").style.setProperty("--wc", w.color);
  run.R.kb.allow(text);
  // keep showing which keys will be used
};

/* ---------- LESSON RESULTS ---------- */
KQ.screens.lessonResults = (root, {i, res}) => {
  const les = KQ.LESSONS[i], s = KQ.state;
  const wpm = Math.round(res.wpm), acc = res.acc;
  const passed = acc >= les.minAcc && wpm >= les.goal;
  let nstars = 0;
  if (passed) { nstars = 1; if (acc >= 95 && wpm >= les.goal*1.25) nstars = 2; if (acc >= 98 && wpm >= les.goal*1.5) nstars = 3; }
  const prev = s.lessons[les.id] || {stars:0, bestWpm:0, bestAcc:0, plays:0};
  const firstPass = passed && prev.stars === 0;
  let xp = passed ? 20 + nstars*10 + (firstPass?15:0) + Math.floor(res.len/25) : 5 + Math.floor(res.len/50);
  const streakNew = KQ.touchStreak(); if (streakNew) xp += 5;
  s.lessons[les.id] = {stars:Math.max(prev.stars, nstars), bestWpm:Math.max(prev.bestWpm, wpm), bestAcc:Math.max(prev.bestAcc, acc), plays:prev.plays+1};
  s.stats.secs += res.secs; s.stats.bestCombo = Math.max(s.stats.bestCombo, res.combo);
  if (acc >= 90) s.stats.bestWpm = Math.max(s.stats.bestWpm, wpm);
  if (passed && acc === 100) s.stats.perfect++;
  if (passed) s.stats.lessonsDone++;
  const xpRes = KQ.addXp(xp); const fresh = KQ.checkBadges(); KQ.save(); KQ.updateHeader();
  const nextI = i+1 < KQ.LESSONS.length ? i+1 : -1;
  const missedKeys = Object.entries(res.missed||{}).sort((a,b)=>b[1]-a[1]).slice(0,4);
  const lo = KQ.xpForLevel(xpRes.now), hi = KQ.xpForLevel(xpRes.now+1);
  const msg = passed ? (nstars===3 ? "PERFECT! Amazing typing!" : nstars===2 ? "Great job!" : "You passed!") : (acc < les.minAcc && wpm < les.goal ? "Almost there. Slow down and be accurate, then go faster." : acc < les.minAcc ? "So close! Aim for fewer mistakes." : "So close! Try to type a little faster.");
  root.innerHTML = `
  <div class="results card ${passed?"win":"try"}">
    <h1>${msg}</h1>
    <div class="bigstars">${stars(nstars,3,"big")}</div>
    <div class="rgrid">
      <div class="rstat"><b>${wpm}</b><small>WPM</small><em class="${wpm>=les.goal?"good":"bad"}">goal ${les.goal}</em></div>
      <div class="rstat"><b>${acc}%</b><small>Accuracy</small><em class="${acc>=les.minAcc?"good":"bad"}">goal ${les.minAcc}%</em></div>
      <div class="rstat"><b>${KQ.fmtTime(res.secs)}</b><small>Time</small><em>${res.errors} mistake${res.errors===1?"":"s"}</em></div>
      <div class="rstat"><b>${res.combo}</b><small>Best combo</small><em>keys in a row</em></div>
    </div>
    ${missedKeys.length ? `<p class="missed">Keys to practice: ${missedKeys.map(([k])=>`<span class="keycap small" style="--kc:${(KQ.charInfo(k)?KQ.FINGERS[KQ.charInfo(k).finger].color:"#ccc")}">${k===" "?"Space":esc(k)}</span>`).join("")}</p>` : `<p class="missed">No mistakes. Wow!</p>`}
    <div class="xprow"><span class="xpgain">+${xp} XP</span>${streakNew?`<span class="chip fire">${ic("flame")} Daily streak: ${s.streak.count}</span>`:""}<div class="xpbar"><i style="width:${Math.round((s.xp-lo)/(hi-lo)*100)}%"></i></div><small>Level ${xpRes.now} &middot; ${KQ.rankFor(xpRes.now).name}</small></div>
    ${passed && nextI>=0 && firstPass ? `<p class="unlock">${ic("lock")} Unlocked: <b>Lesson ${nextI+1}: ${esc(KQ.LESSONS[nextI].title)}</b></p>` : ""}
    <div class="rbtns">
      <button class="btn ghost" id="map" type="button">Quest Map</button>
      <button class="btn ${passed?"ghost":"primary"}" id="again" type="button">Try again</button>
      ${passed && nextI>=0 ? `<button class="btn primary big" id="next" type="button">Next lesson <small>(Enter)</small></button>` : ""}
    </div>
  </div>`;
  root.querySelector("#map").onclick = () => KQ.go("map");
  root.querySelector("#again").onclick = () => KQ.go("lessonPlay",{i});
  const nb = root.querySelector("#next"); if (nb) nb.onclick = () => KQ.go("lessonIntro",{i:nextI});
  KQ.onKey = e => { if (e.key==="Enter") { e.preventDefault(); (nb||root.querySelector("#again")).click(); } else if (e.key==="Escape") KQ.go("map"); };
  // star reveal
  const sts = root.querySelectorAll(".bigstars .st");
  root.querySelector(".results").classList.toggle("shown", true);
  sts.forEach((x, k) => { if (k < nstars) setTimeout(() => { x.classList.add("pop"); KQ.audio.star(k); KQ.confetti(18, {x: x.getBoundingClientRect().left+30, y: x.getBoundingClientRect().top+30, power:6}); }, 400 + k*450); });
  if (passed) { setTimeout(()=>{ KQ.audio.win(); KQ.confetti(60+nstars*40); }, 300); } else KQ.audio.lose();
  KQ.announce(xpRes, fresh);
  const prevKey = KQ.onKey;
};

/* ---------- BADGES ---------- */
KQ.screens.badges = root => {
  const s = KQ.state, n = Object.keys(s.badges).length;
  root.innerHTML = `<div class="badgescreen"><div class="pagehead"><h1>Badges</h1><p>You earned <b>${n}</b> of ${KQ.BADGES.length}. Keep playing to earn them all!</p></div>
   <div class="bgrid">${KQ.BADGES.map(b => { const got = !!s.badges[b.id]; return `<div class="badge ${got?"got":"locked"}"><div class="bic">${got?ic(b.icon):ic("lock")}</div><b>${got?b.name:"???"}</b><small>${b.desc}</small></div>`; }).join("")}</div>
   <div class="center"><button class="btn primary" id="home" type="button">${ic("home")} Home</button></div></div>`;
  root.querySelector("#home").onclick = () => KQ.go("home");
  KQ.onKey = e => { if (e.key==="Escape"||e.key==="Enter") KQ.go("home"); };
};

/* ---------- SETTINGS ---------- */
KQ.screens.settings = root => {
  const st = KQ.state.settings;
  const draw = () => {
    root.innerHTML = `<div class="settings card"><h1>Settings</h1>
     <label class="row"><span>Your name</span><input id="nm" class="textinp" maxlength="14" value="${esc(KQ.state.name)}" autocomplete="off"></label>
     <div class="row"><span>Sound</span><button class="btn ${st.muted?"ghost":"primary"}" id="snd" type="button">${st.muted?"Sound is OFF":"Sound is ON"}</button></div>
     <div class="row"><span>On-screen keyboard</span><button class="btn ${st.keyboard?"primary":"ghost"}" id="kb" type="button">${st.keyboard?"Showing":"Hidden"}</button></div>
     <div class="row"><span>Hand guide</span><button class="btn ${st.hands?"primary":"ghost"}" id="hd" type="button">${st.hands?"Showing":"Hidden"}</button></div>
     <div class="row"><span>Text size</span><div class="seg">${["normal","large","huge"].map(z=>`<button class="btn ${st.size===z?"primary":"ghost"}" data-size="${z}" type="button">${z[0].toUpperCase()+z.slice(1)}</button>`).join("")}</div></div>
     <div class="row danger-row"><span>Erase all progress<small>This deletes your level, stars and badges.</small></span><button class="btn danger" id="reset" type="button">Reset...</button></div>
     <div class="center"><button class="btn primary" id="done" type="button">Done</button></div></div>`;
    root.querySelector("#nm").oninput = e => { KQ.state.name = e.target.value.slice(0,14); KQ.save(); };
    root.querySelector("#snd").onclick = () => { KQ.audio.toggleMute(); KQ.updateHeader(); draw(); };
    root.querySelector("#kb").onclick = () => { st.keyboard = !st.keyboard; KQ.save(); draw(); };
    root.querySelector("#hd").onclick = () => { st.hands = !st.hands; KQ.save(); draw(); };
    root.querySelectorAll("[data-size]").forEach(b => b.onclick = () => { st.size = b.dataset.size; KQ.save(); KQ.applySettings(); draw(); });
    root.querySelector("#done").onclick = () => KQ.go("home");
    root.querySelector("#reset").onclick = async () => {
      const a = await KQ.modal({title:"Erase everything?", body:"This will delete your level, stars, badges and streak. You cannot undo this.", buttons:[{label:"No, keep my progress", primary:true, value:false},{label:"Yes, erase it", value:true, danger:true}]});
      if (a) { KQ.resetAll(); KQ.applySettings(); KQ.updateHeader(); KQ.toast("<div><b>Progress erased.</b><br>You can start fresh.</div>"); KQ.go("home"); } else KQ.onKey = keyFn;
    };
  };
  draw();
  const keyFn = KQ.onKey = e => { if (e.key==="Escape") KQ.go("home"); };
};
})();
