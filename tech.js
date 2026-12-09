(function(){
var INT="Interval podle příruček Mercury: denně kontrola oleje a vrtule; po použití ve slané vodě proplach; každý rok / 100 h výměna oleje a filtru, oleje v převodovce, kontrola anod a termostatu; každé 3 roky / 300 h svíčky, rotor vodního čerpadla, palivový filtr (u některých modelů i řemen).";
var T=[
{hp:[2.5,3.5],n:"2,5 / 3,5",oil:"300 ml · SAE 10W-30 FC-W (alt. 25W-40 polosyntet.)",plug:"NGK DCPR6E · mezera 0,9 mm · moment 27 Nm",gear:"cca 180 ml · Premium Gear Lubricant (92-858058Q01)"},
{hp:[4,5,6],n:"4 / 5 / 6",oil:"450 ml · SAE 10W-30 FC-W (alt. 25W-40 nad 4 °C)",plug:"NGK DCPR6E · mezera 0,9 mm · moment 27 Nm",gear:"195 ml · Mercury Premium nebo High Performance"},
{hp:[8,9.9],n:"8 / 9.9",oil:"800 ml · SAE 10W-30 FC-W (alt. 25W-40 nad 4 °C)",plug:"NGK DCPR6E · mezera 0,9 mm",gear:"320 ml (8/9.9) · 370 ml (Command Thrust / ProKicker)"},
{hp:[15,20],n:"15 / 20 EFI",oil:"1,0 l · SAE 10W-30 FC-W (alt. 25W-40 nad 4 °C)",plug:"NGK DCPR6E · mezera 0,9 mm",gear:"460 ml · Premium Gear Lubricant nebo GL5 SAE 80W-90",fuse:"startér 15 A, regulátor napětí 20 A (mini ATC)"},
{hp:[25,30],n:"25 / 30",oil:"1,8 l · SAE 10W-30 FC-W",plug:"NGK DCPR6E · mezera 0,8–0,9 mm",gear:"350 ml"},
{hp:[40,50,60],n:"40 / 50 / 60",oil:"3,0 l · SAE 10W-30 FC-W (alt. 25W-40)",plug:"Champion RA8HC · mezera 1,0 mm",gear:"340 ml (skříň 83 mm) · 710 ml (skříň 108 mm)",nut:"matice vrtule 75 Nm (skříň 87,3 mm)"},
{hp:[75,80,90,100,115],n:"75 – 115",oil:"5,2 l s výměnou filtru · SAE 10W-30 FC-W (alt. 25W-40)",plug:"NGK ZFR5F · mezera 0,8 mm · klíč 16 mm",gear:"800 ml · Command Thrust: pravá 810 ml, levá 790 ml"},
{hp:[150],n:"150",oil:"6,0 l s výměnou filtru · SAE 10W-30 FC-W (alt. 25W-40)",plug:"NGK ZFR5F · mezera 0,8 mm · moment 27 Nm · klíč 16 mm",gear:"830 ml (pravotočivý)"},
{hp:[175,200,225,250,300],n:"V6 / V8 (175 – 300)",oil:"6,6 l s výměnou filtru · SAE 10W-30 FC-W; SeaPro jen 25W-40",plug:"NGK LKAR7C-9 · mezera 0,9 mm",gear:"V6 175–225: pravá 710 ml, levá 810 ml · V8 250/300: pravá 720 ml, levá 680 ml · SeaPro: pravá 980 ml"}
];
window.vmTech=function(hp){hp=parseFloat(String(hp).replace(",","."));return T.filter(function(x){return x.hp.indexOf(hp)>=0})};
window.vmTechHtml=function(hp,all){var r=all?T:window.vmTech(hp),h="";r.forEach(function(x){h+='<div style="border-top:1px solid #eef2f7;padding:8px 0;font-size:13px;line-height:1.5">'+(all?'<b>'+x.n+' HP</b><br>':"")+"🛢 <b>Olej:</b> "+x.oil+"<br>⚡ <b>Svíčky:</b> "+x.plug+"<br>⚙ <b>Převodovka:</b> "+x.gear+(x.nut?"<br>🔩 <b>Matice:</b> "+x.nut:"")+(x.fuse?"<br>🔌 <b>Pojistky:</b> "+x.fuse:"")+"</div>"});return h?'<div style="margin-top:8px"><b>📘 Technické údaje (z příruček)</b>'+h+'<small>'+INT+"</small></div>":""};
})();
