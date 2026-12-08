// Fotky k lodím (IndexedDB v zařízení, volitelně i společný archiv – sync.js).
(function(){
// co bylo smazáno, aby se to ze společného archivu nevrátilo
function tombs(){try{return JSON.parse(localStorage.getItem("vmDel"))||{}}catch(e){return{}}}
window.vmTombed=function(k){return!!tombs()[k]};
window.vmTomb=function(keys){var d=tombs(),t=Date.now();keys.forEach(function(k){d[k]=t});try{localStorage.setItem("vmDel",JSON.stringify(d))}catch(e){}};
var touch=function(){if(window.vmSync)vmSync.touch()};
var dbp;
function db(){return dbp||(dbp=new Promise(function(ok,no){var r=indexedDB.open("vmPhotos",1);r.onupgradeneeded=function(){r.result.createObjectStore("p",{keyPath:"id"}).createIndex("boat","boat")};r.onsuccess=function(){ok(r.result)};r.onerror=function(){dbp=null;no(r.error)}}))}
function run(mode,fn){return db().then(function(d){return new Promise(function(ok,no){var t=d.transaction("p",mode),q=fn(t.objectStore("p"));t.oncomplete=function(){ok(q&&q.result)};t.onerror=t.onabort=function(){no(t.error)}})})}
function of(boat){return run("readonly",function(s){return s.index("boat").getAll(boat)})}
function shrink(file){return new Promise(function(ok,no){var u=URL.createObjectURL(file),i=new Image();i.onload=function(){var k=Math.min(1,1600/Math.max(i.naturalWidth,i.naturalHeight)),c=document.createElement("canvas");c.width=Math.round(i.naturalWidth*k);c.height=Math.round(i.naturalHeight*k);c.getContext("2d").drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c.toDataURL("image/jpeg",0.8))};i.onerror=function(){URL.revokeObjectURL(u);no()};i.src=u})}
var $=function(i){return document.getElementById(i)},boat=null,list=[],n=0;
var day=function(t){return new Date(t).toLocaleDateString("cs-CZ")};
function draw(){
 var id=boat;
 return of(id).then(function(r){
  if(id!==boat)return;
  list=r.sort(function(a,b){return b.time-a.time});n=list.length;
  var g=$("pgrid");g.textContent="";
  list.forEach(function(p){var b=document.createElement("button");b.type="button";b.className="ph";var i=new Image();i.src=p.data;i.alt="Fotka "+day(p.time);var s=document.createElement("small");s.textContent=day(p.time)+(p.note?" · "+p.note:"");b.append(i,s);b.onclick=function(){big(p)};g.appendChild(b)});
  $("pmsg").textContent=n?"":"Zatím žádná fotka.";
 }).catch(function(){$("pmsg").textContent="Fotky se v tomto prohlížeči nedají ukládat (anonymní režim?)."});
}
function big(p){
 var d=document.createElement("div");d.className="pbig";
 var i=new Image();i.src=p.data;i.alt="";
 var t=document.createElement("input");t.value=p.note||"";t.placeholder="Popis fotky (např. poškozená vrtule)";t.setAttribute("aria-label","Popis fotky");
 var bar=document.createElement("div");
 var btn=function(txt,cls,fn){var b=document.createElement("button");b.type="button";b.className=cls;b.textContent=txt;b.onclick=fn;bar.appendChild(b)};
 var close=function(){d.remove();draw()};
 btn("Zavřít","sec",function(){var v=t.value.trim();if(v===(p.note||"")){close();return}p.note=v;p.upd=Date.now();run("readwrite",function(s){s.put(p)}).then(touch).then(close,close)});
 btn("Uložit / sdílet","sec",function(){var a=atob(p.data.split(",")[1]),u=new Uint8Array(a.length);for(var k=0;k<a.length;k++)u[k]=a.charCodeAt(k);var f=new File([u],"lod-"+p.id+".jpg",{type:"image/jpeg"});
  if(navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f]}).catch(function(){});return}
  var l=document.createElement("a");l.href=p.data;l.download=f.name;document.body.appendChild(l);l.click();l.remove()});
 btn("Smazat","del",function(){if(confirm("Smazat tuto fotku?")){vmTomb(["p"+p.id]);run("readwrite",function(s){s.delete(p.id)}).then(touch).then(close,close)}});
 d.append(i,t,bar);document.body.appendChild(d);
}
function add(files){
 var id=boat,all=Array.prototype.slice.call(files),bad=0,seq=Promise.resolve();
 if(!id||!all.length)return;
 $("pmsg").textContent="Ukládám…";
 if(navigator.storage&&navigator.storage.persist)navigator.storage.persist();
 all.forEach(function(f,k){seq=seq.then(function(){return shrink(f).then(function(data){var now=Date.now();return run("readwrite",function(s){s.put({id:now*100+k%100,boat:id,time:now,data:data,note:""})})}).catch(function(){bad++})})});
 seq.then(touch).then(draw).then(function(){if(bad)$("pmsg").textContent="Nepodařilo se uložit fotek: "+bad+"."});
}
["pcam","pgal"].forEach(function(i){$(i).onchange=function(){add(this.files);this.value=""}});
window.vmPhotos={
 show:function(id){boat=id;n=0;$("pgrid").textContent="";$("pmsg").textContent="";draw()},
 count:function(){return n},
 removeBoat:function(id){return of(id).then(function(r){vmTomb(r.map(function(p){return"p"+p.id}));return run("readwrite",function(s){r.forEach(function(p){s.delete(p.id)})})}).then(touch).catch(function(){})},
 all:function(){return run("readonly",function(s){return s.getAll()}).catch(function(){return[]})},
 restore:function(items){return run("readwrite",function(s){items.forEach(function(p){if(p&&p.id&&p.boat&&/^data:image\/jpeg;base64,/.test(p.data)){if(vmTombed("p"+p.id))p.upd=Date.now();s.put(p)}})})}
};
})();
