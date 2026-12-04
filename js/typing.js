/* Key Quest - typing engine + shared play layout */
(function(){
'use strict';
const KQ = window.KQ;

KQ.Typer = function(host, text, o) {
  o = o || {};
  const lines = o.lines || 4;
  host.innerHTML = `<div class="tw"><div class="tt"></div></div>`;
  const tw = host.querySelector(".tw"), tt = host.querySelector(".tt");
  const spans = [];
  text.split(" ").forEach((w, wi, arr) => {
    const ws = KQ.el("span","w");
    [...w].forEach(ch => { const s = KQ.el("span","c"); s.textContent = ch; ws.appendChild(s); spans.push(s); });
    tt.appendChild(ws);
    if (wi < arr.length-1) { const s = KQ.el("span","c sp"); s.textContent = " "; tt.appendChild(s); spans.push(s); }
  });
  const T = {
    text, pos:0, errors:0, correct:0, combo:0, bestCombo:0, start:null, end:null, done:false,
    flags: new Array(text.length).fill(false), host, tw, tt, spans, lineH: 0,
    cur(){ return text[T.pos]; },
    elapsed(){ if (!T.start) return 0; return ((T.end || performance.now()) - T.start)/1000; },
    wpm(live){ const s = T.elapsed(); if (!s) return 0; return Math.round(((T.correct/5) / (Math.max(s, live ? 3 : 1)/60))*10)/10; },
    acc(){ const t = T.correct + T.errors; return t ? Math.round((T.correct/t)*1000)/10 : 100; },
    progress(){ return T.pos / text.length; },
    paint(){
      spans.forEach((s,i) => { s.classList.toggle("ok", i < T.pos && !T.flags[i]); s.classList.toggle("fixed", i < T.pos && T.flags[i]); s.classList.toggle("cur", i === T.pos); });
      T.scroll();
    },
    scroll(){
      const s = spans[Math.min(T.pos, spans.length-1)]; if (!s) return;
      if (!T.lineH) { const cs = getComputedStyle(tt); T.lineH = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize)*1.8; tw.style.height = Math.min(T.lineH*lines, Math.ceil(tt.scrollHeight/T.lineH)*T.lineH)+"px"; }
      const top = s.offsetTop; const y = Math.max(0, top - T.lineH);
      tt.style.transform = `translateY(${-y}px)`;
    },
    handle(e){
      if (T.done) return "ignore";
      if (e.ctrlKey || e.altKey || e.metaKey) return "ignore";
      const k = e.key; if (k.length !== 1) return "ignore";
      e.preventDefault();
      if (!T.start) { T.start = performance.now(); if (o.onStart) o.onStart(); }
      const want = text[T.pos];
      if (k === want) {
        T.correct++; T.pos++; T.combo++; if (T.combo > T.bestCombo) T.bestCombo = T.combo;
        KQ.state.stats.keys++;
        if (T.pos >= text.length) { T.done = true; T.end = performance.now(); T.paint(); if (o.onCorrect) o.onCorrect(k, want); if (o.onFinish) o.onFinish(T); return "done"; }
        T.paint(); if (o.onCorrect) o.onCorrect(k, want); return "ok";
      }
      T.errors++; T.combo = 0; T.flags[T.pos] = true;
      const s = spans[T.pos]; s.classList.remove("bad"); void s.offsetWidth; s.classList.add("bad");
      setTimeout(() => s.classList.remove("bad"), 350);
      if (o.onWrong) o.onWrong(k, want); return "bad";
    }
  };
  T.paint();
  return T;
};

/* shared layout for typing screens */
KQ.buildPlay = (root, o) => {
  const st = KQ.state.settings;
  root.innerHTML = `
  <div class="play ${o.cls||""}">
    <div class="playtop">
      <button class="btn small ghost quit" type="button">${KQ.ic("back")} Quit</button>
      <div class="ptitle"><small>${o.sub||""}</small><b>${o.title||""}</b></div>
      <div class="stats">
        ${(o.stats||["wpm","acc","time"]).map(s=>`<div class="stat s-${s}"><b data-v="${s}">0</b><small>${({wpm:"WPM",acc:"Accuracy",time:"Time",combo:"Combo",goal:"Goal",left:"Time left"})[s]}</small></div>`).join("")}
      </div>
    </div>
    <div class="pbar"><i></i></div>
    ${o.extraTop||""}
    <div class="textcard"><div class="typerhost"></div><div class="hintline"></div></div>
    <div class="kbwrap ${st.keyboard?"":"hide"}"></div>
    <div class="handwrap ${st.hands?"":"hide"}"></div>
  </div>`;
  const q = s => root.querySelector(s);
  const kb = KQ.makeKeyboard(q(".kbwrap"));
  const hands = KQ.makeHands(q(".handwrap"));
  const R = {
    root, kb, hands, typerHost:q(".typerhost"), hint:q(".hintline"), quit:q(".quit"), bar:q(".pbar i"),
    stat(n, v){ const e = q(`[data-v="${n}"]`); if (e) e.textContent = v; },
    progress(p){ R.bar.style.width = (p*100).toFixed(1)+"%"; },
    guide(ch){ // show next key + finger hint
      kb.next(ch);
      const i = KQ.charInfo(ch);
      hands.set(i ? [i.finger, i.shiftFinger].filter(Boolean) : []);
      R.hint.innerHTML = ch ? KQ.hintFor(ch) : "";
      hands.mid.innerHTML = i ? `<span class="big" style="color:${KQ.FINGERS[i.finger].color}">${ch === " " ? "Space" : ch}</span>` : "";
    }
  };
  return R;
};
})();
