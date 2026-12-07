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
function init(){
 document.body.classList.add("vm-"+page.replace(".html",""));
 var n=document.createElement("nav");n.className="vm-nav";
 n.innerHTML='<span class="vm-brand">VebrMarine</span>'+L.map(function(l){return '<a href="'+l[0]+'"'+(l[3].indexOf(page)>=0?' class="on"':'')+'><svg viewBox="0 0 24 24">'+I[l[2]]+'</svg>'+l[1]+'</a>'}).join("");
 document.body.insertBefore(n,document.body.firstChild);
 var logo=new Image();logo.alt="logo";logo.onload=function(){n.querySelector(".vm-brand").prepend(logo)};logo.src="logo.png";
 if(page=="index.html"){var h=new Image();h.className="vm-hero";h.alt="";h.onload=function(){var hd=document.querySelector("header");hd.parentNode.insertBefore(h,hd.nextSibling)};h.src="hero.jpg"}
}
if(document.readyState=="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
