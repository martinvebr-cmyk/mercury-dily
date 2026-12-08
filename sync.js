// Společný archiv lodí: soukromý repozitář na GitHubu. Klíč zadává uživatel a zůstává jen v zařízení.
(function(){
if(window.vmSync)return;
var API="https://api.github.com";
var get=function(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}};
var set=function(k,v){localStorage.setItem(k,JSON.stringify(v))};
var running=false,again=false,timer=null,status="";
function say(t){status=t;var e=document.getElementById("sstat");if(e)e.textContent=t}
function fail(msg,code){var e=new Error(msg);e.code=code;return e}
function api(c,path,method,body){
 return fetch(API+"/repos/"+c.repo+path,{method:method||"GET",cache:"no-store",headers:{Authorization:"Bearer "+c.token,Accept:"application/vnd.github+json"},body:body?JSON.stringify(body):undefined}).then(function(r){
  if(r.ok)return r.json();
  var m=r.status===401?"Klíč neplatí nebo mu vypršela platnost.":r.status===404?"Archiv nenalezen, nebo k němu klíč nemá přístup.":r.status===403||r.status===429?"GitHub teď požadavek odmítl (práva klíče nebo příliš mnoho požadavků).":"Chyba GitHubu "+r.status+".";
  throw fail(m,r.status);
 },function(){throw fail("Bez internetu – změny se odešlou později.",0)});
}
function b64(s){var u=new TextEncoder().encode(s),o="";for(var i=0;i<u.length;i+=32768)o+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(o)}
function unb64(s){var a=atob(s.replace(/\s/g,"")),u=new Uint8Array(a.length);for(var i=0;i<a.length;i++)u[i]=a.charCodeAt(i);return new TextDecoder().decode(u)}
function blob(c,sha){return api(c,"/git/blobs/"+sha).then(function(r){return JSON.parse(unb64(r.content))})}
function put(c,path,obj,sha){var b={message:"Synchronizace",content:b64(JSON.stringify(obj))};if(sha)b.sha=sha;return api(c,"/contents/"+path,"PUT",b)}
// stejná data = stejný text, bez ohledu na pořadí
function canon(v){if(Array.isArray(v))return"["+v.map(canon).join(",")+"]";if(v&&typeof v==="object")return"{"+Object.keys(v).sort().map(function(k){return JSON.stringify(k)+":"+canon(v[k])}).join(",")+"}";return JSON.stringify(v===undefined?null:v)}
var byId=function(a,b){return String(a.id).localeCompare(String(b.id))};
function same(a,b){var n=function(d){return canon({del:d.del,boats:d.boats.map(function(x){return Object.assign({},x,{log:(x.log||[]).slice().sort(byId)})}).sort(byId)})};return n(a)===n(b)}
// sloučení: novější karta lodě vyhrává, servisní záznamy se spojí, smazané zůstane smazané
function merge(a,b){
 var del={};[a.del,b.del].forEach(function(d){Object.keys(d||{}).forEach(function(k){del[k]=Math.max(del[k]||0,d[k])})});
 var map={},order=[];
 a.boats.concat(b.boats).forEach(function(x){
  if(!x||!x.id)return;
  var o=map[x.id];if(!o){map[x.id]=x;order.push(x.id);return}
  var nw=(x.upd||0)>(o.upd||0)?x:o,old=nw===x?o:x,log=(nw.log||[]).slice();
  (old.log||[]).forEach(function(r){if(!log.some(function(y){return y.id===r.id}))log.push(r)});
  map[x.id]=Object.assign({},nw,{log:log});
 });
 var boats=order.map(function(id){return map[id]}).filter(function(x){return!(del["b"+x.id]&&del["b"+x.id]>=(x.upd||0))}).map(function(x){return Object.assign({},x,{log:(x.log||[]).filter(function(r){return!del["l"+x.id+":"+r.id]})})});
 return{boats:boats,del:del};
}
function local(){return{boats:get("vmBoats",[]),del:get("vmDel",{})}}
var dbp;
function db(){return dbp||(dbp=new Promise(function(ok,no){var r=indexedDB.open("vmPhotos",1);r.onupgradeneeded=function(){r.result.createObjectStore("p",{keyPath:"id"}).createIndex("boat","boat")};r.onsuccess=function(){ok(r.result)};r.onerror=function(){dbp=null;no(r.error)}}))}
function run(mode,fn){return db().then(function(d){return new Promise(function(ok,no){var t=d.transaction("p",mode),q=fn(t.objectStore("p"));t.oncomplete=function(){ok(q&&q.result)};t.onerror=t.onabort=function(){no(t.error)}})})}
var okPhoto=function(p){return p&&p.id&&p.boat&&/^data:image\/jpeg;base64,/.test(p.data)};

async function once(c){
 var out={boats:false,photos:false};
 var info=await api(c,"");
 if(info.private!==true)throw fail("Archiv není soukromý. Data zákazníků do veřejného repozitáře neposílám.",-1);
 var files={};
 try{(await api(c,"/git/trees/"+encodeURIComponent(info.default_branch)+"?recursive=1")).tree.forEach(function(f){if(f.type==="blob")files[f.path]=f.sha})}
 catch(e){if(e.code!==409&&e.code!==404)throw e}
 var sha=files["boats.json"],remote={boats:[],del:{}};
 if(sha){var d=await blob(c,sha);remote={boats:Array.isArray(d.boats)?d.boats:[],del:d.del||{}}}
 // čtení a zápis místních dat bez čekání mezi nimi, aby se nic nepřepsalo
 var mine=local(),m=merge(mine,remote);
 if(!same(mine,m)){set("vmBoats",m.boats);set("vmDel",m.del);out.boats=true}
 if(!sha&&(m.boats.length||Object.keys(m.del).length)||sha&&!same(m,remote))await put(c,"boats.json",m,sha);

 var state=get("vmSyncP",{}),all=await run("readonly",function(s){return s.getAll()}),have={},ids={};
 all.forEach(function(p){have[p.id]=p;ids[p.id]=1});
 Object.keys(files).forEach(function(f){var x=/^photos\/(\d+)\.json$/.exec(f);if(x)ids[x[1]]=1});
 var list=Object.keys(ids),n=0;
 for(var id of list){
  var path="photos/"+id+".json",rs=files[path],p=have[id],st=state[id]||{};
  var gone=m.del["p"+id];
  if(gone&&!(p&&(p.upd||0)>gone)){
   if(rs)await api(c,"/contents/"+path,"DELETE",{message:"Synchronizace",sha:rs});
   if(p){await run("readwrite",function(s){s.delete(p.id)});out.photos=true}
   delete state[id];
  }else{
   if(rs&&(!p||st.sha!==rs)){
    say("Stahuji fotky… "+(++n));
    var r=await blob(c,rs);
    if(okPhoto(r)){
     if(!p||(r.upd||0)>(p.upd||0)){await run("readwrite",function(s){s.put(r)});p=r;out.photos=true}
     st={sha:rs,upd:r.upd||0};state[id]=st;
    }
   }
   if(p&&(!rs||(p.upd||0)>(st.upd||0))){
    say("Odesílám fotky… "+(++n));
    var res=await put(c,path,p,rs);
    state[id]={sha:res.content.sha,upd:p.upd||0};
   }
  }
  set("vmSyncP",state);
 }
 return out;
}
async function sync(){
 var c=get("vmSync",null);if(!c)return;
 if(running){again=true;return}
 running=true;say("Synchronizuji…");
 var changed={boats:false,photos:false};
 try{
  for(var t=0;;t++){
   try{var o=await once(c);changed.boats=changed.boats||o.boats;changed.photos=changed.photos||o.photos;break}
   catch(e){if((e.code===409||e.code===422)&&t<3)continue;throw e}
  }
  var now=new Date();set("vmSyncAt",now.getTime());say("Synchronizováno "+now.toLocaleString("cs-CZ")+" · lodí: "+get("vmBoats",[]).length);
 }catch(e){say(e.code===undefined?"Synchronizace se nepovedla: "+e.message:e.message)}
 running=false;
 if(changed.boats||changed.photos)dispatchEvent(new CustomEvent("vmsync",{detail:changed}));
 if(again){again=false;sync()}
}
function touch(){if(!get("vmSync",null))return;clearTimeout(timer);timer=setTimeout(sync,4000)}

// nastavení na stránce Evidence lodí
function panel(){
 var box=document.getElementById("syncbox");if(!box)return;
 var c=get("vmSync",null),where=document.getElementById("where");
 if(where)where.textContent=c?"Lodě a fotky se ukládají v tomto zařízení a ve vašem soukromém archivu na GitHubu.":"Údaje i fotky jsou zatím jen v tomto zařízení. Zapni společný archiv, nebo je přenášej zálohou.";
 box.innerHTML=c?'<h3>Společný archiv: zapnutý</h3><small id="sinfo"></small><div id="sstat" role="status"></div><button type="button" id="snow">Synchronizovat teď</button><button type="button" class="sec" id="soff">Vypnout na tomto zařízení</button>'
  :'<h3>Společný archiv (všechna zařízení)</h3><label>Soukromý repozitář<input id="srepo" autocomplete="off" autocapitalize="none" value="martinvebr-cmyk/mercury-data"></label><label>Přístupový klíč (token)<input id="stok" type="password" autocomplete="off"></label><button type="button" id="son">Zapnout synchronizaci</button><div id="sstat" role="status"></div>';
 say(status);
 if(c){
  document.getElementById("sinfo").textContent=c.repo;
  document.getElementById("snow").onclick=sync;
  document.getElementById("soff").onclick=function(){if(!confirm("Vypnout synchronizaci? Data v zařízení i v archivu zůstanou."))return;localStorage.removeItem("vmSync");localStorage.removeItem("vmSyncP");status="";panel()};
 }else document.getElementById("son").onclick=function(){
  var repo=document.getElementById("srepo").value.trim(),token=document.getElementById("stok").value.trim(),btn=this;
  if(!/^[\w.-]+\/[\w.-]+$/.test(repo)||!token){say("Vyplň repozitář (účet/název) a klíč.");return}
  btn.disabled=true;say("Ověřuji…");
  api({repo:repo,token:token},"").then(function(info){
   if(info.private!==true)throw new Error("Tento repozitář je veřejný. Vyber soukromý.");
   set("vmSync",{repo:repo,token:token});localStorage.removeItem("vmSyncP");
   if(navigator.storage&&navigator.storage.persist)navigator.storage.persist();
   status="";panel();sync();
  }).catch(function(e){btn.disabled=false;say(e.message)});
 };
}
window.vmSync={now:sync,touch:touch};
panel();
setTimeout(sync,300);
addEventListener("online",sync);
document.addEventListener("visibilitychange",function(){if(document.visibilityState==="visible")sync()});
setInterval(function(){if(document.visibilityState==="visible")sync()},120000);
})();
