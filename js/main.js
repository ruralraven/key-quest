/* Key Quest - router, header, boot */
(function(){
'use strict';
const KQ = window.KQ, $ = KQ.$, ic = KQ.ic;
const TYPING = new Set(["lessonPlay","arcadePlay","racePlay","testPlay"]);
KQ.screen = "";
KQ.go = (name, params) => {
  if (KQ.cleanup) { try { KQ.cleanup(); } catch(e) {} KQ.cleanup = null; }
  KQ.onKey = null; KQ.navTime = performance.now(); KQ.screen = name;
  if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur();
  const root = $("#app"); root.innerHTML = ""; root.className = "screen s-" + name; document.body.dataset.screen = name;
  window.scrollTo(0,0);
  if (!KQ.screens[name]) { console.error("missing screen", name); name = "home"; }
  KQ.screens[name](root, params || {});
  KQ.updateHeader();
};
KQ.applySettings = () => { document.body.dataset.size = KQ.state.settings.size; };
KQ.updateHeader = () => {
  const s = KQ.state, lvl = KQ.levelFromXp(s.xp), lo = KQ.xpForLevel(lvl), hi = KQ.xpForLevel(lvl+1), pct = Math.round((s.xp-lo)/(hi-lo)*100);
  const streak = KQ.currentStreak();
  $("#hdr").innerHTML = `
    <button class="logo" id="logo" type="button" title="Home"><span class="keycap logo-k">K</span><span class="logo-t">Key<b>Quest</b></span></button>
    <div class="hright">
      <div class="hchip lvlchip" title="Player level"><span class="lvnum">LV ${lvl}</span><span class="lvrank">${KQ.rankFor(lvl).name}</span><span class="xpmini"><i style="width:${pct}%"></i></span></div>
      <div class="hchip fire" title="Days in a row">${ic("flame")}<b>${streak}</b></div>
      <div class="hchip gold" title="Stars">${ic("star")}<b>${KQ.totalStars()}</b></div>
      <button class="iconbtn" id="mutebtn" type="button" title="${s.settings.muted?"Sound off":"Sound on"}" aria-label="Toggle sound">${ic(s.settings.muted?"mute":"speaker")}</button>
      <button class="iconbtn" id="gearbtn" type="button" title="Settings" aria-label="Settings">${ic("gear")}</button>
    </div>`;
  $("#logo").onclick = () => { if (TYPING.has(KQ.screen)) { (document.querySelector(".quit")||{click(){KQ.go("home")}}).click(); } else KQ.go("home"); };
  $("#mutebtn").onclick = e => { KQ.audio.toggleMute(); KQ.updateHeader(); e.currentTarget.blur(); };
  $("#gearbtn").onclick = e => { e.currentTarget.blur(); if (TYPING.has(KQ.screen)) { (document.querySelector(".quit")||{click(){}}).click(); } else KQ.go("settings"); };
};

addEventListener("keydown", e => {
  const tag = (document.activeElement && document.activeElement.tagName) || "";
  KQ.audio.ensure();
  if (tag === "INPUT" || tag === "TEXTAREA") { if (KQ.onKey && (e.key === "Enter" || e.key === "Escape")) KQ.onKey(e); return; }
  if (e.key === "Enter" && performance.now() - (KQ.navTime||0) < 350) { e.preventDefault(); return; }
  if (KQ.onKey) KQ.onKey(e);
  if (!e.defaultPrevented && TYPING.has(KQ.screen) && (e.key === " " || e.key === "'" || e.key === "/")) e.preventDefault();
});
addEventListener("keyup", e => { if (TYPING.has(KQ.screen) && e.key === " ") e.preventDefault(); });
addEventListener("pointerdown", () => KQ.audio.ensure(), {once:true});

window.addEventListener("error", e => console.error("Key Quest error:", e.message));

KQ.boot = async () => {
  KQ.load(); KQ.applySettings(); KQ.updateHeader();
  KQ.go("home");
  if (!KQ.state.name) {
    const n = await KQ.askName();
    KQ.state.name = (n||"").slice(0,14); KQ.save(); KQ.go("home");
  }
  if (matchMedia("(pointer:coarse)").matches && !matchMedia("(pointer:fine)").matches) KQ.toast("<div><b>Tip</b><br>Key Quest works best with a keyboard.</div>");
};
document.addEventListener("DOMContentLoaded", KQ.boot);
})();
