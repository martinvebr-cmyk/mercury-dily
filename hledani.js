// Hledání v datech aplikace přímo v okně asistenta: lodě, závady, hodnoty, motory, díly. Funguje bez API klíče.
(function(){
var norm=function(s){return String(s==null?"":s).toLowerCase().normalize("NFD").replace(/\p{M}/gu,"")};
var STOP=/^(a|i|o|u|v|s|z|k|na|do|od|po|pro|pri|se|si|je|to|ten|ta|mi|mam|ma|me|mne|jak|jaky|jaka|jake|co|kde|kolik|potrebuji|potrebuju|chci|najdi|najit|motor|motoru|motory|dil|dily|lod|lodi|moje|muj|mou|cislo)$/;
// české kořeny -> anglické názvy v katalogu dílů
var DIL=[[/^(impel|obezn)/,["impeller"]],[/^svic/,["spark plug"]],[/^filtr/,["filter"]],[/^olej/,["oil"]],[/^(paliv|benzin)/,["fuel"]],[/^vzduch/,["air"]],[/^anod/,["anode"]],[/^termostat/,["thermostat"]],[/^remen/,["belt"]],[/^(cerpadl|pump)/,["pump"]],[/^tesnen/,["gasket","seal"]],[/^vrtul/,["propeller"]],[/^civk/,["coil"]],[/^starter/,["starter"]],[/^alternator/,["alternator"]],[/^(manzet|mech)/,["bellows"]],[/^(cidl|senzor|snimac)/,["sensor"]],[/^rele/,["relay"]],[/^pojistk/,["fuse"]],[/^vstrik/,["injector"]],[/^hadic/,["hose"]],[/^lozisk/,["bearing"]],[/^naboj/,["hub"]],[/^(vod|chlaz)/,["water"]],[/^karbur/,["carburetor"]],[/^rozdelov/,["distributor"]],[/^palec/,["rotor"]],[/^vik/,["cap","cover"]],[/^sada/,["kit"]]];
var cache={};
function txt(u){return cache[u]||(cache[u]=fetch(u).then(function(r){if(!r.ok)throw 0;return r.text()}).catch(function(){delete cache[u];return""}))}
function json(u){return txt(u).then(function(t){try{return JSON.parse(t)}catch(e){return null}})}
function js(u){return new Promise(function(ok){var s=document.createElement("script");s.src=u;s.onload=s.onerror=ok;document.head.appendChild(s)})}
// kmen slova kvůli českému skloňování
function stem(w){return /\d/.test(w)||w.length<5?w:w.slice(0,Math.max(4,w.length-2))}
function score(hay,st){var n=0;st.forEach(function(s){if(hay.indexOf(s)>=0)n++});return n}
function top(list,st,hay,max){var need=Math.max(1,Math.ceil(st.length/2));return list.map(function(x){var h=norm(hay(x));return[score(h,st),x]}).filter(function(a){return a[0]>=need}).sort(function(a,b){return b[0]-a[0]}).slice(0,max).map(function(a){return a[1]})}
function el(tag,text,cls){var e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;return e}
function link(href,text){var a=el("a",text);a.href=href;return a}
var kc=function(p){return p==null?"cena na dotaz":p.toLocaleString("cs-CZ")+" Kč"};
function boats(){try{return(JSON.parse(localStorage.getItem("vmBoats"))||[]).filter(function(b){return b&&!b.del})}catch(e){return[]}}

window.vmHledej=function(query){
 var words=norm(query).split(/[^a-z0-9.\-]+/).map(function(w){return w.replace(/^[.\-]+|[.\-]+$/g,"")}).filter(function(w){return w&&!STOP.test(w)&&(w.length>1)});
 var box=el("div",null,"vm-res");
 if(!words.length){box.appendChild(el("p","Napiš, co hledáš, třeba „svíčky Crownline“ nebo „přehřívá se“."));return Promise.resolve(box)}
 return Promise.all([json("engine/models.json"),json("engine/models_extra.json"),txt("diagnostika.html"),txt("encyklopedie.html"),window.vmFill?0:js("naplne.js")]).then(function(a){
  var models=(a[0]||[]).concat(a[1]||[]);
  // loď z evidence podle jména, majitele nebo sériového čísla
  var boat=boats().filter(function(b){var h=norm([b.name,b.type,b.owner,b.serial,b.serial2,b.reg].join(" "));return words.some(function(w){return w.length>2&&h.indexOf(stem(w))>=0})})[0];
  var rest=words.filter(function(w){return!boat||norm([boat.name,boat.type,boat.owner,boat.serial,boat.serial2,boat.reg].join(" ")).indexOf(stem(w))<0});
  var par=new URLSearchParams(location.search).get("model"),model=null;
  if(boat&&boat.motor)model=models.filter(function(m){return norm(m.name)===norm(boat.motor)})[0]||null;
  if(!model&&!boat&&par)model=models.filter(function(m){return m.slug===par})[0]||null;
  var st=rest.map(stem);
  var sec=function(title){var d=el("section");d.appendChild(el("h4",title));box.appendChild(d);return d};
  if(boat){var s=sec("Loď z evidence");s.appendChild(el("b",boat.name||boat.type||"Loď"));s.appendChild(el("div",[boat.motor,boat.serial&&"S/N "+boat.serial,boat.serial2&&"2. S/N "+boat.serial2,boat.hours&&boat.hours+" mth"].filter(Boolean).join(" · ")));s.appendChild(link("lode.html","Otevřít evidenci lodí ▸"))}
  var fill=model&&window.vmFill?window.vmFill(model.slug,model.name):null;
  if(model){var m=sec("Motor");m.appendChild(link("engine.html?model="+encodeURIComponent(model.slug),model.name+" – výkresy a díly ▸"));
   if(fill&&(!st.length||st.some(function(w){return/^(olej|napl|prevo|servi|hodno)/.test(w)})))fill.rows.forEach(function(r){m.appendChild(el("div",r[0]+": "+r[1]))})}
  // hodnoty z encyklopedie
  var enc=[],block=(a[3].match(/hodnoty:`([\s\S]*?)`/)||[])[1]||"";
  block.split("\n").forEach(function(l){var p=l.split("|");if(p.length===4)enc.push(p)});
  var mine=fill?enc.filter(function(p){return fill.enc.indexOf(p[0])>=0}):[];
  var hv=st.length?top(mine,st,function(p){return p[2]+" "+p[3]},8):mine.slice(0,10);
  if(hv.length){var h=sec("Hodnoty pro tento motor");hv.forEach(function(p){h.appendChild(el("div",p[2]+": "+p[3]))});h.appendChild(el("small","Před prací ověř v manuálu podle sériového čísla."))}
  // závady z diagnostiky
  var P=[];try{var src=a[2].match(/const P=(\[[\s\S]*?\n\]);/);if(src)P=new Function("return "+src[1])()}catch(e){}
  var dg=st.length?top(P,st,function(x){return x[1]+" "+x[2]},12):[];
  // shoda v názvu závady má přednost před shodou v projevech
  dg=dg.map(function(x,i){return[score(norm(x[1]),st),i,x]}).sort(function(a,b){return b[0]-a[0]||a[1]-b[1]}).slice(0,4).map(function(a){return a[2]});
  if(dg.length){var g=sec("Závady a postup");dg.forEach(function(x){var d=el("details");d.appendChild(el("summary",x[1]));var clean=function(t){return t.replace(/^\+/,"")};
    if(x[3].length){d.appendChild(el("b","Možné příčiny"));var u=el("ul");x[3].forEach(function(c){u.appendChild(el("li",clean(c)))});d.appendChild(u)}
    d.appendChild(el("b","Postup"));var o=el("ol");x[4].forEach(function(c){o.appendChild(el("li",clean(c)))});d.appendChild(o);g.appendChild(d)})}
  // motory podle názvu
  if(!model){var mm=words.filter(function(w){return/\d/.test(w)});if(mm.length){var f=models.filter(function(x){var n=norm(x.name);return words.filter(function(w){return/\d|efi|verado|mpi|mag|carb|pro|seapro/.test(w)}).every(function(w){return n.indexOf(w)>=0})}).slice(0,8);
     if(f.length){var q=sec("Motory v aplikaci");f.forEach(function(x){q.appendChild(link("engine.html?model="+encodeURIComponent(x.slug),x.name+" ▸"))})}}}
  // díly: české slovo přeložit, kód dílu hledat přímo
  var groups=[];rest.forEach(function(w){var hit=DIL.filter(function(d){return d[0].test(w)})[0];if(hit)groups.push(hit[1]);else if(/^[a-z0-9\-]{5,}$/.test(w)&&/\d{3}/.test(w))groups.push([w])});
  if(!groups.length)return box;
  var match=function(h){return groups.every(function(g){return g.some(function(t){return h.indexOf(t)>=0})})};
  var show=function(title,list){var p=sec(title);list.slice(0,10).forEach(function(x){var r=el("div",null,"vm-part");r.appendChild(el("b",x.c));r.appendChild(el("span"," "+x.n+" · "+kc(x.p)+(x.r?" · Recmar":"")));p.appendChild(r)});if(list.length>10)p.appendChild(el("small","…a dalších "+(list.length-10)+". Upřesni dotaz."))};
  var own=model?json("engine/"+model.slug+"/model.json"):Promise.resolve(null);
  return own.then(function(md){
   var seen={},l=[];((md&&md.sheets)||[]).forEach(function(s){(s.parts||[]).forEach(function(p){if(p.num&&!seen[p.num]&&match(norm(p.desc+" "+p.num))){seen[p.num]=1;l.push({c:p.num,n:p.desc,p:p.price})}})});
   if(l.length){show("Díly z katalogu tohoto motoru",l);return box}
   return json("data.json?v=8").then(function(d){
    var f=(d||[]).filter(function(x){return match(norm(x.n+" "+x.c))}).map(function(x){return{c:x.c,n:x.n,p:x.p,r:x.m==="R"}});
    if(f.length)show(model?"Díly z celého ceníku (u motoru nenalezeno, ověř vhodnost)":"Díly z ceníku",f);return box})});
 }).then(function(b){if(!b.childNodes.length)b.appendChild(el("p","V datech aplikace jsem nic nenašel. Zkus jiné slovo, kód dílu nebo typ motoru."));return b});
};
})();
