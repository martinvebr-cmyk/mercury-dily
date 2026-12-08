// Náplně podle názvu motoru. Zdroje: Quicksilver Marine Lubricant Capacity Guide, návody Mercury (4-6 hp, V8, Verado), mercruiserparts.com.
// [vzor, motorový olej, převodovka, doporučený olej]
(function(){
var S="25W-40 (4T lodní, FC-W)",B="Quicksilver High Performance Gear Lube",P="Quicksilver Premium nebo High Performance Gear Lube",V="25W-40 nebo 25W-50 synthetic blend (dle návodu)";
var OB=[
[/^(2\.5|3\.5) HP Carb/,"0,3 l","180 ml",S,P],
[/^(4|5|6) HP (Carb|Propane)/,"0,45 l","195 ml",S,P],
[/^(8|9\.9) HP .*209cc/,"0,8 l","320 ml",S,P],
[/^9\.9 HP Carb \((232|323) ?cc/,"1,0 l","200 ml",S,P],
[/^20 HP Carb/,"1,0 l","370 ml",S,P],
[/^25 HP Carb/,"3,0 l","440 ml (BigFoot)",S,P],
[/^(25|30) HP EFI/,"1,8 l","350 ml; 25 BigFoot 440 ml",S,P],
[/^30 HP Carb 3/,"3,0 l","440 ml; BigFoot 665 ml",S,P],
[/^40 HP (EFI|Carb) 3/,"3,0 l","440 ml; BigFoot 665 ml",S,P],
[/^40 HP (EFI (4|SeaPro)|Carb 4)/,"3,0 l","440 ml; BigFoot 710 ml",S,P],
[/^(50|60) HP EFI (4|SeaPro)/,"3,0 l","340 ml; BigFoot 710 ml",S,P],
[/^50 HP Carb($| BIG)/,"3,0 l","440 ml; BigFoot 665 ml",S,P],
[/^75 HP Carb$/,"5,0 l","665 ml",S,B],
[/^90 HP Carb$/,"5,0 l","710 ml",S,B],
[/^(75|80|90|100) HP EFI( SeaPro)?$/,"do s.č. 1B366822: 4,5 l; 1B366823 až 2B094995: 5,0 l; od 2B094996 (2.1 l): 5,2 l","do 1B366822: 665 ml; od 1B366823: 710 ml",S,B],
[/^115 HP EFI( SeaPro)?$/,"do s.č. 2B094995: 5,0 l; od 2B094996 (2.1 l): 5,2 l","710 ml",S,B],
[/^115 HP EFI Pro XS/,"5,2 l","",S,B],
[/^150 HP EFI( SeaPro)?$/,"6,0 l","780 ml pravotočivá, 545 ml levotočivá",S,B],
[/^150 HP EFI Pro XS/,"6,0 l","",S,B],
[/Verado 4 CYL/,"6,0 l","970 ml",V,B],
[/^225 HP EFI$/,"6,0 l","1150 ml",S,B],
[/Verado 6 CYL/,"7,0 l","4.8\" převodovka 970 ml; 5.44\" non-HD 850 ml, Sportmaster 620 ml, HD 510 ml",V,B],
[/^(350|400) HP (SCi|2\.6L)/,"7,0 l","",V,B],
[/3\.4L V6/,"6,6 l","","10W-30 FC-W",B],
[/^(250|300) HP 4\.6L V8/,"6,6 l s filtrem","720 ml pravotočivá, 680 ml levotočivá (137 mm)","10W-30 FC-W, volitelně 25W-40",B],
[/4\.6L V8/,"6,6 l s filtrem","","10W-30 FC-W, volitelně 25W-40",B]];
var IN=[
[/^(120|140) |^2\.5L|^3\.0L/,"3,8 l"],
[/^(470|165|170) |^3\.7L(?!X)/,"5,2 l"],
[/^(180|190) |^3\.7LX/,"6,15 l"],
[/^4\.3L (MPI|CARB)/,"3,8 l"],
[/^4\.5L/,"4,25 l s filtrem"],
[/^(175|185|205) |^262|^4\.3/,"4,3 l"],
[/^(898|200) |^5\.0L +\(2/,"4,7 l"],
[/^(228|230) |^5\.0LX/,"5,2 l"],
[/^5\.0L MPI/,"4,3 l"],
[/^5\.0L CARB/,"do roku 2002: 5,2 l; od 2002: 4,3 l"],
[/^5\.0L/,"5,2 l"],
[/^350 MAG MPI|^MX 6\.2L|^5\.7L CARB|^5\.7L MPI/,"do roku 2002: 5,2 l; od 2002: 4,3 l"],
[/^260 |^350 MAG|^5\.7/,"5,2 l"],
[/^6\.2L/,"6.2 MPI od 2015: 4,7 l s filtrem; starší verze ověř podle s.č."],
[/^330 /,"do 1981: 5,7 l; 1982-1988: 6,6 l"],
[/^454 MAG\. ALPHA/,"6,6 l"],
[/^(454|7\.4L)/,"1988-1991: 7,6 l; 1992-2001: 6,6 l"],
[/^496/,"8,5 l"],
[/^502/,"1990-1992: 7,6 l; EFI/MPI 1992-2001: 6,6 l"]];
// řady hodnot z Encyklopedie
var ENC=[["f35",/^(2\.5|3\.5) HP/],["f46",/^(4|5|6) HP (Carb|Propane)/],["f89",/^(8|9\.9) HP .*209cc/],["f20c",/^20 HP Carb/],["f15",/^15 HP +EFI/],["f25",/^(25|30) HP EFI/],["f40",/^(40|50|60) HP EFI/],["f115y",/^115 HP EFI$/],["f75",/^(75|80|90|100|115) HP EFI/],["f21",/^(75|80|90|100|115) HP EFI/],["f150",/^150 HP EFI/],["ver",/Verado [46] CYL/],["v6",/3\.4L V6/],["v8",/^(250|300) HP 4\.6L/],["v10",/5\.7L V10/],
["m30",/^(140 |3\.0L)/],["m43",/^4\.3/],["m45",/^4\.5L/],["m57",/^(5\.7|350 MAG)/],["mx62",/^MX 6\.2/],["m6",/^(6\.2|8\.2)/]];
window.vmFill=function(slug,name){
 var n=String(name).replace(/\s+/g," ").trim(),inb=/^engines-gas/.test(slug),rows=[],enc=[];
 if(/Racing|APX|ROS|\d+R HP/i.test(n))return{rows:rows,enc:enc};
 var find=function(t){return t.filter(function(x){return x[0].test(n)})[0]};
 var r=find(inb?IN:OB);
 if(r&&inb)rows=[["Motorový olej – objem",r[1]],["Druh oleje","25W-40 lodní; novější verze s katalyzátorem 10W-30"],["Poznámka","Platí pro verze se Z-pohonem, vestavěné (MIE) se mohou lišit. Hladinu vždy ověř měrkou."]];
 if(r&&!inb){rows=[["Motorový olej – objem",r[1]],["Druh oleje",r[3]],["Převodový olej – množství",r[2]||"neověřeno, viz návod"],["Převodový olej – druh",r[4]]];
  if(/4\.6L V8/.test(n))rows.push(["Utažení","výpustný ventil oleje 15 Nm; šrouby převodovky 11,3 Nm; filtr ¾ až 1 otáčku po dosednutí"]);}
 ENC.forEach(function(e){if(e[1].test(n)&&(/^m/.test(e[0])===inb))enc.push(e[0])});
 return{rows:rows,enc:enc};
};
// náplně Z-pohonů: bez monitoru / kulatý monitor / hranatý monitor
window.vmDrives=[["Alpha One Gen II","1,16 l","1,9 l","1,66 l"],["Bravo One","1,9 l","3,07 l","2,6 l"],["Bravo Two","2,4 l","3,55 l","3,07 l"],["Bravo Three","1,9 l","–","2,84 l"]];
})();
