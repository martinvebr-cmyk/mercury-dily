(function(){
var page=location.pathname.split("/").pop()||"index.html";
var css=`
:root{--navy:#0b1c2e;--blue:#0a66c2;--bg:#eef1f5;--muted:#5f6b7c}
html{-webkit-text-size-adjust:100%}
body{background:var(--bg)!important;color:var(--navy);padding-bottom:calc(76px + env(safe-area-inset-bottom));font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Inter,Roboto,sans-serif!important;-webkit-font-smoothing:antialiased}
header{background:linear-gradient(135deg,#050d17 0%,#0b1c2e 55%,#123a63 100%)!important;padding-top:calc(14px + env(safe-area-inset-top))!important;padding-bottom:14px!important;border-bottom:3px solid var(--blue);box-shadow:0 4px 18px rgba(5,13,23,.22)!important}
header b,header .brand{letter-spacing:.2px}
.card,.row,.box,details,.diagram,table{border:1px solid #e0e5ec;box-shadow:0 1px 2px rgba(11,28,46,.05),0 6px 16px rgba(11,28,46,.05)!important;border-radius:14px!important}
.row,.card,summary,.chip,button{transition:transform .15s,border-color .15s,background-color .15s}
input,select,textarea{font-family:inherit}
input:focus,select:focus,textarea:focus{outline:3px solid rgba(10,102,194,.35)!important;outline-offset:0}
button:active{transform:scale(.98)}
.chip.on{background:var(--blue)!important}
.vm-nav{position:fixed;left:0;right:0;bottom:0;z-index:25;display:flex;background:rgba(255,255,255,.96);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border-top:1px solid #dbe1e9;padding:6px 4px calc(6px + env(safe-area-inset-bottom))}
.vm-nav a{flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;text-decoration:none;color:var(--muted);font-size:11px;font-weight:600}
.vm-nav svg{width:23px;height:23px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.vm-nav a.on{color:var(--blue)}
.vm-brand{display:none}
.vm-index header a[href="diagnostika.html"],.vm-index header a[href="motory.html"],.vm-index header a[href="vrtule.html"]{display:none!important}
.vm-hero{display:block;width:100%;max-height:260px;object-fit:cover}
.toast{bottom:90px!important}
header a.vm-jobs{position:absolute;right:12px;top:calc(12px + env(safe-area-inset-top));margin:0;font-size:13px;font-weight:700;color:#fff;text-decoration:none;background:#0a66c2;border-radius:9px;padding:7px 11px;line-height:1.3}
.vm-nav button{width:auto;margin:0;flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;border:0;border-radius:0;background:none;color:#c2571b;font-weight:700;font-size:11px;font-family:inherit;padding:0;cursor:pointer}
.vm-back{position:fixed;inset:0;z-index:60;background:rgba(5,13,23,.55);display:flex;align-items:flex-end;justify-content:center}
.vm-back[hidden]{display:none}
.vm-sheet{background:#fff;color:var(--navy);width:100%;max-width:560px;max-height:88vh;overflow:auto;border-radius:20px 20px 0 0;padding:16px 16px calc(18px + env(safe-area-inset-bottom))}
.vm-sheet h3{margin:0;font-size:18px;display:flex;justify-content:space-between;align-items:center}
.vm-sheet textarea{width:100%;box-sizing:border-box;margin:10px 0 0;padding:12px;border:1px solid #d5dce6;border-radius:12px;font-size:16px;background:#fff;color:var(--navy)}
.vm-sheet button{width:auto;border:1px solid #d5dce6;background:#f4f6f9;color:var(--navy);border-radius:20px;padding:8px 12px;font-size:13px;font-weight:600;cursor:pointer;margin:8px 6px 0 0}
.vm-sheet button.vm-go{display:block;width:100%!important;background:#c2571b;border:0;color:#fff;border-radius:12px;padding:13px;font-size:15px;margin:12px 0 0}
.vm-sheet button.vm-x{margin:0;border:0;font-size:16px}
.vm-sheet p{font-size:12px;color:var(--muted);margin:8px 0 0;white-space:pre-line}
@media(max-width:420px){.vm-nav a,.vm-nav button{font-size:10px}}
@media(max-width:420px){.vm-index header .brand small{display:none}}
@media(max-width:600px){
 .vm-engine table,.vm-engine tbody{display:block}
 .vm-engine thead{display:none}
 .vm-engine tbody tr{display:grid;grid-template-columns:28px 1fr auto;gap:4px 8px;padding:10px;border-top:1px solid #e8ecf2;align-items:center}
 .vm-engine tbody td{padding:0;border:0}
 .vm-engine td:nth-child(1){grid-column:1;grid-row:1/span 3;align-self:start}
 .vm-engine td:nth-child(2){grid-column:2;grid-row:1}
 .vm-engine td:nth-child(3){grid-column:2/4;grid-row:2}
 .vm-engine td:nth-child(4){grid-column:2;grid-row:3;font-size:12px;color:var(--muted)}
 .vm-engine td:nth-child(4):not(:empty)::before{content:"Ks: "}
 .vm-engine td:nth-child(5){grid-column:3;grid-row:1}
 .vm-engine td:nth-child(6){grid-column:3;grid-row:3;text-align:right}
}
@media(min-width:820px){
 body{padding-bottom:30px}
 .vm-nav{position:sticky;top:0;bottom:auto;height:58px;align-items:center;gap:4px;border:0;background:#050d17;padding:0 max(16px,calc((100% - 1100px)/2))}
 .vm-brand{display:flex;align-items:center;gap:10px;margin-right:auto;color:#fff;font-weight:800;font-size:16px}
 .vm-brand img{height:30px}
 .vm-nav a{flex:0 0 auto;flex-direction:row;gap:7px;font-size:14px;color:#b9c6d6;padding:9px 13px;border-radius:9px}
 .vm-nav svg{width:18px;height:18px}
 .vm-nav a:hover{background:rgba(255,255,255,.08);color:#fff}
 .vm-nav a.on{background:var(--blue);color:#fff}
 .vm-nav button{flex:0 0 auto;flex-direction:row;gap:7px;font-size:14px;color:#fff;background:#c2571b;padding:9px 14px;border-radius:9px}
 .vm-back{align-items:center}
 .vm-sheet{border-radius:18px}
 header{position:relative!important;top:0!important;padding-left:max(16px,calc((100% - 1100px)/2))!important;padding-right:max(16px,calc((100% - 1100px)/2))!important}
 body>.searchwrap,.sheets{top:58px!important}
 body>.searchwrap{padding-left:max(12px,calc((100% - 1100px)/2));padding-right:max(12px,calc((100% - 1100px)/2))}
 main,.list{max-width:1100px!important;margin-left:auto;margin-right:auto}
 .meta{max-width:1100px;margin-left:auto;margin-right:auto}
 .vm-index .list,.vm-vrtule main{display:grid;gap:12px;align-items:start}
 .vm-index .list{grid-template-columns:repeat(auto-fill,minmax(420px,1fr))}
 .vm-index .card{margin:0}
 .vm-index .empty{grid-column:1/-1}
 .vm-vrtule main{grid-template-columns:1fr 1fr;margin-top:6px}
 .vm-vrtule main>.box,.vm-vrtule main>details{margin:0}
 #out{grid-column:1/-1}
 .diagram,table,.secttitle{max-width:1100px;margin-left:auto!important;margin-right:auto!important}
 .card:hover,a.row:hover{transform:translateY(-2px);border-color:var(--blue)}
}`;
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
var I={
 dily:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
 motory:'<path d="M7 3h8l2 6H5zM11 9v8M8 17h6M11 17v4"/>',
 diag:'<path d="M3 12h4l2-6 4 12 2-6h6"/>',
 enc:'<path d="M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1zM12 6v14"/>',
 vrt:'<circle cx="12" cy="12" r="2"/><path d="M12 10C9 6 10 3 13 3s3 4-1 7M14 13c5-1 7 1 6 4s-5 1-6-4M10 13c-2 5-5 6-6 3s2-5 6-3"/>'};
var L=[["index.html","Díly","dily",["index.html"]],["motory.html","Motory","motory",["motory.html","engine.html"]],["diagnostika.html","Diagnostika","diag",["diagnostika.html"]],["encyklopedie.html","Encyklopedie","enc",["encyklopedie.html"]],["vrtule.html","Vrtule","vrt",["vrtule.html"]]];
function context(){
 var v=function(i){var e=document.getElementById(i);return e?(e.value||"").trim():""},c=[];
 var names={index:"vyhledávání dílů",motory:"seznam motorů",engine:"výkresy a díly motoru",diagnostika:"diagnostika",zakazky:"zakázkový list",encyklopedie:"encyklopedie hodnot",vrtule:"konfigurátor vrtulí"};
 c.push("Stránka aplikace: "+(names[page.replace(".html","")]||page));
 var m=new URLSearchParams(location.search).get("model");if(m)c.push("Model motoru: "+m);
 if(v("q"))c.push("Hledaný výraz: "+v("q"));
 var o=document.getElementById("out");if(o&&o.innerText.trim())c.push("Výsledek konfigurátoru:\n"+o.innerText.trim().slice(0,900));
 return c.join("\n");
}
function helper(){
 var d=document.createElement("div");d.className="vm-back";d.hidden=true;
 d.innerHTML='<div class="vm-sheet" role="dialog" aria-label="Pomocník Claude"><h3>Pomocník Claude<button type="button" class="vm-x" aria-label="Zavřít">✕</button></h3><textarea rows="4" placeholder="Popiš motor, sériové číslo, závadu a co jsi naměřil…"></textarea><div><button type="button" data-t="Motor nestartuje. ">Nestartuje</button><button type="button" data-t="Motor se přehřívá. ">Přehřívá se</button><button type="button" data-t="Motor nemá výkon a nedosahuje otáček. ">Nemá výkon</button><button type="button" data-t="Pomoz mi najít správný díl: ">Hledám díl</button></div><button type="button" class="vm-go">Zeptat se Claude ▸</button><p></p></div>';
 document.body.appendChild(d);
 var t=d.querySelector("textarea"),p=d.querySelector("p");
 d.addEventListener("click",function(e){
  var b=e.target.closest("button");
  if(e.target===d||(b&&b.className=="vm-x")){d.hidden=true;return}
  if(!b)return;
  if(b.dataset.t){t.value=b.dataset.t+t.value;t.focus();return}
  if(!t.value.trim()){t.focus();return}
  var q="Jsi pomocník v servisu lodních motorů Mercury (VebrMarine). Odpovídej česky, navrhni postup krok za krokem. Nevymýšlej hodnoty; když si nejsi jistý, napiš to.\n\nDotaz: "+t.value.trim()+"\n\n"+context();
  window.open("https://claude.ai/new?q="+encodeURIComponent(q.slice(0,4000)),"_blank");
 });
 return function(){p.textContent="Otevře se Claude s tvým dotazem, tam ho jen odešleš. Přiloží se:\n"+context();d.hidden=false;t.focus()};
}
function init(){
 document.body.classList.add("vm-"+page.replace(".html",""));
 var n=document.createElement("nav");n.className="vm-nav";
 n.innerHTML='<span class="vm-brand">VebrMarine</span>'+L.map(function(l){return '<a href="'+l[0]+'"'+(l[3].indexOf(page)>=0?' class="on"':'')+'><svg viewBox="0 0 24 24">'+I[l[2]]+'</svg>'+l[1]+'</a>'}).join("")+'<button type="button" class="vm-ask"><svg viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z"/></svg>Claude</button>';
 document.body.insertBefore(n,document.body.firstChild);
 n.querySelector(".vm-ask").onclick=helper();
 if(page=="index.html"||page=="motory.html"){var z=document.createElement("a");z.href="zakazky.html";z.textContent="📋 Zakázky";z.className="vm-jobs";var hd=document.querySelector("header");hd.style.position=getComputedStyle(hd).position=="static"?"relative":hd.style.position;hd.appendChild(z)}
 var logo=new Image();logo.alt="logo";logo.onload=function(){n.querySelector(".vm-brand").prepend(logo)};logo.src="logo.png";
 if(page=="index.html"){var h=new Image();h.className="vm-hero";h.alt="";h.onload=function(){var hd=document.querySelector("header");hd.parentNode.insertBefore(h,hd.nextSibling)};h.src="hero.jpg"}
}
if(document.readyState=="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
