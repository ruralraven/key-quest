/* Key Quest - core: storage, audio, confetti, icons, keyboard, hands, text generation, progress */
(function(){
'use strict';
const KQ = window.KQ;
const $ = (s, r=document) => r.querySelector(s);
KQ.$ = $;
KQ.rand = a => a[Math.floor(Math.random()*a.length)];
KQ.shuffle = a => { a = a.slice(); for (let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]];} return a; };
KQ.sample = (a,n) => KQ.shuffle(a).slice(0,n);
KQ.el = (tag, cls, html) => { const e=document.createElement(tag); if(cls) e.className=cls; if(html!=null) e.innerHTML=html; return e; };
KQ.fmtTime = s => { s = Math.max(0, Math.round(s)); return Math.floor(s/60)+":"+String(s%60).padStart(2,"0"); };

/* ---------- icons (inline SVG, no emoji needed) ---------- */
const P = (d, extra='') => `<svg viewBox="0 0 24 24" class="ico" aria-hidden="true" ${extra}>${d}</svg>`;
KQ.ICONS = {
 star: P('<path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.2 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8z" fill="currentColor"/>'),
 flame: P('<path d="M12 2c1 3.5 5 5.5 5 10.2A5 5 0 0 1 12 17a5 5 0 0 1-5-4.8c0-2 1-3.2 2-4.2.2 1.6.9 2.4 1.7 2.6C10.2 8 10.5 4.5 12 2z" fill="currentColor"/><path d="M12 22a6 6 0 0 1-6-6c0-1 .3-1.8.8-2.6.4 2.6 2.8 4.1 5.2 4.1s4.8-1.500 5.200-4.100c.5.800.8 1.600.8 2.600a6 6 0 0 1-6 6z" fill="currentColor" opacity=".55"/>'),
 lock: P('<rect x="5" y="10" width="14" height="11" rx="2.500" fill="currentColor"/><path d="M8 10V7a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2.500"/>'),
 heart: P('<path d="M12 21s-8-5.200-8-11a4.500 4.500 0 0 1 8-2.800A4.500 4.500 0 0 1 20 10c0 5.800-8 11-8 11z" fill="currentColor"/>'),
 trophy: P('<path d="M7 3h10v5a5 5 0 0 1-10 0z" fill="currentColor"/><path d="M7 5H3c0 4 1.500 6 4 6M17 5h4c0 4-1.500 6-4 6" fill="none" stroke="currentColor" stroke-width="2"/><rect x="10.500" y="13" width="3" height="4" fill="currentColor"/><rect x="7" y="17" width="10" height="3.500" rx="1" fill="currentColor"/>'),
 bolt: P('<path d="M13 2L4 14h6l-1 8 9-12h-6z" fill="currentColor"/>'),
 ghost: P('<path d="M12 3a7 7 0 0 0-7 7v11l2.500-2 2 2 2.500-2 2.500 2 2-2 2.500 2V10a7 7 0 0 0-7-7z" fill="currentColor"/><circle cx="9.500" cy="10" r="1.600" fill="#fff"/><circle cx="14.500" cy="10" r="1.600" fill="#fff"/>'),
 flag: P('<path d="M5 22V3" stroke="currentColor" stroke-width="2.500" stroke-linecap="round"/><path d="M5 4h13l-3 4.500 3 4.500H5z" fill="currentColor"/>'),
 speaker: P('<path d="M3 9v6h4l5 4V5L7 9z" fill="currentColor"/><path d="M15.500 8.500a5 5 0 0 1 0 7M18 6a8.500 8.500 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'),
 mute: P('<path d="M3 9v6h4l5 4V5L7 9z" fill="currentColor"/><path d="M16 9l5 6M21 9l-5 6" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/>'),
 gear: P('<circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="3"/><g stroke="currentColor" stroke-width="3.2" stroke-linecap="round"><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.300 5.300l2.100 2.100M16.600 16.600l2.100 2.100M5.300 18.700l2.100-2.100M16.600 7.400l2.100-2.100"/></g>'),
 home: P('<path d="M3 11l9-8 9 8v10h-6v-6H9v6H3z" fill="currentColor"/>'),
 keyboard: P('<rect x="2" y="6" width="20" height="12" rx="2.500" fill="currentColor"/><g fill="#fff"><rect x="5" y="9" width="2" height="2" rx=".4"/><rect x="9" y="9" width="2" height="2" rx=".4"/><rect x="13" y="9" width="2" height="2" rx=".4"/><rect x="17" y="9" width="2" height="2" rx=".4"/><rect x="7" y="14" width="10" height="2" rx=".4"/></g>'),
 cloud: P('<path d="M7 18a4.500 4.500 0 0 1-.5-9A6 6 0 0 1 18 9.500 4 4 0 0 1 17.500 18z" fill="currentColor"/><path d="M8 20.500l-1 2M12 20.500l-1 2M16 20.500l-1 2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'),
 clock: P('<circle cx="12" cy="13" r="8.500" fill="currentColor"/><path d="M12 8v5l3 2" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/><rect x="9" y="2" width="6" height="2.500" rx="1" fill="currentColor"/>'),
 check: P('<path d="M4 12.500l5 5L20 6.500" fill="none" stroke="currentColor" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/>'),
 medal: P('<path d="M7 2h4l1 6H8zM13 2h4l-3 6h-2z" fill="currentColor" opacity=".6"/><circle cx="12" cy="15" r="6.500" fill="currentColor"/><path d="M12 11.500l1.200 2.400 2.600.4-1.900 1.800.5 2.600-2.400-1.300-2.400 1.300.5-2.600-1.900-1.800 2.600-.4z" fill="#fff"/>'),
 rocket: P('<path d="M12 2c4 2.500 5.500 7 4.500 12h-9C6.500 9 8 4.500 12 2z" fill="currentColor"/><circle cx="12" cy="9" r="2" fill="#fff"/><path d="M7.500 14L4 18l4-1zM16.500 14l3.500 4-4-1z" fill="currentColor" opacity=".7"/><path d="M10 17h4l-2 5z" fill="currentColor" opacity=".5"/>'),
 crown: P('<path d="M3 8l4.500 4L12 5l4.500 7L21 8l-2 11H5z" fill="currentColor"/>'),
 target: P('<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.500"/><circle cx="12" cy="12" r="4.500" fill="none" stroke="currentColor" stroke-width="2.500"/><circle cx="12" cy="12" r="1.500" fill="currentColor"/>'),
 book: P('<path d="M4 4h7a2 2 0 0 1 1 .3A2 2 0 0 1 13 4h7v15h-7a2 2 0 0 0-1 .3 2 2 0 0 0-1-.3H4z" fill="currentColor"/>'),
 play: P('<path d="M7 4l13 8-13 8z" fill="currentColor"/>'),
 back: P('<path d="M15 4l-8 8 8 8" fill="none" stroke="currentColor" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/>')
};
const ic = n => KQ.ICONS[n] || "";
KQ.ic = ic;
KQ.carSvg = (color, ghost) => `<svg class="car ${ghost?'ghost':''}" viewBox="0 0 120 56"><ellipse cx="60" cy="52" rx="48" ry="4" fill="rgba(0,0,0,.25)"/><path d="M8 40V30c0-4 3-7 7-8l18-3 14-12c2-2 4-3 7-3h24c4 0 6 1 8 4l10 12 11 3c4 1 6 4 6 8v9c0 2-2 4-4 4H12c-2 0-4-2-4-4z" fill="${color}"/><path d="M45 20l10-9c1-1 2-1 3-1h20c2 0 3 1 4 2l8 8z" fill="#cfeaff"/><path d="M70 10v10" stroke="${color}" stroke-width="3"/><circle cx="30" cy="44" r="9" fill="#2b2f45"/><circle cx="30" cy="44" r="4" fill="#cdd3ea"/><circle cx="92" cy="44" r="9" fill="#2b2f45"/><circle cx="92" cy="44" r="4" fill="#cdd3ea"/><rect x="108" y="30" width="8" height="6" rx="2" fill="#ffe14d"/></svg>`;

/* ---------- storage ---------- */
const KEY = "keyquest.v1";
const defaults = () => ({v:1, name:"", xp:0, lessons:{}, arcade:{best:0, bestScore:0, games:0, words:0}, race:{maxWon:0, levels:{}}, test:{best:{easy:0,medium:0,hard:0}, count:0}, badges:{}, streak:{count:0,last:"",best:0}, settings:{muted:false, hands:true, keyboard:true, size:"normal"}, stats:{keys:0, secs:0, bestCombo:0, perfect:0, bestWpm:0, lessonsDone:0}});
let mem = null;
KQ.load = () => {
  let d = null;
  try { const raw = localStorage.getItem(KEY); if (raw) d = JSON.parse(raw); } catch(e) {}
  const base = defaults();
  if (d && typeof d === "object") {
    for (const k in base) {
      if (typeof base[k] === "object" && !Array.isArray(base[k]) && d[k] && typeof d[k] === "object") base[k] = Object.assign(base[k], d[k]);
      else if (d[k] !== undefined) base[k] = d[k];
    }
  }
  KQ.state = base; mem = base; return base;
};
KQ.save = () => { try { localStorage.setItem(KEY, JSON.stringify(KQ.state)); } catch(e) {} };
KQ.resetAll = () => { try { localStorage.removeItem(KEY); } catch(e) {} KQ.state = defaults(); KQ.save(); };

/* ---------- audio (WebAudio, no files) ---------- */
const A = KQ.audio = { ctx:null };
A.ensure = () => {
  if (!A.ctx) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; try { A.ctx = new C(); } catch(e) { return null; } }
  if (A.ctx.state === "suspended") A.ctx.resume();
  return A.ctx;
};
A.tone = (freq, dur=0.12, type="sine", vol=0.15, delay=0, slide=0) => {
  if (KQ.state.settings.muted) return;
  const c = A.ensure(); if (!c) return;
  const t = c.currentTime + delay;
  const o = c.createOscillator(), g = c.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t);
  if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq+slide), t+dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t+0.01); g.gain.exponentialRampToValueAtTime(0.0001, t+dur);
  o.connect(g); g.connect(c.destination); o.start(t); o.stop(t+dur+0.02);
};
const N = {C4:261.63,D4:293.66,E4:329.63,G4:392,A4:440,C5:523.25,D5:587.33,E5:659.25,G5:783.99,A5:880,C6:1046.5,E6:1318.5};
A.click = () => A.tone(700+Math.random()*120, 0.05, "triangle", 0.07);
A.error = () => { A.tone(150, 0.16, "sawtooth", 0.09, 0, -50); };
A.pop = () => { A.tone(500, 0.09, "sine", 0.16, 0, 500); A.tone(900, 0.08, "triangle", 0.08, 0.04); };
A.miss = () => { A.tone(300, 0.3, "triangle", 0.14, 0, -200); };
A.beep = () => A.tone(600, 0.15, "square", 0.08);
A.go = () => { A.tone(900, 0.3, "square", 0.09); };
A.star = (i=0) => { A.tone([N.C5,N.E5,N.G5][i%3]*1, 0.25, "triangle", 0.16); A.tone([N.C5,N.E5,N.G5][i%3]*2, 0.25, "sine", 0.07); };
A.win = () => { [N.C5,N.E5,N.G5,N.C6].forEach((f,i)=>A.tone(f,0.25,"triangle",0.15,i*0.1)); A.tone(N.E6,0.5,"sine",0.1,0.4); };
A.lose = () => { [N.G4,N.E4,N.D4].forEach((f,i)=>A.tone(f,0.25,"triangle",0.12,i*0.16)); };
A.levelUp = () => { [N.C5,N.E5,N.G5,N.C6,N.G5,N.C6,N.E6].forEach((f,i)=>A.tone(f,0.22,"square",0.07,i*0.09)); [N.C5,N.G5].forEach((f,i)=>A.tone(f,0.7,"sine",0.12,0.7+i*0.02)); };
A.badge = () => { [N.G5,N.C6,N.E6].forEach((f,i)=>A.tone(f,0.2,"sine",0.13,i*0.08)); };
A.combo = () => { A.tone(N.A5,0.1,"triangle",0.1); A.tone(N.E6,0.12,"triangle",0.1,0.07); };
A.toggleMute = () => { KQ.state.settings.muted = !KQ.state.settings.muted; KQ.save(); if (!KQ.state.settings.muted) { A.ensure(); A.tone(660,0.1,"triangle",0.12); } };

/* ---------- confetti ---------- */
let cvs, cctx, parts = [], raf = 0;
KQ.confetti = (n=120, opts={}) => {
  if (!cvs) { cvs = KQ.$("#confetti"); }
  if (!cvs) return;
  cvs.width = innerWidth; cvs.height = innerHeight; cctx = cctx || cvs.getContext("2d");
  const cols = ["#ff5a7a","#ffb020","#4cd964","#4dabff","#9b7bff","#26d0c8","#ffe14d","#ff7eb6"];
  const ox = opts.x != null ? opts.x : innerWidth/2, oy = opts.y != null ? opts.y : innerHeight*0.35;
  for (let i=0;i<n;i++) {
    const a = Math.random()*Math.PI*2, s = 4+Math.random()*(opts.power||11);
    parts.push({x:ox, y:oy, vx:Math.cos(a)*s, vy:Math.sin(a)*s-5, w:6+Math.random()*7, h:4+Math.random()*6, c:cols[(Math.random()*cols.length)|0], r:Math.random()*6, vr:(Math.random()-.5)*.4, life:0, max:110+Math.random()*60});
  }
  if (!raf) raf = requestAnimationFrame(tick);
};
function tick() {
  cctx.clearRect(0,0,cvs.width,cvs.height);
  parts = parts.filter(p => p.life < p.max);
  for (const p of parts) {
    p.life++; p.vy += 0.28; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.r += p.vr;
    cctx.save(); cctx.translate(p.x,p.y); cctx.rotate(p.r); cctx.globalAlpha = Math.min(1,(p.max-p.life)/30);
    cctx.fillStyle = p.c; cctx.fillRect(-p.w/2,-p.h/2,p.w,p.h); cctx.restore();
  }
  if (parts.length) raf = requestAnimationFrame(tick); else { raf = 0; cctx.clearRect(0,0,cvs.width,cvs.height); }
}

/* ---------- toast + modal ---------- */
KQ.toast = (html, cls="") => {
  const box = KQ.$("#toasts"); const t = KQ.el("div", "toast "+cls, html); box.appendChild(t);
  setTimeout(()=>t.classList.add("out"), 3800); setTimeout(()=>t.remove(), 4300);
};
KQ.modal = ({title, body, buttons, cls=""}) => new Promise(res => {
  const root = KQ.$("#modal-root");
  const back = KQ.el("div","modal-back"); const m = KQ.el("div","modal "+cls);
  m.innerHTML = `<h2>${title||""}</h2><div class="mbody">${body||""}</div>`;
  const row = KQ.el("div","mbtns");
  (buttons||[{label:"OK", value:true, primary:true}]).forEach(b => {
    const bt = KQ.el("button","btn "+(b.primary?"primary":"ghost")+(b.danger?" danger":""), b.label);
    bt.onclick = () => { close(typeof b.value === 'function' ? b.value() : b.value); }; row.appendChild(bt); b._el = bt;
  });
  m.appendChild(row); back.appendChild(m); root.appendChild(back);
  const prevKey = KQ.onKey;
  const close = v => { back.remove(); KQ.onKey = prevKey; res(v); };
  KQ.onKey = e => { if (e.key === "Enter") { e.preventDefault(); (buttons&&buttons.find(b=>b.primary)||{_el:row.firstChild})._el.click(); } else if (e.key === "Escape") { const c=(buttons||[]).find(b=>b.cancel)||(buttons||[]).find(b=>b.primary); if(c) c._el.click(); } };
  setTimeout(()=> (row.querySelector(".primary")||row.firstChild).focus(), 50);
});

/* ---------- finger / key mapping ---------- */
KQ.FINGERS = {
 lp:{name:"left pinky", color:"#f06bd0", hand:"L"}, lr:{name:"left ring finger", color:"#ffb347", hand:"L"},
 lm:{name:"left middle finger", color:"#ffe14d", hand:"L"}, li:{name:"left pointer finger", color:"#58d66b", hand:"L"},
 ri:{name:"right pointer finger", color:"#3ddbd0", hand:"R"}, rm:{name:"right middle finger", color:"#4dabff", hand:"R"},
 rr:{name:"right ring finger", color:"#9b7bff", hand:"R"}, rp:{name:"right pinky", color:"#ff6b6b", hand:"R"},
 th:{name:"thumb", color:"#c9d3ea", hand:"B"}
};
const FMAP = {};
({lp:"`1qaz", lr:"2wsx", lm:"3edc", li:"45rtfgvb", ri:"67yuhjnm", rm:"8ik,", rr:"9ol.", rp:"0p;/-=[]\\'", th:" "}) && Object.entries({lp:"`1qaz", lr:"2wsx", lm:"3edc", li:"45rtfgvb", ri:"67yuhjnm", rm:"8ik,", rr:"9ol.", rp:"0p;/-=[]\\'", th:" "}).forEach(([f,s]) => [...s].forEach(c => FMAP[c] = f));
const SHIFTED = {"!":"1","@":"2","#":"3","$":"4","%":"5","^":"6","&":"7","*":"8","(":"9",")":"0","_":"-","+":"=","{":"[","}":"]","|":"\\",":":";",'"':"'","<":",",">":".","?":"/","~":"`"};
KQ.charInfo = ch => {
  if (ch == null || ch.length !== 1) return null;
  let base = ch, shift = false;
  if (ch >= "A" && ch <= "Z") { base = ch.toLowerCase(); shift = true; }
  else if (SHIFTED[ch]) { base = SHIFTED[ch]; shift = true; }
  const finger = FMAP[base]; if (!finger) return null;
  const hand = KQ.FINGERS[finger].hand;
  return {ch, base, shift, finger, hand, shiftKey: shift ? (hand==="L" ? "ShiftR" : "ShiftL") : null, shiftFinger: shift ? (hand==="L" ? "rp" : "lp") : null};
};
KQ.keyName = base => base === " " ? "Space" : base.toUpperCase();
KQ.hintFor = ch => {
  const i = KQ.charInfo(ch); if (!i) return "";
  const f = KQ.FINGERS[i.finger];
  if (ch === " ") return "Press <b>Space</b> with either thumb";
  const shown = ch;
  if (i.shift) return `Hold <b>${i.hand==="L"?"right":"left"} Shift</b> (${i.hand==="L"?"right":"left"} pinky), then press <b>${shown}</b> with your <b>${f.name}</b>`;
  return `Press <b>${KQ.keyName(i.base)}</b> with your <b>${f.name}</b>`;
};

/* ---------- on-screen keyboard ---------- */
const ROWS = [
 ["`","1","2","3","4","5","6","7","8","9","0","-","=",{k:"Back",l:"Delete",w:2,f:"rp"}],
 [{k:"Tab",l:"Tab",w:1.5,f:"lp"},"q","w","e","r","t","y","u","i","o","p","[","]",{k:"\\",w:1.5,f:"rp"}],
 [{k:"Caps",l:"Caps",w:1.8,f:"lp"},"a","s","d","f","g","h","j","k","l",";","'",{k:"Enter",l:"Enter",w:2.2,f:"rp"}],
 [{k:"ShiftL",l:"Shift",w:2.3,f:"lp"},"z","x","c","v","b","n","m",",",".","/",{k:"ShiftR",l:"Shift",w:2.7,f:"rp"}],
 [{k:" ",l:"Space",w:7,f:"th", spacer:true}]
];
KQ.makeKeyboard = (host) => {
  host.innerHTML = ""; host.classList.add("kb");
  const map = {};
  ROWS.forEach((row, ri) => {
    const r = KQ.el("div","kbrow r"+ri);
    if (ri===4) r.appendChild(KQ.el("span","kbpad")).style.width="calc(var(--u)*3.4)";
    row.forEach(k => {
      if (typeof k === "string") k = {k, l:k.toUpperCase(), w:1};
      const f = k.f || FMAP[k.k];
      const e = KQ.el("div","key f-"+f, `<span>${k.l || k.k.toUpperCase()}</span>`);
      e.style.setProperty("--kc", KQ.FINGERS[f].color);
      e.style.width = `calc(var(--u) * ${k.w})`;
      if (k.k==="f"||k.k==="j") e.classList.add("bump");
      if (k.k.length>1 && k.k!==" ") e.classList.add("mod");
      e.dataset.k = k.k; map[k.k] = e; r.appendChild(e);
    });
    host.appendChild(r);
  });
  const api = {
    host, map, cur:[],
    clearNext(){ api.cur.forEach(e=>e.classList.remove("next")); api.cur = []; },
    next(ch){
      api.clearNext(); const i = KQ.charInfo(ch); if (!i) return;
      [map[i.base], i.shiftKey && map[i.shiftKey]].forEach(e => { if (e) { e.classList.add("next"); api.cur.push(e); } });
    },
    flash(ch, ok){
      let k = null; const i = KQ.charInfo(ch); if (i) k = map[i.base];
      if (!k) return;
      const cls = ok ? "hit" : "bad"; k.classList.remove("hit","bad"); void k.offsetWidth; k.classList.add(cls);
      setTimeout(()=>k.classList.remove(cls), ok ? 140 : 320);
    },
    allow(text){
      const set = new Set(); let shifts = false;
      for (const ch of text) { const i = KQ.charInfo(ch); if (i) { set.add(i.base); if (i.shift) shifts = true; } }
      Object.keys(map).forEach(k => map[k].classList.toggle("off", !(set.has(k) || (shifts && (k==="ShiftL"||k==="ShiftR")))));
    },
    allowAll(){ Object.keys(map).forEach(k => map[k].classList.remove("off")); }
  };
  return api;
};

/* ---------- hand guide ---------- */
KQ.makeHands = (host, opts={}) => {
  host.innerHTML = ""; host.classList.add("hands");
  const mk = (side, order) => {
    const h = KQ.el("div","hand "+side);
    order.forEach(f => { const e = KQ.el("div","fg fg-"+f, `<i></i>`); e.dataset.f = f; e.style.setProperty("--fc", KQ.FINGERS[f].color); h.appendChild(e); });
    h.appendChild(KQ.el("div","palm"));
    return h;
  };
  const L = mk("left", ["lp","lr","lm","li","th"]), R = mk("right", ["th","ri","rm","rr","rp"]);
  // two thumbs share id; keep separate refs
  const thumbs = host.querySelectorAll ? [] : [];
  host.appendChild(L); host.appendChild(KQ.el("div","hand-mid")); host.appendChild(R);
  const fingers = {}; [L,R].forEach(h => h.querySelectorAll(".fg").forEach(e => { (fingers[e.dataset.f] = fingers[e.dataset.f] || []).push(e); }));
  const mid = host.querySelector(".hand-mid");
  const api = {
    host, mid,
    labelHome(){ const m = {lp:"A",lr:"S",lm:"D",li:"F",ri:"J",rm:"K",rr:"L",rp:";"}; Object.entries(m).forEach(([f,l]) => fingers[f][0].firstChild.textContent = l); fingers.th.forEach(e=>e.firstChild.textContent=""); },
    set(ids){ // ids: array of finger ids to highlight
      host.classList.toggle("has-active", ids.length>0);
      Object.entries(fingers).forEach(([f, els]) => els.forEach(e => e.classList.toggle("active", ids.includes(f))));
    },
    text(html){ mid.innerHTML = html; }
  };
  api.labelHome();
  return api;
};

/* ---------- text generation ---------- */
const COMMON = "the of and to in is you that it he was for on are as with his they at be this have from or one had by word but not what all were we when your can said there use an each which she do how their if will up other about out many then them these so some her would make like him into time has look two more write go see no way could people my than first water been call who its now find long down day did get come made may part".split(" ");
function genLetters(keys, focus, len) {
  const ks = [...keys], f = [...focus]; const out = []; let total = 0;
  const pick = () => (f.length && Math.random() < 0.6) ? KQ.rand(f) : KQ.rand(ks);
  while (total < len) {
    const r = Math.random(); let chunk = "";
    if (r < 0.2) { const c = pick(); chunk = c+c+c; }
    else if (r < 0.4 && ks.length > 1) { const a = pick(); let b = KQ.rand(ks); chunk = a+b+a+b; }
    else { const n = 3 + Math.floor(Math.random()*3); for (let i=0;i<n;i++) chunk += pick(); }
    out.push(chunk); total += chunk.length + 1;
  }
  return out.join(" ");
}
KQ.wordCandidates = (keys, focus, set) => {
  const ok = new Set([...keys]);
  let list = set==="common" ? COMMON : set==="tricky" ? KQ.TRICKY : KQ.WORDS;
  if (set==="long") list = KQ.WORDS.filter(w => w.length >= 6);
  list = list.filter(w => w.length >= (set==="common"?2:3) && [...w].every(c => ok.has(c)));
  if (focus) { const fl = list.filter(w => [...focus].some(c => w.includes(c))); if (fl.length >= 8) list = fl; }
  return list;
};
KQ.makeLessonText = les => {
  switch (les.type) {
    case "letters": return genLetters(les.keys, les.focus, les.len);
    case "words": {
      let c = KQ.wordCandidates(les.keys, les.focus, les.wordset);
      if (c.length < 6) return genLetters(les.keys, les.focus, 50);
      const n = les.len; let picked = KQ.sample(c, Math.min(n, c.length));
      while (picked.length < n) picked.push(KQ.rand(c));
      return picked.join(" ");
    }
    case "names": {
      const pool = les.pool==="left" ? KQ.NAMES_LEFT : les.pool==="right" ? KQ.NAMES_RIGHT : KQ.NAMES_LEFT.concat(KQ.NAMES_RIGHT, KQ.PLACES);
      return KQ.sample(pool, les.len).join(" ");
    }
    case "digits": {
      const d = [...les.digits]; const out = [];
      for (let i=0;i<les.len;i++) { const n = 2 + Math.floor(Math.random()*3); let s=""; for (let j=0;j<n;j++) s += KQ.rand(d); out.push(s); }
      // make sure every digit shows up at least once
      d.forEach((x,i) => { if (!out.join("").includes(x)) out[i] = x + out[i].slice(1); });
      return out.join(" ");
    }
    case "math": {
      const eqs = [];
      for (let i=0;i<les.len;i++) {
        const op = ["+","-","*","/"][i%4]; let a, b, r;
        if (op==="+") { a = 2+Math.floor(Math.random()*30); b = 2+Math.floor(Math.random()*30); r=a+b; }
        else if (op==="-") { a = 10+Math.floor(Math.random()*40); b = 2+Math.floor(Math.random()*(a-2)); r=a-b; }
        else if (op==="*") { a = 2+Math.floor(Math.random()*11); b = 2+Math.floor(Math.random()*11); r=a*b; }
        else { b = 2+Math.floor(Math.random()*10); r = 2+Math.floor(Math.random()*10); a = b*r; }
        eqs.push(`${a} ${op} ${b} = ${r}`);
      }
      return KQ.shuffle(eqs).join(", ");
    }
    case "fixed": {
      let pool = KQ[les.pool]; if (les.from != null) pool = pool.slice(les.from, les.to);
      return KQ.sample(pool, Math.min(les.count, pool.length)).join(" ");
    }
  }
  return "type";
};
KQ.makeRaceText = level => {
  const target = Math.max(36, (8 + 3*(level-1))*5/60*55);
  const pool = KQ.shuffle(KQ.SENT_SHORT.concat(level>4?KQ.SENT_LONG:[], level>7?KQ.FACTS:[]));
  let t = ""; for (const s of pool) { if (t.length >= target*0.8) break; t += (t?" ":"") + s; }
  return t;
};
KQ.makeTestText = tier => {
  if (tier === "easy") { const c = KQ.WORDS.filter(w=>w.length>=3&&w.length<=5); const o=[]; for (let i=0;i<160;i++) o.push(KQ.rand(c)); return o.join(" "); }
  if (tier === "medium") { let t=""; for (const s of KQ.shuffle(KQ.SENT_SHORT.concat(KQ.SENT_LONG, KQ.QUESTIONS, KQ.FACTS))) { if (t.length>1100) break; t += (t?" ":"")+s; } return t; }
  let t=""; const bag = KQ.shuffle(KQ.FACTS.concat(KQ.SENT_LONG, KQ.NUMS, KQ.QUOTES, KQ.BRACK, KQ.PUNCT1));
  for (const s of bag) { if (t.length>1100) break; t += (t?" ":"")+s; } return t;
};

/* ---------- progress logic ---------- */
KQ.passed = i => !!(KQ.state.lessons[KQ.LESSONS[i].id] && KQ.state.lessons[KQ.LESSONS[i].id].stars > 0);
KQ.unlocked = i => i === 0 || KQ.passed(i-1);
KQ.nextLesson = () => { for (let i=0;i<KQ.LESSONS.length;i++) if (!KQ.passed(i)) return i; return -1; };
KQ.totalStars = () => Object.values(KQ.state.lessons).reduce((a,l)=>a+(l.stars||0),0);
KQ.worldDone = w => KQ.LESSONS.filter(l=>l.world===w).every(l => KQ.passed(l.idx));
KQ.today = () => new Date().toLocaleDateString("en-CA");
KQ.touchStreak = () => {
  const s = KQ.state.streak, t = KQ.today(); if (s.last === t) return false;
  const y = new Date(); y.setDate(y.getDate()-1);
  s.count = (s.last === y.toLocaleDateString("en-CA")) ? s.count + 1 : 1;
  s.last = t; s.best = Math.max(s.best, s.count); return true;
};
KQ.currentStreak = () => { // streak that is still alive (today or yesterday)
  const s = KQ.state.streak; if (!s.last) return 0;
  const y = new Date(); y.setDate(y.getDate()-1);
  return (s.last === KQ.today() || s.last === y.toLocaleDateString("en-CA")) ? s.count : 0;
};
KQ.addXp = n => {
  const old = KQ.levelFromXp(KQ.state.xp); KQ.state.xp += Math.round(n);
  const nw = KQ.levelFromXp(KQ.state.xp); return {old, now:nw};
};

const worldBadge = [["Home Row Hero","home"],["Top Row Star","star"],["Bottom Row Boss","bolt"],["Shift Master","crown"],["Number Cruncher","target"],["Punctuation Pro","flag"],["Word Whiz","book"],["Sentence Sailor","rocket"],["Paragraph Pro","trophy"]];
KQ.BADGES = [
 {id:"first", name:"First Steps", icon:"play", desc:"Pass your first lesson.", t:s=>KQ.LESSONS.some(l=>KQ.passed(l.idx))},
 ...worldBadge.map(([n,i],k)=>({id:"w"+(k+1), name:n, icon:i, desc:`Pass every lesson in ${KQ.WORLDS[k].name}.`, t:s=>KQ.worldDone(k+1)})),
 {id:"stars10", name:"Star Collector", icon:"star", desc:"Earn 10 stars.", t:s=>KQ.totalStars()>=10},
 {id:"stars50", name:"Star Hoarder", icon:"star", desc:"Earn 50 stars.", t:s=>KQ.totalStars()>=50},
 {id:"stars100", name:"Galaxy of Stars", icon:"star", desc:"Earn 100 stars.", t:s=>KQ.totalStars()>=100},
 {id:"perfect", name:"Perfectionist", icon:"check", desc:"Finish a lesson with 100% accuracy.", t:s=>s.stats.perfect>=1},
 {id:"perfect5", name:"Flawless Five", icon:"check", desc:"Get 100% accuracy 5 times.", t:s=>s.stats.perfect>=5},
 {id:"wpm15", name:"Quick Fingers", icon:"bolt", desc:"Reach 15 WPM with 90% accuracy.", t:s=>s.stats.bestWpm>=15},
 {id:"wpm25", name:"Speedy", icon:"bolt", desc:"Reach 25 WPM with 90% accuracy.", t:s=>s.stats.bestWpm>=25},
 {id:"wpm35", name:"Lightning", icon:"bolt", desc:"Reach 35 WPM with 90% accuracy.", t:s=>s.stats.bestWpm>=35},
 {id:"wpm50", name:"Rocket Typist", icon:"rocket", desc:"Reach 50 WPM with 90% accuracy.", t:s=>s.stats.bestWpm>=50},
 {id:"combo50", name:"Combo King", icon:"flame", desc:"Type 50 keys in a row with no mistakes.", t:s=>s.stats.bestCombo>=50},
 {id:"combo100", name:"Unstoppable", icon:"flame", desc:"Type 100 keys in a row with no mistakes.", t:s=>s.stats.bestCombo>=100},
 {id:"streak3", name:"On a Roll", icon:"flame", desc:"Practice 3 days in a row.", t:s=>s.streak.best>=3},
 {id:"streak7", name:"Week Warrior", icon:"flame", desc:"Practice 7 days in a row.", t:s=>s.streak.best>=7},
 {id:"arc3", name:"Word Catcher", icon:"cloud", desc:"Reach level 3 in Word Rain.", t:s=>s.arcade.best>=3},
 {id:"arc7", name:"Rain Master", icon:"cloud", desc:"Reach level 7 in Word Rain.", t:s=>s.arcade.best>=7},
 {id:"arc12", name:"Storm Chaser", icon:"cloud", desc:"Reach level 12 in Word Rain.", t:s=>s.arcade.best>=12},
 {id:"words50", name:"Word Popper", icon:"cloud", desc:"Pop 50 words in Word Rain.", t:s=>s.arcade.words>=50},
 {id:"race1", name:"Ghost Buster", icon:"ghost", desc:"Beat the ghost in a race.", t:s=>s.race.maxWon>=1},
 {id:"race6", name:"Road Champ", icon:"flag", desc:"Win Ghost Race level 6.", t:s=>s.race.maxWon>=6},
 {id:"race12", name:"Speed Legend", icon:"trophy", desc:"Win Ghost Race level 12.", t:s=>s.race.maxWon>=12},
 {id:"test1", name:"Time Trial", icon:"clock", desc:"Finish a 1-minute test.", t:s=>s.test.count>=1},
 {id:"test30", name:"Minute Master", icon:"clock", desc:"Score 30 WPM in a 1-minute test.", t:s=>Math.max(s.test.best.easy,s.test.best.medium,s.test.best.hard)>=30},
 {id:"lvl5", name:"Level 5", icon:"medal", desc:"Reach player level 5.", t:s=>KQ.levelFromXp(s.xp)>=5},
 {id:"lvl10", name:"Level 10", icon:"medal", desc:"Reach player level 10.", t:s=>KQ.levelFromXp(s.xp)>=10},
 {id:"lvl20", name:"Level 20", icon:"crown", desc:"Reach player level 20.", t:s=>KQ.levelFromXp(s.xp)>=20}
];
KQ.checkBadges = () => {
  const fresh = [];
  KQ.BADGES.forEach(b => { if (!KQ.state.badges[b.id] && b.t(KQ.state)) { KQ.state.badges[b.id] = Date.now(); fresh.push(b); } });
  if (fresh.length) KQ.save();
  return fresh;
};
KQ.announce = async (xpRes, fresh) => {
  const nav = KQ.navTime;
  fresh.forEach((b,i) => setTimeout(()=>{ KQ.toast(`<span class="tb">${ic(b.icon)}</span><div><b>New badge!</b><br>${b.name}</div>`,"badge"); KQ.audio.badge(); }, 600 + i*900));
  if (xpRes && xpRes.now > xpRes.old) {
    await new Promise(r=>setTimeout(r, 700));
    if (KQ.navTime !== nav) { KQ.audio.levelUp(); KQ.confetti(140); KQ.toast(`<span class="tb">${ic("medal")}</span><div><b>LEVEL UP!</b><br>You are level ${xpRes.now}: ${KQ.rankFor(xpRes.now).name}</div>`, "badge"); return; }
    KQ.audio.levelUp(); KQ.confetti(220,{power:15}); setTimeout(()=>KQ.confetti(120,{x:innerWidth*0.2,y:innerHeight*0.5}),300); setTimeout(()=>KQ.confetti(120,{x:innerWidth*0.8,y:innerHeight*0.5}),450);
    const r = KQ.rankFor(xpRes.now);
    await KQ.modal({title:"LEVEL UP!", cls:"levelup", body:`<div class="bigLvl">${xpRes.now}</div><p>You are now a <b>${r.name}</b>!</p>`, buttons:[{label:"Awesome!", primary:true, value:1}]});
  }
};
})();
