/* Israel Trip, hosted web app: offline worker, update notice, "Add to Home Screen" hint. Standalone: no dependency on app.js. */
(function(){
"use strict";
var HK="israel-trip-a2hs",T={
 title:["Put it on your Home Screen","להוסיף למסך הבית","Añádela a la pantalla de inicio","לייג עס אויפן האום סקרין"],
 ios:["In Safari, tap Share (the square with the arrow) at the bottom, then “Add to Home Screen”. Opened from WhatsApp? Tap the compass at the bottom right first. It then opens like an app and works with no signal.",
  "בספארי לוחצים על שיתוף (הריבוע עם החץ) למטה, ואז על ״הוסף למסך הבית״. נפתח מתוך וואטסאפ? קודם לוחצים על המצפן למטה מימין. אחר כך זה נפתח כמו אפליקציה ועובד גם בלי קליטה.",
  "En Safari, toca Compartir (el cuadrado con la flecha) abajo y luego “Añadir a pantalla de inicio”. ¿Se abrió desde WhatsApp? Toca primero la brújula abajo a la derecha. Después se abre como una app y funciona sin señal.",
  "אין Safari דריק אונטן אויף Share (די קעסטל מיטן פייל), און דערנאך אויף Add to Home Screen. האט עס זיך געעפנט פון וואטסאפ? דריק פריער אויפן קאמפאס אונטן רעכטס. דערנאך עפנט עס זיך ווי אן אפ און ארבעט אויך אן סערוויס."],
 and:["Install it as an app. It opens from your Home Screen and works with no signal.","אפשר להתקין כאפליקציה. נפתחת ממסך הבית ועובדת גם בלי קליטה.","Instálala como app. Se abre desde la pantalla de inicio y funciona sin señal.","אינסטאליר עס ווי אן אפ. עס עפנט זיך פון האום סקרין און ארבעט אויך אן סערוויס."],
 install:["Install","להתקין","Instalar","אינסטאלירן"],
 later:["Not now","לא עכשיו","Ahora no","נישט יעצט"],
 upd:["A new version is ready.","יש גרסה חדשה מוכנה.","Hay una versión nueva.","א נייע ווערסיע איז גרייט."],
 reload:["Reload","לרענן","Recargar","ריפרעש"]};
var L={en:0,he:1,es:2,yi:3},ua=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(ua)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1),
 standalone=navigator.standalone===true||(window.matchMedia&&matchMedia("(display-mode: standalone)").matches),deferred=null,mode=null,refreshing=false;
function tx(k){var i=L[document.documentElement.lang]||0;return T[k][i]}
function esc(s){return s.replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
var css=document.createElement("style");css.textContent=
"#a2hs{position:fixed;left:12px;right:12px;bottom:calc(84px + env(safe-area-inset-bottom,0px));z-index:7;max-width:600px;margin:auto;background:var(--bg,#fff);color:var(--ink,#0b2036);border:1px solid var(--line,#d9d5cd);border-radius:14px;box-shadow:0 12px 32px #0005;padding:12px 14px;display:flex;gap:12px;align-items:flex-start;font-size:14px;line-height:1.45}"+
"#a2hs.ios::after{content:'';position:absolute;left:50%;bottom:-10px;margin-left:-10px;border:10px solid transparent;border-bottom:0;border-top-color:var(--line,#d9d5cd)}"+
"#a2hs .ic{flex:none;width:42px;height:42px;border-radius:11px;background:var(--blue,#0b62a0);color:#fff;display:grid;place-items:center}#a2hs .ic svg{width:26px;height:26px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}"+
"#a2hs b{display:block;font-size:16px;margin-bottom:2px;font-family:'Suez One',Rubik,serif;font-weight:400}#a2hs .r{display:flex;gap:8px;margin-top:9px;flex-wrap:wrap}"+
"#a2hs button{min-height:38px;padding:4px 14px;border-radius:9px;border:1px solid var(--line,#d9d5cd);background:none;color:inherit;font:inherit;font-weight:500;cursor:pointer}#a2hs button.p{background:var(--blue,#0b62a0);color:#fff;border-color:transparent}"+
"#upd{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(84px + env(safe-area-inset-bottom,0px));z-index:8;background:#0b2036;color:#fff;padding:10px 12px 10px 16px;border-radius:12px;box-shadow:0 10px 28px #0006;display:flex;gap:12px;align-items:center;font-size:15px;white-space:nowrap}#upd button{min-height:36px;padding:4px 14px;border-radius:9px;border:0;background:#fff;color:#0b2036;font:inherit;font-weight:600;cursor:pointer}"+
"@media(min-width:900px){#a2hs,#upd{bottom:24px}}";
document.head.appendChild(css);
function draw(){var old=document.getElementById("a2hs");if(old)old.remove();if(!mode||standalone||localStorage.getItem(HK))return;
 var d=document.createElement("div");d.id="a2hs";d.className=mode;d.setAttribute("role","note");
 d.innerHTML='<div class="ic"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M8 7l4-4 4 4"/><path d="M5 11v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8"/></svg></div><div style="flex:1"><b>'+esc(tx("title"))+'</b><span>'+esc(tx(mode))+'</span><div class="r">'+(mode==="and"?'<button type="button" class="p" id="a2go">'+esc(tx("install"))+'</button>':'')+'<button type="button" id="a2no">'+esc(tx("later"))+'</button></div></div>';
 document.body.appendChild(d);
 document.getElementById("a2no").onclick=function(){localStorage.setItem(HK,"1");d.remove()};
 var go=document.getElementById("a2go");if(go)go.onclick=function(){if(!deferred)return;deferred.prompt();deferred.userChoice.then(function(){deferred=null;d.remove()})}}
if(ios&&!standalone)mode="ios";
window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();deferred=e;mode="and";draw()});
window.addEventListener("appinstalled",function(){localStorage.setItem(HK,"1");draw()});
var last=document.documentElement.lang;new MutationObserver(function(){var l=document.documentElement.lang;if(l===last)return;last=l;draw();var u=document.getElementById("upd");if(u){u.firstChild.textContent=tx("upd");u.lastChild.textContent=tx("reload")}}).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
if(document.body)draw();else document.addEventListener("DOMContentLoaded",draw);
function showUpdate(reg){if(document.getElementById("upd"))return;var u=document.createElement("div");u.id="upd";u.setAttribute("role","status");
 var s=document.createElement("span");s.textContent=tx("upd");var b=document.createElement("button");b.type="button";b.textContent=tx("reload");
 b.onclick=function(){if(reg.waiting)reg.waiting.postMessage("skip");else location.reload()};u.appendChild(s);u.appendChild(b);document.body.appendChild(u)}
if("serviceWorker" in navigator){window.addEventListener("load",function(){navigator.serviceWorker.register("./sw.js",{updateViaCache:"none"}).then(function(reg){
  if(reg.waiting&&navigator.serviceWorker.controller)showUpdate(reg);
  reg.addEventListener("updatefound",function(){var w=reg.installing;if(!w)return;w.addEventListener("statechange",function(){if(w.state==="installed"&&navigator.serviceWorker.controller)showUpdate(reg)})});
  document.addEventListener("visibilitychange",function(){if(!document.hidden)reg.update().catch(function(){})});
  window.__reg=reg}).catch(function(){})});
 navigator.serviceWorker.addEventListener("controllerchange",function(){if(refreshing)return;refreshing=true;location.reload()})}
})();
