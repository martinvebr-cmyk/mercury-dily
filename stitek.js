// Rozpoznání motoru z fotky štítku nebo čela motoru. Fotku čte Claude přes API klíč z Asistenta (klíč zůstává jen v zařízení).
window.vmStitek=function(){
if(window.vmStitekOpen){window.vmStitekOpen();return}
var get=function(k){try{return localStorage.getItem(k)||""}catch(e){return""}};
var esc=function(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
var loadJs=function(src){return new Promise(function(ok){var s=document.createElement("script");s.src=src;s.onload=s.onerror=ok;document.head.appendChild(s)})};
var st=document.createElement("style");
st.textContent=".vm-st input[type=file]{display:none}.vm-st .pick{display:inline-block;background:#c2571b;color:#fff;border-radius:12px;padding:12px 16px;font-weight:700;font-size:15px;margin:10px 8px 0 0;cursor:pointer}.vm-st .pick.sec{background:#f4f6f9;color:#0a2540;border:1px solid #d5dce6}.vm-st img.pv{display:block;width:100%;max-height:200px;object-fit:contain;border-radius:12px;margin-top:10px;background:#f1f4f8}.vm-st .stat{font-size:14px;margin-top:10px;line-height:1.5}.vm-st .card{background:#f1f4f8;border-radius:12px;padding:10px 12px;margin-top:10px;font-size:14px;line-height:1.5}.vm-st .card a{display:inline-block;margin:6px 12px 0 0;font-size:14px;font-weight:700;color:#0a66c2;text-decoration:none}.vm-st .card small{color:#5f6b7c}.vm-st .card .r{margin-top:2px}.vm-st input[type=password]{width:100%;box-sizing:border-box;padding:10px;border:1px solid #d5dce6;border-radius:10px;font-size:16px;margin-top:8px;background:#fff;color:#0b1c2e}.vm-st summary{cursor:pointer;font-size:13px;font-weight:700;margin-top:12px}";
document.head.appendChild(st);
var d=document.createElement("div");d.className="vm-back";d.hidden=true;
d.innerHTML='<div class="vm-sheet vm-st" role="dialog" aria-label="Štítek motoru"><h3>📷 Štítek motoru<button type="button" class="vm-x" aria-label="Zavřít">✕</button></h3><p>Vyfoť štítek se sériovým číslem, nebo čelo motoru s výkonem a názvem. Aplikace motor najde a ukáže díly, výkresy a náplně. Fotka se pošle ke zpracování Claude, ne nikam jinam.</p><label class="pick">📷 Vyfotit<input type="file" accept="image/*" capture="environment" data-f="1"></label><label class="pick sec">Z galerie<input type="file" accept="image/*" data-f="1"></label><img class="pv" alt="" hidden><div class="stat" role="status"></div><div class="out"></div><details><summary>Nastavení (API klíč)</summary><p>Rozpoznání z fotky používá stejný API klíč jako Asistent Claude (platform.claude.com, platí se podle spotřeby, jedna fotka stojí zlomek koruny). Klíč se uloží jen v tomto zařízení.</p><input type="password" placeholder="Vlož API klíč (sk-ant-…)" autocomplete="off" aria-label="API klíč"><button type="button" data-a="key">Uložit klíč</button></details></div>';
document.body.appendChild(d);
var q=function(s){return d.querySelector(s)},pv=q("img.pv"),stat=q(".stat"),out=q(".out"),det=q("details"),keyIn=q("input[type=password]"),busy=false,MODELS=null,photo="";
var SYS='Jsi pomocník v servisu lodních motorů Mercury. Na fotce je štítek nebo čelo motoru Mercury, Mercury Racing, MerCruiser nebo Quicksilver. Přečti z něj údaje a vyber odpovídající motor ze seznamu. Sériové číslo přepiš přesně, znak po znaku, nic nedomýšlej; co se nedá přečíst, dej null. Odpověz POUZE jedním JSON objektem: {"model":string|null,"hp":number|null,"serial":string|null,"year":string|null,"note":string|null,"matches":[{"slug":string,"confidence":number,"why":string}]}. V matches uveď nejvýše 3 slugy z přiloženého seznamu (formát slug|název|rozsah sériových čísel), nejlepší první. Slug nevymýšlej. Když motor v seznamu nenajdeš, dej prázdné pole.';
function shrink(file){return new Promise(function(ok,no){var u=URL.createObjectURL(file),i=new Image();i.onload=function(){var k=Math.min(1,1600/Math.max(i.naturalWidth,i.naturalHeight)),c=document.createElement("canvas");c.width=Math.round(i.naturalWidth*k);c.height=Math.round(i.naturalHeight*k);c.getContext("2d").drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c.toDataURL("image/jpeg",0.85))};i.onerror=function(){URL.revokeObjectURL(u);no()};i.src=u})}
function models(){
 if(MODELS)return Promise.resolve(MODELS);
 var bad=/TABLE OF|Decals|LITERATURE|Gasket|Pump\/|OIL|Oil Filter|BLACKTRAC/;
 return Promise.all(["models","models_extra"].map(function(n){return fetch("engine/"+n+".json").then(function(r){return r.json()}).catch(function(){return[]})})).then(function(a){MODELS=a[0].concat(a[1]).filter(function(x){return x&&x.slug&&!bad.test(x.name)});return MODELS});
}
function call(key,body){
 return fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"content-type":"application/json","x-api-key":key,"anthropic-version":"2023-06-01","anthropic-dangerous-direct-browser-access":"true"},body:JSON.stringify(body)}).then(function(r){return r.json().then(function(j){
  if(!r.ok){var m=(j.error&&j.error.message)||"";throw new Error(r.status===401?"Klíč není platný. Zkontroluj ho v Nastavení.":r.status===429?"Příliš mnoho dotazů nebo vyčerpaný limit. Zkus to za chvíli.":/credit/i.test(m)?"Na účtu API není kredit. Dobij ho na platform.claude.com.":"Chyba služby ("+r.status+"): "+m)}
  return j})},function(){throw new Error("Bez internetu to nejde, fotku musí přečíst Claude.")});
}
function addBoat(m,serial){
 var b={id:Date.now(),log:[],motor:m.name,serial:serial||"",upd:Date.now()},a=[];
 try{a=JSON.parse(localStorage.getItem("vmBoats"))||[]}catch(e){}
 a.push(b);
 try{localStorage.setItem("vmBoats",JSON.stringify(a))}catch(e){alert("Nepodařilo se uložit.");return}
 var go=function(){location.href="lode.html?boat="+encodeURIComponent(b.id)};
 if(!photo||!window.indexedDB){go();return}
 var r=indexedDB.open("vmPhotos",1);
 r.onupgradeneeded=function(){r.result.createObjectStore("p",{keyPath:"id"}).createIndex("boat","boat")};
 r.onerror=go;
 r.onsuccess=function(){var now=Date.now(),t=r.result.transaction("p","readwrite");t.objectStore("p").put({id:now*100,boat:b.id,time:now,data:photo,note:"Štítek motoru"});t.oncomplete=go;t.onerror=t.onabort=go};
}
function show(j){
 var by={};MODELS.forEach(function(x){by[x.slug]=x});
 var rd=[];if(j.model)rd.push("model "+esc(j.model));if(j.hp)rd.push(esc(j.hp)+" HP");if(j.serial)rd.push("S/N <b>"+esc(j.serial)+"</b>");if(j.year)rd.push("rok "+esc(j.year));
 var h='<div class="card"><b>Přečteno z fotky</b><div class="r">'+(rd.length?rd.join(" · "):"nepodařilo se nic spolehlivě přečíst")+'</div>'+(j.note?'<small>'+esc(j.note)+'</small>':"")+'<br><small>Údaje zkontroluj proti štítku, hlavně sériové číslo.</small></div>';
 var ms=(j.matches||[]).filter(function(m){return m&&by[m.slug]}).slice(0,3);
 if(!ms.length)h+='<div class="card">Motor jsem v databázi nenašel. Zkus ho vyhledat ručně v <a href="motory.html">Motorech</a> podle výkonu a názvu.</div>';
 var fill=window.vmFill;
 ms.forEach(function(m,i){
  var x=by[m.slug],u=encodeURIComponent(x.slug),rows=fill?fill(x.slug,x.name).rows:[];
  h+='<div class="card"><b>'+(i?"Možná také: ":"Nejspíš: ")+esc(x.name)+'</b>'+(typeof m.confidence==="number"?' <small>('+Math.round(m.confidence)+' % jistota)</small>':"")+(m.why?'<br><small>'+esc(m.why)+'</small>':"")+(x.sn?'<br><small>Sériová čísla: '+esc(x.sn)+'</small>':"")+
   rows.map(function(r){return '<div class="r"><small>'+esc(r[0])+':</small> '+esc(r[1])+'</div>'}).join("")+
   '<br><a href="servis.html?model='+u+'">🔧 Servis, díly, náplně</a><a href="engine.html?model='+u+'">📐 Výkresy a díly</a><a href="diagnostika.html">🩺 Diagnostika</a><a href="encyklopedie.html">📘 Encyklopedie</a><a href="#" data-b="'+i+'">➕ Zapsat do Evidence lodí</a></div>';
 });
 out.innerHTML=h;
 out.onclick=function(e){var a=e.target.closest("[data-b]");if(!a)return;e.preventDefault();addBoat(by[ms[+a.dataset.b].slug],j.serial)};
}
function run(file){
 if(busy||!file)return;
 var key=get("vmKey");
 out.textContent="";stat.textContent="Zpracovávám fotku…";
 shrink(file).then(function(data){
  photo=data;pv.src=data;pv.hidden=false;
  if(!key){stat.textContent="Chybí API klíč. Vlož ho dole v Nastavení (je to stejný klíč jako u Asistenta Claude) a vyfoť znovu.";det.open=true;return}
  busy=true;stat.textContent="Čtu štítek a hledám motor…";
  return models().then(function(list){
   var body={model:get("vmModel")||"claude-sonnet-5-5",max_tokens:1000,system:SYS,messages:[{role:"user",content:[{type:"image",source:{type:"base64",media_type:"image/jpeg",data:data.split(",")[1]}},{type:"text",text:"Seznam motorů v aplikaci:\n"+list.map(function(x){return x.slug+"|"+x.name+"|"+(x.sn||"")}).join("\n")}]}]};
   return call(key,body);
  }).then(function(r){
   var t=(r.content||[]).map(function(c){return c.text||""}).join(""),a=t.indexOf("{"),b=t.lastIndexOf("}"),j;
   try{j=JSON.parse(t.slice(a,b+1))}catch(e){throw new Error("Odpověď se nepodařilo přečíst, zkus vyfotit znovu a ostřeji.")}
   return (window.vmFill?Promise.resolve():loadJs("naplne.js")).then(function(){stat.textContent="";show(j)});
  });
 }).catch(function(e){stat.textContent=(e&&e.message)||"Fotku se nepodařilo zpracovat."}).then(function(){busy=false});
}
d.addEventListener("click",function(e){
 var b=e.target.closest("button");
 if(e.target===d||(b&&b.className==="vm-x")){d.hidden=true;return}
 if(b&&b.dataset.a==="key"){var k=keyIn.value.trim();if(!/^sk-ant-/.test(k)){alert("Tohle nevypadá jako API klíč (začíná sk-ant-).");return}try{localStorage.setItem("vmKey",k)}catch(x){}keyIn.value="";det.open=false;stat.textContent="Klíč uložen. Vyfoť štítek."}
});
d.addEventListener("change",function(e){var i=e.target;if(i.dataset&&i.dataset.f){run(i.files[0]);i.value=""}});
window.vmStitekOpen=function(){d.hidden=false};
window.vmStitekOpen();
};
