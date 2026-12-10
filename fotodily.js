(function(){
var FOTO=null,FALT={},FD={},FM=null,FDM=null,DB=null,CB=[];
function fnorm(c){c=String(c).toUpperCase().replace(/^35-/,"");while(c.slice(0,3)=="REC")c=c.slice(3);return c.replace(/[^A-Z0-9]/g,"")}
function load(cb){if(FOTO)return cb();CB.push(cb);if(CB.length>1)return;
 function j(u){return fetch(u).then(function(r){return r.json()}).catch(function(){return{}})}
 Promise.all([j("eshop_foto.json"),j("engine/recmar_alt.json"),j("dealer_foto.json")]).then(function(x){FOTO=x[0];FALT=x[1];FD=x[2];FM={};FDM={};var k;for(k in FOTO)FM[fnorm(k)]=FOTO[k];for(k in FD)FDM[fnorm(k)]=FD[k];var a=CB;CB=[];a.forEach(function(f){f()})})}
function of(code){var c=[code],k,f;if(FALT[code]&&FALT[code].c)c.push(FALT[code].c);for(k=0;k<c.length;k++){f=FDM[fnorm(c[k])];if(f)return"https://cdn.myshoptet.com/usr/www.dealerwb.cz/user/shop/big/"+encodeURIComponent(f);f=FM[fnorm(c[k])];if(f)return"https://cdn.myshoptet.com/usr/789999.myshoptet.com/user/shop/big/"+encodeURIComponent(f[0])}return null}
function own(code,cb){function g(){try{var r=DB.transaction("p").objectStore("p").get(code);r.onsuccess=function(){cb(r.result||null)};r.onerror=function(){cb(null)}}catch(e){cb(null)}}
 if(DB)return g();try{var q=indexedDB.open("vmPartPhoto",1);q.onupgradeneeded=function(){q.result.createObjectStore("p")};q.onsuccess=function(){DB=q.result;g()};q.onerror=function(){cb(null)}}catch(e){cb(null)}}
window.vmFoto={of:of,own:own,load:load,decorate:function(root){load(function(){root.querySelectorAll("code[data-c]").forEach(function(el){if(el.dataset.ph)return;el.dataset.ph="1";var c=el.dataset.c;own(c,function(d){var u=d||of(c);if(!u)return;var im=new Image();im.alt="";im.loading="lazy";im.style.cssText="width:38px;height:38px;object-fit:contain;border-radius:6px;background:#fff;vertical-align:middle;margin-right:6px;border:1px solid #e3e8ef";im.onerror=function(){im.remove()};im.src=u;el.insertBefore(im,el.firstChild)})})})}};
})();
