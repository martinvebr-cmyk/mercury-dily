// Asistent Claude přímo v aplikaci. Klíč k API si uživatel zadá sám, zůstává jen v zařízení.
window.vmAsistent=function(context){
var get=function(s,k){try{return s.getItem(k)||""}catch(e){return""}},put=function(s,k,v){try{v?s.setItem(k,v):s.removeItem(k)}catch(e){}};
var chat=[];try{chat=JSON.parse(get(sessionStorage,"vmChat"))||[]}catch(e){}
var st=document.createElement("style");
st.textContent=".vm-log div{white-space:pre-wrap;word-break:break-word;border-radius:12px;padding:9px 12px;margin-top:8px;font-size:14px;line-height:1.5;background:#f1f4f8}.vm-log .me{background:#dcecfb;margin-left:30px}.vm-log a{display:block;font-size:12px}.vm-sheet input[type=password],.vm-sheet select{width:100%;box-sizing:border-box;padding:10px;border:1px solid #d5dce6;border-radius:10px;font-size:16px;margin-top:8px;background:#fff;color:#0b1c2e}.vm-sheet label{display:block;font-size:13px;margin-top:8px}.vm-sheet summary{cursor:pointer;font-size:13px;font-weight:700;margin-top:10px}.vm-log div.vm-res{white-space:normal;background:none;padding:0}.vm-res section{background:#f1f4f8;border-radius:12px;padding:9px 12px;margin-top:8px;font-size:14px;line-height:1.5}.vm-res h4{margin:0 0 4px;font-size:12px;text-transform:uppercase;color:#5f6b7c}.vm-log .vm-res section div{margin:2px 0;padding:0;background:none}.vm-res section>a{padding:4px 0;font-size:14px;font-weight:700}.vm-res ul,.vm-res ol{margin:4px 0 8px;padding-left:20px}.vm-res small{color:#5f6b7c}";
document.head.appendChild(st);
var d=document.createElement("div");d.className="vm-back";d.hidden=true;
d.innerHTML='<div class="vm-sheet" role="dialog" aria-label="Asistent Claude"><h3>Asistent Claude<button type="button" class="vm-x" aria-label="Zavřít">✕</button></h3><div class="vm-log" aria-live="polite"></div><textarea rows="3" placeholder="Co hledáš? Třeba svíčky Crownline, přehřívá se, 8M0104229…" aria-label="Dotaz"></textarea><div><button type="button" data-t="Motor nestartuje. ">Nestartuje</button><button type="button" data-t="Motor se přehřívá. ">Přehřívá se</button><button type="button" data-t="Motor nemá výkon a nedosahuje otáček. ">Nemá výkon</button><button type="button" data-t="Jaké servisní hodnoty a díly má tento motor? ">Hodnoty a díly</button></div><button type="button" class="vm-go">Najít ▸</button><p></p><button type="button" data-a="find">Hledat v aplikaci</button><button type="button" data-a="new">Nový rozhovor</button><button type="button" data-a="out">Otevřít na claude.ai</button><details><summary>Nastavení asistenta</summary><p>Aby asistent odpovídal přímo tady, potřebuje API klíč z platform.claude.com. Platí se zvlášť podle spotřeby, mimo předplatné Claude. V účtu si nastav měsíční limit útraty. Klíč se uloží jen v tomto zařízení.</p><input type="password" placeholder="Vlož API klíč (sk-ant-…)" autocomplete="off" aria-label="API klíč"><button type="button" data-a="key">Uložit klíč</button><button type="button" data-a="del">Smazat klíč</button><select aria-label="Model"><option value="claude-sonnet-5-5">Sonnet 5.5 (doporučený)</option><option value="claude-haiku-5-5">Haiku 5.5 (nejlevnější)</option><option value="claude-opus-5-5">Opus 5.5 (nejdůkladnější, dražší)</option></select><label><input type="checkbox"> Hledat i na internetu (přesnější, ale dražší)</label></details></div>';
document.body.appendChild(d);
var q=function(s){return d.querySelector(s)},log=q(".vm-log"),t=q("textarea"),info=q("p"),det=q("details"),keyIn=q("input[type=password]"),sel=q("select"),web=q("input[type=checkbox]"),go=q(".vm-go"),busy=false,turn=0;
sel.value=get(localStorage,"vmModel")||"claude-sonnet-5-5";sel.onchange=function(){put(localStorage,"vmModel",sel.value)};
web.checked=get(localStorage,"vmWeb")==="1";web.onchange=function(){put(localStorage,"vmWeb",web.checked?"1":"")};
function bubble(m){var b=document.createElement("div");b.className=m.role==="user"?"me":"";b.textContent=m.text;(m.src||[]).forEach(function(s){if(!/^https:\/\//.test(s[0]))return;var a=document.createElement("a");a.href=s[0];a.target="_blank";a.rel="noopener";a.textContent=s[1]||s[0];b.appendChild(a)});log.appendChild(b);return b}
function redraw(){log.textContent="";chat.forEach(bubble)}
function state(){var k=get(localStorage,"vmKey");q("[data-a=find]").hidden=!k;info.textContent=k?"Odpovědi můžou být chybné, hodnoty ověř v manuálu. Posílá se tvůj dotaz a údaje o vybraném motoru, ne evidence lodí.":"Hledá v datech aplikace: lodě, závady, hodnoty, motory a díly. Pro odpovědi od Claude přímo tady zadej API klíč níže v Nastavení asistenta.";go.textContent=k?"Zeptat se Claude ▸":"Najít v aplikaci ▸"}
var loadJs=function(src){return new Promise(function(ok){var s=document.createElement("script");s.src=src;s.onload=s.onerror=ok;document.head.appendChild(s)})};
// údaje o vybraném motoru z databáze aplikace
function motor(){
 var m=document.getElementById("mot"),slug=new URLSearchParams(location.search).get("model")||(m&&m.value)||"";
 if(!slug)return Promise.resolve("");
 var json=function(n){return fetch("engine/"+n+".json").then(function(r){return r.json()}).catch(function(){return[]})};
 return Promise.all([json("models"),json("models_extra"),window.vmFill?0:loadJs("naplne.js"),fetch("encyklopedie.html").then(function(r){return r.text()}).catch(function(){return""})]).then(function(a){
  var x=a[0].concat(a[1]).filter(function(v){return v.slug===slug})[0];if(!x||!window.vmFill)return"";
  var f=window.vmFill(slug,x.name),out=["Motor: "+x.name];
  f.rows.forEach(function(r){out.push(r[0]+": "+r[1])});
  a[3].split(/\n|hodnoty:./).forEach(function(l){var p=l.split(String.fromCharCode(96))[0].split("|");if(p.length===4&&f.enc.indexOf(p[0])>=0)out.push(p[2]+": "+p[3])});
  var s=document.getElementById("sum");if(s&&s.textContent.trim())out.push("Čísla dílů z aplikace: "+s.innerHTML.replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim().slice(0,1500));
  return out.join("\n").slice(0,7000);
 }).catch(function(){return""});
}
var SYS="Jsi asistent v aplikaci Mercury app pro servis VebrMarine (lodní motory Mercury a MerCruiser). Odpovídej česky, stručně a prakticky, postup krok za krokem. Hodnoty a čísla dílů z údajů aplikace uváděj tak, jak jsou. Hodnoty, které v údajích nejsou, nevymýšlej; když čerpáš z obecných znalostí, řekni to a doporuč ověření v servisním manuálu podle sériového čísla. Piš prostý text bez tabulek a značek markdown. Upozorni na bezpečnostní rizika (palivo, výpary v motorovém prostoru, točící se vrtule).";
function call(key,body,tries){
 return fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"content-type":"application/json","x-api-key":key,"anthropic-version":"2023-06-01","anthropic-dangerous-direct-browser-access":"true"},body:JSON.stringify(body)}).then(function(r){return r.json().then(function(j){
  if(!r.ok){var m=(j.error&&j.error.message)||"";throw new Error(r.status===401?"Klíč není platný. Zkontroluj ho v Nastavení asistenta.":r.status===429?"Příliš mnoho dotazů nebo vyčerpaný limit. Zkus to za chvíli.":/credit/i.test(m)?"Na účtu API není kredit. Dobij ho na platform.claude.com.":"Chyba služby ("+r.status+"): "+m)}
  if(j.stop_reason==="pause_turn"&&tries<3){body.messages.push({role:"assistant",content:j.content});return call(key,body,tries+1).then(function(n){n.content=j.content.concat(n.content);return n})}
  return j})});
}
function find(){
 var text=t.value.trim();if(!text){t.focus();return}
 var wait=bubble({role:"assistant",text:"Hledám…"});
 (window.vmHledej?Promise.resolve():loadJs("hledani.js")).then(function(){return window.vmHledej(text)}).then(function(box){log.textContent="";chat.forEach(bubble);bubble({role:"user",text:text});log.appendChild(box);box.scrollIntoView({block:"nearest"})}).catch(function(){wait.textContent="Hledání se nepovedlo, zkontroluj internet."});
}
function send(){
 var text=t.value.trim(),key=get(localStorage,"vmKey");
 if(!text){t.focus();return}
 if(!key){find();return}
 if(busy)return;busy=true;go.disabled=true;var my=++turn;
 var me={role:"user",text:text};chat.push(me);bubble(me);t.value="";
 var wait=bubble({role:"assistant",text:"Přemýšlím…"});wait.scrollIntoView({block:"nearest"});
 motor().then(function(data){
  var body={model:sel.value,max_tokens:4000,system:SYS+"\n\n"+context()+(data?"\n\nÚdaje z databáze aplikace:\n"+data:""),messages:chat.slice(-12).map(function(m){return{role:m.role,content:m.text}})};
  if(body.messages[0].role!=="user")body.messages.shift();
  if(web.checked)body.tools=[{type:"web_search_20250305",name:"web_search",max_uses:3}];
  return call(key,body,0);
 }).then(function(j){
  if(my!==turn)return;
  var out="",src=[];
  (j.content||[]).forEach(function(c){if(c.type!=="text")return;out+=c.text;(c.citations||[]).forEach(function(s){if(s.url&&!src.some(function(x){return x[0]===s.url}))src.push([s.url,s.title])})});
  if(j.stop_reason==="max_tokens")out+="\n\n(Odpověď byla zkrácena, napiš „pokračuj“.)";
  var a={role:"assistant",text:out.trim()||"Na tohle jsem nedostal odpověď, zkus dotaz přeformulovat.",src:src.slice(0,5)};
  chat.push(a);put(sessionStorage,"vmChat",JSON.stringify(chat.slice(-20)));wait.remove();bubble(a).scrollIntoView({block:"start"});
 }).catch(function(e){
  if(my!==turn)return;
  chat.pop();t.value=text;wait.textContent=e instanceof TypeError?"Nejde se připojit. Zkontroluj internet.":e.message;
 }).then(function(){if(my===turn){busy=false;go.disabled=false}});
}
function outside(text){
 var s="Jsi pomocník v servisu lodních motorů Mercury (VebrMarine). Odpovídej česky, navrhni postup krok za krokem. Nevymýšlej hodnoty; když si nejsi jistý, napiš to.\n\nDotaz: "+text+"\n\n"+context();
 window.open("https://claude.ai/new?q="+encodeURIComponent(s.slice(0,4000)),"_blank");
}
d.addEventListener("click",function(e){
 var b=e.target.closest("button");
 if(e.target===d||(b&&b.className==="vm-x")){d.hidden=true;return}
 if(!b)return;
 if(b.dataset.t){t.value=b.dataset.t+t.value;t.focus();return}
 var a=b.dataset.a;
 if(a==="new"){turn++;busy=false;go.disabled=false;chat=[];put(sessionStorage,"vmChat","");redraw()}
 else if(a==="find")find();
 else if(a==="out"){if(t.value.trim())outside(t.value.trim());else t.focus()}
 else if(a==="key"){var k=keyIn.value.trim();if(!/^sk-ant-/.test(k)){alert("Tohle nevypadá jako API klíč (začíná sk-ant-).");return}put(localStorage,"vmKey",k);keyIn.value="";det.open=false;state()}
 else if(a==="del"){put(localStorage,"vmKey","");keyIn.value="";state()}
 else if(b===go)send();
});
redraw();
return function(){state();d.hidden=false;t.focus()};
};
