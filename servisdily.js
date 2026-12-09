// Díly základního servisu podle katalogu motoru (stejná logika jako servis.html)
(function(){
var CAT={olej:/^(OIL )?FILTER( ASSEMBLY| ELEMENT)?[\s-]+Oil\b|^OIL FILTER(?!\s*(ADAPT|BRACKET|BASE|COVER|HOUSING|CAP|HOSE|LINE|SCREW|GASKET))\b/i,palivo:/^(FUEL FILTER(?!\s*(ADAPT|BRACKET|BASE|COVER|HOUSING|CAP|HEAD|SCREW|GASKET))|FILTER( ASSEMBLY| ELEMENT)?[\s\/]*(Hose )?Fuel|FILTER KIT\s+Fuel|FILTER\/HOSE Fuel)/i,svicky:/^SPARK PLUG(?!.*(Wire|Boot|Cap|Lead))/i,anody:/^ANODE( KIT)?\b/i,termostat:/^THERMOSTAT(?!\s+Oil)(?!.*(COVER|HOUSING GASKET|Dump))(?! HOUSING)/i,remen:/^(V )?BELT\b(?!\s*(TENSIONER|Timing|Oil Pump))|^DRIVE BELT/i,impeller:/^IMPELLER(?!\s*HOUSING)|^REPAIR KIT\s+(Water Pump|Impeller)|^WATER PUMP( REPAIR)? KIT/i,tesneni:/^SEAL KIT\s+Gear/i,manzety:/^BELLOWS/i,pcv:/^(VALVE PCV|PCV)/i};
var NOTE=[["impeller",/\b([0-9A-Z]{6,12}) +((?:COMPLETE )?WATER PUMP REPAIR KIT|REPAIR KIT +Water Pump(?: Impeller|-Upper)?)/gi],["tesneni",/\b([0-9A-Z]{6,12}) +(SEAL KIT +Gear Housing|GEARCASE SEAL KIT)/gi]];
var LAB={olej:"Olejový filtr",palivo:"Palivové filtry",svicky:"Zapalovací svíčky",impeller:"Impeller a sady vodního čerpadla",anody:"Anody",termostat:"Termostat",remen:"Řemen",tesneni:"Těsnicí sada převodovky",manzety:"Manžety",pcv:"PCV ventil"};
var get=function(u){return fetch(u).then(function(r){return r.json()})};
function collect(slug,out){
 var jet=/jet/i.test(slug);
 if(!slug)return Promise.resolve();
 return get("engine/"+slug+"/model.json").then(function(d){
  d.sheets.forEach(function(s){
   if(/tool/i.test(s.title)||(!jet&&/jet pump/i.test(s.title)))return;
   s.parts.forEach(function(p){
    var t=p.desc||"",head=t.split(/ --? ?\d{4} | PART NOTES| \d+ NSS | NS \d{4} /)[0].trim();
    function add(k,num,name){if(!num||num==="NSS"||(k==="remen"&&/valve|camshaft|timing/i.test(s.title)))return;out[k]=out[k]||{};if(!out[k][num])out[k][num]={name:name,sheet:s.title,img:s.img,ref:p.ref}}
    Object.keys(CAT).forEach(function(k){if(CAT[k].test(head)||(k==="palivo"&&/^FILTER$/i.test(head)&&/fuel|carburet/i.test(s.title)))add(k,p.num,head)});
    NOTE.forEach(function(n){var m,re=new RegExp(n[1].source,"gi");while((m=re.exec(t)))if(/\d{4}/.test(m[1]))add(n[0],m[1],m[2])});
   });
  });
 }).catch(function(){});
}
window.vmParts=function(slug){var out={};return collect(slug,out).then(function(){return out})};
window.vmPartLabels=LAB;
})();
