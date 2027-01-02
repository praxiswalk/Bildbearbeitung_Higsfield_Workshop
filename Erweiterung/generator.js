'use strict';
const types=[
['Paarübung','Szene mit zwei Personen links, kurze Fragen rechts.'],
['Gruppenübung','Gruppe mit klaren Gesten, daneben Auftrag und Ablauf.'],
['Theorie oder Modell','Das Modell groß darstellen. Achsen, Beziehungen und Begriffe erhalten.'],
['Studie','Kontext, Befund, Einschränkungen und Quelle aus dem Original übernehmen.'],
['Vierer-Raster (2 × 2)','Vier illustrierte Abschnitte im 2×2-Raster mit Überschriften.'],
['Tabelle','Spalten und Zeilen beibehalten, Überschriften deutlich absetzen.'],
['Fallgeschichte','Szenen in Leserichtung mit knappen Bildunterschriften.'],
['Kapiteleinstieg','Großer Titel links, ruhiges Motiv rechts.'],
['Pause oder Impuls','Ruhige Fläche links und Landschaft mit Weg rechts.'],
['Abschluss','Wenige Worte, ruhiges Abschlussmotiv.']
].map(([n,t])=>[n,'',t]);
const refs={},picks=[],initial=types.length;
'use strict';
// Separate IDs keep the indices of older imported templates stable.
const walkStarts={
 module:['Modul Start','Oben mittig eine goldgelbe abgerundete Papierplakette mit der vorhandenen Modulnummer. Darunter der große fette petrolfarbene Titel und der etwas kleinere Untertitel auf Creme. Seitliche Herbstbäume, unten gestaffelte türkise, grüne und petrolfarbene Hügel mit einem geschwungenen goldenen Weg zur Sonne. In die Sonne ein einzelnes zum Thema passendes Papiersymbol integrieren. Den Kompass nur bei Diagnostik oder Orientierung verwenden. Fehlende Modulnummern oder Untertitel weglassen.'],
 moduleQuote:['Modul Start · Zitatkarte','Links zwei schmale senkrechte Papierstreifen in Petrol und Türkis. Oben links ein großer, fetter Titel in Petrol. Darunter eine breite cremefarbene Papierkarte mit leicht unregelmäßiger Kante und weichem Schatten. Zitat in Ziegelrot kursiv und linksbündig, Quelle darunter kleiner und dunkelgrau. Große goldene Anführungszeichen oben links und unten rechts mit Abstand zum Text.'],
 twig:['Abschnitt · Herbstzweig','Zentrierter Titel, darunter ein kurzer goldener Strich. Nur oben links und unten rechts ein kleiner Zweig mit goldenen und rostroten Papierblättern.'],
 hills:['Abschnitt · Horizont','Titel im oberen Drittel zentrieren. Unten auf einem Fünftel der Höhe ruhige Papierhügel in Salbei, Türkis und Petrol mit einer goldenen Sonne. Kein Weg.'],
 quote:['Abschnitt · Zitatkarte','Zwei schmale senkrechte Papierstreifen links in Petrol und Türkis. Titel linksbündig. Vorhandenes Zitat mit Quelle auf einer erhabenen hellen Papierkarte mit goldenen Anführungszeichen. Ohne Zitat keine Karte und keine Anführungszeichen.']
};
function walkStartCanvas(key){
 const canvas=document.createElement('canvas');canvas.width=1600;canvas.height=900;
 const c=canvas.getContext('2d'),gold='#f4b443',ink='#09575c';
 c.shadowColor='#49240444';c.shadowBlur=10;c.shadowOffsetY=6;
 const fill=(color,path)=>{c.fillStyle=color;c.fill(new Path2D(path))};
 const disk=(x,y,r,color)=>{c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=color;c.fill()};
 const box=(x,y,w,h,r,color)=>{c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=color;c.fill()};
 function label(t,y,size,w=1380,font='bold',color=ink,x=800,left=false){
  c.save();c.shadowColor='transparent';c.font=font+' '+size+'px Arial';c.fillStyle=color;c.textAlign=left?'left':'center';c.fillText(t,x,y,w);c.restore()
 }
 c.fillStyle='#fff1d7';c.fillRect(0,0,1600,900);
 function branch(){
  fill('#784626','M-10 159 Q95 47 282 -8 L255 -9 Q82 41 -10 145');
  for(const [x,y,a,col] of [[43,108,.8,gold],[136,46,1,'#bf5c32'],[205,23,.18,gold]]){
   c.save();c.translate(x,y);c.rotate(a);
   fill(col,'M0 0 Q54 -61 133 0 Q55 58 0 0');
   fill('#91521b','M0 0 L123 0 L44 3');c.restore()
  }
 }
 if(key==='moduleQuote'){
  c.fillStyle='#fbefda';c.fillRect(0,0,1600,900);
  let seed=153;
  function paper(x,y,w,h,color){
   const jitter=()=>((seed=Math.imul(seed,16807)>>>0)%6)-3;
   c.beginPath();c.moveTo(x,y);
   for(let i=0;i<w;i+=5)c.lineTo(x+i,y+jitter());
   for(let i=0;i<h;i+=5)c.lineTo(x+w+jitter(),y+i);
   for(let i=w;i>0;i-=5)c.lineTo(x+i,y+h+jitter());
   for(let i=h;i>0;i-=5)c.lineTo(x+jitter(),y+i);
   c.closePath();c.fillStyle=color;c.fill()
  }
  paper(-5,-6,105,914,'#80c4b8');paper(-5,-6,40,914,'#09575c');
  c.shadowBlur=22;c.shadowOffsetY=16;c.shadowColor='#61421866';
  paper(142,271,1430,500,'#fff6e6');
  label('Prävalenz von Todesfällen',198,99,1370,'bold',ink,149,true);
  function marks(x,y,angle){
   c.save();c.translate(x,y);c.rotate(angle);c.shadowColor='transparent';
   for(let i=0;i<2;i++){
    fill('#cc9229','M53 0 Q0 26 0 81 C0 130 60 128 60 88 Q60 55 21 59 Q27 30 58 7Z');c.translate(76,0)
   }
   c.restore()
  }
  marks(181,313,0);marks(1495,695,Math.PI);
  ['Verachte den Tod nicht, sondern sei mit','ihm einverstanden / finde Gefallen an ihm,','weil auch er zu dem gehört, was','die Natur will.'].forEach((line,i)=>label(line,386+62*i,54,1120,'italic','#9f3929',366,true));
  label('Marc Aurel · Aurel, 1951, S. 207',690,43,940,'normal','#36322f',366,true)
 }else if(key==='module'){
  box(582,68,436,108,54,gold);
  label('Modul 2',146,76);label('Diagnostik:',330,144);
  label('Einordnungen und Begriffsbestimmungen',422,66,1290,'normal');
  disk(800,680,182,gold);
  c.beginPath();c.arc(800,676,122,0,Math.PI*2);c.lineWidth=6;c.strokeStyle='#ffe5a0';c.stroke();
  fill('#fff2c5','M800 507 L822 650 L957 676 L822 695 L800 815 L778 695 L643 676 L778 650Z');
  fill('#ac4528','M875 540 L823 658 L766 640Z');fill(ink,'M716 690 L766 640 L823 658Z');
  disk(793,643,13,'#fff0c1');
  fill('#8ac6bc','M0 615 Q330 525 520 611 T1050 612 T1600 618 V900 H0Z');
  fill('#819e80','M0 660 C380 536 600 760 940 665 S1320 661 1600 571 V900 H0Z');
  fill('#17646a','M0 756 C560 617 780 748 1080 727 S1360 609 1600 700 V900 H0Z');
  fill('#0e5153','M0 679 Q240 702 526 817 T1070 847 T1600 789 V900 H0Z');
  fill('#ffca59','M800 708 C923 730 425 760 750 806 Q901 843 341 900 H1020 C1030 795 642 807 705 774 S895 722 800 708');
  for(let i=0;i<2;i++){
   c.save();if(i){c.translate(1600,0);c.scale(-1,1)}
   fill('#713e22','M0 460 Q95 269 155 0 H179 Q151 180 72 346 L215 249 L79 380 L12 490 V900 H0Z');
   for(const [x,y,r] of [[15,279,82],[66,202,99],[128,133,91],[216,50,78],[282,0,71],[49,22,148],[0,870,122],[127,906,102],[227,923,78]])disk(x,y,r,(y>700||y===202)!==!!i?'#ce6132':gold);
   c.restore()
  }
 }else{
  const card=key==='quote',hills=key==='hills',y=hills?201:card?204:267;
  if(key==='twig'){
   branch();c.save();c.translate(1600,900);c.rotate(Math.PI);branch();c.restore();
   box(670,331,260,6,3,'#cd8b22')
  }else if(hills){
   disk(800,752,105,gold);
   fill('#99af86','M0 715 Q190 654 380 721 T820 739 L1600 820 V900 H0Z');
   fill('#49a29c','M0 795 Q520 771 900 736 T1350 704 L1600 717 V900 H0Z');
   fill(ink,'M0 802 Q170 733 400 813 T1000 825 T1600 771 V900 H0Z')
  }else{
   box(0,0,111,900,0,'#83c3be');box(0,0,52,900,0,ink);
   box(159,278,1362,490,14,'#fff7e7');
   label('“',510,195,145,'bold','#c88a23',265);label('”',792,182,132,'bold','#c88a23',1420)
  }
  label('Prävalenz von Todesfällen',y,102,1320,'bold',ink,card?158:800,card);
  const lines=card?['„Verachte den Tod nicht, sondern sei mit ihm','einverstanden / finde Gefallen an ihm, weil','auch er zu dem gehört, was die Natur will.“']:['„Verachte den Tod nicht, sondern sei mit ihm einverstanden /','finde Gefallen an ihm, weil auch er zu dem gehört,','was die Natur will.“'];
  const top=hills?330:430;
  lines.forEach((t,i)=>label(t,top+62*i,50,card?1060:1370,'italic','#9f3929',card?354:800,card));
  label('Marc Aurel · Aurel, 1951, S. 207',top+233,38,960,'normal','#434640',card?354:800,card)
 }
 const pixels=c.getImageData(0,0,1600,900),p=pixels.data;
 let seed=127;
 for(let i=0;i<p.length;i+=4){
  seed=(Math.imul(seed,1664525)+1013904223)>>>0;
  const grain=(seed>>>28)-7;
  p[i]+=grain;p[i+1]+=grain;p[i+2]+=grain
 }
 c.putImageData(pixels,0,0);return canvas
}
const startKinds={},startDefaults={};
for(const [key,entry] of Object.entries(walkStarts)){
 const id='start-'+key;
 startKinds[id]=entry;startDefaults[id]='ref-'+key;
 refs['ref-'+key]=[entry[0],null];
 let image;
 Object.defineProperty(refs['ref-'+key],1,{get(){return image??=walkStartCanvas(key).toDataURL('image/jpeg',0.93)}})
}
const state={defaults:{},base:'Ruhiger mehrlagiger Papierschnitt, matte Fasern, kurze Schatten. Terrakotta #CC6534, Goldorange #EBA43C, Türkis #94CACA, Petrol #17646A und Creme #FFF1D3. Herbstlaub nur am Rand, schlichte erwachsene Gesichter und ausdrucksstarke Gesten. Keine erfundenen Logos.'};
function canSend(){return !!globalThis.chrome?.runtime?.id && !!chrome.tabs?.sendMessage}

// WALK-WORKSPACE-2.14.0
;(()=>{
const VERSION='2.14.0',release='2027-01-02';
const root=document.createElement('div');root.id='walk21';root.innerHTML="<style>\nbody.w21open> :not(#walk21):not(script):not(style){display:none!important}\n#walk21[hidden],#walk21 [hidden],#w21back[hidden]{display:none!important}\n#walk21{background:#f3f6f5;color:#193e4d;font:16px/1.45 system-ui;min-height:100vh;max-width:none;padding-bottom:16px}\n#walk21 *{box-sizing:border-box}\n#walk21 .bar,#w21back{background:#193e4d;color:white;padding:10px 20px;display:flex;align-items:center;gap:12px;flex-wrap:wrap}\n#walk21 .flex{display:flex;align-items:center;gap:7px;flex-wrap:wrap}\n#walk21 .bar b{margin-right:auto;font-size:19px}\n#walk21 .desk{display:grid;grid-template-columns:205px minmax(290px, .88fr) minmax(350px,1.3fr);gap:14px;max-width:1700px;margin:12px auto;padding:0 12px;align-items:start}\n#walk21 .side,#walk21 .panel{border-radius:13px;background:white;padding:14px;min-width:0}\n#walk21 .side,#walk21 .preview{position:sticky;top:8px}\n#walk21 h2{color:#193e4d;margin:0 0 12px;font-size:21px}\n#walk21 button,#w21back button,#walk21 a{display:inline-block;background:#e5f1ee;color:#114d50;border:0;border-radius:8px;padding:10px 12px;margin:2px 0;font:600 15px/1.32 system-ui;cursor:pointer;width:auto;text-decoration:none}\n#walk21 button:hover,#walk21 button:focus-visible,#walk21 a:hover{outline:2px solid #d67437;filter:none}\n#walk21 .side button{width:100%;text-align:left;padding:13px 10px}\n#walk21 button.sel,#walk21 .primary{background:#10655d;color:white}\n#walk21 button:disabled{opacity:.55;cursor:default}\n#walk21 .danger{background:#fce5d8;color:#8e3219}\n#walk21 input,#walk21 select,#walk21 textarea{background:#fff;color:#173b46;font:16px/1.4 system-ui;width:100%;padding:8px;border:1px solid #91adac;border-radius:7px;resize:vertical;min-width:0}\n#walk21 input[type=checkbox]{width:auto}\n#walk21 label,#walk21 summary{font-weight:650;display:block;margin:8px 0 4px}\n#walk21 summary{cursor:pointer;display:list-item}\n#walk21 small{font-size:14px;display:block;color:#48636a}\n#walk21 details{padding:5px 8px;margin:8px 0;border:1px solid #c9ddda;border-radius:8px}\n#walk21 .drop{border:2px dashed #51968e;background:#edf8f4;color:#12534e;width:100%;padding:17px}\n#walk21 .glass{background:#eef1ee;border-radius:8px;display:grid;place-items:center;aspect-ratio:16/9;overflow:hidden;margin:10px 0}\n#walk21 .glass img{width:100%;height:100%;max-height:46vh;object-fit:contain}\n#walk21 .glass>div{max-width:100%;overflow:hidden}\n#walk21 .glass canvas{width:100%;display:block}\n#walk21 button.styleThumb{display:grid;grid-template-columns:min(32%,136px) minmax(0,1fr);align-items:center;text-align:left;width:100%;max-width:100%;min-width:0;gap:12px;padding:7px;overflow:hidden}#walk21 .styleThumb img{display:block;width:100%;max-width:100%;min-width:0;height:72px;object-fit:contain}#walk21 .styleThumb span{min-width:0;overflow-wrap:anywhere}#walk21 .hint.saved{background:#e2f5e9;border-color:#20744d;color:#135534;font-weight:600}#walk21 .hint{padding:9px 12px;border-left:4px solid #c76231;background:#fff2db;color:#60300f;margin:8px 0;overflow-wrap:anywhere}\n#walk21 .tasks{max-height:170px;overflow:auto}\n#walk21 .task{display:flex;gap:5px;align-items:center;padding:5px;border-bottom:1px solid #d8e6e2}\n#walk21 .task span{flex:1;overflow-wrap:anywhere}\n#walk21 .task button{font-size:14px;padding:6px}\n#walk21 dialog{width:min(650px,95vw);max-height:88vh;overflow:auto;padding:20px;border:0;border-radius:16px;color:#193e4d}\n#walk21 select{color-scheme:light;max-width:100%;text-overflow:ellipsis}#walk21 select option{background:white;color:#173b46}#walk21 select+input{margin-top:5px}#walk21 dialog textarea[readonly]{line-height:1.55;resize:vertical}#walk21 dialog::backdrop{background:#142f3da8}\n#walk21 .whelp{position:fixed;z-index:2147483600;background:#153b48;color:white;border-radius:10px;font:500 24px/1.32 system-ui;padding:13px 17px;width:min(460px,92vw);pointer-events:none;box-shadow:0 6px 25px #0003}\n@media(max-width:980px){#walk21 .desk{grid-template-columns:repeat(2,minmax(0,1fr))}#walk21 .side{grid-column:1/-1;position:static}#walk21 .side button{width:auto}#walk21 .side small{display:none}}\n@media(max-width:690px){#walk21 .desk{display:block}#walk21 .panel{margin-top:10px}#walk21 .preview{position:static}}\n#walk21 dialog{width:min(720px,95vw);padding:clamp(14px,3vw,28px)}\n#walk21 .cloudCard{padding:16px;background:#e6f5f0;border:1px solid #b9ded5;border-radius:14px;overflow-wrap:anywhere;margin:12px 0}\n#walk21 .cloudCard h3{margin:0}#walk21 .cloudCard button:not(.primary){background:white}\n#walk21 #w21_sharedInfo{flex:1 1 190px;font-weight:600}\n#walk21 .wide{display:block;width:100%;text-align:left;padding:14px}\n#walk21 .steps,#walk21 .deviceNames{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;text-align:center;overflow-wrap:anywhere}\n#walk21 .steps{margin:20px 0 0}#walk21 .steps button{padding:10px 4px;white-space:normal;overflow-wrap:anywhere}\n#walk21 .deviceNames{grid-template-columns:26% 48% 26%;gap:0;color:#14585b;margin-bottom:22px}\n#walk21 .devices svg{display:block;width:100%;margin-top:12px}\n#walk21 .explain{border-radius:100%;width:42px;font-size:20px}\n#walk21 .helpText{border-left:4px solid #187569;padding:8px 12px;background:white;font-size:18px}\n#walk21 dialog button{margin:3px}#walk21 dialog details{margin-top:10px}\n#walk21 .whelp{overflow-wrap:anywhere;font-size:clamp(18px,2vw,24px)}\n#walk21 #w21_libraryStatus:not([hidden])~#w21_stylepanel #w21_stylenote{display:none}\n#walk21 #w21_projects{background:#ffdf99;max-width:min(400px,90vw);overflow-wrap:anywhere}\n#walk21 dialog .wide{margin:8px 0;overflow-wrap:anywhere}#walk21 dialog h3,#walk21 button{overflow-wrap:anywhere}#walk21 dialog label{display:block;margin:10px 0}#walk21 dialog input[type=checkbox]{width:19px;height:19px;vertical-align:middle}\n#walk21.library .desk{grid-template-columns:205px minmax(0,1fr)}\n#walk21.library .desk>.panel{display:none}\n#walk21 #w21_lib{min-width:0}\n#walk21 .catalogTop{margin:0 0 12px}\n#walk21 .catalogTop h2{margin:0 auto 0 0;font-size:26px}\n#walk21 .catalogBody{display:grid;grid-template-columns:minmax(255px, .85fr) minmax(0,1.7fr);gap:14px}\n#walk21 .shelf{display:flex;flex-direction:column;gap:8px;align-self:start}\n#walk21 .shelf h2{margin:0}\n#walk21 #w21_gallery{max-height:clamp(280px,58vh,700px);overflow:auto;scrollbar-gutter:stable}\n#walk21 .tile{display:grid;align-items:center;gap:12px;grid-template-columns:38% minmax(0,1fr) 18px;text-align:left;width:100%;padding:8px;background:white;border:1px solid #d5e0dc;overflow-wrap:anywhere;margin:4px 0}\n#walk21 .tile[aria-pressed=true],#walk21 .tile:hover{background:#e5f4ef;border-color:#10665f;box-shadow:inset 0 0 0 1px #10665f}\n#walk21 .tile img{width:100%;aspect-ratio:16/9;object-fit:contain;background:#f4f3ef;border-radius:6px}\n#walk21 .imageRow{display:grid;grid-template-columns:minmax(0,1fr) 150px;align-items:center;gap:14px}\n#walk21 .imageRow button{width:100%;margin-bottom:6px}\n#walk21 #w21_largeRef{padding:0;display:grid;place-items:center;min-height:120px;height:clamp(150px,28vh,330px);overflow:hidden;background:#eff4f1}\n#walk21 #w21_largeRef img{width:100%;height:100%;min-height:0;object-fit:contain}\n#walk21 .studioFields{display:grid;grid-template-columns:1fr 1fr;gap:12px}\n#walk21 #w21_assigned{min-width:0;flex:1}\n#walk21 .studioFields>div,#walk21 #w21_statusSlot{min-width:0}\n#walk21 .studioActions{margin:14px 0 0}\n#walk21 #w21_mirror,#walk21 #w21_standard{width:18px;height:18px;vertical-align:middle;accent-color:#10665f}\n#walk21 .catalogFoot{justify-content:space-between;margin-top:8px}\n#walk21 #w21_libraryStatus{padding:4px 10px;margin:0;font-size:14px}\n#walk21 .studio input,#walk21 .studio textarea{font-size:16px}\n@media(max-width:1120px){#walk21.library .desk{grid-template-columns:minmax(0,1fr)}#walk21.library .side{position:static}#walk21.library .side button{width:auto}#walk21.library .side small,#walk21.library .side hr{display:none}}\n@media(max-width:760px){#walk21 .catalogBody,#walk21 .studioFields,#walk21 .imageRow{grid-template-columns:minmax(0,1fr)}#walk21 #w21_gallery{display:flex;max-height:175px;gap:8px}#walk21 .tile{min-width:180px;display:flex;flex-direction:column;gap:3px}#walk21 .tile img{height:80px}#walk21 .imageRow button{width:auto}}\n#walk21 #w21_matches{display:flex;gap:8px;overflow-x:auto;padding:6px 0}\n#walk21 #w21_matches button{flex:0 0 126px;display:grid;align-content:start;gap:5px;font-size:14px;padding:6px;background:#f4f8f6;border:2px solid transparent}\n#walk21 #w21_matches button[aria-pressed=true]{border-color:#10665f;background:#d8eee7}\n#walk21 #w21_matches img{width:100%;height:64px;object-fit:contain}\n#walk21 .kindExample{display:block;width:min(100%,410px);margin:10px auto;border-radius:10px}\n#walk21 #w21_modeHint{display:block;margin:6px 0 12px}\n#walk21 #w21_refMode{font-weight:bold;background:#e6f4f0;color:#14585b}\n#walk21 .tile small{font-weight:400;display:block}\n#walk21 #w21_gallery{max-height:51vh}\n#walk21 #w21_kindRows{max-height:56vh;overflow:auto;display:grid;gap:5px}\n#walk21 .kindRow{display:flex;align-items:center;text-align:left;justify-content:space-between;gap:10px;overflow-wrap:anywhere;min-width:0}\n#walk21 .kindRow small{white-space:nowrap}\n#walk21 .kindRow[aria-pressed=true]{background:#10645e;color:white}\n#walk21 .kindRow[aria-pressed=true] small{color:white}\n#walk21 #w21_dropKind{margin-top:5px;padding:5px 10px}\n#walk21 #w21_typeForm .kindExample{max-width:100%;height:auto;width:460px;display:block;margin:10px auto}\n#walk21 #w21_typeForm button{margin:8px 6px 0 0}\n#walk21 #w21_assignment[hidden]{display:none!important}\n#walk21 .onlyStyle .studioFields{grid-template-columns:1fr}\n@media(max-width:760px){#walk21 #w21_kindRows{max-height:180px}}\n#walk21 #w21_org{min-width:0}\n#walk21 .tools{margin:8px 0;gap:7px}\n#walk21 .tools :is(input,select){flex:1;min-width:150px;max-width:320px;width:auto;margin:0}\n#walk21 #w21_orgSearch{margin-left:auto}\n#walk21 #w21_boards{display:flex;align-items:flex-start;gap:12px;overflow:auto;max-height:68vh;padding:3px 3px 16px;scrollbar-color:#52918a #e5efeb}\n#walk21 #w21_boards.listView{display:block}\n#walk21 .lane,#walk21 .folders{background:white;border:1px solid #d6e5df;border-radius:12px;padding:10px;display:grid;gap:9px;min-width:0;flex:0 0 max(268px,calc(25% - 9px));margin-bottom:8px;align-content:start}\n#walk21 .laneHead{position:sticky;top:0;background:#edf6f3;padding:9px;border-radius:8px;z-index:1;overflow-wrap:anywhere}\n#walk21 .laneHead strong{margin-right:auto;font-size:17px}\n#walk21 #w21_boards button{min-width:0;padding:6px 9px;overflow-wrap:anywhere}\n#walk21 #w21_boards small{display:block;line-height:1.35;font-weight:400;color:#475f61;overflow-wrap:anywhere}\n#walk21 #w21_boards .primary small{color:white}\n#walk21 .orgCard{min-width:0;background:#fff;border:1px solid #d8e5e0;border-radius:9px;padding:7px;box-shadow:0 2px 6px #143d3910;cursor:grab}\n#walk21 .orgCard.picked{background:#e2f5ef;border-color:#10645e}\n#walk21 .orgCard img{width:100%;aspect-ratio:16/9;object-fit:contain;display:block;background:#f3f6f4;border-radius:5px;margin-bottom:5px}\n#walk21 .orgCard .caption{flex:1;min-width:0;overflow-wrap:anywhere}\n#walk21 .orgCard input{width:18px;height:18px;margin:0}\n#walk21 .orgCard .gold{color:#8e5300;background:#fff0c8}\n#walk21 .folders{position:sticky;top:0;max-height:64vh;overflow:auto;flex-basis:26%}\n#walk21 .folders button{text-align:left}\n#walk21 .folderView .lane{flex:1;grid-template-columns:repeat(auto-fit,minmax(min(275px,100%),1fr))}\n#walk21 .folderView .laneHead{grid-column:1/-1}\n#walk21 .listView .orgCard{display:flex;align-items:center;gap:10px}\n#walk21 .listView .orgCard img{width:110px;margin:0}\n#walk21 .listView .orgCard>.flex{flex:1;min-width:0}\n#walk21 #w21_boards .aim{outline:2px dashed #10645e;outline-offset:-3px;background:#d9f6ec;color:#153a40}\n#walk21 #w21_boards .aim small{color:#153a40}\n#walk21 .orgCard .flex{gap:5px}\n@media(max-width:700px){#walk21 .folders{flex-basis:36%}#walk21 .listView .orgCard img{width:65px}#walk21 .orgCard .caption{flex-basis:90px}}\n#walk21 #w21_variants{margin:12px 0;padding:10px 12px;border:1px solid #c9ded8;border-radius:10px;background:#f8fbfa}\n#walk21 #w21_variants>label:first-child{margin-top:0}\n#walk21 #w21_directions{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(195px,100%),1fr));gap:7px;margin:8px 0}\n#walk21 #w21_directions button{min-width:0;text-align:left;overflow-wrap:anywhere;line-height:1.35}\n#walk21 #w21_directions small{display:block;color:inherit;font-weight:400;margin:4px 0}\n#walk21 #w21_variantNote{display:block;margin-top:6px}\n#walk21.creating .preview{position:static}\n#walk21.creating #w21_creativeOriginal img{width:100%;max-height:142px;object-fit:contain;display:block;margin:6px auto}\n#walk21 #w21_freedom h3{margin:0 0 8px;font-size:17px}\n#walk21 #w21_freedom button{display:block;width:100%;text-align:left;margin:5px 0;padding:7px 10px}\n#walk21 #w21_freedom small{display:block;color:inherit;font-weight:400}\n#walk21 #w21_creativeBoard #w21_directions{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}\n#walk21 #w21_creativeBoard button{background:white;border:1px solid #b9d5d0;color:#153e47;align-self:stretch}\n#walk21 #w21_creativeBoard button.primary{background:#e2f5ef;box-shadow:inset 0 0 0 2px #10645e}\n#walk21 #w21_creativeBoard canvas{width:100%;display:block;border-radius:6px;margin-bottom:6px}\n#walk21 #w21_chatFold{margin-top:12px}\n@media(max-width:480px){#walk21 #w21_creativeBoard #w21_directions{grid-template-columns:1fr}}\n</style>\n<div class=\"bar\"><b>WALK　 /　 Bildwerkstatt</b><button id=\"projects\">Projekte ▾</button><button id=\"cloud\">☁ OneDrive</button><button id=\"info\">? Hilfe</button><button id=\"settings\">⚙ Einstellungen</button></div>\n<div class=\"desk\">\n<div class=\"side\"><small>DEINE AUFGABEN</small><button data-nav=\"slide\">▣　Folien-Update mit Referenzbild</button><button id=\"creativeTask\" data-tip=\"Öffnet das Folien-Update mit vier alternativen Bildideen. Original und Stil bleiben erhalten.\">✦　Kreativmodus</button><button data-nav=\"text\">▤　Text oder Tabelle als Bild</button><button data-nav=\"new\">✧　Neues Bild</button><button data-nav=\"correct\">✎　Bild korrigieren</button><button data-nav=\"lib\">▦　Vorlagen verwalten</button><hr><button data-nav=\"unify\">▧　Folie vereinheitlichen</button><button id=\"master\">☷　Masterprompt</button><button id=\"chatProject\" data-tip=\"Projektinfos und Ziel für Kreativideen festlegen.\">▤　Projektinfos &amp; ChatGPT</button><small>Zum Diktieren ins Textfeld klicken und Windows + H drücken.</small></div>\n<section id=\"lib\" hidden>\n<header class=\"catalogTop flex\"><h2>Vorlagen verwalten</h2><button id=\"editArea\" data-tip=\"Vorlagen anlegen, Bilder und Anweisungen bearbeiten.\">Erstellen &amp; bearbeiten</button><button id=\"organize\" data-tip=\"Stile sortieren, zuordnen und Standards setzen.\">Organisieren</button></header>\n<div id=\"editTabs\" class=\"flex catalogTop\" role=\"group\" aria-label=\"Bearbeitungsbereich\" style=\"justify-content:flex-end\"><button id=\"bothTab\" class=\"primary\" aria-pressed=\"true\">＋ Stilvorlage + Folientyp</button><button id=\"styleTab\" aria-pressed=\"false\">＋ Nur Stilvorlage</button><button id=\"kindTab\" aria-pressed=\"false\">＋ Nur Folientyp</button></div>\n<div id=\"org\" hidden>\n<div class=\"flex tools\"><div class=\"flex\" id=\"views\"></div><input id=\"orgSearch\" type=\"search\" aria-label=\"Stile oder Folientypen suchen\" placeholder=\"Stil oder Folientyp suchen\" data-tip=\"Durchsucht Namen und Kurzbeschreibungen.\"><button id=\"orgTrash\" data-tip=\"Entfernte Einträge dieses Geräts wiederherstellen.\">Papierkorb</button></div>\n<div class=\"flex tools\" id=\"bulk\"></div>\n<div id=\"boards\"></div></div>\n<div class=\"catalogBody\" id=\"styleBody\">\n<div class=\"panel shelf\"><h2>Stilvorlagen</h2><div class=\"flex\"><button id=\"add\">＋ Neue Stilvorlage</button><button id=\"newKind\">＋ Neuer Folientyp</button></div>\n<select id=\"filterKind\" aria-label=\"Stile nach Folientyp filtern\"></select><input type=\"search\" id=\"findStyle\" aria-label=\"Stilvorlagen suchen\" placeholder=\"Vorlage suchen\">\n<div id=\"gallery\"></div>\n<div class=\"flex\"><button id=\"bring\">Importieren</button><button id=\"trash\">Papierkorb</button></div></div>\n<div class=\"panel studio\">\n<h2 id=\"editorTitle\">Stilvorlage bearbeiten</h2>\n<select id=\"refMode\" aria-label=\"Bearbeitungsart\"><option value=\"variant\">Kopieren und bearbeiten</option><option value=\"edit\">Original bearbeiten</option><option value=\"new\">Leer beginnen</option></select><small id=\"modeHint\"></small><div class=\"imageRow\"><button id=\"largeRef\" aria-label=\"Stilbild vergrößern\"></button>\n<div><button id=\"replace\">Bild ersetzen</button><button id=\"pasteRef\">Bild einfügen</button><small>Strg + V oder Bild hier ablegen</small></div></div>\n<input hidden type=\"file\" id=\"upload\" accept=\"image/png,image/jpeg,image/webp\">\n<div class=\"studioFields\">\n<div><label for=\"renameStyle\">Name der Vorlage</label><input id=\"renameStyle\" placeholder=\"Name eingeben\"></div>\n<div id=\"assignment\"><label for=\"assigned\">Folientyp</label><div class=\"flex\"><select id=\"assigned\"></select><button id=\"editKind\" aria-label=\"Folientyp bearbeiten\">✎</button></div><button id=\"dropKind\" class=\"danger\">Folientyp löschen</button></div></div>\n<label for=\"styleNote\">Kurzbeschreibung</label><input id=\"styleNote\" maxlength=\"160\" placeholder=\"Wofür eignet sich dieser Stil?\" data-tip=\"Nur als Orientierung in der Bibliothek. Der Prompt bleibt unverändert.\"><label for=\"stylePrompt\">Prompt für diese Vorlage</label>\n<textarea id=\"stylePrompt\" rows=\"3\" placeholder=\"Was soll bei diesem Stil immer berücksichtigt werden?\"></textarea>\n<small>Ergänzt den Masterprompt dieses Projekts.</small>\n<label id=\"stdLine\"><input type=\"checkbox\" id=\"standard\"> <span id=\"stdText\"></span></label>\n<label id=\"mirrorLine\"><input type=\"checkbox\" id=\"mirror\"> Auch im Musterprojekt speichern</label><div class=\"flex studioActions\"><button id=\"saveRef\" class=\"primary\">Speichern</button><button id=\"copyRef\">Als Kopie speichern</button><button id=\"projectTransfer\">Übertragen</button><button id=\"delstyle\" class=\"danger\">In den Papierkorb</button></div>\n</div></div>\n<div class=\"catalogBody\" id=\"typeBody\" hidden>\n<div class=\"panel shelf\"><h2>Folientypen</h2><button id=\"soloNew\">＋ Neuer Folientyp</button>\n<input type=\"search\" id=\"typeQuery\" aria-label=\"Folientyp suchen\" placeholder=\"Folientyp suchen\">\n<div id=\"kindRows\"></div><button id=\"kindTrash\">Papierkorb</button></div>\n<div class=\"panel studio\" id=\"typeForm\"></div></div>\n<div id=\"libraryFeedback\" role=\"status\"></div>\n<div class=\"flex catalogFoot\"><button id=\"projectMaster\">Masterprompt bearbeiten</button><div id=\"statusSlot\"></div></div>\n</section><div class=\"panel\">\n<h2 id=\"heading\"></h2>\n<div id=\"unifyHelp\" hidden><p>Füge eine fertige Folie ein. WALK verwendet nur diese Folie und den aktuellen Masterprompt.</p><div class=\"hint\"><b>Gestaltung anpassen</b><br>16:9 · Hintergrund · Schriftart und Größe · Titelband<br><br><b>Beibehalten</b><br>Wortlaut, Bilder und Anordnung</div><p>Prüfe das Ergebnis in Higgsfield vor dem Speichern. Danach kannst du hier die nächste Folie einfügen.</p></div><div id=\"source\"><button class=\"drop\" id=\"filePick\">Original hier ablegen<br>Strg + V oder Bild auswählen</button><input id=\"picFile\" type=\"file\" accept=\"image/png,image/jpeg,image/webp\" hidden><div class=\"flex\"><small id=\"fileName\"></small><button id=\"clear\" hidden>Entfernen</button></div></div>\n<div id=\"creativeOriginal\" hidden><img id=\"creativeMini\" alt=\"Originalfolie\"><small>Original · Inhalte und Quellen bewahren</small></div><div id=\"textblock\"><label for=\"content\">Text oder Tabelle</label><textarea rows=\"6\" id=\"content\" placeholder=\"Inhalte einfügen. Tabellenspalten mit Tabulator oder | trennen.\"></textarea></div>\n<div id=\"free\"><label for=\"idea\">Deine Bildidee</label><textarea id=\"idea\" rows=\"4\" placeholder=\"Ein paar Wörter reichen. Alle weiteren Felder sind freiwillig.\"></textarea>\n<label><input type=\"checkbox\" id=\"only\"> Nur meinen Text verwenden</label><div id=\"suggestions\"><small>Wähle einen Vorschlag oder „Eigener Text …“. Alle Angaben sind freiwillig.</small><div id=\"choices\"></div></div></div>\n<div class=\"cloudCard flex\" id=\"libraryStatus\" hidden><span id=\"sharedInfo\" role=\"status\"></span><button id=\"sharedAction\">OneDrive einrichten</button></div><div id=\"stylepanel\"><label for=\"type\">Folientyp</label><select id=\"type\"></select><label for=\"style\">Stilvorlage</label><select id=\"style\"></select><div id=\"matches\" hidden></div><button id=\"thumb\" class=\"styleThumb\" hidden><img id=\"mini\" width=\"128\" height=\"72\" alt=\"\"><span id=\"miniLabel\"></span></button><small id=\"stylenote\"></small><button id=\"manage\">+ Stilbild oder Folientyp hinzufügen</button></div>\n<div id=\"variants\" hidden><div id=\"freedom\" hidden><h3>1 · Wie frei darf die KI gestalten?</h3>\n<button id=\"near\" data-tip=\"Anordnung der Originalfolie erhalten.\">Sanft<small>Aufbau behalten, Gestaltung verfeinern.</small></button>\n<button id=\"reorder\" data-tip=\"Dieselben Inhalte übersichtlicher gliedern.\">Kreativ<small>Anders gruppieren und gewichten.</small></button>\n<button id=\"surprise\" data-tip=\"Auch eine Tabelle darf zu einer Szene werden.\">Überrasche mich<small>Den Inhalt als Szene oder Geschichte zeigen.</small></button></div>\n<label>Ausgabe</label><div class=\"flex\"><button id=\"oneSlide\" data-tip=\"Eine vollständige Folie im gewählten Stil.\">Einzelbild</button><button id=\"fourSlides\" data-tip=\"Ein einziges Bild mit vier Miniaturfolien in zwei Reihen.\">▦ Vergleichsmodus · 4 in 1</button></div>\n<label><input type=\"checkbox\" id=\"creative\" data-tip=\"Die Bildsprache bleibt erhalten. Der Aufbau darf vom Folientyp abweichen.\"> Kreativmodus</label>\n<div id=\"ideaHome\"></div><div id=\"ideaBox\" hidden><small id=\"ideaHelp\"></small><div id=\"directions\"></div>\n<button id=\"resetDirection\" data-tip=\"Die festgelegte Idee aufheben.\">Freie Gestaltung</button></div>\n<small id=\"variantNote\" aria-live=\"polite\"></small></div>\n<div id=\"editor\">\n<label for=\"wish\">Was soll sich ändern?</label><textarea id=\"wish\" rows=\"2\" placeholder=\"Eine Änderung pro Zeile, z. B. Überschrift dunkelrot\"></textarea><button id=\"take\">Zur Liste hinzufügen</button>\n<details id=\"more\"><summary>Erweiterte Einstellungen</summary><label for=\"output\">Text im Ergebnis</label><select id=\"output\"><option>Wortlaut behalten</option><option>Knapp zusammenfassen</option><option>Ohne Schrift</option></select><label for=\"layout\">Aufbau</label><select id=\"layout\"><option>Gewählter Folientyp</option><option>Nur Farben und Material</option><option>Neue Bildidee entwickeln</option></select></details>\n</div></div>\n<div class=\"panel preview\"><div id=\"creativeBoard\" hidden><h2>2 · Bildidee wählen</h2></div><div id=\"originalViews\">\n<div class=\"flex\"><button data-view=\"orig\">Original</button><button data-view=\"ref\">Stilvorlage</button><button data-view=\"sketch\">Schematische Vorschau</button></div>\n<div id=\"glass\" class=\"glass\"></div><small id=\"caption\"></small>\n</div><div id=\"review\"><label id=\"count\"></label><div id=\"tasks\" class=\"tasks\"></div><div class=\"hint\" id=\"summary\"></div>\n<small id=\"freshTab\">Neuer Tab · WALK ersetzt den Entwurf vor der Übergabe.</small><div class=\"flex\"><button class=\"primary\" id=\"send\">An Higgsfield übergeben ↗</button><button id=\"copy\">Prompt kopieren</button></div>\n<details><summary>Prompt prüfen und bearbeiten</summary><textarea id=\"result\" aria-label=\"Endgültiger Prompt\" rows=\"10\"></textarea><div class=\"flex\"><button id=\"rebuild\">Neu aus Eingaben erstellen</button><button id=\"retain\" hidden>Meinen Text behalten</button><button id=\"emptyPrompt\">Prompt leeren</button></div><p>Dieser Text wird kopiert oder gesendet. Der Masterprompt bleibt gespeichert.</p><a href=\"https://higgsfield.ai/ai/image?model=nano-banana-3\" target=\"_blank\" rel=\"noopener\">Nano Banana 3 öffnen ↗</a><div id=\"images\"></div></details></div>\n<details id=\"chatFold\" hidden><summary>Alternativ · Ideen mit ChatGPT entwickeln</summary><div id=\"chatTools\" hidden><small id=\"chatDestination\"></small><div class=\"flex\"><button id=\"toChat\" class=\"primary\" data-tip=\"Bereitet eine neue Anfrage in ChatGPT vor. Die ausgewählten Bilder werden dabei hochgeladen. Du sendest selbst.\">Kreativideen in ChatGPT ↗</button><button id=\"chatConfig\">Projektinfos &amp; ChatGPT</button></div><small id=\"chatStatus\" role=\"status\"></small></div><button id=\"brainstorm\" data-tip=\"Nur die Anfrage kopieren. Die Originalfolie fügst du selbst in ChatGPT ein.\">Ideenfrage kopieren</button></details><div role=\"status\" id=\"notice\"></div></div></div>\n<dialog id=\"dialog\"><button id=\"close\" style=\"float:right\">Schließen</button><h2 id=\"title\"></h2><div id=\"inner\"></div><p role=\"status\" id=\"feedback\"></p></dialog>\n<div id=\"tooltip\" class=\"whelp\" hidden role=\"tooltip\"></div>".replace(/\b(id|for)="([^"]+)"/g,'$1="w21_$2"');document.body.prepend(root);
const q=k=>document.getElementById('w21_'+k),all=x=>root.querySelectorAll(x),val=k=>q(k).value.trim(),node=(tag,t='')=>{let e=document.createElement(tag);e.textContent=t;return e},button=(t,fn)=>{let b=node('button',t);b.onclick=fn;return b},date=()=>new Date().toISOString().replace(/[:.]/g,'-');
function notify(t,success=false){if(edit.open)return log(t);const e=q('dialog').open?q('feedback'):q(mode==='lib'?'libraryFeedback':'notice');e.className=success?'hint saved':'hint';e.textContent=t}
function download(data,name){let link=node('a');link.href=URL.createObjectURL(data);link.download=name;link.click();setTimeout(()=>URL.revokeObjectURL(link.href),30000)}
function safe(f){return f&&['image/png','image/webp','image/jpeg'].includes(f.type)}
async function imageData(f){if(!safe(f))throw Error('PNG, JPG oder WebP wählen.');const data=await new Promise((ok,no)=>{const rd=new FileReader();rd.onload=()=>ok(rd.result);rd.onerror=no;rd.readAsDataURL(f)});let im=new Image();im.src=data;await im.decode();return data}
const cats=[
 ['Thema','Verbundenheit','Veränderung','Hoffnung','Abschied','Natur','Fantasy'],
 ['Verwendung','Buchcover','Webseite','Workshop','Plakat','Social Media','Illustration im Buch'],
 ['Stimmung','warm und ruhig','zuversichtlich','nachdenklich','geheimnisvoll','humorvoll'],
 ['Licht','sanftes Morgenlicht','goldene Stunde','diffus','dramatisches Gegenlicht','Studio'],
 ['Figuren und Änderungen','keine Menschen','ausdrucksstarke Gesten','Gesichtszüge bewahren','Kleidung verändern','weitere Person ergänzen'],
 ['Bildstil','Fotografie','Papierschnitt','Aquarell','Graphic Novel','Ölmalerei','Minimalismus'],
 ['Bildformat','16:9','1:1','9:16','3:4','4:3','2:3'],
 ['Auflösung','1K','2K','4K','1920 × 1080','3840 × 2160']
];
cats.forEach(([label,...opts],i)=>{
 const id='w21_c'+i,l=node('label',label),input=node('input'),pick=node('select');
 l.htmlFor=pick.id=id+'_pick';input.id=id;input.hidden=true;
 input.placeholder='Eigener Text oder Windows + H';input.setAttribute('aria-label',label+' · eigene Angabe');
 input.autocomplete='off';pick.add(new Option('Keine Vorgabe',''));
 opts.forEach(t=>pick.add(new Option(t,t)));pick.add(new Option('Eigener Text …','__free'));
 let custom='';
 pick.onchange=()=>{
  if(!input.hidden)custom=input.value;
  const free=pick.value==='__free';input.hidden=!free;input.value=free?custom:pick.value;
  if(free)input.focus();review()
 };
 q('choices').append(l,pick,input)
});
let mode='slide',view='orig',originals={},jobs={slide:[],text:[],new:[],unify:[]},cache,folder,baseLoaded=false,writing=false,prevKey='',libAction=null;
const empty=()=>({styles:{},kinds:{},defaults:{},removed:[],bin:[],lastType:'',lastStyle:''});
let data=empty();
const sid=()=>val('style'),tid=()=>val('type'),plain=()=>mode==='new'&&q('only').checked;
const suggestions={
 list:['Aufzählung','Ordne die Punkte in Leserichtung als gleichwertige Karten an. Jede Karte enthält ein passendes Symbol, eine kurze Überschrift und den zugehörigen Text. Behalte Anzahl und Reihenfolge bei.',3,2],
 ten:['5 × 2 Aufzählung','Ordne zehn Punkte in fünf Spalten und zwei Reihen an. Lies von links nach rechts, zuerst die obere Reihe. Je Karte eine Illustration und die zugehörige Beschriftung. Keine Punkte erfinden oder doppeln.',5,2],
 table:['Tabelle','Übernimm alle Spalten und Zeilen in derselben Reihenfolge. Hebe die Kopfzeile in Petrol ab. Richte Zahlen einheitlich aus und lasse jede Quelle bei ihrem Wert.',3,4],
 compare:['Vergleich','Stelle die beiden Seiten in gleich breiten Spalten mit eigenen Überschriften gegenüber. Platziere vergleichbare Aussagen auf gleicher Höhe. Bewahre die Zuordnung.',2,1],
 solo:['Einzelreflexion','Zeige eine einzelne erwachsene Person in ruhiger Haltung links. Setze rechts die vorhandenen Reflexionsfragen untereinander. Aufgabe und Zeitangabe bleiben gut sichtbar.',2,1],
 facts:['Zahlen und Fakten','Zeige jede zentrale Zahl groß mit Einheit und kurzer Erklärung. Gruppiere zusammengehörige Kennzahlen. Übernimm Bezugsgrößen, Zeiträume und Quellen unverändert.',3,1],
 study:['Studie','Gliedere in Fragestellung, Stichprobe, Vorgehen und Ergebnisse. Hebe das Kernergebnis hervor. Übernimm Zahlen und Quellen exakt. Lasse fehlende Angaben weg.',2,2],
 task:['Übung','Links die Übungssituation mit klaren Gesten, rechts der Auftrag mit nummerierten Schritten. Übernimm Dauer und Material, falls angegeben.',2,1],
 free:['Eigener Aufbau','Setze den Titel oben. Gliedere die vorhandenen Inhalte in klar getrennte Bereiche. Wähle je Bereich ein passendes Motiv und erhalte die ursprüngliche Reihenfolge.',1,2]
};
const extraKinds=Object.fromEntries(['list','compare','solo','facts'].map(k=>['group-'+k,suggestions[k].slice(0,2)]));
function presetFor(name){
 const v=name.toLowerCase();
 return /5\s*(mal|x|×)\s*2/.test(v)?'ten':/aufzähl|liste|karten/.test(v)?'list':/tabelle|matrix/.test(v)?'table':/vergleich|vorteil|nachteil/.test(v)?'compare':/einzel|reflexion/.test(v)?'solo':/zahlen|fakten|statistik/.test(v)?'facts':/studie/.test(v)?'study':/übung/.test(v)?'task':'free'
}
function kindsFor(lib){
 const all={...Object.fromEntries(types.map((x,i)=>['t'+i,[x[0],x[2]]])),...extraKinds,...startKinds,...lib.kinds};
 for(const [k,v] of Object.entries(all)){
  if(!v[1]?.trim()||v[0].trim()===v[1].trim())all[k]=[v[0],suggestions[presetFor(v[0])][1]]
 }
 return all
}
function inferred(id,v,lib=data){
 if(!v)return '';
 const kinds=kindsFor(lib),active=k=>Object.hasOwn(kinds,k)&&visible(lib,k);
 if(v[3]&&active(v[3]))return v[3];
 if(Array.isArray(v[6])&&v[6].some(active))return v[6].find(active);
 const keys=Object.keys(kinds).filter(active);
 const hit=id&&keys.find(k=>(lib.defaults[k]??startDefaults[k])===id);
 if(hit)return hit;
 if(v.length>=5&&v[4]==='manual')return '';
 const n=v[0].trim().toLowerCase();
 const same=keys.find(k=>kinds[k][0].toLowerCase()===n);
 if(same)return same;
 // Nur bei importierten Stilen ohne explizite Zuordnung weitere Namensvarianten erkennen.
 const simple=x=>x.toLowerCase().replace(/(?:\s*\((?:kopie\s*)?\d*\))+$/i,'').replace(/[\s·:–_-]+/g,' ').trim();
 const label=simple(n);
 const exact=keys.filter(k=>simple(kinds[k][0])===label);
 if(exact.length===1)return exact[0];
 const aliases=[
  [/^modulstart\b|^modul start\b/,'start-module'],
  [/^abschnitt\b/,'start-twig'],
  [/^(?:tabellen(?:stil|übersicht|vergleich)?|matrix)\b/,'t5'],
  [/^(?:einzelübung|einzelarbeit|selbstreflexion)\b/,'group-solo'],
  [/^(?:fallbeispiel|fallvignette)\b/,'t6'],
  [/^(?:modell|schaubild|schema)\b/,'t2'],
  [/^(?:vierer raster|2\s*[×x]\s*2)\b/,'t4'],
  [/^(?:gegenüberstellung|pro und contra)\b/,'group-compare'],
  [/^(?:kennzahlen|diagramm)\b/,'group-facts']
 ];
 const alias=aliases.find(([pattern])=>pattern.test(label))?.[1];
 if(alias&&active(alias))return alias;
 const key=/^tabelle\b/.test(n)?'t5':/^theorie/.test(n)?'t2':/^studie/.test(n)?'t3':/^paar/.test(n)?'t0':/^gruppe/.test(n)?'t1':/^fallgeschichte/.test(n)?'t6':({ten:'group-list',list:'group-list',compare:'group-compare',solo:'group-solo',facts:'group-facts'})[presetFor(n)];
 return key&&active(key)?key:''
}
function matchesKind(k,id,v){
 if(!k)return true;
 const own=inferred(id,v);
 if(own===k||defaultFor(k)===id||Array.isArray(v[6])&&v[6].includes(k))return true;
 if(v[4]==='manual')return false;
 if(k==='group-list')return presetFor(kindList()[own]?.[0]||'')==='ten';
 if(k==='start-module')return own==='start-moduleQuote';
 return false
}
function chooseStyles(k,s){
 const el=q('style'),box=q('matches'),list=Object.entries(styleList()).filter(([id])=>available(id));
 el.replaceChildren(new Option('Ohne Referenzbild',''));box.replaceChildren();
 const filtered=k&&['slide','text'].includes(mode);
 const hits=[],free=[],groups=new Map(),kinds=kindList();
 for(const pair of list){
  if(filtered&&matchesKind(k,...pair)){hits.push(pair);continue}
  const keys=linksOf(...pair);
  if(!keys.length){free.push(pair);continue}
  // Eine Option je Bild. Weitere Zuordnungen stehen direkt beim Namen.
  const owner=keys[0];
  if(!groups.has(owner))groups.set(owner,[]);
  groups.get(owner).push(pair)
 }
 const blocks=[...groups].sort(([a],[b])=>kinds[a][0].localeCompare(kinds[b][0],'de',{numeric:true}));
 if(hits.length)blocks.unshift([k,hits]);
 if(free.length)blocks.push(['',free]);
 for(const [owner,rows] of blocks){
  const group=node('optgroup');group.label=rows===hits?'Passend · '+kinds[k][0]:owner?kinds[owner][0]:'Ohne Zuordnung';
  for(const [id,v] of rows){
   const others=rows===hits?[]:linksOf(id,v).filter(x=>x!==owner).map(x=>kinds[x][0]);
   group.append(new Option((owner&&id===defaultFor(owner)?'★ ':'')+v[0]+(others.length?' · auch '+others.join(', '):'')+(v!==refs[id]&&!v[1]?' · Bild fehlt':''),id));
   if(filtered&&rows===hits&&hits.length>1){
    const b=button('',()=>{el.value=id;el.onchange()});b.dataset.styleId=id;
    const img=node('img');img.src=v[1]||'';img.alt='';b.append(img,node('span',v[0]));box.append(b)
   }
  }
  el.append(group)
 }
 if(list.some(([id])=>id===s))el.value=s;
 box.hidden=!box.children.length;highlightStyles()
}
function highlightStyles(){for(const b of q('matches').children)b.setAttribute('aria-pressed',String(b.dataset.styleId===sid()))}
function styleMenus(k=tid(),s=sid()){fill('type',kindList(),k,'Automatisch');chooseStyles(tid(),s)}
function exampleSketch(key){
 const [, ,cols,rows]=suggestions[key],canvas=node('canvas');canvas.width=640;canvas.height=260;canvas.className='kindExample';canvas.setAttribute('aria-label','Aufbaubeispiel '+suggestions[key][0]);
 const ctx=canvas.getContext('2d');
 function rect(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(x,y,w,h)}
 rect(0,0,640,260,'#fff1d3');rect(140,12,360,32,'#17646a');
 ctx.fillStyle='white';ctx.font='bold 18px system-ui';ctx.textAlign='center';ctx.fillText('Überschrift',320,34);
 for(let i=0;i<cols*rows;i++){
  const w=610/cols,h=194/rows,x=18+i%cols*w,y=55+Math.floor(i/cols)*h;
  rect(x,y,w-6,h-6,key==='table'&&i<cols?'#94caca':'#fffdf7');
  if(key!=='table'){
   ctx.fillStyle=['#cc6534','#17646a','#e39a2e'][i%3];ctx.beginPath();ctx.arc(x+w/2-3,y+h*.32,Math.min(23,h*.19),0,2*Math.PI);ctx.fill();
   ctx.fillStyle='white';ctx.fillText(String(i+1),x+w/2-3,y+h*.32+6)
  }
  rect(x+w*.16,y+h*(key==='table'?.4:.64),w*.66,5,'#345660');
  if(h>75)rect(x+w*.23,y+h*.78,w*.51,4,'#98aeac')
 }
 return canvas
}
function kindList(){return kindsFor(data)}
function styleList(){return Object.assign({},refs,data.styles)}
function available(k){return visible(data,k)}
function fill(id,entries,choice,placeholder){
 let e=q(id);e.replaceChildren(new Option(placeholder,''));for(const [k,v] of Object.entries(entries))if(available(k))e.add(new Option(v[0]+(id==='style'&&v!==refs[k]&&!v[1]?' · Bild fehlt':''),k));
 if(choice&&[...e.options].some(o=>o.value===choice))e.value=choice
}
function defaultFor(k){let i=Number(k.slice(1));const v=data.defaults[k]??startDefaults[k]??(k&&Number.isInteger(i)?String(state.defaults[i]??picks[i]??''):'');return v&&visible(data,v)?v:''}
function menus(k=tid(),s=sid()){styleMenus(k,s)}
function openDb(){return new Promise((ok,no)=>{let r=indexedDB.open('WALK-Bildwerkstatt-2',1);r.onupgradeneeded=()=>r.result.createObjectStore('store');r.onerror=()=>no(r.error);r.onsuccess=()=>ok(r.result)})}
function read(k){return new Promise((ok,no)=>{let r=cache.transaction('store').objectStore('store').get(k);r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)})}
function write(k,v){return new Promise((ok,no)=>{let tx=cache.transaction('store','readwrite');tx.oncomplete=ok;tx.onabort=()=>no(tx.error);tx.objectStore('store').put(v,k)})}
function payload(){return JSON.stringify({walkStudio:2,project,version:VERSION,saved:new Date().toISOString(),data,classic:state})}

let syncPath='';
const projectName='WALK-Generator-Nano-Banana-3',sharedName='WALK-Vorlagen';
function normalizedPath(value){
 const t=value.trim().replace(/^"|"$/g,'').replace(/\//g,'\\').replace(/\\+$/,'');
 return t.split('\\').pop()===projectName?t+'\\'+sharedName:t
}
async function projectFolder(handle){
 return handle.name===projectName?handle.getDirectoryHandle(sharedName,{create:true}):handle
}
function pathPanel(pane){
 const line=node('p',sharedDir?'Aktiver Ordner: '+sharedDir.name+' / '+project:'Projektordner: '+projectName+' → '+sharedName);
 line.style.overflowWrap='anywhere';
 const field=node('input');field.type='text';field.value=syncPath;field.placeholder='Windows-Pfad aus dem Explorer einfügen';field.setAttribute('aria-label','Lokaler Windows-Pfad');
 const hint=node('p','Den Pfad kannst du pro PC als Merkhilfe speichern. Zugriff erhält WALK über die Ordnerauswahl. Beim Projektordner wird „WALK-Vorlagen“ automatisch ergänzt.');
 const savePath=async()=>{
  const path=normalizedPath(field.value);
  if(path&&sharedDir&&path.split('\\').pop().toLowerCase()!==sharedDir.name.toLowerCase())return notify('Der letzte Ordner im Pfad passt nicht zum verbundenen Ordner.');
  try{await write('syncPath',path);syncPath=path;field.value=path;notify('Pfad auf diesem Gerät gespeichert.',true)}catch{notify('Pfad konnte nicht gespeichert werden.')}
 };
 const copy=button('Pfad kopieren',async()=>{
  const path=normalizedPath(field.value);
  if(!path){field.focus();return notify('Bitte den vollständigen Pfad aus dem Explorer einfügen.')}
  field.value=path;
  try{await navigator.clipboard.writeText(path);notify('Pfad kopiert. Mit Windows + E den Explorer öffnen und mit Strg + L, Strg + V und Enter aufrufen.',true)}
  catch{field.select();notify('Markierten Pfad mit Strg + C kopieren.')}
 });
 pane.append(line,field,button('Pfad merken',savePath),copy,hint);
 if(sharedDir)pane.append(button('Vorlagenordner anzeigen',async()=>{
  try{
   await window.showDirectoryPicker({startIn:await sharedDir.getDirectoryHandle(project),mode:'read',id:'walk-view'});
  }catch(e){if(e.name!=='AbortError')notify('Ordner nicht erreichbar. Bitte den Pfad kopieren oder neu verbinden.')}
 }));
 return field
}
function archiveData(source){
 const entries=collectImages(source,'Stilbild',new Set());
 if(!entries.length)throw Error('Keine Bilder im Stilarchiv');
 const styles={};
 for(const [i,pair] of entries.entries())styles['archiv-20261227-'+i]=pair;
 return {walkShared:1,styles,kinds:{},defaults:{}}
}

const basePrompt="Erstelle eine randfüllende 16:9-Folie für eine Fortbildung für Erwachsene.\n\nRuhiger mehrlagiger Papierschnitt, matte Fasern, kurze Schatten. Terrakotta #CC6534, Goldorange #EBA43C, Türkis #94CACA, Petrol #17646A und Creme #FFF1D3. Herbstlaub nur am Rand, schlichte erwachsene Gesichter und ausdrucksstarke Gesten. Keine erfundenen Logos.\n\nVerwende einen ruhigen cremefarbenen Papierhintergrund mit dezenten Herbstmotiven am Rand. Nutze eine einheitliche serifenlose Schriftfamilie mit gut lesbaren Größen. Bezogen auf 1920 × 1080 Pixel etwa 60 px für den Haupttitel, 42 px für Zwischenüberschriften und 32 px für Fließtext. Skaliere proportional. Halte gleichmäßige Ränder ein und vermeide Überlappungen.\n\nGestalte die Hauptüberschrift oben mittig auf einem breiten cremefarbenen Papierband (#FFF1D3) mit gefalteten Enden und kurzem, weichem Schatten. Schreibe den Titel groß, fett und serifenlos in dunklem Petrol (#17646A) mit normaler deutscher Groß- und Kleinschreibung. Dieser Titelstil hat Vorrang vor abweichenden Stilvorlagen und gilt auch ohne Fähnchen.\n\nPrüfe nur den Anfang der inhaltlichen Hauptüberschrift, unabhängig von Groß- und Kleinschreibung. Setze die längste passende Kennzeichnung genau einmal in Großbuchstaben mit Doppelpunkt auf ein gefaltetes Papierfähnchen links am Titelband. Übernimm sie nie aus dem Stilbild, dem Fließtext oder dem Folientyp.\n\nZiegelrot (#A63726) mit Cremeschrift für „Exkurs“, „Exkurse“, „Exkurs-Video“ (auch „Exkurs - Video“ und „Exkurs – Video“ als „EXKURS-VIDEO:“), „Gruppenübung“, „Einzelübung“, „Paarübung“, „Einzel- und Paarübung“ und „Gruppenübung und Paarübung“. Auch „Plenumsübung“ erhält dieses rote Fähnchen.\n\nTürkis (#94CACA) mit dunkelpetrolfarbener Schrift (#103F45) für „Methode“ als „METHODE:“. „Methoden I“ und „Methoden II“ bleiben normale Modultitel.\n\nLange Kennzeichnungen auf einem einzigen, bei Bedarf zweizeiligen Fähnchen setzen. Den restlichen Titel in Petrol auf Creme zentrieren. Nichts doppeln oder überdecken. Ohne passende Kennzeichnung den vollständigen Titel ohne Fähnchen zentrieren.";
const DORT='Trauerworkshop Dortmund', SAMPLE='Musterprojekt';
let project=DORT, catalog=[SAMPLE,DORT],busyProject=false;
const libKey=(name=project)=>'project3:'+name;
const builtKeys=()=>[...types.map((_,i)=>'t'+i),...Object.keys(startKinds),...Object.keys(extraKinds),...Object.keys(refs)];
function visible(lib,k){return !lib.hiddenKeys?.[k]&&!lib.removed.includes(k)&&!lib.bin.some(v=>v.key===k)}
function versionField(lib,k){
 const clocks=lib.versions??={};
 clocks[k]=Math.max(Date.now(),(parseInt(clocks[k])||0)+1)+'-'+device
}
function showKey(lib,k,on){
 (lib.hiddenKeys??={})[k]=!on;versionField(lib,'visible_'+k)
}
function setMaster(lib,v){
 lib.projectPrompt=v;versionField(lib,'projectPrompt')
}
function mergeSettings(lib,r){
 let n=0;
 function apply(key,fn){
  const rev=r.versions?.[key];
  if(typeof rev!=='string'||!/^\d{13}-[a-f0-9-]{1,60}$/i.test(rev)||!newer(rev,lib.versions[key]))return;
  fn();lib.versions[key]=rev;n++
 }
 if(r.creativeConfig&&typeof r.creativeConfig==='object')apply('creativeConfig',()=>lib.creativeConfig=chatConfig(r.creativeConfig));
 if(typeof r.projectPrompt==='string')apply('projectPrompt',()=>lib.projectPrompt=r.projectPrompt);
 lib.hiddenKeys={...lib.hiddenKeys};
 for(const [k,v] of Object.entries(r.hiddenKeys||{}))if(/^[a-z0-9_-]{1,140}$/i.test(k)&&!(k in Object.prototype)&&typeof v==='boolean')apply('visible_'+k,()=>lib.hiddenKeys[k]=v);
 return n
}
const projectFile='WALK-Projekt.json';
async function exists(dir,name){
 try{await dir.getFileHandle(name);return true}catch(e){if(e.name==='NotFoundError')return false;throw e}
}
async function scanProjects(){
 if(!sharedDir)return;
 for await(const [key,h] of sharedDir.entries())if(h.kind==='directory'&&!catalog.includes(key)&&await exists(h,projectFile))catalog.push(key);
 await write('projects3',catalog)
}
async function loadFolder(dir,lib,legacy=false){
 for await(const [name,h] of dir.entries()){
  if(h.kind!=='file')continue;
  const archive=name==='WALK-Stilarchiv-20261227.txt';
  if(!archive&&!/^WALK-Stile-[a-f0-9-]+\.json$/i.test(name)&&!(name===projectFile&&!legacy))continue;
  if(archive&&lib.archiveSeen)continue;
  const raw=await (await h.getFile()).text();
  const r=archive?archiveData(raw):JSON.parse(raw);
  if(archive)lib.archiveSeen=Object.fromEntries(Object.keys(r.styles).map(k=>[k,true]));
  addShared(lib,r)
 }
 return lib
}
async function prepareProjects(rootDir){
 for(const name of [DORT,SAMPLE]){
  const dir=await rootDir.getDirectoryHandle(name,{create:true});
  if(!await exists(dir,projectFile)){
   const seed=await read('library')||empty();cleanNames(seed);
   await loadFolder(rootDir,seed,true);
   if(!seed.projectPrompt){seed.projectPrompt=basePrompt;(seed.versions??={}).projectPrompt='1000000000000-'+device}
   await writeShared(dir,projectFile,JSON.stringify(shareData(seed)))
  }
 }
}
async function readOther(name){
 const lib=await read(libKey(name))||(name===SAMPLE?await read('library'):null)||empty();
 if(sharedDir){
  const dir=await sharedDir.getDirectoryHandle(name);
  if(!await exists(dir,projectFile))throw Error('Projekt noch nicht verfügbar. Bitte abgleichen.');
  await loadFolder(dir,lib)
 }
 return lib
}
function projectAction(b,fn){
 b.onclick=async()=>{
  if(!cache)return notify('Speicher blockiert. Bitte die Erweiterung erneut öffnen.');
  if(busyProject||writing||chatBusy)return notify('Bitte den laufenden Vorgang abwarten.');
  busyProject=true;b.disabled=true;
  try{
   await pending;if(syncTask)await syncTask;
   if(sharedDir&&await sharedDir.queryPermission({mode:'readwrite'})!=='granted')throw Error('Bitte unter Einstellungen „Jetzt abgleichen“ wählen und den Zugriff erlauben.');
   await fn()
  }catch(e){notify('Projektaktion abgebrochen. '+e.message)}finally{busyProject=false;b.disabled=false}
 };return b
}
async function switchTo(name){
 if(name===project){q('dialog').close();return}
 if(refChanged)throw Error('Bitte die Stilvorlage vor dem Wechsel speichern.');
 if((Object.keys(drafts).length||Object.values(originals).some(Boolean)||val('wish')||val('content')||val('idea')||Object.values(jobs).some(a=>a.length))&&!confirm('Projekt wechseln? Aktuelle Arbeitsbilder und Eingaben werden geschlossen.'))return;
 const next=await readOther(name);
 await write(libKey(name),next);await write('active3',name);location.reload()
}
function projectMenu(){
 if(refChanged)return notify('Bitte die Stilvorlage vor dem Projektwechsel speichern.');
 const pane=dialog('Projekte');
 pane.append(node('p',sharedDir?sharedDir.name+' / '+project:'Nur lokal · '+project));
 const list=node('div');pane.append(list);
 function draw(){
  list.replaceChildren();
  for(const name of catalog){
   const b=button((name===SAMPLE?'★  ':'')+name+(name===project?'  ✓':''));b.className='wide'+(name===project?' primary':'');
   list.append(projectAction(b,()=>switchTo(name)))
  }
 }
 draw();
 pane.append(button('+ Neues Projekt',()=>createPanel()),button('Masterprompt bearbeiten',editMaster),button('Projektinfos & ChatGPT',chatSettings),button('Vorlagen übertragen',transferPanel),button('Speicherort',settings));
 if(project===SAMPLE){const box=fold(pane,'Musterprojekt zurücksetzen');box.append(projectAction(button('Ursprüngliches Muster wiederherstellen'),restoreSample))}
 if(sharedDir)scanProjects().then(draw).catch(()=>notify('Ordnerzugriff prüfen.'))
}
async function restoreSample(){
 if(project!==SAMPLE||!confirm('Das Musterprojekt auf den Ausgangsstand zurücksetzen? Eigene Projekte bleiben unverändert. Eine Sicherung wird vorher heruntergeladen.'))return;
 const initialLib=sharedDir?empty():await read('library')||empty();
 if(sharedDir){
  const dir=await sharedDir.getDirectoryHandle(SAMPLE);
  const marker=await (await dir.getFileHandle(projectFile)).getFile();
  addShared(initialLib,JSON.parse(await marker.text()));
  if(await exists(dir,'WALK-Stilarchiv-20261227.txt'))addShared(initialLib,archiveData(await (await (await dir.getFileHandle('WALK-Stilarchiv-20261227.txt')).getFile()).text()))
 }
 download(new Blob([payload()],{type:'application/json'}),'Musterprojekt-'+date()+'.json');
 const keys=new Set([...builtKeys(),...Object.keys(data.styles),...Object.keys(data.kinds),...Object.keys(initialLib.styles),...Object.keys(initialLib.kinds)]);
 initialLib.versions={...data.versions};
 for(const k of keys){
  const keep=builtKeys().includes(k)||initialLib.styles[k]||initialLib.kinds[k];
  showKey(initialLib,k,!!keep&&visible(initialLib,k));
  if(initialLib.styles[k])versionField(initialLib,'styles_'+k);
  if(refs[k]&&!initialLib.styles[k]){initialLib.styles[k]=[...refs[k]];versionField(initialLib,'styles_'+k)}
  if(kindList()[k]||initialLib.kinds[k]){initialLib.defaults[k]??=startDefaults[k]||'';versionField(initialLib,'defaults_'+k)}
 }
 setMaster(initialLib,basePrompt);data=initialLib;menus('t0',defaultFor('t0'));view=preferredView();review();await save('Musterprojekt','restore');q('dialog').close()
}
function tick(host,label,on=false){
 const l=node('label'),c=node('input');c.type='checkbox';c.checked=on;l.append(c,node('span',' '+label));host.append(l);return c
}
function picker(host,lib,pre=false){
 const picks=[];
 for(const [group,entries,title] of [['kinds',kindsFor(lib),'Folientypen'],['styles',{...refs,...lib.styles},'Stilvorlagen']]){
  const box=fold(host,title);box.open=pre;
  for(const [id,pair] of Object.entries(entries))if(visible(lib,id)){
   const check=tick(box,pair[0],pre&&id===(group==='styles'?sid():tid()));
   picks.push({group,id,pair,check})
  }
 }
 return ()=>picks.filter(x=>x.check.checked)
}
function importSelected(dest,source,items,standard){
 const keys=new Map();
 for(const {group,id,pair} of items){
  let k=id;
  const existing=dest[group][k];
  if(existing&&(existing[0]!==pair[0]||existing[1]!==pair[1]||JSON.stringify(existing.slice(2))!==JSON.stringify(pair.slice(2)))||dest.removed.includes(k)||dest.bin.some(v=>v.key===k))k='copy-'+crypto.randomUUID();
  if(group==='styles'&&!pair[1])throw Error('Bild fehlt bei '+pair[0]);
  if(k!==id||source[group][id])dest[group][k]=[...pair];
  showKey(dest,k,true);keys.set(id,k);
  versionField(dest,group+'_'+k)
 }
 for(const {group,id} of items)if(group==='styles'){
  const v=dest.styles[keys.get(id)];
  if(Array.isArray(v?.[6]))v[6]=v[6].map(t=>keys.get(t)||t).filter(t=>(dest.kinds[t]||builtKeys().includes(t))&&visible(dest,t));
  if(v?.[3])v[3]=keys.get(v[3])||((dest.kinds[v[3]]||builtKeys().includes(v[3]))&&visible(dest,v[3])?v[3]:'')
 }
 for(const {group,id} of items)if(group==='kinds'){
  const s=source.defaults[id]??startDefaults[id]??'';
  const chosen=standard===true?items.find(x=>x.group==='styles')?.id:s;
  if(standard&&keys.has(chosen)){dest.defaults[keys.get(id)]=keys.get(chosen);versionField(dest,'defaults_'+keys.get(id))}
 }
}
function createPanel(){
 const pane=dialog('Neues Projekt'),name=node('input');name.placeholder='Zum Beispiel Webseite Psychotherapie';name.maxLength=64;
 const choice={selectedIndex:0},cards=node('div');cards.className='steps';
 ['Muster übernehmen','Einzeln auswählen','Leer starten'].forEach((label,i)=>{
  const c=button('',()=>{choice.selectedIndex=i;for(const item of cards.children){item.className=item===c?'primary':'';item.setAttribute('aria-pressed',String(item===c))}choice.onchange()});
  const icon=node('div',['📂','☑','📄'][i]);icon.style.fontSize='34px';icon.setAttribute('aria-hidden','true');
  c.className=i===0?'primary':'';c.setAttribute('aria-pressed',String(i===0));c.append(icon,node('span',label));cards.append(c)
 });
 const options=node('div'),path=node('p');
 pane.append(node('h3','1 · Projektname'),name,node('h3','2 · Vorlagen'),cards,options);
 const inherit=tick(pane,'Masterprompt des Musterprojekts kopieren',true);
 let selected,source;
 choice.onchange=async()=>{
  options.replaceChildren();selected=null;
  if(choice.selectedIndex===1)try{source=project===SAMPLE?data:await readOther(SAMPLE);selected=picker(options,source)}catch(e){notify(e.message)}
 };
 name.oninput=()=>path.textContent=(sharedDir?sharedDir.name:'Nur lokal')+' / '+name.value.trim();
 name.oninput();pane.append(node('h3','3 · Speicherort'),path);
 if(!sharedDir)pane.append(button('OneDrive einrichten',()=>wizard(1)));
 pane.append(node('h3','4 · Eigenes ChatGPT-Projekt'),node('small','Projektinfos und ChatGPT-Ziel werden nie aus dem Muster übernommen. Du kannst sie später ergänzen.'));
 const newChat=chatFields(pane,chatConfig());
 const b=button('Projekt erstellen');b.className='primary';pane.append(projectAction(b,async()=>{
  const n=name.value.trim();
  if(/^(?:con|prn|aux|nul|com[0-9]|lpt[0-9])(?:\.|$)/i.test(n)||!n||/[<>:"/\\|?*\x00-\x1f]|[. ]$/.test(n))throw Error('Bitte einen gültigen Ordnernamen wählen.');
  if(catalog.some(x=>x.toLowerCase()===n.toLowerCase())||await read(libKey(n)))throw Error('Name bereits vergeben.');
  const sample=project===SAMPLE?data:await readOther(SAMPLE),lib=empty();
  if(choice.selectedIndex===0){
   const clone=structuredClone(sample);Object.assign(lib,clone);lib.lastType=lib.lastStyle='';lib.bin=[];lib.removed=[...sample.removed,...sample.bin.map(v=>v.key)];
   for(const k of lib.removed)showKey(lib,k,false)
  }else{
   for(const k of builtKeys())showKey(lib,k,false);
   if(choice.selectedIndex===1){
    const picked=selected?.();if(!picked?.length)throw Error('Bitte Vorlagen auswählen.');
    importSelected(lib,source,picked,'match')
   }
  }
  lib.creativeConfig=newChat();versionField(lib,'creativeConfig');
  setMaster(lib,inherit.checked?sample.projectPrompt??basePrompt:'Erzeuge ein einzelnes Bild.');
  if(sharedDir){
   for await(const [key] of sharedDir.entries())if(key.toLowerCase()===n.toLowerCase())throw Error('Ein gleichnamiger Ordner existiert schon.');
   const d=await sharedDir.getDirectoryHandle(n,{create:true});
   await writeShared(d,projectFile,JSON.stringify(shareData(lib)))
  }
  await write(libKey(n),lib);catalog.push(n);await write('projects3',catalog);await switchTo(n)
 }))
}
function transferPanel(){
 const pane=dialog('Vorlagen übertragen'),target=node('select');
 for(const n of catalog)if(n!==project)target.add(new Option(n,n));
 pane.append(node('h3',project+' → Zielprojekt'),target);
 const selected=picker(pane,data,true);
 const standard=tick(pane,'Im Ziel als Standard setzen');
 const move=tick(pane,'Verschieben statt kopieren');
 move.disabled=project===SAMPLE;
 infoButton(pane,project===SAMPLE?'Das Musterprojekt bleibt erhalten. Du kannst daraus kopieren.':'Beim Verschieben entfällt die Auswahl im bisherigen Projekt. Betroffene Standardzuordnungen werden gelöst.');
 const run=button('Auswahl kopieren');run.className='primary';move.onchange=()=>run.textContent=move.checked?'Auswahl verschieben':'Auswahl kopieren';
 pane.append(projectAction(run,async()=>{
  const items=selected(),to=target.value,moving=move.checked,assign=standard.checked;
  if(!items.length||!to||to===project)throw Error('Bitte Ziel und Auswahl prüfen.');
  if(assign&&(items.filter(x=>x.group==='styles').length!==1||!items.some(x=>x.group==='kinds')))throw Error('Für einen Standard genau ein Stilbild und mindestens einen Folientyp auswählen.');
  if(moving&&(project===SAMPLE||!confirm('Auswahl nach „'+to+'“ verschieben? Sie entfällt in „'+project+'“. Betroffene Standards werden gelöst.')))return;
  const dest=await readOther(to);
  importSelected(dest,data,items,assign);
  if(sharedDir){
   const dir=await sharedDir.getDirectoryHandle(to);
   const payload=JSON.stringify(shareData(dest)),file='WALK-Stile-'+device+'.json';
   await writeShared(dir,file,payload);
   if(await (await (await dir.getFileHandle(file)).getFile()).text()!==payload)throw Error('Zieldatei nicht bestätigt. Quelle bleibt erhalten.')
  }
  await write(libKey(to),dest);
  if(moving){
   for(const {id,group} of items){
    showKey(data,id,false);
    for(const k of Object.keys(kindList()))if(k===id||defaultFor(k)===id){data.defaults[k]='';markShared('defaults',k)}
   }
   menus();rememberChoice();review();await save('Vorlagen verschoben')
  }
  q('dialog').close();notify(items.length+' Einträge in „'+to+'“ gespeichert.'+(moving&&sharedDir?' '+shortState():''),true)
 }))
}
async function editMaster(){
 const pane=dialog('Masterprompt · '+project),area=node('textarea'),ref=node('textarea');
 const sample=project===SAMPLE?data:await read(libKey(SAMPLE))||empty();
 ref.readOnly=true;ref.rows=6;ref.value=project===SAMPLE?basePrompt:sample.projectPrompt??basePrompt;
 const compare=fold(pane,project===SAMPLE?'Ursprünglicher WALK-Masterprompt':'Musterprojekt zum Vergleich');
 compare.append(ref,button('Muster übernehmen',()=>{area.value=ref.value}));
 area.rows=12;area.value=data.projectPrompt??basePrompt;area.setAttribute('aria-label','Masterprompt für '+project);
 const saveBtn=button('Nur für „'+project+'“ speichern');saveBtn.className='primary';
 pane.append(node('p','Eigene Regeln gelten auch für neue Bilder. Bildrollen, Folientyp und Rechtschreibung ergänzt WALK beim Erstellen. „Nur meinen Text verwenden“ hat Vorrang.'),area,projectAction(saveBtn,async()=>{
  if(!area.value.trim())throw Error('Bitte einen Masterprompt eingeben.');
  setMaster(data,area.value.trim());await save('Masterprompt · '+project);review();notify('Projekt „'+project+'“ · '+shortState())
 }));
 if(project!==SAMPLE)try{ref.value=(await readOther(SAMPLE)).projectPrompt??basePrompt}catch{notify('Muster aus dem lokalen Stand. Bitte OneDrive prüfen.')}
}

q('projects').onclick=projectMenu;q('projectMaster').onclick=editMaster;q('projectTransfer').onclick=transferPanel;
let sharedDir=null,device='',dirty=false,checking=false,syncLabel,codeSaved=false;
const seenFiles=new Map();
const displayName=t=>t.replace(/\\u00([a-f0-9]{2})/gi,(m,h)=>'äöüÄÖÜß'.includes(String.fromCharCode(parseInt(h,16)))?String.fromCharCode(parseInt(h,16)):m);
function cleanNames(lib){
 for(const group of [lib.styles,lib.kinds])for(const entry of Object.values(group))if(typeof entry?.[0]==='string')entry[0]=displayName(entry[0])
}
// Clocks per entry keep an unrelated save from reviving an old default.
function markShared(group,id){
 const versions=data.versions??={};
 const key=group+'_'+id;
 const last=Number(versions[key]?.split('-')[0])||0;
 versions[key]=Math.max(Date.now(),last+1)+'-'+device
}
function newer(a,b){
 if(!a)return false;
 if(!b)return true;
 const t=Number(a.split('-')[0]),u=Number(b.split('-')[0]);
 return t===u?a>b:t>u
}
// Link independently imported copies by their original image, even after replacement.
function imageIdentity(src){
 let a=5381,b=17;
 for(let i=0;i<src.length;i++){
  const n=src.charCodeAt(i);a=Math.imul(a,33)^n;b=Math.imul(b,31)+n|0
 }
 return src.length+'-'+(a>>>0)+'-'+(b>>>0)
}
function rememberImage(lib,k){
 const src=lib.styles[k]?.[1];
 if(src&&!refs[k])(lib.identities??={})[k]??=imageIdentity(src)
}
function shareData(lib){
 const active=k=>visible(lib,k);
 const pick=(group,test)=>Object.fromEntries(Object.entries(group).filter(([k,v])=>active(k)&&test(v)));
 const styles=pick(lib.styles,a=>!!a[1]),defaults=pick(lib.defaults,v=>active(v)),versions={},identities={};
 for(const [group,entries] of Object.entries({styles,defaults,kinds:lib.kinds}))for(const k of Object.keys(entries)){
  const key=group+'_'+k;
  if(lib.versions?.[key])versions[key]=lib.versions[key];
  if(group==='styles'&&lib.identities?.[k])identities[k]=lib.identities[k]
 }
 for(const [k,v] of Object.entries(lib.versions||{}))if(k==='creativeConfig'||k==='projectPrompt'||k.startsWith('visible_'))versions[k]=v;
 return {walkShared:1,creativeConfig:lib.creativeConfig,projectPrompt:lib.projectPrompt,hiddenKeys:lib.hiddenKeys,styles,kinds:pick(lib.kinds,()=>true),defaults,versions,identities}
}
function addShared(lib,remote){
 const safeKey=k=>typeof k==='string'&&/^[a-z0-9_-]{1,140}$/i.test(k)&&!(k in Object.prototype);
 const allowed=k=>safeKey(k)&&!lib.removed.includes(k)&&!lib.bin.some(x=>x.key===k);
 const valid=(group,test)=>group&&typeof group==='object'&&!Array.isArray(group)&&Object.entries(group).every(([k,v])=>safeKey(k)&&test(v));
 const pair=v=>Array.isArray(v)&&typeof v[0]==='string'&&typeof v[1]==='string';
 if(remote?.walkShared!==1||!valid(remote.styles,v=>pair(v)&&/^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/i.test(v[1]))||
 !valid(remote.kinds,pair)||!valid(remote.defaults,v=>v===''||safeKey(v)))throw Error('Format');
 const ids=new Map(),typesMap=new Map();let count=0;
 const versions=lib.versions={...lib.versions},identities=lib.identities={...lib.identities};
 count+=mergeSettings(lib,remote);
 function revision(group,id){
  const v=remote.versions?.[group+'_'+id];
  return typeof v==='string'&&/^[0-9]{13}-[0-9a-f-]{1,60}$/i.test(v)?v:''
 }
 for(const [group,map] of [['styles',ids],['kinds',typesMap]]){
  const local=lib[group];
  for(const [k,v] of Object.entries(remote[group])){
   if(!allowed(k)||lib.hiddenKeys?.[k])continue;
   const name=displayName(v[0]);
   const pairData=group==='styles'&&v.length>=3?[name,v[1],typeof v[2]==='string'?v[2]:'',safeKey(v[3])?v[3]:'',v[4]==='manual'?'manual':'',typeof v[5]==='string'?v[5].slice(0,160):'',Array.isArray(v[6])?v[6].filter(safeKey):[]]:[name,v[1]];
   if(group==='kinds'&&typeof v[2]==='string')pairData.push(v[2].slice(0,160));
   if(group==='kinds'){
    const rev=revision(group,k);
    if(rev&&newer(rev,versions['kinds_'+k])){
     local[k]=pairData;versions['kinds_'+k]=rev;map.set(k,k);count++;continue
    }
   }
   if(group==='styles'){
    let identity=remote.identities?.[k];const rev=revision(group,k);
    let id=local[k]?k:null;const independent=v.length>=3;
    if(!independent&&!id&&!refs[k]&&!identity&&Object.keys(identities).length)identity=imageIdentity(v[1]);
    if(!independent&&!id&&identity&&typeof identity==='string'&&/^\d+-\d+-\d+$/.test(identity)&&!refs[k]){
     id=Object.keys(local).find(j=>{if(!allowed(j)||refs[j])return false;rememberImage(lib,j);return identities[j]===identity})
    }
    if(!independent&&!id&&!refs[k])id=Object.keys(local).find(j=>allowed(j)&&!refs[j]&&local[j].length<3&&local[j][1]===v[1]);
    if(id&&local[id]?.[1]){
     map.set(k,id);
     if(newer(rev,versions['styles_'+id])){
      local[id]=pairData;versions['styles_'+id]=rev;count++
     }
     continue
    }
    if(rev)versions['styles_'+k]=rev;
    if(remote.identities?.[k]&&typeof identity==='string'&&/^\d+-\d+-\d+$/.test(identity))identities[k]=identity
   }
   if(local[k]?.[1]){map.set(k,k);continue}
   const duplicate=group!=='styles'&&Object.keys(local).find(id=>allowed(id)&&local[id][1]===v[1]&&(group==='styles'||local[id][0]===name));
   if(duplicate){map.set(k,duplicate);continue}
   const names=new Set(Object.entries(local).filter(([id])=>id!==k).map(([,entry])=>entry[0]));
   let label=name,i=2;while(names.has(label))label=name+' ('+(i++)+')';
   pairData[0]=label;local[k]=pairData;map.set(k,k);count++
  }
 }
 for(const [id,value] of Object.entries(remote.defaults)){
  const k=typesMap.get(id)||id,v=ids.get(value)??value;
  const rev=revision('defaults',id);
  if(!allowed(k)||(Object.hasOwn(lib.defaults,k)&&!newer(rev,versions['defaults_'+k])))continue;
  if(!Object.hasOwn(lib.kinds,k)&&!Object.hasOwn(startKinds,k)&&!Object.hasOwn(extraKinds,k)&&!/^t\d+$/.test(k))continue;
  if(v&&(!allowed(v)||(!lib.styles[v]&&!refs[v])))continue;
  lib.defaults[k]=v;if(rev)versions['defaults_'+k]=rev;count++
 }
 return count
}
async function writeShared(dir,name,body){
 const h=await dir.getFileHandle(name,{create:true}),w=await h.createWritable();
 try{await w.write(body);await w.close()}catch(e){try{await w.abort()}catch{}throw e}
}
async function copyProgram(dir){
 if(!globalThis.chrome?.runtime?.getURL)return false;
 const sub=await dir.getDirectoryHandle('Bildwerkstatt-'+VERSION,{create:true});
 for(const name of ['generator.js','walk.html','open.js','handoff.js','manifest.json']){
  const response=await fetch(chrome.runtime.getURL(name));
  if(!response.ok)throw Error();
  const body=await response.text();
  let old;try{old=await sub.getFileHandle(name)}catch(e){if(e.name!=='NotFoundError')throw e}
  if(old&&(await (await old.getFile()).text())===body)continue;
  if(old&&(await old.getFile()).size)throw Error();
  await writeShared(sub,name,body)
 }
 return true
}
let latestStatus='',syncTask=null;
let profile={},roster=new Map(),listBox,deviceSummary,profilePending=false;
const activities={template:'Vorlage bearbeitet',standard:'Standard gespeichert',import:'Vorlagen importiert',copy:'Prompt kopiert',send:'Übergabe angefordert',restore:'Bibliothek wiederhergestellt'};
function cleanProfile(p){
 const time=n=>Number.isSafeInteger(n)&&n>0&&n<=8640000000000000?n:0;
 const name=typeof p?.name==='string'?p.name.replace(/[\u0000-\u001f\u202a-\u202e]/g,'').trim().slice(0,40):'';
 const action=Object.hasOwn(activities,p?.action)?p.action:'';
 return {name,connected:time(p?.connected),worked:action?time(p?.worked):0,action,saved:time(p?.saved)}
}
function labelFor(id,p){return (p.name||'Gerät')+' · '+id.slice(0,6)+(id===device?' (hier)':'')}
function when(n){return n?new Date(n).toLocaleString('de-DE',{dateStyle:'medium',timeStyle:'medium'}):'unbekannt'}
function ordered(){return [...roster].sort((a,b)=>b[1].worked-a[1].worked||b[1].saved-a[1].saved)}
function paintDevices(){
 const rows=ordered(),last=rows[0];
 const headline=last?.[1].worked?'Zuletzt gearbeitet auf '+labelFor(...last)+' · '+when(last[1].worked):'Noch keine Arbeit erfasst';
 if(deviceSummary?.isConnected)deviceSummary.textContent=headline;
 if(!listBox?.isConnected)return;
 listBox.replaceChildren(node('h3',headline));
 for(const [id,p] of rows){
  const card=node('div');card.className='cloudCard';
  card.append(node('b',labelFor(id,p)),node('div','Verbunden seit '+when(p.connected)),node('div','Bibliothek gespeichert · '+when(p.saved)),node('div',p.worked?activities[p.action]+' · '+when(p.worked):'Keine Arbeit erfasst'));
  listBox.append(card)
 }
}
function rememberActivity(action){
 if(!sharedDir)return;
 profile={...profile,action,worked:Date.now()};profilePending=true;
 void write('walkProfile',profile).catch(()=>notify('Geräteaktivität konnte nicht lokal gespeichert werden.'))
}
function promptActivity(action){
 if(!sharedDir)return;
 rememberActivity(action);void syncNow()
}
function devicesPanel(){
 const pane=dialog('Geräteübersicht');
 const field=node('input');field.value=profile.name||'';field.placeholder='Zum Beispiel Praxis-PC';field.maxLength=40;field.setAttribute('aria-label','Name dieses Geräts');
 const rename=button('Namen speichern',async()=>{
  if(checking)return notify('Bitte den laufenden Abgleich abwarten.');
  profile=cleanProfile({...profile,name:field.value});profilePending=true;
  try{await write('walkProfile',profile);if(await syncNow(true)&&!profilePending)notify('Gerätename im Ordner gespeichert.',true)}catch{notify('Gerätename konnte nicht gespeichert werden.')}
 });
 pane.append(node('b','Dieses Gerät benennen'),field,rename,button('Jetzt abgleichen',()=>syncNow(true)),button('Weiteres Gerät verbinden',()=>wizard(2)));
 infoButton(pane,'Jedes Browserprofil zählt einzeln. Ältere Dateien können noch sichtbar sein. Die Zeiten zeigen gespeicherte Aktionen und keinen Live-Status. Verwende neutrale Gerätenamen.');
 listBox=node('div');listBox.setAttribute('aria-live','polite');pane.append(listBox);paintDevices();void syncNow()
}
let peers=0,lastCheck='';
function shortState(){return !sharedDir?'Nur lokal · OneDrive einrichten':/erforderlich|fehlgeschlagen|nicht lesbar/.test(latestStatus)?'Abgleich prüfen':/werden abgeglichen|Speichere im Ordner/.test(latestStatus)?'Abgleich läuft …':lastCheck?'Ordner geprüft · '+lastCheck:'Ordner verbunden'}
function folderInfo(){q('projects').textContent='▦  '+project+'  ▾';
 q('sharedInfo').textContent=sharedDir?sharedDir.name+' / '+project+' · '+shortState():'Nur auf diesem Gerät';
 q('cloud').textContent='☁ '+shortState();
 q('sharedAction').textContent=sharedDir?'Jetzt abgleichen':'OneDrive einrichten';
 if(syncLabel)syncLabel.textContent=shortState()
}
q('cloud').onclick=()=>sharedDir?settings():wizard(1);
q('sharedAction').onclick=()=>sharedDir?syncNow(true):wizard(1);
function syncStatus(t,show=false){
 latestStatus=t;folderInfo();
 if(show)notify(t)
}
async function syncNow(manual=false,message=''){
 if(syncTask){
  if(!message&&!manual&&!profilePending)return syncTask;
  await syncTask;
  return syncNow(manual,message)
 }
 if(!sharedDir||!cache)return;
 syncTask=syncRun(manual,message).finally(()=>{syncTask=null});
 return syncTask
}
async function syncRun(manual,message){
 if(checking||!sharedDir||!cache)return;
 checking=true;
 const rootDir=sharedDir;
 try{
  const options={mode:'readwrite'};
  if(await rootDir.queryPermission(options)!=='granted'&&(!manual||await rootDir.requestPermission(options)!=='granted')){
   syncStatus('Ordnerzugriff erforderlich. Unter Einstellungen „Jetzt abgleichen“ wählen.',true);return
  }
  if(manual)syncStatus('Vorlagen werden abgeglichen …');
  await prepareProjects(rootDir);
  const dir=await rootDir.getDirectoryHandle(project,{create:true});
  try{await seedChat(dir)}catch{notify('Projektinfos konnten nicht eingelesen werden.')}
  if(!await exists(dir,projectFile))await writeShared(dir,projectFile,JSON.stringify(shareData(data)));
  await scanProjects();
  const beforeType=tid(),beforeDefault=defaultFor(beforeType);
  let count=0,errors=0;peers=0;
  const mine='WALK-Stile-'+device+'.json';
  let own=false,ownStatus=false;
  const ids=new Set(),records=new Map(),statusName='WALK-Geraet-'+device+'.json';
  async function* entries(){
   for await(const entry of rootDir.entries())if(entry[0].startsWith('WALK-Geraet-'))yield entry;
   for await(const entry of dir.entries())if(!entry[0].startsWith('WALK-Geraet-'))yield entry
  }
  for await(const [name,h] of entries()){
   const match=/^WALK-Geraet-([a-f0-9-]+)\.json$/i.exec(name);
   if(match&&h.kind==='file'){
    if(name===statusName){ownStatus=true;continue}
    try{const f=await h.getFile();if(f.size>4096)throw Error();records.set(match[1],cleanProfile(JSON.parse(await f.text())))}catch{errors++}
    continue
   }
   const archive=name==='WALK-Stilarchiv-20261227.txt';
   if(name!==projectFile&&!archive&&!/^WALK-Stile-[a-f0-9-]+\.json$/i.test(name)||h.kind!=='file')continue;
   if(name===mine)own=true;
   if(!archive&&name!==projectFile&&name!==mine)ids.add(name.slice(11,-5));
   try{
    const file=await h.getFile(),stamp=file.size+'-'+file.lastModified;
    if((!manual||name===mine)&&seenFiles.get(name)===stamp){if(!archive&&name!==projectFile&&name!==mine)peers++;continue}
    const remote=archive?archiveData(await file.text()):JSON.parse(await file.text());
    if(rootDir!==sharedDir)return;
    const next={...data,styles:{...data.styles},kinds:{...data.kinds},defaults:{...data.defaults}};
    if(archive){
     next.archiveSeen={...data.archiveSeen};
     for(const [id,pair] of Object.entries(remote.styles)){
      if(next.archiveSeen[id]||Object.values(next.styles).some(x=>x[1]===pair[1])||(next.identities&&Object.values(next.identities).includes(imageIdentity(pair[1]))))delete remote.styles[id];
      next.archiveSeen[id]=true
     }
    }
    const n=addShared(next,remote);
    if(n||(archive&&!data.archiveSeen)){
     const old=data;data=next;
     try{await write(libKey(),next)}catch(e){if(data===next)data=old;throw e}
     count+=n;
    }
    seenFiles.set(name,stamp);if(!archive&&name!==projectFile&&name!==mine)peers++
   }catch{errors++}
  }
  if(rootDir!==sharedDir)return;
  if(count){
   const k=tid(),v=sid(),updated=defaultFor(k);
   const follow=k&&k===beforeType&&v===beforeDefault&&updated!==beforeDefault&&!originals[mode]&&!val('wish')&&!drafts[mode];
   menus(k,follow?updated:v);
   if(follow){view=preferredView();rememberChoice()}
   review()
  }
  const sending=dirty||!own||manual||!!message;
  if(sending){
   dirty=false;
   try{await writeShared(dir,mine,JSON.stringify(shareData(data)));const written=await (await dir.getFileHandle(mine)).getFile();seenFiles.set(mine,written.size+'-'+written.lastModified)}catch(e){dirty=true;throw e}
  }
  if(sending||profilePending||!ownStatus){
   try{
    const local=cleanProfile(await read('walkProfile'));
    if(!profilePending)profile=local;
    const updated=cleanProfile({...profile,saved:sending?Date.now():profile.saved});
    const snapshot=profile;
    await writeShared(rootDir,statusName,JSON.stringify(updated));
    if(profile===snapshot){profile=updated;profilePending=false;await write('walkProfile',profile)}
   }catch{profilePending=true;errors++}
  }
  roster=new Map([[device,cleanProfile(profile)]]);
  for(const id of ids)roster.set(id,records.get(id)||cleanProfile());
  paintDevices();
  if(message)syncStatus('In „'+dir.name+'“ geschrieben. OneDrive überträgt die Datei.',false);
  if(!codeSaved)try{codeSaved=await copyProgram(rootDir)}catch{}
  lastCheck=new Date().toLocaleTimeString('de-DE',{hour:'2-digit',minute:'2-digit'});
  for(const id of records.keys())if(id!==device&&!roster.has(id))roster.set(id,records.get(id));paintDevices();
  const status=(sending?'In „'+dir.name+'“ gespeichert':'Ordner „'+dir.name+'“ geprüft')+' · '+new Date().toLocaleTimeString('de-DE')+' · '+Object.keys(shareData(data).styles).length+' eigene Stilbilder · '+count+' Änderungen übernommen.'+(errors?' '+errors+' Datei(en) nicht lesbar oder nicht gespeichert. Erneut abgleichen.':'')+(codeSaved?'':' Programmkopie ausstehend.');
  syncStatus(status,!message&&(count>0||errors>0||manual)&&!(q('dialog').open&&q('inner').querySelector('.steps')));
  if(message)notify((count?'Bibliothek abgeglichen':message)+' · '+(errors?status:'Im Ordner „'+dir.name+'“ gespeichert.'),!errors);
  return true
 }catch{syncStatus('Abgleich fehlgeschlagen. Nur lokal verfügbar. Bitte den Ordnerzugriff prüfen.',true)}
 finally{checking=false}
}
function fold(host,title){
 const box=node('details');box.append(node('summary',title));host.append(box);return box
}
function infoButton(host,help){
 const b=button('?',()=>{p.hidden=!p.hidden;b.setAttribute('aria-expanded',String(!p.hidden))}),p=node('p',help);
 b.className='explain';b.dataset.tip=help;b.setAttribute('aria-label','Erklärung anzeigen');b.setAttribute('aria-expanded','false');
 p.hidden=true;p.className='helpText';host.append(b,p)
}
function syncPanel(pane){
 const card=node('div');card.className='cloudCard';
 card.append(node('h3',sharedDir?'☁  '+sharedDir.name:'☁  OneDrive'));
 syncLabel=node('p',shortState());syncLabel.setAttribute('role','status');card.append(syncLabel);
 const main=button(sharedDir?'Jetzt abgleichen':'OneDrive einrichten',()=>sharedDir?syncNow(true):wizard(1));
 main.className='primary';card.append(main);
 if(sharedDir){
  deviceSummary=node('p');card.append(button('Geräteübersicht',devicesPanel),deviceSummary);queueMicrotask(paintDevices)
 }
 infoButton(card,'Wähle auf allen Geräten denselben privaten OneDrive-Ordner. WALK behält eine lokale Arbeitskopie. OneDrive überträgt die Dateien zwischen den Geräten.');
 const manage=button('▦   Vorlagen verwalten   ›',()=>{q('dialog').close();nav('lib')});manage.className='wide';
 pane.append(card,manage)
}
function advancedSync(pane){
 const pathField=pathPanel(pane);
 pane.append(button(sharedDir?'Ordner wechseln':'OneDrive einrichten',()=>sharedDir?connectFolder(pathField.value):wizard(1)));
 if(sharedDir)pane.append(button('Abgleich trennen',async()=>{
  if(checking)return notify('Abgleich läuft. Bitte kurz warten.');
  await write('sharedDir',null);sharedDir=null;roster.clear();profile={name:profile.name};profilePending=false;await write('walkProfile',profile);latestStatus='';lastCheck='';folderInfo();syncPath='';await write('syncPath','');seenFiles.clear();settings()
 }));
 pane.append(node('p','Beim Öffnen, Speichern und jede Minute im sichtbaren Tab werden Vorlagen abgeglichen. Die jüngste Änderung gewinnt. Gelöschte Folientypen werden im Projekt ausgeblendet. Der Papierkorb bleibt lokal. WALK legt pro Version eine Programmkopie ab.'))
}
async function connectFolder(path=syncPath,guide=false){
 if(checking)return notify('Abgleich läuft. Bitte kurz warten.');
 if(!cache||!device||!window.showDirectoryPicker)return notify('Ordnerzugriff nicht verfügbar. Öffne WALK als Erweiterung in Chrome oder Edge.');
 try{
  const rootDir=await window.showDirectoryPicker({mode:'readwrite',...(sharedDir?{startIn:sharedDir}:{})});
  const dir=await projectFolder(rootDir);
  if(catalog.includes(dir.name)||await exists(dir,projectFile))return notify('Wähle den übergeordneten Ordner WALK-Vorlagen.');
  if(dir.name!==sharedName&&!confirm('„'+dir.name+'“ als gemeinsamen Ordner verwenden? Hier werden persönliche Vorlagen gespeichert. Nur einen privaten OneDrive-Ordner wählen.'))return;
  const entered=normalizedPath(path);
  const same=sharedDir&&await sharedDir.isSameEntry(dir);
  syncPath=entered.split('\\').pop().toLowerCase()===dir.name.toLowerCase()&&(same||!sharedDir||entered!==syncPath)?entered:'';
  if(!same){profile={name:profile.name,connected:Date.now()};profilePending=true;roster.clear();await write('walkProfile',profile)}
  await write('syncPath',syncPath);await write('sharedDir',dir);sharedDir=dir;latestStatus='';lastCheck='';seenFiles.clear();dirty=true;codeSaved=false;folderInfo();
  const current=q('inner').firstChild;
  const ok=await syncNow(true);
  if(q('dialog').open&&q('inner').firstChild===current&&ok){if(guide&&!latestStatus.includes('nicht lesbar'))wizard(2);else{settings();notify(latestStatus)}}
 }catch(e){if(e.name!=='AbortError')notify('Zugriff nicht möglich. Prüfe den lokalen OneDrive-Ordner und die Schreibberechtigung.')}
}
function wizard(step,run=false){
 const pane=dialog('Vorlagen auf mehreren Geräten nutzen'),steps=node('div');steps.className='steps';
 ['Ordner wählen','Weitere PCs','Prüfen'].forEach((label,i)=>{
  const b=button((i+1)+' · '+label,()=>wizard(i+1));
  if(step===i+1){b.className='primary';b.setAttribute('aria-current','step')}
  b.disabled=i>0&&!sharedDir;steps.append(b)
 });
 const art=node('div');art.className='devices';
 art.innerHTML='<svg viewBox="0 0 600 155" aria-hidden="true" fill="#dcf3ed" stroke="#14585b" stroke-width="5" stroke-linejoin="round"><path stroke-dasharray="7 7" stroke-width="3" d="M142 83H460"/><rect x="12" y="31" width="136" height="84" rx="8"/><path d="M80 115v19m-32 0h64M12 99h136"/><path d="M460 115V43q0-9 10-9h101q9 0 9 9v72Z"/><path d="M444 115h151l-12 15H456Z"/><path fill="#ceeaff" stroke="#397ea5" d="M251 132a39 39 0 0 1-4-78 55 55 0 0 1 107-1 40 40 0 0 1 0 79Z"/><path fill="#ffd47a" stroke="#aa6718" d="M263 103V54h29l10 11h35v38Z"/><path fill="#ffbc47" stroke="#aa6718" d="M263 103l8-31h73l-7 31Z"/><g fill="#60b6a4" stroke-width="3"><path id="walkPic" d="M54 82V51h52v31Zm0 0 15-17 13 9 10-7 14 15"/><use href="#walkPic" x="440"/></g></svg>';
 const labels=node('div');labels.className='deviceNames';
 for(const t of ['Dieser PC',sharedDir?.name||'WALK-Vorlagen','Weitere PCs'])labels.append(node('b',t));
 const action=button(['Ordner auswählen','Verbindung prüfen','Erneut prüfen'][step-1],()=>step===1?connectFolder(syncPath,true):verify());
 action.className='primary';
 const hint=node('p',step===1?'Wähle in OneDrive „WALK-Generator-Nano-Banana-3“ oder direkt den Unterordner „WALK-Vorlagen“.':step===2?'Öffne auf jedem weiteren PC WALK → Einstellungen → OneDrive einrichten. Wähle dort denselben Ordner. Schon erledigt? Prüfe jetzt die Verbindung.':'Prüfe, ob hier bereits eine weitere Bibliotheksdatei angekommen ist.');
 pane.append(steps,art,labels,hint,action);if(sharedDir)pane.append(button('Geräteübersicht',devicesPanel));
 if(step===1)infoButton(pane,'Erlaube Lesen und Schreiben. Wenn du WALK-Generator-Nano-Banana-3 auswählst, öffnet WALK automatisch den Unterordner WALK-Vorlagen.');
 pane.append(button(step===1?'Später einrichten':'Fertig',()=>q('dialog').close()));
 async function verify(){
  if(step!==3){wizard(3,true);return}
  action.disabled=true;hint.textContent='Prüfe den Ordner …';
  try{
   if(!await syncNow(true)||/nicht lesbar/.test(latestStatus)){hint.textContent='Nicht alle Dateien konnten gelesen werden. Prüfe den Ordner und die Berechtigung.';return}
   hint.textContent=peers?'Weitere Bibliotheksdateien · '+peers+'. Die Geräteübersicht zeigt die letzte Arbeit.':'Noch keine weitere Bibliotheksdatei gefunden. Warte auf OneDrive und prüfe erneut.';
  }finally{action.disabled=false}
 }
 if(step===3&&run)void verify()
}
let pending=Promise.resolve();
async function save(message,activity='template'){
 if(!cache){notify('Speicher nicht verfügbar. Bitte Sicherung herunterladen.');return}
 pending=pending.catch(()=>{}).then(async()=>{
 await write(libKey(),data);
 if(sharedDir){
  if(activity)rememberActivity(activity);
  dirty=true;syncStatus('Speichere im Ordner „'+sharedDir.name+'“ …',true);
  await syncNow(false,message||'Bibliothek')
 }else if(message)notify(message+' · nur lokal gespeichert. Unter Einstellungen den OneDrive-Ordner verbinden.');
 if(folder){
 try{if(await folder.queryPermission({mode:'readwrite'})!=='granted')throw Error();
 const file=await folder.getFileHandle('WALK-Bibliothek-'+VERSION+'-'+date()+'.json',{create:true});let stream=await file.createWritable();await stream.write(payload());await stream.close();if(message&&!sharedDir)notify(message+' · lokal und im Sicherungsordner gespeichert.',true)}
 catch{notify('Zusätzliche Sicherung fehlgeschlagen. Der Vorlagenabgleich hat eine eigene Statusanzeige.')}
 }
 }).catch(()=>notify('Speichern fehlgeschlagen. Bitte die Bibliothek als JSON sichern.'));return pending
}
function rememberChoice(){if(mode==='slide'||mode==='lib'){data.lastType=tid();data.lastStyle=sid();if(cache)write(libKey(),data).catch(()=>notify('Auswahl nicht gespeichert.'))}}
const drafts=Object.create(null);
function getSpec(){
 const spec=buildSpec(),d=drafts[mode];
 if(d){
  spec.stale=d.base!==spec.prompt||d.images.length!==spec.images.length||d.images.some((img,i)=>img!==spec.images[i]);
  spec.prompt=d.text;
  if(spec.stale)spec.warn='Eingaben geändert. Wähle „Neu aus Eingaben erstellen“ oder „Meinen Text behalten“.';
  else if(!d.text.trim())spec.warn='Prompt leer. Text eingeben oder neu aus Eingaben erstellen.';
 }
 return spec
}
function editPrompt(text,accept=false){
 const x=buildSpec();
 if(text===x.prompt)delete drafts[mode];
 else {
  if(accept||!drafts[mode])drafts[mode]={base:x.prompt,images:x.images};
  drafts[mode].text=text;
 }
}
q('result').oninput=()=>{editPrompt(q('result').value);q('notice').textContent=''};
q('rebuild').onclick=()=>{delete drafts[mode];review()};
q('retain').onclick=()=>{editPrompt(q('result').value,true);review()};
q('emptyPrompt').onclick=()=>{editPrompt('',true);review();q('result').focus()};
function activeStart(){if(mode==='slide'&&creativeOn)return null;if(tid()&&!Object.hasOwn(startKinds,tid())&&(styleList()[sid()]?.[3]===tid()||styleList()[sid()]?.[6]?.includes(tid())))return null;if(data.projectPrompt&&data.projectPrompt!==basePrompt)return null;
 if(!['slide','text','lib'].includes(mode))return null;
 if(tid()==='start-module'&&sid()==='ref-quote')return 'moduleQuote';
 const id=sid().startsWith('ref-')?sid().replace(/^ref-/,'start-'):tid();
 return Object.hasOwn(startKinds,id)?id.slice(6):null
}
// Beide Aufgaben verwenden denselben Folienentwurf und dieselben Bilder.
let compareSheet=false,creativeOn=false,chosenIdea=-1,ideaKey='';
const positions=['oben links','oben rechts','unten links','unten rechts'];
let freedom=2;
const levels=['near','reorder','surprise'];
function ideaDrawing(title,i){
 const c=node('canvas');c.width=640;c.height=270;c.setAttribute('aria-hidden','true');
 const g=c.getContext('2d'),cream='#fff1d3',gold='#eba43c',red='#cc6534',sea='#94caca',ink='#174950',teal='#17646a';
 const rect=(x,y,w,h,t)=>{g.fillStyle=t;g.fillRect(x,y,w,h)};
 const dot=(x,y,r,t)=>{g.fillStyle=t;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()};
 const curve=(x,y,a,b,u,v,t,w)=>{g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(a,b,u,v);g.strokeStyle=t;g.lineWidth=w;g.stroke()};
 const person=(x,y,k,color,dir=1)=>{
  g.save();g.translate(x,y);g.scale(k*dir,k);
  dot(0,-51,49,color);rect(-49,-51,98,51,color);rect(-9,-115,20,29,'#c8835c');
  dot(2,-128,30,'#e2a577');dot(30,-125,5,'#e2a577');dot(17,-132,2.4,ink);
  dot(-14,-144,25,ink);dot(6,-153,18,ink);dot(-23,-126,14,ink);
  curve(-18,-68,12,-9,73,-62,color,21);dot(74,-62,10,'#e2a577');g.restore()
 };
 rect(0,0,640,270,cream);dot(498,87,55,'#ffcf74');
 curve(-40,244,183,86,720,238,sea,112);curve(-50,275,335,148,742,244,teal,102);
 g.shadowColor='#49261430';g.shadowBlur=6;g.shadowOffsetY=5;g.lineCap='round';
 if(freedom<2||/karten|Galerie|Bildpaare/.test(title)){
  const layouts=[[[102,38,436,194]],[[55,48,165,174],[237,48,165,174],[419,48,165,174]],[[72,35,234,201],[334,35,234,201]],[[100,30,440,60],[100,104,440,60],[100,178,440,60]]];
  const blocks=layouts[freedom===2?(/Bildpaare/.test(title)?2:1):i];
  blocks.forEach(([x,y,w,h],j)=>{
   rect(x,y,w,h,'#fffaf0');rect(x,y,w,9,[red,teal,gold][j%3]);
   if(h>90){dot(x+w/2,y+58,30,[gold,sea,red][j%3]);rect(x+w*.16,y+109,w*.68,9,ink);rect(x+w*.24,y+131,w*.52,7,sea)}
   else{dot(x+37,y+34,16,red);rect(x+76,y+29,w-120,8,teal)}
  })
 }else if(title==='Brücke'){
  rect(245,165,160,108,sea);curve(108,210,320,-15,532,210,red,33);curve(108,161,320,-64,532,161,ink,8);
  for(let j=0;j<=8;j++){const t=j/8;rect(105+t*424,161-450*t*(1-t),7,47,ink)}
  person(77,214,.65,teal);person(566,214,.65,red,-1)
 }else if(/geschichte/i.test(title)){
  for(let j=0;j<3;j++){const x=28+j*201;rect(x,26,182,217,['#fbdfa3','#d8ece6','#ffe9c2'][j]);dot(x+135,72,26,gold);person(x+80,243,.85+j*.12,j===1?teal:red,j===2?-1:1)}
 }else if(/Perspektiv/.test(title)){
  rect(106,202,428,24,'#935134');person(200,201,.95,red);person(440,201,.95,teal,-1);dot(317,68,31,'#fffaf0');for(let j=0;j<3;j++)dot(304+j*13,68,4,ink)
 }else if(/Lupe|Alltagsmetapher/.test(title)){
  curve(378,170,428,207,475,241,ink,27);dot(302,119,106,ink);dot(302,119,92,cream);
  for(let j=0;j<3;j++)rect(250+j*38,133-j*29,28,32+j*29,[sea,red,teal][j])
 }else{
  curve(54,205,296,-54,574,165,gold,22);
  for(const [x,y,t] of [[54,205,red],[179,107,teal],[314,69,red],[449,91,teal],[574,165,red]]){dot(x,y,25,cream);dot(x,y,16,t)}
  person(306,256,.75,red)
 }
 return c
}
function creativeRule(){
 return [
 'Bewahre die räumliche Anordnung und die Leserichtung der Originalfolie. Verfeinere Kontrast, Typografie, Material und Illustrationen. Alle Variationen bleiben im vorhandenen Aufbau.',
 'Gruppiere den Inhalt neu. Wähle eine andere Hierarchie und Blickführung als im Original. Halte Beziehungen, Zuordnungen und Quellen eindeutig.',
 'Analysiere die Kernaussage. Löse dich vollständig vom alten Aufbau. Zeige den Inhalt als neue visuelle Erzählung. Keine Tabellen, Spaltenlisten, Tabellenlinien oder nachgeahmten Zellen, auch wenn Original oder Stilbild eine Tabelle zeigen. Nutze Szenen, Symbole und zugehörige Beschriftungen.'
 ][freedom]
}
function directions(){
 if(creativeOn&&freedom===1)return [
  ['Kernaussage','Platziere die zentrale Aussage groß in der Mitte und ordne die Belege darum an.'],
  ['Themeninseln','Bündele zusammengehörige Inhalte in klar abgegrenzten Gruppen mit je einem Symbol.'],
  ['Gegenüberstellung','Ordne verwandte Aspekte paarweise an. Zeige Unterschiede und Gemeinsamkeiten durch Position und Farbe.'],
  ['Lesepfad','Führe den Blick von oben nach unten durch die Inhalte, ohne eine zeitliche Abfolge zu erfinden.']
 ];
 if(!creativeOn||freedom===0)return [
  ['Klare Hierarchie','Betone die wichtigste Aussage durch Größe und ruhige Freiflächen.'],
  ['Kleine Szenen','Ergänze die vorhandenen Abschnitte mit unterschiedlichen kleinen Illustrationen.'],
  ['Farbfelder','Gliedere zusammengehörige Inhalte mit farbigen Papierflächen und zurückhaltenden Symbolen.'],
  ['Blickführung','Nutze wiederkehrende Formen und betonte Schlüsselwörter für eine klare Leserichtung.']
 ];
 const k=tid(),name=kindList()[k]?.[0]||'';
 if(k==='t5'||k==='group-compare'||/tabell|vergleich|gegenüber|matrix/i.test(name))return [
  ['Zwei Perspektiven','Zeige dieselbe Situation aus beiden Blickwinkeln. Ordne jeder Seite die zugehörigen Aussagen als kurze Bildlegenden zu.'],
  ['Parallelgeschichte','Erzähle beide Seiten als parallele Bildfolgen mit denselben Stationen. Nutze je Kriterium ein Szenenpaar.'],
  ['Brücke','Platziere belegte Gemeinsamkeiten auf einer Brücke und Unterschiede an den jeweiligen Ufern. Ohne Gemeinsamkeiten trägt die Brücke die Vergleichsfragen.'],
  ['Bildpaare','Gib jedem Kriterium ein Symbol in der Mitte. Stelle die beiden Ausprägungen als zusammengehörige Miniaturen links und rechts gegenüber.']
 ];
 if(/übung|reflexion|aufgabe/i.test(name))return [
  ['Bildgeschichte','Zeige den Ablauf in aufeinanderfolgenden Szenen mit denselben Personen.'],
  ['Raumplan','Zeige den Raum aus der Vogelperspektive mit passenden Standorten und den vorgegebenen Bewegungen.'],
  ['Perspektivwechsel','Zeige die Übung aus Sicht der Beteiligten. Ordne die Aufträge jeweils der richtigen Rolle zu.'],
  ['Regiekarten','Gestalte pro Arbeitsschritt eine Karte mit einer klaren Geste und dem zugehörigen Auftrag.']
 ];
 if(/studie|zahlen|fakten|statistik/i.test(name))return [
  ['Forschungsweg','Führe vom Untersuchungsgegenstand über die Methode bis zum Befund mit kleinen Szenen.'],
  ['Lupe','Zeige die Kernaussage groß unter einer Lupe und gruppiere Belege und Grenzen darum.'],
  ['Datenkarten','Gib jedem Befund eine sichtbare Zahl mit Einheit, Bezugsgruppe und Quelle.'],
  ['Galerie','Setze die Befunde als beschriftete Exponate in eine Ausstellung mit gemeinsamem Thema.']
 ];
 return [
  ['Bildgeschichte','Erzähle die Aussagen in kleinen Szenen mit einer wiederkehrenden erwachsenen Figur.'],
  ['Landkarte','Ordne die Begriffe als Orte auf einer Karte an. Verbinde nur belegte Beziehungen.'],
  ['Alltagsmetapher','Finde ein zum Inhalt passendes Alltagsobjekt. Ordne seinen Teilen die Aussagen verständlich zu.'],
  ['Perspektiven','Zeige den Inhalt aus verschiedenen Blickwinkeln als illustrierte Momentaufnahmen mit Legenden.']
 ]
}
function refreshDirections(){
 const active=mode==='slide';q('variants').hidden=!active;
 const creative=active&&creativeOn;
 root.classList.toggle('creating',creative);
 q('creativeBoard').hidden=q('freedom').hidden=q('chatFold').hidden=!creative;
 q('originalViews').hidden=creative;
 q('creativeOriginal').hidden=!creative||!originals.slide;
 if(creative&&originals.slide&&q('creativeMini').getAttribute('src')!==originals.slide.url)q('creativeMini').src=originals.slide.url;
 if(!originals.slide)q('creativeMini').removeAttribute('src');
 const slot=q(creative?'creativeBoard':'ideaHome');
 if(q('ideaBox').parentElement!==slot)slot.append(q('ideaBox'));
 levels.forEach((key,i)=>{q(key).classList.toggle('primary',i===freedom);q(key).setAttribute('aria-pressed',String(i===freedom))});
 q('creativeTask').classList.toggle('sel',creative);q('creativeTask').setAttribute('aria-pressed',String(creative));
 if(!active)return;
 all('[data-nav="slide"]').forEach(b=>b.classList.toggle('sel',!creative));
 q('heading').textContent=creative?'Kreativmodus mit Referenzbild':'Folien-Update mit Referenzbild';
 q('creative').checked=creative;
 for(const [id,on] of [['oneSlide',!compareSheet],['fourSlides',compareSheet]]){
  q(id).classList.toggle('primary',on);q(id).setAttribute('aria-pressed',String(on))
 }
 q('ideaBox').hidden=!creative&&!compareSheet&&chosenIdea<0;
 q('brainstorm').hidden=!creative;q('chatTools').hidden=!creative;
 if(creative){
  const c=currentChat();
  q('chatDestination').textContent=c.name?'Ziel: '+c.name+' · Upload beim Klick: '+([c.original?'Original':'',c.style&&styleList()[sid()]?.[1]?'Stilbild':''].filter(Boolean).join(' + ')||'nur Text')+'. Nur anonymisierte Inhalte verwenden.':'Bitte zuerst ein eigenes ChatGPT-Projekt einrichten.';
  q('toChat').textContent=c.name?'Kreativideen in ChatGPT ↗':'ChatGPT-Projekt einrichten'
 }
 q('ideaHelp').textContent=creative?'Beispielskizzen · Eine Karte wählt ein Einzelbild. „4 in 1“ vergleicht alle Ideen.':(compareSheet?'Nach dem Vergleich eine Karte für die ganze Folie wählen.':'Wähle eine Idee für das Einzelbild.');
 q('resetDirection').hidden=compareSheet||chosenIdea<0;
 q('resetDirection').textContent=creative?'Higgsfield frei gestalten lassen':'Zurück zur Vorlage';
 q('variantNote').textContent=compareSheet?'In Higgsfield 1 Ausgabe und 16:9 wählen. Kleine Texte im Raster können schwer lesbar sein.':creative?'Die Vorschläge entstehen lokal. Erst Higgsfield wertet das Bild aus.':'';
 const key=JSON.stringify([tid(),creative,freedom,compareSheet,chosenIdea,directions()]);
 if(key===ideaKey)return;ideaKey=key;
 const box=q('directions');box.replaceChildren();
 directions().forEach(([title,desc],i)=>{
  const b=button(String.fromCharCode(65+i)+' · '+title,()=>{chosenIdea=i;compareSheet=false;review()});
  b.dataset.tip='Als Einzelbild neu anfordern. Die Auswahl übernimmt die Idee, keine Bildpixel.';
  if(creative){b.prepend(ideaDrawing(title,i));if(chosenIdea===i)b.append(node('b',' ✓'))}
  b.append(node('small',desc));b.classList.toggle('primary',chosenIdea===i);b.setAttribute('aria-pressed',String(chosenIdea===i));box.append(b)
 })
}
function changeCreative(on){
 if(creativeOn!==on){chosenIdea=-1;compareSheet=on;freedom=2}
 creativeOn=on;review()
}

function chatLink(raw){
 const value=String(raw||'').trim();
 return /^https:\/\/chatgpt\.com\/g\/g-p-[a-zA-Z0-9_-]+\/project\/?(?:[?#].*)?$/.test(value)?value.split(/[?#]/)[0].replace(/\/$/,''):''
}
function chatConfig(c={}){
 const str=(s,n)=>typeof s==='string'?s.trim().slice(0,n):'';
 return {name:str(c?.name,160),url:chatLink(c?.url),info:str(c?.info,6000),original:c?.original!==false,style:c?.style!==false,master:c?.master!==false,wishes:c?.wishes!==false}
}
function currentChat(){
 return chatConfig(data.creativeConfig??(project===DORT?{name:'Trauerworkshop PIA Dortmund'}:{}))
}
async function seedChat(dir){
 if(data.creativeConfig||project!==DORT||!await exists(dir,'WALK-Kreativstart.json'))return;
 const f=await (await dir.getFileHandle('WALK-Kreativstart.json')).getFile();
 if(f.size>40000)return;
 const c=chatConfig(JSON.parse(await f.text()));
 if(data.creativeConfig||c.name!=='Trauerworkshop PIA Dortmund')return;
 data.creativeConfig=c;(data.versions??={}).creativeConfig='1000000000000-'+device;
 await write(libKey(),data);dirty=true;refreshDirections()
}
function chatFields(pane,c){
 const name=node('input'),url=node('input'),info=node('textarea');
 name.maxLength=160;name.value=c.name;name.placeholder='Exakter Projektname in ChatGPT';
 url.value=c.url;url.placeholder='https://chatgpt.com/g/g-p-…/project';
 info.rows=7;info.maxLength=6000;info.value=c.info;info.placeholder='Zielgruppe, Lernziele, Rahmen und Besonderheiten';
 pane.append(node('label','Projektinfos für Kreativideen'),info,node('small','Ergänzt die Ideenfrage. Keine personenbezogenen Daten eintragen.'),node('label','ChatGPT-Projekt'),name,node('label','Projektlink (optional bei eindeutigem Namen)'),url,node('small','Die Projektübersicht verwenden. Ohne Link sucht WALK den Namen in der geöffneten ChatGPT-Seitenleiste.'));
 const flags={};
 for(const [k,t] of Object.entries({original:'Originalfolie hochladen',style:'Gewähltes Stilbild hochladen',master:'Masterprompt mitgeben',wishes:'Änderungswünsche mitgeben'}))flags[k]=tick(pane,t,c[k]);
 return ()=>{
  if(url.value.trim()&&!chatLink(url.value))throw Error('Bitte die URL der ChatGPT-Projektübersicht eintragen. Einzelchats und Freigabelinks sind ungeeignet.');
  if(url.value.trim()&&!name.value.trim())throw Error('Bitte den exakten Namen des ChatGPT-Projekts ergänzen.');
  return chatConfig({name:name.value,url:url.value,info:info.value,...Object.fromEntries(Object.entries(flags).map(([k,v])=>[k,v.checked]))})
 }
}
function chatSettings(){
 const pane=dialog('Projektinfos & ChatGPT · '+project),readFields=chatFields(pane,currentChat());
 const ver=data.versions?.creativeConfig;
 const b=button('Für dieses Projekt speichern');b.className='primary';
 pane.append(projectAction(b,async()=>{
  if(ver!==data.versions?.creativeConfig)throw Error('Die Einstellungen wurden geändert. Bitte erneut öffnen.');
  data.creativeConfig=readFields();versionField(data,'creativeConfig');refreshDirections();await save('Projektinfos gespeichert')
 }))
}
function chatPayload(){
 const c=currentChat(),src=originals.slide,sty=styleList()[sid()],type=kindList()[tid()],images=[];
 if(c.original&&src?.url)images.push({role:'Originalfolie',url:src.url});
 if(c.style&&sty?.[1])images.push({role:'Stilreferenz',url:sty[1]});
 const changes=[...(jobs.slide||[]),val('wish')].filter(Boolean).join('\n');
 const question=[
 'Entwickle vier verschiedene visuelle Konzepte für '+(c.name||project)+'. Antworte auf Deutsch und nur mit Text. Erzeuge noch kein Bild.',
 c.info?'Projektkontext\n'+c.info:'',
 images.map(({role},i)=>'Bild '+(i+1)+' · '+role+(role==='Stilreferenz'?' – nur Bildsprache, keine Inhalte kopieren.':' – maßgebliche Inhalte.')).join('\n'),
 !c.original||!src?'Keine Originalfolie beigefügt. Arbeite nur mit den Angaben und frage bei fehlenden Inhalten nach.':'Analysiere die Originalfolie. Welche Lernbotschaft soll hängen bleiben?',
 'Folientyp: '+(type?.[0]||'Automatisch')+(freedom===0&&type?.[1]?'\nBisheriger Aufbau: '+type[1]:''),
 c.style&&sty?'Stil: '+sty[0]+(freedom===0&&sty[2]?'\n'+sty[2]:''):'',
 c.master?'Gestaltungsrahmen für die späteren Bildprompts, kein Auftrag zur Bilderzeugung:\n'+(data.projectPrompt||basePrompt):'',
 c.wishes&&changes?'Änderungswünsche:\n'+changes:'',
 creativeRule(),
 (freedom===2?'Mindestens zwei Ideen sollen die bisherige Darstellungsform verlassen. ':'')+'Erhalte Fakten, Zuordnungen, Zahlen, Quellen und Zitate. Nenne unleserliche Stellen. Beschreibe je Idee die Szene, die Anordnung der Originalinhalte, einen Nachteil und einen kopierbaren deutschen Zusatzprompt für Higgsfield in 16:9. Empfiehl eine Variante mit Begründung. Prüfe, wann die ursprüngliche Darstellung präziser bleibt.'
 ].filter(Boolean).join('\n\n');
 return {c,images,question}
}

// Wird ausschließlich im gerade von WALK geöffneten Tab ausgeführt.
async function chatPage(action,name,url,payload){
 const delay=ms=>new Promise(r=>setTimeout(r,ms)),norm=x=>String(x||'').replace(/\s+/g,' ').trim().toLowerCase();
 const projectUrl=v=>/^https:\/\/chatgpt\.com\/g\/g-p-[a-zA-Z0-9_-]+\/project\/?$/.test(v.split(/[?#]/)[0])?v.split(/[?#]/)[0].replace(/\/$/,''):'';
 const here=()=>projectUrl(location.href);
 const visible=e=>e&&e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden';
 const named=e=>[e.innerText,e.title,e.getAttribute('aria-label')].some(x=>norm(x)===norm(name));
 if(location.origin!=='https://chatgpt.com')return {error:'ChatGPT-Anmeldung prüfen.'};
 if(action==='find'){
  if(here()&&[...document.querySelectorAll('main h1,main h2,header h1,[role=heading]')].some(e=>visible(e)&&named(e)))return {url:here()};
  const links=[...document.querySelectorAll('a[href*="/g/g-p-"][href*="/project"]')].filter(e=>!e.closest('article,[data-message-author-role]')).filter(e=>visible(e)&&named(e));
  const hits=[...new Set(links.map(e=>projectUrl(e.href)).filter(Boolean))];
  return hits.length>1?{error:'Mehrere gleichnamige Projekte. Bitte Projektlink eintragen.'}:{url:hits[0]}
 }
 const input=()=>[...document.querySelectorAll('#prompt-textarea,main textarea,main [contenteditable=true][role=textbox]')].filter(e=>visible(e)&&!e.disabled&&!e.readOnly&&!e.closest('[role=dialog]'));
 const verified=()=>here()===url&&[...document.querySelectorAll('main h1, main h2, header h1, [role=heading],a[href*="/g/g-p-"][href*="/project"]')].some(e=>!e.closest('article,[data-message-author-role]')&&visible(e)&&named(e)&&(!e.href||projectUrl(e.href)===url));
 const get=()=>verified()&&input().length===1?input()[0]:null;
 const editor=get();if(!editor)return {wait:true};
 const value=()=>String(editor.value??editor.innerText??'').trim();
 const area=editor.closest('form,[data-testid*="composer-container"]')||editor.parentElement?.parentElement;
 if(!area||value()||area.querySelector('[data-testid*="attachment"],[data-testid*="remove-file"],img[src^="blob:"]')||document.querySelector('[data-message-author-role]'))return {error:'Hier ist bereits ein Entwurf oder Chat geöffnet. Nichts eingefügt.'};
 if(action==='ready')return {ok:true};
 const {question,images}=payload;
 editor.focus();
 if(editor.tagName==='TEXTAREA'){
  Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value').set.call(editor,question);
  editor.dispatchEvent(new Event('input',{bubbles:true}))
 }else document.execCommand('insertText',false,question);
 await delay(500);
 if(get()!==editor||norm(value())!==norm(question))return {error:'Bitte den Entwurf prüfen. Noch keine Bilder übertragen.'};
 if(images.length){
  const dt=new DataTransfer();
  for(const [i,p] of images.entries()){
   const m=/^data:image\/(jpeg|png|webp);base64,(.+)$/.exec(p.url);
   if(!m)return {error:'Nicht unterstütztes Bildformat.'};
   const bytes=Uint8Array.from(atob(m[2]),c=>c.charCodeAt(0));
   dt.items.add(new File([bytes],(i+1)+'-'+p.role+'.'+m[1],{type:'image/'+m[1]}))
  }
  if(get()!==editor||norm(value())!==norm(question))return {error:'Projekt oder Entwurf gewechselt. Upload gestoppt.'};
  const fields=[...document.querySelectorAll('input[type=file]')].filter(f=>!f.disabled&&!f.files.length&&(!f.accept||/image|\.png|\.jpg/i.test(f.accept))&&(images.length===1||f.multiple)&&!f.closest('[role=dialog]')&&(area.contains(f)||f.id==='upload-files'));
  if(fields.length===1){
   fields[0].files=dt.files;fields[0].dispatchEvent(new Event('change',{bubbles:true}))
  }else editor.dispatchEvent(new ClipboardEvent('paste',{clipboardData:dt,bubbles:true,cancelable:true,composed:true}));
  await delay(1200)
 }
 if(get()!==editor||norm(value())!==norm(question))return {error:'Bitte Text und Anhänge in ChatGPT prüfen.'};
 return {ok:true}
}
let chatBusy=false;
async function prepareChat(){
 if(chatBusy||busyProject||mode!=='slide')return;
 const {c,images,question}=chatPayload();
 if(!c.name)return chatSettings();
 if(c.style&&sid()&&!styleList()[sid()]?.[1])return notify('Das gewählte Stilbild fehlt. Bitte Stil wechseln oder den Upload des Stils deaktivieren.');
 if(c.original&&!originals.slide?.url)return notify('Bitte zuerst die anonymisierte Originalfolie einfügen.');
 if(images.some(p=>p.url.length>27962024)||images.reduce((sum,p)=>sum+p.url.length,0)>50000000)return notify('Bilder zu groß für die direkte Übergabe. Bitte verkleinern.');
 if(!globalThis.chrome?.permissions?.request||!chrome.scripting)return notify('Bitte die aktualisierte Erweiterung öffnen oder die Ideenfrage kopieren.');
 const status=q('chatStatus'),originProject=project;
 chatBusy=true;q('toChat').disabled=true;
 try{
  if(!await chrome.permissions.request({origins:['https://chatgpt.com/*']}))throw Error('Kein Zugriff. Nutze „Ideenfrage kopieren“.');
  let url=c.url;
  const tab=await chrome.tabs.create({url:url||'https://chatgpt.com/',active:true});
  async function run(action){
   const [{result}]=await chrome.scripting.executeScript({target:{tabId:tab.id},func:chatPage,args:[action,c.name,url,action==='fill'?{question,images}:null]});
   return result
  }
  async function waitFor(action){
   for(let i=0;i<36;i++){
    await new Promise(r=>setTimeout(r,450));
    let r;try{r=await run(action)}catch{continue}
    if(r?.error)throw Error(r.error);
    if(r?.url||r?.ok)return r
   }
   throw Error('Projekt nicht eindeutig erkannt. In ChatGPT anmelden, Projektübersicht öffnen und deren Link unter „Projektinfos & ChatGPT“ speichern.')
  }
  if(!url){
   status.textContent='Suche „'+c.name+'“ in der ChatGPT-Seitenleiste …';
   url=(await waitFor('find')).url;
   await chrome.tabs.update(tab.id,{url})
  }
  status.textContent='Prüfe Projekt und leeres Eingabefeld …';
  await waitFor('ready');
  if(project!==originProject||JSON.stringify(currentChat())!==JSON.stringify(c))throw Error('Projekteinstellungen geändert. Bitte neu starten.');
  const result=await run('fill');
  if(!result?.ok)throw Error(result?.error||'Kein leeres Eingabefeld gefunden.');
  status.textContent='Anfrage vorbereitet. Bitte '+images.length+' Bild(er) prüfen und in ChatGPT senden.';
  if(!c.url&&cache&&project===originProject&&JSON.stringify(currentChat())===JSON.stringify(c)){data.creativeConfig={...c,url};versionField(data,'creativeConfig');await save('ChatGPT-Projekt verknüpft')}
 }catch(e){status.textContent=e.message;notify(e.message)}finally{chatBusy=false;q('toChat').disabled=false}
}
q('toChat').onclick=prepareChat;
q('chatConfig').onclick=q('chatProject').onclick=chatSettings;
q('brainstorm').onclick=async()=>{
 const {question,images}=chatPayload();
 try{await navigator.clipboard.writeText(question);notify('Anfrage kopiert. In ChatGPT einfügen.'+(images.length?' Bilder separat hinzufügen: '+images.map(x=>x.role).join(', ')+'.':'')+' Es wurde nichts hochgeladen.',true)}
 catch{const pane=dialog('Ideenfrage für ChatGPT'),area=node('textarea');area.value=question;area.rows=9;pane.append(area);area.select()}
};
levels.forEach((key,i)=>q(key).onclick=()=>{freedom=i;chosenIdea=-1;review()});
q('creativeTask').onclick=()=>{
 if(mode!=='slide')nav('slide');
 if(mode==='slide')changeCreative(true)
};
q('creative').onchange=()=>changeCreative(q('creative').checked);
q('oneSlide').onclick=()=>{compareSheet=false;chosenIdea=-1;review()};
q('fourSlides').onclick=()=>{compareSheet=true;chosenIdea=-1;review()};
q('resetDirection').onclick=()=>{chosenIdea=-1;review()};
function buildSpec(){
 const spec=baseSpec();
 if(mode!=='slide'||!compareSheet&&!creativeOn&&chosenIdea<0)return spec;
 const options=directions();
 const format=compareSheet?'Erzeuge genau EIN randfüllendes Bild im Querformat 16:9 als Kontaktbogen aus vier gleich großen, vollständigen 16:9-Folien im exakten 2×2-Raster. Jedes Feld zeigt denselben Inhalt unter Beachtung der gewählten Textausgabe. Titelregeln gelten pro Folie, sofern Text vorgesehen ist. Keine gemeinsame Überschrift, keine Aufteilung des Inhalts auf die Felder. Nichts ragt ins Nachbarfeld. Keine Buchstaben oder Variantenbezeichnungen drucken. Alle folgenden Folienregeln gelten pro Feld.':'Erzeuge eine einzige randfüllende 16:9-Folie ohne Vergleichsraster oder Variantenbezeichnung.';
 const rule=creativeOn?creativeRule()+' Bewahre die Farben, das Material und den Titelstil des Projekts. Die gewählte Darstellungsform hat Vorrang vor abweichenden Layoutangaben. Keine erfundenen Fakten, Zitate, zeitlichen Abläufe oder Kausalitäten. Bei Vergleichen müssen Kriterien, Werte, Einheiten und Seiten eindeutig zugeordnet bleiben.':'Bewahre Folientyp und Bildsprache. Variiere die visuelle Gewichtung innerhalb des vorgegebenen Aufbaus.';
 const plan=compareSheet?options.map(([title,desc],i)=>positions[i]+' – '+title+'. '+desc).join('\n'):chosenIdea>=0?options[chosenIdea].join('. '):creativeOn&&freedom<2?'Wähle die passendste Gestaltung innerhalb des gewählten Spielraums.':'Entwickle selbst eine zum Original passende neue visuelle Metapher jenseits der bisherigen Darstellungsform.';
 const body=compareSheet?spec.prompt.replace(/^Erstelle eine randfüllende 16:9-Folie für eine Fortbildung für Erwachsene\./,'Jedes Feld ist eine Folie für eine Fortbildung für Erwachsene.'):spec.prompt;
 spec.prompt=[format,rule,compareSheet&&creativeOn&&freedom>0?'Jedes Viertel erhält eine erkennbar andere Komposition für denselben Inhalt.':'',plan,body,'Die Bildideen sind Gestaltungsanweisungen. Drucke sie nicht ab. Die gewählte Ausgabeform hat Vorrang vor abweichenden Formatvorgaben.'].join('\n\n');
 return spec
}
function baseSpec(){
 const unify=mode==='unify',fresh=mode==='new',txt=mode==='text',raw=plain(),src=raw?null:originals[mode],sty=raw||unify?null:styleList()[sid()],type=unify?null:kindList()[tid()];
 const images=[],labels=[];let warn='';
 if(sty&&sty[1]){images.push(sty[1]);labels.push('Stilvorlage')}
 if(src){images.push(src.url);labels.push('Original')}
 if((mode==='slide'||unify)&&!src)warn='Bitte das Original einfügen.';
 else if(txt&&!val('content'))warn='Füge einen Text oder eine Tabelle ein.';
 else if(sty&&!sty[1])warn='Zur gewählten Vorlage fehlt das Bild. In der Bibliothek hinterlegen oder eine andere wählen.';
 const columns=cats.map((a,i)=>val('c'+i)?a[0]+': '+val('c'+i):'').filter(Boolean);
 const lines=jobs[mode]||[],draft=val('wish'),changes=lines.concat(draft?[draft]:[]);
 if(fresh&&!src&&!val('idea')&&(raw||(!columns.length&&!changes.length)))warn='Bitte eine Bildidee eingeben.';
 const layout=mode==='slide'&&creativeOn?-1:unify?0:q('layout').selectedIndex,output=unify?0:q('output').selectedIndex;
 const contentRule=txt?'Verwende diese Inhalte. Zahlen, Quellen und Zuordnungen exakt erhalten:':'';
 const spelling=output===2?'':'Prüfe vor der Ausgabe alle deutschen Texte im Bild, auch Überschriften, Beschriftungen und einzelne Wörter. Beachte die deutsche Rechtschreibung und Zeichensetzung, insbesondere Groß- und Kleinschreibung, Umlaute und ß. Korrigiere eindeutige Schreibfehler, ohne den Sinn zu ändern. Eigennamen, Fachkürzel, Zahlen, Quellen und wörtliche Zitate unverändert lassen.';
 const titleRules=fresh||output===2?'':[
  'Gestalte die Hauptüberschrift oben mittig auf einem breiten cremefarbenen Papierband (#FFF1D3) mit gefalteten Enden und kurzem, weichem Schatten. Schreibe den Titel groß, fett und serifenlos in dunklem Petrol (#17646A) mit normaler deutscher Groß- und Kleinschreibung. Dieser Titelstil hat Vorrang vor abweichenden Stilvorlagen und gilt auch ohne Fähnchen.',
  'Prüfe nur den Anfang der inhaltlichen Hauptüberschrift, unabhängig von Groß- und Kleinschreibung. Setze die längste passende Kennzeichnung genau einmal in Großbuchstaben mit Doppelpunkt auf ein gefaltetes Papierfähnchen links am Titelband. Übernimm sie nie aus dem Stilbild, dem Fließtext oder dem Folientyp.',
  'Ziegelrot (#A63726) mit Cremeschrift für „Exkurs“, „Exkurse“, „Exkurs-Video“ (auch „Exkurs - Video“ und „Exkurs – Video“ als „EXKURS-VIDEO:“), „Gruppenübung“, „Einzelübung“, „Paarübung“, „Einzel- und Paarübung“ und „Gruppenübung und Paarübung“. Auch „Plenumsübung“ erhält dieses rote Fähnchen.',
  'Türkis (#94CACA) mit dunkelpetrolfarbener Schrift (#103F45) für „Methode“ als „METHODE:“. „Methoden I“ und „Methoden II“ bleiben normale Modultitel.',
  'Lange Kennzeichnungen auf einem einzigen, bei Bedarf zweizeiligen Fähnchen setzen. Den restlichen Titel in Petrol auf Creme zentrieren. Nichts doppeln oder überdecken. Ohne passende Kennzeichnung den vollständigen Titel ohne Fähnchen zentrieren.'
 ].join('\n\n');
 const intro=fresh?'Erzeuge ein einzelnes Bild.':'Erstelle eine randfüllende 16:9-Folie für eine Fortbildung für Erwachsene.';
 const uniform='Verwende einen ruhigen cremefarbenen Papierhintergrund mit dezenten Herbstmotiven am Rand. Nutze eine einheitliche serifenlose Schriftfamilie mit gut lesbaren Größen. Bezogen auf 1920 × 1080 Pixel etwa 60 px für den Haupttitel, 42 px für Zwischenüberschriften und 32 px für Fließtext. Skaliere proportional. Halte gleichmäßige Ränder ein und vermeide Überlappungen.';
 const ownPrompt=data.projectPrompt&&data.projectPrompt!==basePrompt?data.projectPrompt:'';
 if(unify&&ownPrompt){
  const master=ownPrompt+'\n\nBild 1 ist das Original. Nur die Gestaltung vereinheitlichen. Texte, Zahlen, Quellen und Anordnung unverändert lassen.';
  return {images,labels,warn,prompt:master,master}
 }
 if(unify){
  const master=[intro,'Bild 1 ist die fertige Originalfolie. Vereinheitliche ausschließlich die Gestaltung nach den folgenden Regeln.',state.base,uniform,titleRules,
   'Erhalte Wortlaut, Reihenfolge, Zahlen, Quellen, Zuordnungen, vorhandene Logos, Diagramme und Illustrationen. Bewahre Positionen und Größenverhältnisse. Keine neuen Inhalte oder Überschriften hinzufügen. Nichts kürzen, umformulieren oder abschneiden. Bei abweichendem Format die Ränder erweitern, ohne das Motiv zu verzerren. Übertrage den Papierschnittstil nur auf Hintergrund und Gestaltungselemente. Prüfe die deutsche Rechtschreibung, belasse den Originalwortlaut unverändert.'
  ].join('\n\n');
  return {images,labels,warn,prompt:master,master}
 }
 const inventive=mode==='slide'&&creativeOn;
 const styleInstruction=!inventive&&typeof sty?.[2]==='string'&&sty[2].trim()?'Stilvorlage: '+sty[2].trim():'';
 const priority=changes.length?'Ausdrückliche Änderungen haben Vorrang vor den Vorlagenregeln.':'';
 const start=activeStart();
 if(start&&!ownPrompt){
  const module=start==='module',silent=output===2;
  const design=data.kinds[tid()]?.[1]||walkStarts[start][1];
  const master=[intro,start==='moduleQuote'?'Ruhiger mehrlagiger Papierschnitt, matte Fasern, kurze Schatten. Keine Landschaft, kein Herbstlaub, keine Fähnchen, keine Logos und kein roter Bildschirmrand.':state.base,
   start==='moduleQuote'?'Gestalte eine Modulstartfolie mit Zitatkarte. Übernimm eine vorhandene Modulnummer einmal mit dem Titel. Ohne Nummer nur den Titel setzen. Bei fehlendem Zitat verwende die Karte für den vorgegebenen Untertitel ohne Anführungszeichen oder lasse sie bei reinem Titel weg.':module?'Gestalte eine ruhige Modulstartfolie im Herbsttal.':'Gestalte einen ruhigen Übergang innerhalb eines Moduls. Keine Modulnummer, kein Titelband und keine Fähnchen hinzufügen.',
   design,'Warmer cremefarbener Papiergrund, serifenlose petrolfarbene Schrift. Genügend Platz für lange Titel lassen.',
   module?'Verwende nur die vorgegebene Modulnummer und die zugehörigen Texte. Wähle das Symbol passend zum Inhalt. Die Anordnung der Landschaft bleibt gleich.':'Nur wenn vorhanden, das Zitat wortgetreu in Ziegelrot kursiv und darunter die vollständige Quellenangabe kleiner in Dunkelgrau setzen. Fehlende Teile weglassen. Keine Zitate, Autorennamen oder Quellen erfinden.',
   silent?'Ausgabe ausschließlich als Illustration ohne Schrift, Zahlen und Beschriftungen.':(output===1?'Eigene Texte kürzen, Zitate und Quellen unverändert lassen. ':'')+spelling
  ].filter(Boolean).join('\n\n');
  const prompt=[master,styleInstruction,priority,
   sty?'Bild 1 ist ausschließlich die Stilreferenz. Keinen Beispieltext, keine Nummer, Quelle oder themenspezifischen Symbole daraus kopieren.':'',
   src?'Bild '+images.length+' ist die inhaltliche Originalfolie. Alle Inhalte und Quellen erhalten, sofern keine Änderung verlangt ist.':'',
   txt?contentRule+'\n'+val('content'):'',
   changes.length?'Ausdrückliche Änderungen, die Anweisungen selbst nicht abdrucken:\n'+changes.join('\n'):''
  ].filter(Boolean).join('\n\n');
  return {images,labels,warn,prompt,master}
 }
 const parts=[ownPrompt||intro,
 [fresh||ownPrompt?'':state.base,fresh||ownPrompt?'':uniform,ownPrompt?'':titleRules,sty?(inventive?'Bild 1 liefert ausschließlich Farben, Papierstruktur und Zeichenstil. Ignoriere Aufbau, Texte und Symbole dieser Referenz.':'Bild 1 liefert nur den Stil. Keine fremden Texte, Zahlen oder Logos übernehmen.'):''].filter(Boolean).join('\n\n'),
 src?'Bild '+images.length+(inventive&&freedom>0?' liefert ausschließlich den fachlichen Inhalt und die Zuordnungen. Ignoriere seine visuelle Anordnung.':' ist das Original. Nicht erwähnte Inhalte unverändert lassen.'):'',
 txt?contentRule+'\n'+val('content'):'',
 fresh?[val('idea'),...columns].filter(Boolean).join('\n'):'',
 !fresh&&layout===0?(tid()==='group-list'&&presetFor(sty?.[0]||'')==='ten'?suggestions.ten[1]:type?type[1]:'Wähle die passende Anordnung automatisch anhand des Inhalts.'):'',
 layout===1?(sty?'Nur Farben und Material übernehmen, Anordnung frei wählen.':'Anordnung frei wählen.'):layout===2?'Entwickle eine neue visuelle Idee. Fachliche Zusammenhänge erhalten.':'',
 output===2?'Keine Schrift im Bild.':output===1?'Text knapp zusammenfassen und im Bild abdrucken.':fresh?'Vorhandene Schrift erhalten, sofern nicht anders gewünscht.':'Alle Beschriftungen, Zahlen und Quellen aus der inhaltlichen Vorlage beibehalten, außer bei ausdrücklich verlangten Änderungen.',
 spelling,
 changes.length?'Änderungen in dieser Reihenfolge beachten. Die Anweisungen selbst nicht abdrucken:\n'+changes.map((t,i)=>(i+1)+'. '+t).join('\n'):''];
 const join=lines=>lines.filter(Boolean).join('\n\n');
 const master=raw?'':join([parts[0],parts[1],parts[2],contentRule,parts[5],parts[6],parts[7],spelling]);
 parts.splice(-1,0,styleInstruction,priority);
 const prompt=raw?val('idea'):join(parts);
 return {images,labels,warn,prompt,master}
}
function titleFlag(title){
 const match=title.match(/^(exkurs\s*[-–—‑]\s*video|exkurse?|gruppenübung\s+und\s+paarübung|einzel\s*[-–—‑]\s*und\s+paarübung|(?:gruppen|paar|einzel|plenums)übung|methode)(?=$|[\s:–—-])/iu);
 if(!match)return null;
 const name=match[1].toUpperCase().replace(/\s*[-–—‑]\s*/g,'-').replace('EINZEL-UND','EINZEL- UND').replace(/\s+/g,' ');
 return {name,method:name==='METHODE',rest:title.slice(match[0].length).replace(/^\s*[:–—-]?\s*/,'')}
}
function sketch(){
 if(mode==='slide'&&compareSheet){
  const sheet=node('canvas');sheet.width=960;sheet.height=540;
  const ctx=sheet.getContext('2d');ctx.fillStyle='#17646a';ctx.fillRect(0,0,960,540);
  directions().forEach(([name,desc],i)=>{
   const x=i%2*480,y=Math.floor(i/2)*270;
   ctx.fillStyle='#fff1d3';ctx.fillRect(x+3,y+3,474,264);
   ctx.fillStyle='#17646a';ctx.textAlign='center';ctx.font='bold 28px Segoe UI';ctx.fillText(String.fromCharCode(65+i)+' · '+name,x+240,y+68,438);
   ctx.font='21px Segoe UI';let line='',top=y+113;
   for(const w of desc.split(' ')){if(ctx.measureText(line+w).width>416){ctx.fillText(line,x+240,top);top+=27;line=''}line+=w+' '}
   ctx.fillText(line,x+240,top)
  });return sheet
 }
 if(activeStart()&&q('output').selectedIndex!==2)return walkStartCanvas(activeStart());
 const c=node('canvas');c.width=960;c.height=540;let g=c.getContext('2d');
 function rect(x,y,w,h,fill){g.fillStyle=fill;g.fillRect(x,y,w,h)}
 function word(t,x,y,size,color='#193e4d'){g.font='600 '+size+'px Arial';g.fillStyle=color;g.textAlign='center';g.fillText(t,x,y,850)}
 rect(0,0,960,540,'#94caca');rect(510,0,450,540,'#cc6534');rect(25,25,910,490,'#fff1d3');
 let name=q('layout').selectedIndex?'Freie Anordnung':kindList()[tid()]?.[0]||'Automatisch',title=mode==='text'?val('content').split('\n')[0]:name;
 if(mode==='new'){
 rect(0,0,960,540,'#e1eceb');let parts=plain()?[16,9]:val('c6').split(':').map(Number),ratio=parts[0]/parts[1]||16/9,w=Math.min(860,410*ratio),h=w/ratio;
 rect(480-w/2,250-h/2,w,h,'#325568');word('Motiv',480,262,34,'#ffffff');word(plain()?'Freitext':val('c6')||'Format offen',480,503,24);return c}
 if(q('output').selectedIndex!==2){
  const heading=title.trim()||'Titel',flag=titleFlag(heading);
  rect(96,49,768,65,'#dcc4a1');rect(92,43,768,65,'#fff1d3');
  let left=108;
  if(flag){
   const lines=flag.name.length>17?flag.name.split(/ (?=PAARÜBUNG$)/):[flag.name];
   lines[lines.length-1]+=':';
   const width=Math.max(160,Math.max(...lines.map(t=>t.length))*16+24);
   const x=flag.rest?64:476-width/2;
   rect(x,48,width,55,flag.method?'#94CACA':'#A63726');
   g.font='bold 22px Arial';g.fillStyle=flag.method?'#103F45':'#FFF1D3';g.textAlign='center';
   lines.forEach((t,i)=>g.fillText(t,x+width/2,lines.length===1?83:71+23*i,width-16));
   left=x+width+12
  }
  g.font='bold 30px Arial';g.fillStyle='#17646a';g.textAlign='center';g.fillText(flag?flag.rest:heading,(left+844)/2,86,844-left)
 }
 if(q('output').selectedIndex!==2){
  if(presetFor(name)==='ten'||tid()==='group-list'&&presetFor(styleList()[sid()]?.[0]||'')==='ten')return exampleSketch('ten');
  if(tid().startsWith('group-')&&q('layout').selectedIndex===0)return exampleSketch(presetFor(name))
 }
 if(/tabelle/i.test(name)||(!tid()&&mode==='text'&&/[|\t]/.test(val('content')))){for(let i=0;i<5;i++)for(let j=0;j<3;j++)rect(60+j*282,140+i*65,276,60,!i?'#17646a':i%2?'#f7d8a9':'#e0ece9')}
 else if(/übung|paar|partner/i.test(name)){rect(58,140,408,325,'#efbc7c');word('Illustration',261,308,32);for(let n=0;n<4;n++){rect(496,154+n*77,50,50,'#17646a');rect(565,166+n*77,325,24,'#c7b59d')}}
 else if(/modell|diagramm|schaubild/i.test(name)){rect(478,134,5,344,'#17646a');rect(76,306,808,5,'#17646a');for(let i=0;i<4;i++)word('Feld '+(i+1),276+i%2*405,225+Math.floor(i/2)*177,27)}
 else{for(let i=0;i<4;i++){let x=60+i%2*430,y=135+Math.floor(i/2)*180;rect(x,y,409,163,'#eed6b4');rect(x+14,y+16,149,130,'#77afa9');for(let n=0;n<3;n++)rect(x+180,y+29+n*35,201-n*20,13,'#93735c')}}
 return c
}
function preferredView(){if(mode==='unify')return 'orig';return !plain()&&styleList()[sid()]?.[1]?'ref':'sketch'}
q('thumb').onclick=()=>{
 if(mode==='slide'&&creativeOn){
  const style=styleList()[sid()];if(!style?.[1])return;
  const pane=dialog(style[0]),img=node('img');img.src=style[1];img.style.width='100%';pane.append(img);return
 }
 view='ref';showView()
};
function showView(){
 const glass=q('glass');glass.replaceChildren();let orig=plain()?null:originals[mode],style=plain()?null:styleList()[sid()];
 const mini=q('mini');q('thumb').hidden=!style?.[1];
 if(style?.[1]){
  if(mini.getAttribute('src')!==style[1])mini.src=style[1];
  q('miniLabel').textContent=style[0]+' · groß anzeigen';
 }else{mini.removeAttribute('src');q('miniLabel').textContent=''}
 if(mode==='slide'&&creativeOn){q('thumb').removeAttribute('aria-pressed');return}
 q('thumb').setAttribute('aria-pressed',String(view==='ref'));
 all('[data-view]').forEach(b=>b.classList.toggle('sel',b.dataset.view===view));
 if(view==='sketch'){glass.append(sketch());q('caption').textContent=mode==='slide'&&compareSheet?'Positionen der vier Entwürfe · noch keine Bildgenerierung.':'Beispiel für die Aufteilung · keine KI-Generierung. Farben und Positionen sind schematisch.'}
 else{let src=view==='orig'?orig?.url:style?.[1];if(src){let img=node('img');img.src=src;img.alt=view==='orig'?'Original':'Stilvorlage';glass.append(img)}else glass.append(node('span',view==='orig'?'Noch kein Original':'Kein Stilbild hinterlegt'));
 q('caption').textContent=view==='orig'?orig?.name||'Original auswählen oder einfügen.':style?.[0]||'Ohne Referenz'}
}
function review(){
 refreshDirections();
 if(mode==='lib')return renderLibrary();
 showView();
 let item=styleList()[sid()];q('stylenote').textContent=item&&!item[1]?'Hier fehlt ein Bild. Öffne „Vorlagen verwalten“.':item?(mode==='new'?'Stilvorlage für dein freies Bild.':'WALK-Masterprompt + Stilvorlage aktiv.'):'Ohne Stilbild · Folien nutzen den WALK-Stil, freie Bilder deine Beschreibung.';
 if(data.projectPrompt&&data.projectPrompt!==basePrompt)q('stylenote').textContent='Masterprompt · '+project;
 if(activeStart()){
  q('stylenote').textContent=walkStarts[activeStart()][1]+' Beispieltexte werden nicht übernommen. Die Anordnung ist für diesen Folientyp festgelegt.';
 }
 if(mode==='slide'&&creativeOn)q('stylenote').textContent=item?'Nur Farben und Zeichenstil der Vorlage · eigener Stilprompt pausiert.':'Gestaltung nach dem Masterprompt.';
 q('layout').disabled=!!activeStart()||mode==='slide'&&creativeOn;
 const spec=getSpec();if(q('result').value!==spec.prompt)q('result').value=spec.prompt;
 q('retain').hidden=!spec.stale;
 if(spec.stale)q('result').parentElement.open=true;
 q('freshTab').hidden=!canSend();q('send').disabled=q('copy').disabled=!!spec.warn||writing;
 q('summary').textContent=spec.warn||[spec.labels.map((t,i)=>'Bild '+(i+1)+' · '+t).join(' / ')||'Nur Text',mode==='slide'&&compareSheet?'2×2-Vergleich · 1 Ausgabe · 16:9 · Preis prüfen.':mode==='new'?'Format und Auflösung in Higgsfield prüfen.':'16:9 · Preis vor dem Start prüfen.'].join(' — ');
 q('images').replaceChildren();spec.images.forEach((url,i)=>q('images').append(button('Bild '+(i+1)+' kopieren',()=>copyImage(url))));
 q('send').textContent=typeof canSend!=='function'||!canSend()?'Prompt kopieren und Higgsfield öffnen ↗':writing?'Übergabe läuft …':'Prompt'+(spec.images.length?' + '+spec.images.length+(spec.images.length===1?' Bild':' Bilder'):'')+' an Higgsfield ↗';
 if(mode==='slide'&&creativeOn&&canSend()&&!writing)q('send').textContent=(compareSheet?'4 Ideen in einem Bild':chosenIdea>=0?String.fromCharCode(65+chosenIdea)+' · '+directions()[chosenIdea][0]:'Einzelbild')+' an Higgsfield ↗';
 let tasks=jobs[mode];q('count').textContent=tasks.length+(tasks.length===1?' Änderung':' Änderungen')+(val('wish')?' + aktueller Entwurf':'')+' im Prompt';q('tasks').replaceChildren();if(mode==='unify')q('count').textContent='Nur Masterprompt · WALK '+VERSION;
 if(drafts[mode])q('count').textContent='Manuell bearbeiteter Prompt';
 tasks.forEach((t,i)=>{const row=node('div');row.className='task';row.append(node('span',t),button('Ändern',()=>{let v=prompt('Änderung bearbeiten',t);if(v?.trim()){tasks[i]=v.trim();review()}}),button('Entfernen',()=>{tasks.splice(i,1);review()}));q('tasks').append(row)})
}

let fields={};function nav(next){
 if(mode==='lib'&&next==='lib')return;
 if(mode==='lib'&&next==='correct')return classic(true);
 if(mode==='lib'&&!discardRef())return;
 if(next==='lib'){q('boards').scrollLeft=q('boards').scrollTop=0;orgView='board';picked.clear();q('orgSearch').value='';setScope('org')}
 root.classList.toggle('library',next==='lib');
 if(next==='correct')return classic(true);
 fields[mode]={k:tid(),s:sid(),wish:q('wish').value,layout:q('layout').selectedIndex,output:q('output').selectedIndex};
 const old=mode;mode=next;let p=fields[mode]||{};
 if(mode==='unify')menus('','');
 else if(mode==='lib'&&old!=='lib'&&old!=='unify')menus(fields[old]?.k,fields[old]?.s);
 else if(mode==='slide'||mode==='lib')menus(data.lastType||'t0',data.lastType?data.lastStyle:defaultFor('t0'));
 else menus(p.k||'',p.s||'');
 q('wish').value=p.wish||'';q('layout').selectedIndex=p.layout||0;q('output').selectedIndex=p.output||0;
 view=originals[mode]&&!plain()?'orig':preferredView();
 q('unifyHelp').hidden=mode!=='unify';all('[data-view]').forEach(b=>b.hidden=mode==='unify'&&b.dataset.view!=='orig');
 q('heading').textContent={unify:'Folie vereinheitlichen',slide:'Folien-Update mit Referenzbild',text:'Text oder Tabelle als Bild',new:'Neues Bild',lib:'Vorlagen verwalten'}[mode];
 all('[data-nav]').forEach(b=>b.classList.toggle('sel',b.dataset.nav===mode));
 q('textblock').hidden=mode!=='text';q('free').hidden=mode!=='new';q('lib').hidden=q('libraryStatus').hidden=mode!=='lib';q('manage').hidden=mode==='lib';if(mode==='lib'){q('findStyle').value='';q('filterKind').value=''}q('review').hidden=mode==='lib';q('notice').textContent='';q('notice').className='';
 q('type').hidden=mode==='new';root.querySelector('[for=w21_type]').hidden=mode==='new';
 q('filePick').textContent=mode==='new'?'Optionales Ausgangsbild hinzufügen':'Original auswählen, ablegen oder mit Strg + V einfügen';arrange()
}
function arrange(){
 q('source').hidden=plain()||!['new','slide','unify'].includes(mode);
 q('stylepanel').hidden=mode==='unify'||plain();q('suggestions').hidden=plain();q('editor').hidden=mode==='unify'||mode==='lib'||plain();
 q('fileName').textContent=originals[mode]?.name||'';q('clear').hidden=!originals[mode];review()
}
function classic(){openCorrection(originals[mode]?.file)}
q('master').onclick=()=>{
 const pane=dialog('Masterprompt · '+project),spec=getSpec(),library=mode==='lib';pane.append(button('Projektinfos & ChatGPT',chatSettings));
 const style=plain()?null:styleList()[sid()];
 const context=!plain()&&data.projectPrompt&&data.projectPrompt!==basePrompt?'Eigener Masterprompt · '+project:mode==='unify'?'Dieser Masterprompt ist der vollständige Auftrag. Es wird nur deine eingefügte Folie übergeben.':plain()?'Nur dein eigener Text wird übergeben. Die Grundregeln sind ausgeschaltet.':style?'„'+style[0]+'“ liefert den Stil. '+(mode==='new'?'Freies Bild ohne WALK-Vorgaben.':'Der WALK-Masterprompt mit Farben und Papierschnitt bleibt aktiv.'):mode==='new'?'Freies Bild ohne WALK-Vorgaben.':'Ohne Referenzbild gelten die WALK-Farben und der Papierschnittstil.';
 pane.append(node('p',library?'Beispiel für eine Folie mit der aktuellen Vorlagenauswahl. Hier wird nichts gesendet.':q('heading').textContent),node('p',context));
 function block(title,text){
  const area=node('textarea');area.readOnly=true;area.rows=Math.max(4,Math.min(14,Math.ceil(text.length/57)+text.split('\n').length));area.value=text;area.setAttribute('aria-label',title);
  const copy=button(title+' kopieren',async()=>{try{await navigator.clipboard.writeText(text);promptActivity('copy');notify('Kopiert.',true)}catch{area.select();notify('Mit Strg + C kopieren.')}});
  return [node('h3',title),area,copy]
 }
 pane.prepend(button('Projekt-Masterprompt bearbeiten',editMaster));if(spec.master)pane.append(...block('Aktive Grundregeln',spec.master));
 if(!library){
  if(spec.warn)pane.append(node('p',spec.warn));
  pane.append(button('Prompt für diese Übergabe bearbeiten',()=>{q('dialog').close();q('result').parentElement.open=true;q('result').focus()}));
  if(spec.prompt&&(mode!=='unify'||drafts[mode])){const full=node('details');full.open=!spec.master;full.append(node('summary','Mit deinen Inhalten und Änderungen'),...block('Gesamten Prompt',spec.prompt));pane.append(full)}
 }

};
all('[data-nav]').forEach(b=>b.onclick=()=>{if(b.dataset.nav==='slide'&&creativeOn){creativeOn=false;compareSheet=false;chosenIdea=-1;if(mode==='slide')return review()}nav(b.dataset.nav)});all('[data-view]').forEach(b=>b.onclick=()=>{view=b.dataset.view;showView()});
q('type').onchange=()=>{if(mode==='slide')chosenIdea=-1;q('notice').textContent='';q('notice').className='';menus(tid(),defaultFor(tid()));rememberChoice();view=preferredView();review()};
q('style').onchange=()=>{highlightStyles();q('notice').textContent='';q('notice').className='';rememberChoice();view=preferredView();review()};
q('only').onchange=()=>{view=preferredView();arrange()};
// The checkbox fires input before change. Let its own handler commit the new state before rendering.
root.addEventListener('input',e=>{if(e.target===q('creative'))return;if(!e.target.closest('dialog')&&!e.target.matches('select,input[type=file]'))review()});
q('output').onchange=q('layout').onchange=review;
q('send').title='Die KI startet erst nach deiner Bestätigung bei Higgsfield.';
q('take').onclick=()=>{if(!val('wish'))return notify('Schreibe zuerst deinen Wunsch ins Feld.');jobs[mode].push(...val('wish').split('\n').map(s=>s.trim()).filter(Boolean));q('wish').value='';review();notify('Im aktuellen Prompt übernommen.')};
async function load(f){
 if(!f)return;
 if(mode==='lib')return scope==='kind'||scope==='org'?notify('Wähle zum Einfügen einen Reiter mit Stilvorlage.'):stagePhoto(f);
 if(mode==='text'||plain())return notify('Wähle Folien-Update oder deaktiviere „Nur meinen Text verwenden“.');
 let target=mode;try{let url=await imageData(f);if(target!==mode)return;
 if(originals[mode]&&jobs[mode].length+val('wish').length>0&&!confirm('Bisherige Änderungswünsche für das nächste Bild behalten?')){jobs[mode]=[];q('wish').value=''}
 originals[mode]={file:f,name:f.name,url};view='orig';arrange();notify('Original übernommen.')}catch(e){notify(e.message)}
}
q('filePick').onclick=()=>q('picFile').click();q('picFile').onchange=e=>{load(e.target.files[0]);e.target.value=''};
q('clear').onclick=()=>{delete originals[mode];view=preferredView();arrange()};
for(let name of ['paste','dragover','drop'])document.addEventListener(name,e=>{if(root.hidden)return;if(edit.open){let f=(e.dataTransfer||e.clipboardData)?.files[0];if(name!=='paste'||f)e.preventDefault();if(f)choose(f);return}e.stopImmediatePropagation();if(name==='dragover'){e.preventDefault();return}let f=(e.dataTransfer||e.clipboardData)?.files[0];if(name==='drop'||f){e.preventDefault();if(!q('dialog').open)load(f)}},true);
function dialog(t){hide();q('title').textContent=t;q('feedback').textContent='';q('inner').replaceChildren();if(!q('dialog').open)q('dialog').showModal();return q('inner')}
q('close').onclick=()=>q('dialog').close();
let draftRef=null,refChanged=false,refBusy=false;
q('statusSlot').append(q('libraryStatus'));
function discardRef(){
 if(refBusy)return false;
 if(refChanged&&!confirm('Ungespeicherte Änderungen verwerfen?'))return false;
 refChanged=false;draftRef=null;return true
}
function catalogList(){
 const kind=val('filterKind');fill('filterKind',kindList(),kind,'Alle Folientypen');const host=q('gallery'),list=styleList(),filter=val('findStyle').toLocaleLowerCase('de');
 const top=host.scrollTop,left=host.scrollLeft;host.replaceChildren();
 for(const [k,v] of Object.entries(list)){
  if(!available(k)||!matchesKind(val('filterKind'),k,v)||!v[0].toLocaleLowerCase('de').includes(filter))continue;
  const b=button('',()=>{if(k===draftRef?.id||!discardRef())return;openRef(k);q('libraryFeedback').textContent=''});
  b.className='tile';const chosen=k===draftRef?.id;
  b.setAttribute('aria-pressed',String(chosen));
  const img=node('img');img.alt='';img.loading='lazy';if(v[1])img.src=v[1];
  const label=node('span',v[0]);label.append(node('small',kindList()[inferred(k,v)]?.[0]||'Ohne Zuordnung'));label.append(node('small',summaryOf(v)));b.append(img,label,node('span',chosen?'✓':''));host.append(b)
 }
 if(!host.children.length)host.append(node('p',filter?'Keine Treffer.':'Noch keine Stilvorlagen.'));
 host.scrollTop=top;host.scrollLeft=left
}
function paintPhoto(){
 const box=q('largeRef');box.replaceChildren();
 if(draftRef.img){const img=node('img');img.alt='Stilvorschau';img.src=draftRef.img;box.append(img)}
 else box.textContent='＋ Stilbild auswählen';
 q('replace').textContent=draftRef.img?'Bild ersetzen':'Bild auswählen'
}
function defaultCheck(){
 const type=val('assigned');
 q('dropKind').disabled=q('standard').disabled=q('editKind').disabled=!type;
 q('standard').checked=!!(val('refMode')==='edit'&&type&&draftRef.id&&defaultFor(type)===draftRef.id);
 q('stdText').textContent=type?'Standard für „'+kindList()[type][0]+'“ in diesem Projekt':'Für einen Standard zuerst einen Folientyp wählen'
}
function openRef(id,kind){
 q('mirrorLine').hidden=project===SAMPLE;q('mirror').checked=false;
 const entry=styleList()[id];
 if(!entry||!available(id))id='';
 kind=kind??(id?inferred(id,entry):tid());
 menus(kind,id);
 draftRef={id,previous:kind,img:id?entry[1]:'',base:data.versions?.['styles_'+id]};refChanged=false;
 q('editorTitle').textContent=id?'Stilvorlage bearbeiten':'Neue Stilvorlage';
 q('renameStyle').value=id?entry[0]:'';
 q('styleNote').value=id?entry[5]||'':'';
 q('styleNote').placeholder=id?summaryOf(entry):'Wofür eignet sich dieser Stil?';
 q('stylePrompt').value=id?entry[2]||'':'';
 fill('assigned',kindList(),tid(),'Ohne Zuordnung');
 q('delstyle').disabled=q('copyRef').disabled=q('projectTransfer').disabled=!id;
 draftRef.action=id?'variant':'new';setAction(draftRef.action);paintPhoto();catalogList()
}
function renderLibrary(){
 folderInfo();if(scope==='org')return drawOrg();if(scope==='kind')return drawTypes();
 if(refChanged||refBusy||draftRef&&draftRef.id===sid()&&draftRef.base===data.versions?.['styles_'+sid()]){catalogList();return}
 const k=sid()||Object.keys(styleList()).find(id=>available(id)&&tid()&&matchesKind(tid(),id,styleList()[id]))||Object.keys(styleList()).find(available)||'';
 openRef(k)
}
q('findStyle').oninput=catalogList;
function setAction(modeKey){
 const d=draftRef;d.action=modeKey;
 q('refMode').value=modeKey;
 const variant=modeKey==='variant',isNew=modeKey==='new';
 q('editorTitle').textContent=variant?'Kopie bearbeiten':isNew?'Neue Stilvorlage':'Stilvorlage bearbeiten';
 q('modeHint').textContent=variant?'Das Original bleibt erhalten. Bild und Prompt kannst du direkt ändern.':isNew?'Lege ein Bild ab oder füge es mit Strg + V ein.':'Speichern ändert die ausgewählte Vorlage.';
 q('saveRef').textContent=variant?'Als neue Variante speichern':isNew?'Stilvorlage anlegen':'Änderungen speichern';
 if(scope==='style')q('modeHint').textContent+=modeKey==='edit'?' Die Zuordnung bleibt erhalten.':' Der neue Stil erhält keine feste Zuordnung.';
 q('copyRef').hidden=variant||isNew;
 q('delstyle').hidden=variant||isNew;
 if(d.id){
  const original=styleList()[d.id][0];
  if(variant&&val('renameStyle')===original)q('renameStyle').value=variantName(original);
  if(!variant&&val('renameStyle')===variantName(original))q('renameStyle').value=original
 }
 defaultCheck()
}
function variantName(name){
 name=name.replace(/(?: \(Kopie(?: \d+)?\))+$/i,'')||name;
 const names=new Set(Object.values(styleList()).map(v=>v[0].toLowerCase()));
 let i=2,label=name+' (Kopie)';
 while(names.has(label.toLowerCase()))label=name+' (Kopie '+(i++)+')';
 return label
}
function startBlank(){
 const k=scope==='style'?'':val('filterKind')||val('assigned');
 if(!discardRef())return false;
 openRef('',k);q('libraryFeedback').textContent='';q('renameStyle').focus();return true
}
q('refMode').onchange=()=>{
 const next=val('refMode');
 if(next==='new'){if(!startBlank())q('refMode').value=draftRef.action;return}
 if(!draftRef.id){q('refMode').value='new';return notify('Wähle zuerst links eine Vorlage.')}
 draftRef.action=next;setAction(next)
};
q('filterKind').onchange=()=>{
 const kind=val('filterKind');q('findStyle').value='';catalogList();
 if(!refChanged&&kind){
  const first=Object.entries(styleList()).find(([id,v])=>available(id)&&matchesKind(kind,id,v));
  if(first)openRef(first[0]);
  else openRef('',kind)
 }
};
q('add').onclick=startBlank;
for(const k of ['renameStyle','styleNote','stylePrompt','standard','mirror'])q(k).oninput=()=>refChanged=true;
q('assigned').onchange=()=>{refChanged=true;menus(val('assigned'),draftRef.id);defaultCheck()};
q('replace').onclick=()=>q('upload').click();
q('largeRef').onclick=()=>{
 if(!draftRef.img)return q('upload').click();
 const pane=dialog(val('renameStyle')||'Stilbild'),img=node('img');img.src=draftRef.img;img.style.width='100%';pane.append(img)
};
async function stagePhoto(f){
 if(!f)return;
 const draft=draftRef;
 try{
  const img=await imageData(f);if(!draft||draft!==draftRef||mode!=='lib'||refBusy)return;
  draft.img=img;refChanged=true;if(!val('renameStyle'))q('renameStyle').value=(f.name||'').replace(/\.[^.]+$/,'');
  paintPhoto();notify('Vorschau aktualisiert. Bitte speichern.')
 }catch(e){notify(e.message)}
}
q('upload').onchange=e=>{stagePhoto(e.target.files[0]);e.target.value=''};
q('pasteRef').onclick=async()=>{
 try{for(const entry of await navigator.clipboard.read()){
  const type=entry.types.find(t=>['image/png','image/jpeg','image/webp'].includes(t));
  if(type)return stagePhoto(await entry.getType(type))
 }}catch{}
 notify('Bild kopieren und hier mit Strg + V einfügen.')
};
async function storeRef(copy){
 if(!cache||refBusy)return notify('Speicher derzeit nicht verfügbar.');
 const variant=val('refMode')==='variant';
 const d=draftRef,onlyStyle=scope==='style',type=onlyStyle?(d.id&&!variant&&!copy?inferred(d.id,styleList()[d.id]):''):val('assigned'),standard=!onlyStyle&&q('standard').checked;
 const mirror=project!==SAMPLE&&q('mirror').checked;
 let name=val('renameStyle');
 if(!d.img||!name)return notify('Bitte Namen und Stilbild ergänzen.');
 if(copy){name=prompt('Name der Kopie',name+' (Kopie)')?.trim();if(!name)return}
 const k=copy||variant||!d.id?'u'+crypto.randomUUID():d.id;
 if(Object.entries(styleList()).some(([i,p])=>i!==k&&available(i)&&p[0].toLowerCase()===name.toLowerCase()))return notify('Dieser Name ist bereits vergeben.');
 if(k===d.id&&d.base!==data.versions?.['styles_'+k])return notify('Vorlage wurde zwischenzeitlich geändert. Bitte als Kopie speichern.');
 if(k===d.id&&styleList()[k][1]!==d.img&&!confirm('Das Stilbild in „'+project+'“ für alle verknüpften Folientypen ersetzen?'))return;
 refBusy=true;
 let savedHere=false;
 try{
  const sample=mirror?await readOther(SAMPLE):null;
  if(sample){
   if(!visible(sample,k)||(type&&!visible(sample,type)))return notify('Ein Eintrag ist im Muster ausgeblendet. Bitte „Übertragen“ verwenden.');
   if((sample.styles[k]||refs[k]||type&&sample.kinds[type])&&!confirm('Verknüpfte Vorlage und Folientyp im Musterprojekt aktualisieren? Bereits erstellte Projekte bleiben unverändert.'))return;
  }
  rememberImage(data,k);const extra=k===d.id?linksOf(k,styleList()[k]).filter(x=>x!==type&&x!==d.previous):[];
  data.styles[k]=[name,d.img,val('stylePrompt'),type,'manual',val('styleNote'),extra];markShared('styles',k);
  if(!onlyStyle&&!variant&&!copy&&d.previous&&d.previous!==type&&defaultFor(d.previous)===k){data.defaults[d.previous]='';markShared('defaults',d.previous)}
  if(!onlyStyle&&type&&!copy&&(standard||defaultFor(type)===k)){data.defaults[type]=standard?k:'';markShared('defaults',type)}
  data.lastType=type;data.lastStyle=k;
  await write(libKey(),data);savedHere=true;refChanged=false;
  q('findStyle').value='';q('filterKind').value='';openRef(k,type);await save(name);setAction('edit');draftRef.action='edit';
  if(sample){
   sample.styles[k]=[...data.styles[k]];versionField(sample,'styles_'+k);
   if(type&&!onlyStyle){
    sample.kinds[type]=[...kindList()[type]];versionField(sample,'kinds_'+type);
    if(standard&&!copy){sample.defaults[type]=k;versionField(sample,'defaults_'+type)}
   }
   if(sharedDir){
    const dir=await sharedDir.getDirectoryHandle(SAMPLE);
    await writeShared(dir,'WALK-Stile-'+device+'.json',JSON.stringify(shareData(sample)))
   }
   await write(libKey(SAMPLE),sample);
   notify('Vorlage auch im Musterprojekt gespeichert. '+shortState(),true)
  }else if(copy)notify('Kopie angelegt. Der bisherige Standard bleibt erhalten. '+shortState(),true)
 }catch{refChanged=!savedHere;notify(savedHere?'Im Projekt gespeichert. Bitte den Zugriff auf das Musterprojekt prüfen.':'Speichern fehlgeschlagen. Bitte den Speicher prüfen.')}
 finally{refBusy=false}
}
q('saveRef').onclick=()=>storeRef(false);q('copyRef').onclick=()=>storeRef(true);

// Organisieren: ein Bild mit einer Hauptzuordnung und optionalen weiteren Typen.
let orgView='board',orgFolder='',dragging=null,orgProject=null;
const picked=new Map();
function orgButton(label,tip,fn,cls=''){
 const b=button(label,fn);b.dataset.tip=tip;b.setAttribute('aria-label',label+' · '+tip);b.className=cls;return b
}
function orgDiv(cls){const d=node('div');d.className=cls;return d}
function linksOf(id,v){
 const kinds=kindList(),keys=Object.keys(kinds).filter(available);
 return [...new Set([inferred(id,v),...(Array.isArray(v[6])?v[6]:[]),...keys.filter(k=>defaultFor(k)===id)])].filter(k=>k&&keys.includes(k))
}
function summaryOf(v,isType=false){
 const custom=v[isType?2:5];
 if(typeof custom==='string'&&custom.trim())return custom.trim();
 const k=isType?'':inferred(Object.entries(styleList()).find(([,e])=>e===v)?.[0]||'',v);
 const rule=(isType?v[1]:v[2]||kindList()[k]?.[1]||'').trim().split(/[.\n]/)[0];
 if(rule&&!/^Erstelle eine randfüllende/i.test(rule))return rule.length>84?rule.slice(0,81)+'…':rule;
 return isType?'Legt den Aufbau der Folie fest.':'Liefert Farben, Formen und Bildstil.'
}
function writeLinks(id,v,links){
 data.styles[id]=[v[0],v[1],v[2]||'',links[0]||'','manual',v[5]||'',links.slice(1)];
 markShared('styles',id)
}
function finishOrg(msg){
 picked.clear();menus();renderLibrary();return save(msg)
}
function relocate(rows,to,op){
 const list=styleList();
 if(!rows.length||to&&(!kindList()[to]||!available(to))||!to&&op==='link')return notify('Bitte einen passenden Zieltyp wählen.');
 const plan=rows.map(([id,from])=>({id,from,v:list[id],keys:list[id]?linksOf(id,list[id]):[]}));
 if(plan.some(({id,from,v,keys})=>!v||!available(id)||(from?!keys.includes(from):keys.length)))return notify('Die Zuordnung hat sich geändert. Bitte neu auswählen.');
 if(op==='move'&&plan.some(({id,from})=>from&&from!==to&&defaultFor(from)===id)&&!confirm('Beim Verschieben entfällt der bisherige Standard im Ausgangstyp. Fortfahren?'))return;
 for(const {id,from,v,keys} of plan){
  if(op==='copy'){writeLinks('u'+crypto.randomUUID(),[variantName(v[0]),...v.slice(1)],to?[to]:[]);continue}
  if(op==='link'){if(!keys.includes(to))writeLinks(id,v,[...keys,to]);continue}
  if(from===to)continue;
  const next=keys.filter(k=>k!==from);
  if(to&&!next.includes(to))next.push(to);
  if(from&&defaultFor(from)===id){data.defaults[from]='';markShared('defaults',from)}
  writeLinks(id,v,next)
 }
 orgFolder=to;q('orgSearch').value='';
 return finishOrg(op==='copy'?'Kopie angelegt':op==='link'?'Zuordnung ergänzt':'Zuordnung aktualisiert')
}
function starStyle(k,id){
 const on=defaultFor(k)!==id,v=styleList()[id];
 if(!k||!available(k)||!available(id)||!v)return;
 // Auch bisher allein durch den Standard verknüpfte Stile bleiben im Typ.
 for(const x of new Set([defaultFor(k),id]))if(x&&styleList()[x]){
  const old=styleList()[x];if(!old[3]&&!old[6]?.length)writeLinks(x,old,linksOf(x,old))
 }
 data.defaults[k]=on?id:'';markShared('defaults',k);return finishOrg(on?'Standard gesetzt':'Standard aufgehoben')
}
function targetArea(el,k){
 el.ondragover=e=>{if(!dragging)return;e.preventDefault();e.dataTransfer.dropEffect=e.ctrlKey&&k?'link':'move';el.classList.add('aim')};
 el.ondragleave=e=>{if(!el.contains(e.relatedTarget))el.classList.remove('aim')};
 el.ondrop=e=>{if(!dragging)return;e.preventDefault();e.stopPropagation();el.classList.remove('aim');const rows=dragging;dragging=null;relocate(rows,k,e.ctrlKey&&k?'link':'move')}
}
function drawBulk(){
 const bar=q('bulk');bar.replaceChildren();
 if(!picked.size){bar.append(node('small','Ziehen zum Verschieben · Strg + Ziehen zum zusätzlichen Zuordnen · Häkchen für mehrere Stile'));return}
 const target=node('select');target.setAttribute('aria-label','Zieltyp');target.dataset.tip='Wähle das Ziel für die markierten Stile.';
 target.add(new Option('Ziel wählen …','?'));target.add(new Option('Zuordnung entfernen',''));
 for(const [k,v] of Object.entries(kindList()))if(available(k))target.add(new Option(v[0],k));
 bar.append(node('strong',picked.size+' ausgewählt'),target);
 for(const [key,label,tip] of [['move','Verschieben','Nur die gewählte Zuordnung ersetzen. Andere Verknüpfungen bleiben.'],['link','Zusätzlich zuordnen','Dasselbe Bild und denselben Prompt in einem weiteren Typ nutzen.'],['copy','Kopieren','Eine unabhängig bearbeitbare Kopie am Ziel anlegen.']]){
  bar.append(orgButton(label,tip,()=>target.value==='?'?notify('Bitte zuerst ein Ziel wählen.'):relocate([...picked],target.value,key)))
 }
 bar.append(orgButton('Auswahl aufheben','Alle Häkchen entfernen.',()=>{picked.clear();drawOrg()}))
}
function orgCard(id,v,k){
 const card=orgDiv('orgCard'),img=node('img'),line=orgDiv('flex'),cap=orgDiv('caption'),check=node('input');
 card.draggable=true;img.draggable=false;img.loading='lazy';img.alt=v[0];if(v[1])img.src=v[1];
 check.type='checkbox';check.checked=picked.get(id)===k;check.dataset.tip='Für Verschieben, Zuordnen oder Kopieren auswählen.';check.setAttribute('aria-label',v[0]+' auswählen');
 card.classList.toggle('picked',check.checked);
 check.onchange=()=>{if(check.checked)picked.set(id,k);else picked.delete(id);drawOrg()};
 card.ondragstart=e=>{
  dragging=picked.get(id)===k?[...picked]:[[id,k]];e.dataTransfer.effectAllowed='linkMove';e.dataTransfer.setData('text/plain',v[0]);hide()
 };
 card.ondragend=()=>{dragging=null;all('.aim').forEach(el=>el.classList.remove('aim'))};
 cap.append(node('strong',v[0]),node('small',summaryOf(v)));
 line.append(check,cap);
 if(k){const on=defaultFor(k)===id;line.append(orgButton(on?'★':'☆',on?'Standard für diesen Typ aufheben.':'Als Standard für diesen Typ festlegen.',()=>starStyle(k,id),on?'gold':''))}
 line.append(orgButton('✎','Bild, Name, Kurzbeschreibung und Prompt bearbeiten.',()=>{picked.clear();setScope('both');q('filterKind').value='';q('findStyle').value='';openRef(id);setAction('edit')}));
 card.append(img,line);return card
}
function editOrgKind(k){
 picked.clear();focusKind=k;q('typeQuery').value='';setScope('kind');drawTypes()
}
function drawOrg(){
 if(orgProject!==project){orgProject=project;orgFolder='';picked.clear();q('orgSearch').value=''}
 const host=q('boards'),folderTop=host.children[0]?.scrollTop||0,x=host.scrollLeft,y=host.scrollTop,search=val('orgSearch').toLowerCase();
 const groups=new Map([['',{name:'Ohne Zuordnung',note:'Hier warten freie Stile.',items:[]}]]);
 for(const [k,v] of Object.entries(kindList()))if(available(k))groups.set(k,{name:v[0],note:summaryOf(v,true),items:[]});
 for(const [id,v] of Object.entries(styleList()))if(available(id)){
  const keys=linksOf(id,v);
  for(const key of keys.length?keys:[''])groups.get(key).items.push([id,v])
 }
 for(const [id,k] of picked)if(!groups.get(k)?.items.some(([i])=>i===id))picked.delete(id);
 drawBulk();q('views').replaceChildren();
 for(const [key,label,tip] of [['board','A · Spalten','Alle Folientypen nebeneinander anzeigen.'],['folder','B · Ordner','Links den Typ wählen, rechts die Bilder ansehen.'],['list','C · Liste','Stile kompakt nach Typ gruppieren.']]){
  const b=orgButton(label,tip,()=>{orgView=key;host.scrollLeft=host.scrollTop=0;drawOrg()},key===orgView?'primary':'');b.setAttribute('aria-pressed',String(key===orgView));q('views').append(b)
 }
 host.className=orgView+'View';host.replaceChildren();
 const folders=orgDiv('folders');
 if(orgView==='board')host.onwheel=e=>{if(e.shiftKey&&e.deltaY){host.scrollLeft+=e.deltaY;e.preventDefault()}};else host.onwheel=null;
 if(orgView==='folder')host.append(folders);
 if(!groups.has(orgFolder))orgFolder='';
 const filtered=[];
 for(const [k,g] of groups){
  const hit=(g.name+' '+g.note).toLowerCase().includes(search);
  const items=hit?g.items:g.items.filter(([,v])=>(v[0]+' '+summaryOf(v)).toLowerCase().includes(search));
  if(hit||items.length)filtered.push([k,g,items])
 }
 if(!filtered.length){host.replaceChildren(node('p','Keine Treffer. Suche ändern.'));return}
 if(!filtered.some(([key])=>key===orgFolder))orgFolder=filtered[0][0];
 for(const [k,g,items] of filtered){
  if(orgView==='folder'){
   const f=orgButton(g.name+' · '+items.length,'Öffnen oder Stile hier ablegen.',()=>{orgFolder=k;drawOrg()},orgFolder===k?'primary':'');
   f.append(node('small',g.note));targetArea(f,k);folders.append(f);if(orgFolder!==k)continue
  }
  const lane=orgDiv('lane'),head=orgDiv('laneHead'),line=orgDiv('flex');
  targetArea(lane,k);line.append(node('strong',g.name+' · '+items.length));
  if(k)line.append(orgButton('✎','Folientyp umbenennen oder Aufbau ändern.',()=>editOrgKind(k)),orgButton('🗑','Nur den Typ löschen. Alle Bilder bleiben erhalten.',()=>toss(k,true),'danger'));
  head.append(line,node('small',g.note));lane.append(head);
  for(const [id,v] of items)lane.append(orgCard(id,v,k));
  if(!items.length)lane.append(node('small','Stil hier ablegen'));
  host.append(lane)
 }
 host.scrollLeft=x;host.scrollTop=y;folders.scrollTop=folderTop
}
q('boards').ondragover=e=>{
 if(!dragging)return;
 const box=q('boards'),r=box.getBoundingClientRect();
 if(orgView==='board')box.scrollLeft+=e.clientX>r.right-65?54:e.clientX<r.left+65?-54:0;
 box.scrollTop+=e.clientY>r.bottom-45?34:e.clientY<r.top+45?-34:0
};
q('orgSearch').oninput=()=>{picked.clear();q('boards').scrollLeft=q('boards').scrollTop=0;drawOrg()};
q('orgTrash').onclick=()=>trash();
for(const [id,tip] of Object.entries({bothTab:'Bild und Folientyp gemeinsam bearbeiten.',kindTab:'Aufbau und Kurzbeschreibung ohne Bild bearbeiten.',styleTab:'Nur Bild, Name, Kurzbeschreibung und Prompt bearbeiten.',dropKind:'Typ entfernen und Stilbilder behalten.',soloNew:'Einen Typ ohne Stilbild anlegen.',kindTrash:'Entfernte Einträge dieses Geräts anzeigen.',typeQuery:'Folientyp nach Namen suchen.'}))q(id).dataset.tip=tip;
q('organize').onclick=()=>{if(scope==='org'||!discardRef())return;setScope('org');renderLibrary()};
q('editArea').onclick=()=>{if(scope!=='org')return;picked.clear();setScope('both');renderLibrary()};

let scope='both',focusKind=null;
function setScope(next){
 scope=next;
 const org=scope==='org';
 q('org').hidden=!org;q('editTabs').hidden=org;
 for(const id of ['editArea','organize']){const active=(id==='organize')===org;q(id).classList.toggle('primary',active);q(id).setAttribute('aria-pressed',String(active))}
 for(const id of ['both','style','kind']){
  const b=q(id+'Tab');b.classList.toggle('primary',id===scope);b.setAttribute('aria-pressed',String(id===scope))
 }
 q('styleBody').hidden=org||scope==='kind';q('typeBody').hidden=scope!=='kind';
 q('styleBody').classList.toggle('onlyStyle',scope==='style');
 for(const id of ['assignment','stdLine','newKind'])q(id).hidden=scope==='style';
 q('libraryFeedback').textContent=''
}
for(const id of ['both','style','kind'])q(id+'Tab').onclick=()=>{
 if(scope===id||!discardRef())return;
 if(id==='kind'){focusKind=val('assigned')||tid()||null;q('typeQuery').value=''}
 setScope(id);renderLibrary()
};
function listKinds(){
 const host=q('kindRows'),top=host.scrollTop,search=val('typeQuery').toLocaleLowerCase('de');
 const styles=Object.entries(styleList()).filter(([id])=>available(id));
 host.replaceChildren();
 for(const [k,[name]] of Object.entries(kindList())){
  if(!available(k)||!name.toLocaleLowerCase('de').includes(search))continue;
  const count=styles.filter(([id,v])=>matchesKind(k,id,v)).length;
  const row=button(name,()=>{if(focusKind===k||!discardRef())return;focusKind=k;drawTypes();q('libraryFeedback').textContent=''});
  row.className='kindRow';row.setAttribute('aria-pressed',String(focusKind===k));row.append(node('small',count+(count===1?' Stil':' Stile')+'  ✎'));row.dataset.tip=summaryOf(kindList()[k],true);host.append(row)
 }
 if(!host.children.length)host.append(node('small','Keine passenden Folientypen.'));
 host.scrollTop=top
}
function drawTypes(){
 if(!refChanged&&(focusKind===null||focusKind&&(!kindList()[focusKind]||!available(focusKind))))focusKind=Object.keys(kindList()).find(available)||'';
 listKinds();if(!refChanged)kindEditor(!!focusKind,true)
}
q('typeQuery').oninput=listKinds;
q('soloNew').onclick=()=>{if(!discardRef())return;focusKind='';q('typeQuery').value='';q('libraryFeedback').textContent='';drawTypes();q('typename').focus()};
q('kindTrash').onclick=()=>{if(refChanged)return notify('Bitte zuerst die Änderungen speichern.');trash()};
q('dropKind').onclick=()=>toss(val('assigned'),true);
function kindEditor(editing,solo=false){
 const k=editing?(solo?focusKind:val('assigned')):'',item=kindList()[k],base=data.versions?.['kinds_'+k];
 const title=editing?'Folientyp bearbeiten':'Neuer Folientyp';
 const pane=solo?q('typeForm'):dialog(title);
 if(solo)pane.replaceChildren(node('h2',title),node('small','Änderungen gelten für dieses Projekt. Die Stilbilder bleiben erhalten.'));
 const name=node('input'),rules=node('textarea');name.value=item?.[0]||'';rules.value=item?.[1]||'';rules.rows=5;
 const note=node('input');note.maxLength=160;note.value=item?.[2]||'';note.placeholder=item?summaryOf(item,true):'Wann passt dieser Folientyp?';note.dataset.tip='Erscheint in der Übersicht, nicht im Prompt.';note.oninput=()=>{if(solo)refChanged=true};
 name.id='w21_typename';rules.id='w21_rules';
 const preset=node('select'),sample=node('div');
 for(const [key,[title]] of Object.entries(suggestions))preset.add(new Option(title,key));
 preset.value=editing?presetFor(item[0]):'list';
 const paint=()=>sample.replaceChildren(exampleSketch(preset.value));
 const suggest=()=>{rules.value=suggestions[preset.value][1];paint()};
 if(!editing)suggest();else paint();
 let auto=!editing;
 name.oninput=()=>{if(solo)refChanged=true;if(auto){preset.value=presetFor(name.value);suggest()}};
 preset.onchange=()=>{if(solo)refChanged=true;auto=false;paint();if(!editing&&!rules.dataset.edited)rules.value=suggestions[preset.value][1]};
 rules.oninput=()=>{if(solo)refChanged=true;auto=false;rules.dataset.edited='1'};
 const insert=button('Anleitung übernehmen',()=>{if(rules.value.trim()&&rules.value!==suggestions[preset.value][1]&&!confirm('Bisherige Anleitung durch das Muster ersetzen?'))return;if(solo)refChanged=true;suggest();auto=false});
 pane.append(node('label','Name des Folientyps'),name,node('label','Kurzbeschreibung'),note,node('label','Muster für den Aufbau'),preset,sample,node('label','Aufbau und Anweisungen'),rules,insert);
 const combined=editing||solo?null:tick(pane,'Gleich eine Stilvorlage dazu erstellen',true);
 if(combined)pane.append(node('small',draftRef.id?'Das gewählte Bild dient als Ausgangspunkt für die Kopie.':'Anschließend kannst du dein Bild einfügen.'));
 const apply=button('Folientyp speichern',async()=>{
  if(!name.value.trim()||!rules.value.trim())return notify('Bitte Name und Aufbau ergänzen.');
  if(editing&&(!available(k)||base!==data.versions?.['kinds_'+k]))return notify('Der Folientyp wurde inzwischen geändert. Bitte erneut öffnen.');
  const id=k||'type-'+crypto.randomUUID();
  if(Object.entries(kindList()).some(([i,p])=>i!==id&&available(i)&&p[0].toLowerCase()===name.value.trim().toLowerCase()))return notify('Dieser Folientyp existiert bereits.');
  data.kinds[id]=[name.value.trim(),rules.value.trim(),note.value.trim()];markShared('kinds',id);
  if(solo){
   focusKind=id;refChanged=false;q('typeQuery').value='';menus(id,sid());drawTypes();await save('Folientyp „'+data.kinds[id][0]+'“ gespeichert');return
  }
  if(combined?.checked||editing){
   const keep=q('standard').checked;
   if(!editing&&val('refMode')==='edit')setAction('variant');
   menus(id,draftRef.id);fill('assigned',kindList(),id,'Ohne Zuordnung');
   defaultCheck();if(editing)q('standard').checked=keep;
   else{refChanged=true;q('standard').checked=true;if(!val('renameStyle'))q('renameStyle').value=name.value.trim()}
  }else fill('assigned',kindList(),val('assigned'),'Ohne Zuordnung');
  catalogList();q('dialog').close();await save('Folientyp gespeichert');
  if(combined?.checked){q('renameStyle').focus();notify('Folientyp angelegt. Jetzt Stilbild und Namen prüfen und die Variante speichern.')}
 });
 apply.className='primary';pane.append(apply);
 if(solo){
  if(editing){const del=button('Folientyp löschen',()=>toss(k,true));del.className='danger';pane.append(del)}
  pane.append(button('Abbrechen',()=>{if(!discardRef())return;if(!editing)focusKind=null;drawTypes()}));return
 }
 if(editing)pane.append(button('Ohne Referenzbild als Standard',async()=>{data.defaults[k]='';markShared('defaults',k);defaultCheck();q('dialog').close();await save('Standard ohne Bild','standard')}),button('Typ in Papierkorb',()=>{if(refChanged)return notify('Bitte zuerst die Stilvorlage speichern.');q('dialog').close();toss(k,true)}))
}
q('newKind').onclick=()=>kindEditor(false);q('editKind').onclick=()=>kindEditor(true);
q('projectTransfer').onclick=()=>{if(refChanged)return notify('Bitte vor dem Übertragen speichern.');transferPanel()};
window.addEventListener('beforeunload',e=>{if(refChanged){e.preventDefault();e.returnValue=true}});
// Read only embedded raster images and labels. Never execute imported source.
function collectImages(text,fallback,seen){
 const found=[];
 for(const m of text.matchAll(/data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/=]+/gi)){
  const src=m[0];if(seen.has(src))continue;
  const before=text.slice(Math.max(0,m.index-180),m.index);
  const title=before.match(/\[\s*["']([^"'\r\n]{1,100})["']\s*,\s*["']$/)?.[1];
  seen.add(src);found.push([title?displayName(title):fallback+' '+(found.length+1),src])
 }
 return found
}
const importFile=node('input');importFile.type='file';importFile.multiple=true;importFile.hidden=true;
importFile.accept='.js,.html,.json,.png,.jpeg,.jpg,.webp';root.append(importFile);
q('bring').onclick=()=>{if(refChanged)return notify('Bitte vor dem Import speichern.');importFile.click()};
q('manage').onclick=()=>{nav('lib');q('editArea').onclick()};
importFile.onchange=async()=>{
 const files=[...importFile.files];importFile.value='';if(!files.length)return;
 const pane=dialog('Alte Referenzbilder übernehmen');
 const section=node('div');pane.append(section);section.textContent='Dateien werden lokal gelesen …';
 const seen=new Set(Object.values(styleList()).map(a=>a[1])),items=[];let errors=0;
 for(const f of files){
  try{
   if(safe(f)){const url=await imageData(f);if(!seen.has(url)){seen.add(url);items.push([f.name.replace(/\.[^.]+$/,''),url])}}
   else if(/\.(json|js|html)$/i.test(f.name)){
    let text=await f.text();
    if(/\.json$/i.test(f.name)){let obj=JSON.parse(text);text=obj.walkBackup===1&&typeof obj.source==='string'?obj.source:JSON.stringify(obj)}
    items.push(...collectImages(text,'Stilbild',seen))
   }else errors++
  }catch{errors++}
 }
 if(!section.isConnected)return;
 section.replaceChildren(node('p',items.length?'Nur angehakte Bilder werden ergänzt. Namen kannst du hier ändern. Vorhandene Bilder bleiben erhalten.':'Keine neuen eingebetteten Bilder gefunden. Prüfe, ob du die alte generator.js gewählt hast. Eigene Bilder können in einer separaten Bibliothekssicherung stecken.'));
 if(errors)section.append(node('p',errors+' Datei(en) nicht lesbar.'));
 if(!items.length)return;
 const choices=items.map(([name,url])=>{
  const line=node('div'),pick=node('input'),label=node('input'),im=node('img');
  line.style.cssText='display:grid;grid-template-columns:26px 114px 1fr;gap:8px;align-items:center;margin-bottom:8px';
  pick.type='checkbox';pick.checked=true;pick.setAttribute('aria-label','Übernehmen: '+name);
  im.style.width='110px';im.alt=name;im.src=url;label.value=name;label.setAttribute('aria-label','Bildname');
  line.append(pick,im,label);section.append(line);return {pick,im,label,url}
 });
 const commit=button('Auswahl speichern',async()=>{
  const selected=choices.filter(x=>x.pick.checked);
  if(!selected.length||selected.some(x=>!x.label.value.trim()))return notify('Wähle mindestens ein Bild und gib jedem einen Namen.');
  commit.disabled=true;
  try{
   await Promise.all(selected.map(x=>x.im.decode()));
   let first;const names=new Set(Object.values(styleList()).map(x=>x[0]));
   for(const x of selected){
    const base=x.label.value.trim();let name=base,i=2;while(names.has(name))name=base+' ('+(i++)+')';
    names.add(name);const id='u'+crypto.randomUUID();first??=id;data.styles[id]=[name,x.url]
   }
   q('dialog').close();menus(tid(),first);rememberChoice();view='ref';review();await save(selected.length+' Stilbild(er)','import')
  }catch{commit.disabled=false;notify('Bitte beschädigte Bilder abwählen und erneut versuchen.')}
 });commit.className='primary';section.append(commit)
};

function toss(key,type){
 if(!key||!available(key)||refBusy)return;
 const name=(type?kindList():styleList())[key]?.[0];if(!name)return;
 if(!confirm(type?'Folientyp „'+name+'“ in den Papierkorb legen? Alle Bilder bleiben erhalten. Stile ohne weiteren Typ findest du unter „Ohne Zuordnung“. Bei verbundenem Ordner gilt dies auf allen Geräten im Projekt.'+(refChanged?' Ungespeicherte Änderungen werden verworfen.':''):'„'+name+'“ in den Papierkorb verschieben? Verknüpfungen bleiben bis zum Leeren erhalten.'))return;
 refChanged=false;draftRef=null;
 if(type){focusKind=null;q('filterKind').value='';q('typeQuery').value=''}
 if(type)showKey(data,key,false);data.bin.push({key,type,name});menus();rememberChoice();view=preferredView();review();save('Papierkorb',null)
}
q('delstyle').onclick=()=>{if(refChanged)return notify('Bitte vor dem Löschen speichern.');toss(draftRef.id,false)};
function trash(){
 let pane=dialog('Papierkorb');if(!data.bin.length)pane.append(node('p','Der Papierkorb ist leer.'));
 data.bin.forEach((v,i)=>{let r=node('div');r.className='task';r.append(node('span',(v.type?'Typ · ':'Stil · ')+v.name),button('Wiederherstellen',()=>{data.bin.splice(i,1);if(v.type){showKey(data,v.key,true);focusKind=v.key;if(!refChanged)draftRef=null}menus();review();trash();save('Wiederherstellung',null)}));pane.append(r)});
 if(data.bin.length){let emptyBin=button('Papierkorb leeren',()=>{if(!confirm('Alle Einträge in der Bildwerkstatt endgültig entfernen? Alte Sicherungen bleiben erhalten.'))return;
 for(let v of data.bin){if(v.type){delete data.kinds[v.key];delete data.defaults[v.key]}else{delete data.styles[v.key];for(let [k,s] of Object.entries(data.defaults))if(s===v.key)delete data.defaults[k]}data.removed.push(v.key)}
 data.bin=[];menus();review();trash();save('Papierkorb geleert',null)});emptyBin.className='danger';pane.append(emptyBin)}
 pane.append(node('small','Mitgelieferte Einträge werden in der Bildwerkstatt ausgeblendet. Eigene, hier erstellte Einträge werden beim Leeren gelöscht.'))
}
q('trash').onclick=q('kindTrash').onclick;
function settings(){
 const host=dialog('Einstellungen');host.append(button('Projektinfos & ChatGPT',chatSettings));syncPanel(host);let pane=fold(host,'Sicherung und Papierkorb');
 pane.append(node('p','Version '+VERSION+' · 02.01.2027 · Bildwerkstatt'),node('p','Sicherung enthält eigene Stile, Typen, Zuordnungen und Papierkorb. Keine Arbeitsbilder. Nur anonymisierte Inhalte verwenden.'));
 pane.append(button('Bibliothek herunterladen',()=>download(new Blob([payload()],{type:'application/json'}),'WALK-Bibliothek-'+VERSION+'-'+date()+'.json')));
 let restore=node('input');restore.type='file';restore.accept='.json';restore.hidden=true;
 restore.onchange=async()=>{
 try{let obj=JSON.parse(await restore.files[0].text());let n=obj.data;
 if(obj.walkStudio!==2||!n||!Array.isArray(n.removed)||!Array.isArray(n.bin)||!n.defaults||!n.styles||!n.kinds||!Object.values(n.styles).every(a=>Array.isArray(a)&&typeof a[0]==='string'&&/^data:image\/(jpeg|png|webp);base64,/.test(a[1]))||!Object.values(n.kinds).every(a=>Array.isArray(a)&&typeof a[1]==='string'))throw Error();
 if(!confirm('Bibliothek von „'+project+'“ durch diese Sicherung ersetzen?'))return;
 await write('beforeRestore:'+project,data);for(let [k,v] of Object.entries(obj.classic?.images||{}))if(!n.styles[k]&&availableIn(n,k)&&/^data:image\/(jpeg|png|webp);base64,/.test(v[1]))n.styles[k]=v;
 (obj.classic?.kinds||[]).forEach((a,i)=>{const k='t'+(initial+i);if(!n.kinds[k]&&availableIn(n,k))n.kinds[k]=[a[0],a[2]]});
 cleanNames(n);data=n;menus(data.lastType,data.lastStyle);view=preferredView();review();await save('Wiederherstellung','restore')
 }catch{notify('Bitte eine gültige Bildwerkstatt-Sicherung auswählen.')}finally{restore.value=''}};
 pane.append(restore,button('Sicherung einlesen',()=>restore.click()),button('Papierkorb',trash));
 const advanced=fold(host,'Updates und erweiterte Einstellungen');advancedSync(advanced);
 pane=fold(advanced,'Zusätzliche Sicherung ohne Abgleich');pane.append(node('p',folder?'Verbunden mit „'+folder.name+'“. Änderungen der Bildwerkstatt erzeugen neue Sicherungsdateien.':'Wähle einen eigenen Unterordner im lokal synchronisierten OneDrive. Der Browser speichert dort bei Änderungen an der Bibliothek eine neue JSON-Datei. Die Synchronisierung übernimmt OneDrive.'));
 pane.append(button('Sicherungsordner auswählen',async()=>{try{if(!window.showDirectoryPicker)return notify('Hier bitte „Bibliothek herunterladen“ nutzen und in OneDrive speichern.');
 const f=await window.showDirectoryPicker({mode:'readwrite'});await write('folder',f);folder=f;settings();await save('Sicherung',null)
 }catch(e){if(e.name!=='AbortError')notify('Zugriff nicht möglich. Nutze den manuellen Download.')}}));
 if(folder)pane.append(button('Ordner trennen',async()=>{await write('folder',null);folder=null;settings()}));
 pane=fold(advanced,'Version prüfen');pane.append(node('p','Wähle eine heruntergeladene WALK-Update-Datei. Die Versionsnummer wird lokal verglichen. Es wird nichts installiert.'));
 let check=node('input');check.type='file';check.accept='.html,.txt';check.onchange=async()=>{let f=check.files[0];if(!f)return;let m=(await f.slice(0,2000).text()).match(/WALK-UPDATE-VERSION:([0-9.]+)/);notify(!m?'Version nicht erkannt.':m[1]===VERSION?'Gleiche Version.':m[1].localeCompare(VERSION,'de',{numeric:true})>0?'Neuere Version '+m[1]+' verfügbar.':'Ältere Version '+m[1]+'.')};pane.append(check);
 const a=node('a','Update-Seite öffnen ↗');a.href='https://github.com/praxiswalk/Bildbearbeitung_Higsfield_Workshop';a.target='_blank';a.rel='noopener';pane.append(a)
}
function availableIn(n,k){return !n.removed.includes(k)}
q('settings').onclick=settings;
q('info').onclick=()=>{const p=dialog('So geht’s');for(const line of ['1. Wähle links eine Aufgabe. Für Serien die nächste Folie einfach einfügen.','2. Wähle den Stil und prüfe Original, Vorlage oder die schematische Vorschau.','3. Trage Änderungen ein. Jede Zeile wird ein eigener Listenpunkt. Auch der aktuelle Entwurf wird gesendet.','4. Übertrage alles oder kopiere Prompt und Bilder nacheinander. Vor jeder Generierung Anhänge, Modell, Format und Kosten prüfen.','Über „Bild korrigieren“ gelangst du zu den Markierungen. Beim Wechsel des Ausgangsbilds fragt WALK vor dem Zurücksetzen nach.','Vorlagen lokal verwalten. Für den Umzug unter Einstellungen die Bibliothek als JSON sichern und wieder einlesen.'])p.append(node('p',line))};
async function copyImage(url){try{let im=new Image();im.src=url;await im.decode();let c=node('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;c.getContext('2d').drawImage(im,0,0);await navigator.clipboard.write([new ClipboardItem({'image/png':new Promise(r=>c.toBlob(r))})]);notify('Bild kopiert. Jetzt in Higgsfield einfügen.')}catch{let a=node('a');a.href=url;a.download='WALK.'+url.split(';')[0].split('/')[1];a.click();notify('Bild bitte als Datei anhängen.')}}
async function transfer(go){
 if(writing)return;const freeMode=mode==='new';let x=getSpec();if(x.warn)return notify(x.warn);
 let url='https://higgsfield.ai/ai/image?model=nano-banana-3';
 if(!go||typeof canSend!=='function'||!canSend()){
 try{await navigator.clipboard.writeText(x.prompt);promptActivity('copy');if(go)window.open(url,'_blank','noopener');notify('Prompt kopiert. In Higgsfield mit Strg + V einsetzen.'+(x.images.length?' Danach unten die Bilder einzeln kopieren und einfügen.':''));if(x.images.length)q('result').parentElement.open=true}
 catch{q('result').parentElement.open=true;q('result').select();notify('Bitte markierten Prompt mit Strg + C kopieren.')}return}
 writing=true;review();notify('Übergebe Prompt und '+x.images.length+' Bild(er) …');
 try{
 if(x.images.join('').length>54000000)throw Error('Bilder zu groß für direkte Übertragung.');
 const tab=await chrome.tabs.create({url});
 for(let i=0;i<60;i++){await new Promise(r=>setTimeout(r,500));let ready=false;try{ready=await chrome.tabs.sendMessage(tab.id,{kind:'ready'})}catch{}if(ready!=='walk-fresh-2.12')continue;
 let a=await chrome.tabs.sendMessage(tab.id,{kind:'send',images:x.images,labels:x.labels,prompt:x.prompt,correction:false,free:freeMode});promptActivity('send');notify(a?.message||'Prüfe in Higgsfield, ob alle Anhänge vorhanden sind.');return}
 throw Error('Higgsfield nicht bereit.')
 }catch(e){notify(e.message+' Bitte manuell übertragen.');q('result').parentElement.open=true}finally{writing=false;review()}
}
q('copy').onclick=()=>transfer(false);q('send').onclick=()=>transfer(true);
const tips={thumb:'Zeigt das ausgewählte Stilbild in der großen Vorschau.',manage:'Öffnet die Bibliothek. Hier lassen sich Stile und Folientypen anlegen.',bring:'Liest eingebettete Bilder lokal aus alten Dateien. Es wird kein fremder Programmcode ausgeführt.',renameStyle:'Ändert den Namen ohne die Zuordnungen zu verlieren.',type:'Der Folientyp legt den Aufbau fest. Vierer-Raster ergibt zwei Reihen mit je zwei Feldern. Für Spalten mit Überschriften wähle Tabelle.',style:'Das Stilbild bestimmt die Bildsprache. „Ohne Referenzbild“ sendet nur das Original, sofern vorhanden.',wish:'Jede Zeile ist eine Änderung. Ein noch nicht übernommener Entwurf ist bereits im Prompt.',only:'Alle anderen Vorgaben und Bilder werden für diesen Auftrag weggelassen.',add:'Neues Bild laden und dauerhaft in deiner Bibliothek benennen.',replace:'Hinterlegt ein Bild zur gewählten Vorlage oder ersetzt es für alle zugeordneten Typen.',standard:'Speichert den gewählten Stil oder ausdrücklich keinen Bildanhang für diesen Folientyp.',take:'Jede Zeile lässt sich danach einzeln ändern oder entfernen.',settings:'Sicherung, Wiederherstellung und Versionsprüfung öffnen.',master:'Zeigt die aktiven Grundregeln und den vollständigen Prompt für deine aktuelle Auswahl.',send:'Übergibt den aktuellen Prompt und die aufgelisteten Bilder. Bei freien Bildern das Format in Higgsfield wählen.',output:'Wähle, wie viel Text das Bild enthalten soll.',layout:'Bestimme, ob die bisherige Aufteilung erhalten bleibt.',filePick:'Bilddatei auswählen oder im Fenster mit Strg + V einfügen.'};
const navTips={unify:'Fertige Folie mit Strg + V einfügen. Nur die Gestaltung mit dem aktuellen WALK-Masterprompt angleichen.',slide:'Originalfolie und Stilvorlage kombinieren.',text:'Füge Text oder eine Tabelle ein. Zahlen und Quellen nach der Erstellung prüfen.',new:'Schreibe eine Bildidee oder nutze die optionalen Vorschläge.',correct:'Markiere einzelne Details in einem bestehenden Bild.',lib:'Vorlagen anlegen, ersetzen, verknüpfen oder in den Papierkorb verschieben.'};
const viewTips={orig:'Zeigt dein unverändertes Ausgangsbild.',ref:'Zeigt das Stilbild, das die Bildsprache vorgibt.',sketch:'Zeigt eine grobe Aufteilung ohne KI-Kosten.'};
const edit=node('dialog');root.append(edit);
edit.style.cssText='width:min(1360px,96vw);max-width:96vw';
edit.innerHTML=`<div class="flex"><button id="leave">← Zurück</button><b>Bild korrigieren</b></div>
<div class="fixgrid"><section><h3>1 · Original wählen und Rahmen ziehen</h3>
<input type="file" id="pic" accept="image/png,image/jpeg,image/webp">
<p id="picname">Oder Screenshot mit Strg + V einfügen.</p>
<canvas id="board" hidden style="width:100%;touch-action:none;cursor:crosshair"></canvas>
<p>Rahmen anklicken zum Bearbeiten. Rechtsklick entfernt ihn. Mit der Maus einen neuen Bereich aufziehen.</p>
<div class="flex"><button id="undo">Rückgängig</button><button id="redo">Wiederholen</button><button id="remove">Bereich löschen</button></div></section>
<section><h3>2 · Änderung beschreiben</h3>
<select id="scope" aria-label="Umfang"><option>Nur markierte Bereiche ändern</option><option>Gesamtes Bild ändern</option></select>
<select id="which" aria-label="Bereich"></select>
<select id="op" aria-label="Aufgabe"><option>Motiv ändern</option><option>Text ersetzen</option><option>Text ergänzen</option><option>Farbe ändern</option><option>Stil ändern</option><option>Detail entfernen</option><option>Objekt ersetzen</option></select>
<label>Welches Detail?<input id="detail" placeholder="z. B. Überschrift oder Person rechts"></label>
<label><span id="what"></span><textarea rows="4" id="wish2"></textarea></label>
<div class="flex"><label><input id="tint" type="checkbox"> Wunschfarbe</label><input type="color" id="color" value="#17646a" aria-label="Farbe"></div>
<h3>3 · An Higgsfield übergeben</h3><p id="stat" role="status"></p>
<small>Neuer Tab · WALK ersetzt den Entwurf vor der Übergabe.</small><button class="main" id="go">Korrektur senden ↗</button>
<details><summary>Prompt prüfen und bearbeiten</summary>
<textarea id="result2" aria-label="Korrekturprompt" rows="9"></textarea><button id="resetFix">Neu aus Bereichen erstellen</button><p>Änderungen an den Bereichen erstellen den Prompt neu. Bearbeite den Text deshalb zuletzt.</p><p>Jeden Schritt einzeln kopieren und sofort in Higgsfield einfügen.</p>
<button id="cp">1 · Prompt kopieren</button><button id="im1">2 · Original kopieren</button><button id="im2">3 · Markierungen kopieren</button></details>
<p id="log" role="status"></p></section></div>`;
const E=k=>edit.querySelector('#'+k),board=E('board'),ctx=board.getContext('2d');
const blank=()=>({op:0,detail:'',wish2:'',tint:false,color:'#17646a'});
let picture,source,boxes=[],whole=blank(),selected=-1,undo=[],redo=[],start,loading=0;
const globalEdit=()=>E('scope').selectedIndex===1;
const current=()=>globalEdit()?whole:boxes[selected];
const log=t=>E('log').textContent=t;
async function choose(f){
 if(!f||source===f)return;
 if(source&&!confirm('Bild wechseln und bisherige Korrekturen zurücksetzen?'))return;
 const id=++loading;
 try{const img=new Image();img.src=await imageData(f);await img.decode();if(id!==loading)return;
 source=f;picture=img;board.width=img.width;board.height=img.height;board.hidden=false;
 boxes=[];undo=[];redo=[];whole=blank();selected=-1;E('picname').textContent=f.name;syncFix()
 }catch{log('Bild konnte nicht geladen werden.')}
}
function openCorrection(f){edit.showModal();syncFix();if(f)choose(f)}
E('leave').onclick=()=>edit.close();
E('pic').onchange=e=>{choose(e.target.files[0]);e.target.value=''};
function draw(index=true,extra){
 if(!picture)return;ctx.drawImage(picture,0,0);
 if(globalEdit())return;
 const size=Math.max(14,board.width/48);
 [...boxes,...(extra?[extra]:[])].forEach(({x,y,w,h},i)=>{
 ctx.lineWidth=size/9;ctx.strokeStyle=ctx.fillStyle=index&&i===selected?'#007685':'#b42d12';
 ctx.strokeRect(x,y,w,h);ctx.fillRect(x,y,size,size);ctx.fillStyle='#fff';ctx.font='bold '+size*.69+'px Arial';ctx.fillText(String(i+1),x+2,y+size*.78)
 })
}
function pos(e){const r=board.getBoundingClientRect();return [Math.max(0,Math.min(1,(e.clientX-r.left)/r.width))*board.width,Math.max(0,Math.min(1,(e.clientY-r.top)/r.height))*board.height]}
function hit([a,b]){return boxes.findLastIndex(({x,y,w,h})=>x<=a&&a<=x+w&&y<=b&&b<=y+h)}
function area([x,y]){return {x:Math.min(x,start[0]),y:Math.min(y,start[1]),w:Math.abs(start[0]-x),h:Math.abs(start[1]-y)}}
function snap(){return structuredClone({boxes,selected,whole})}
function mark(){undo.push(snap());if(undo.length>80)undo.shift();redo=[]}
function restoreFix(from,to){if(!from.length)return;to.push(snap());({boxes,selected,whole}=from.pop());syncFix()}
E('undo').onclick=()=>restoreFix(undo,redo);E('redo').onclick=()=>restoreFix(redo,undo);
function remove(i){if(i<0||globalEdit())return;mark();boxes.splice(i,1);selected=boxes.length-1;syncFix()}
E('remove').onclick=()=>remove(selected);
board.oncontextmenu=e=>{e.preventDefault();remove(hit(pos(e)))};
board.onpointerdown=e=>{if(e.button||globalEdit())return;start=pos(e);board.setPointerCapture(e.pointerId)};
board.onpointermove=e=>{if(start)draw(true,area(pos(e)))};
board.onpointercancel=()=>{start=null;draw()};
board.onpointerup=e=>{if(!start)return;let p=pos(e),r=area(p);start=null;
 if(r.w>board.width*.01&&r.h>board.height*.01){mark();selected=boxes.push({...blank(),...r})-1}
 else selected=hit(p);syncFix()};
E('scope').onchange=syncFix;E('which').onchange=()=>{selected=E('which').selectedIndex;syncFix()};
const keys=['op','detail','wish2','tint','color'];
for(const k of keys)E(k).oninput=()=>{let b=current();if(!b)return;mark();b[k]=k==='op'?E(k).selectedIndex:k==='tint'?E(k).checked:E(k).value;if(k==='color')b.tint=E('tint').checked=true;resultFix()};
function syncFix(){
 E('which').hidden=globalEdit();E('which').replaceChildren(...boxes.map((b,i)=>new Option('Bereich '+(i+1),i)));E('which').selectedIndex=selected;
 const b=current();for(let k of keys){E(k).disabled=!b;E(k)[k==='op'?'selectedIndex':k==='tint'?'checked':'value']=(b||blank())[k]}
 E('remove').disabled=globalEdit()||!b;draw();resultFix()
}
let fixBase='',fixPicture,fixBusy=false;
E('resetFix').onclick=()=>{E('result2').value=fixBase;resultFix()};
E('result2').oninput=()=>resultFix();
function resultFix(){
 log('');const all=globalEdit(),list=all?[whole]:boxes;
 E('what').textContent=[1,2].includes(current()?.op)?'Exakter Wortlaut im Bild':'Anweisung an die KI · wird nicht abgedruckt';
 const complete=picture&&list.length&&list.every(b=>b.wish2.trim()||(b.op===5&&b.detail.trim())||(b.op===3&&b.tint));
 E('go').disabled=E('cp').disabled=!complete;E('im1').disabled=!picture;E('im2').hidden=all;E('im2').disabled=!complete;
 E('stat').textContent=!picture?'Original laden.':!list.length?'Ziehe einen Rahmen auf dem Bild.':!complete?'Bitte jede Änderung ausfüllen.':'Automatisch übernommen · '+list.length+' Auftrag/Aufträge. Vor dem Start Bilder prüfen.';
 const generated=!complete?'':(all?'Bearbeite das ganze Original nach folgenden Vorgaben.':'Bild 1 ist das vollständige Original. Bild 2 dient nur zur Positionierung. Ausschließlich die genannten Details innerhalb der Rahmen ändern. Alle übrigen Texte und Motive exakt erhalten. Keine Rahmen und Nummern aus Bild 2 übernehmen.')+' Ausgabe im Originalformat. Nur expliziten Wortlaut abdrucken.\n'+list.map((b,i)=>
 (all?'Gesamtbild':'Bereich '+(i+1)+' (links, oben, Breite, Höhe in %: '+[b.x/board.width,b.y/board.height,b.w/board.width,b.h/board.height].map(v=>(v*100).toFixed(1)).join(', ')+')')+' · '+E('op').options[b.op].text+' '+b.detail+' · '+([1,2].includes(b.op)?'Wortlaut: '+JSON.stringify(b.wish2):'Bildregie: '+b.wish2)+(b.tint?' Farbe '+b.color:'')).join('\n')
 if(generated!==fixBase||picture!==fixPicture){
  fixBase=generated;fixPicture=picture;E('result2').value=generated
 }
 E('result2').disabled=!complete;
 E('go').disabled=E('cp').disabled=fixBusy||!complete||!E('result2').value.trim();
}
function marked(){draw(false);let s=board.toDataURL();draw();return s}
E('cp').onclick=async()=>{try{await navigator.clipboard.writeText(E('result2').value);promptActivity('copy');log('Prompt kopiert. Jetzt einfügen.')}catch{E('result2').select();log('Mit Strg + C kopieren.')}};
E('im1').onclick=()=>copyImage(picture.src);E('im2').onclick=()=>copyImage(marked());
E('go').onclick=async()=>{
 const images=globalEdit()?[picture.src]:[picture.src,marked()],prompt=E('result2').value;
 if(fixBusy)return;fixBusy=true;E('go').disabled=true;log('Übergabe läuft …');
 try{if(images.join('').length>54000000)throw Error();
 const tab=await chrome.tabs.create({url:'https://higgsfield.ai/ai/image?model=nano-banana-3'});
 for(let i=0;i<60;i++){await new Promise(r=>setTimeout(r,500));if(await chrome.tabs.sendMessage(tab.id,{kind:'ready'}).catch(()=>false)!=='walk-fresh-2.12')continue;
 const reply=await chrome.tabs.sendMessage(tab.id,{kind:'send',images,prompt,correction:true});promptActivity('send');log(reply.message);return}throw Error()
 }catch{log('Bitte Anhänge prüfen und bei Bedarf manuell kopieren.')}finally{fixBusy=false;E('go').disabled=!fixBase||!E('result2').value.trim()}
};

const buttonHelp={
 'Muster übernehmen':'Kopiert die Grundregeln. Erst Speichern ändert das Projekt.',
 'Projekt erstellen':'Erstellt ein unabhängiges Projekt und öffnet es.',
 '+ Neues Projekt':'Mit dem Muster, einzelnen Vorlagen oder leer starten.',
 'Geräteübersicht':'Zeigt die Browserprofile im Ordner, Verbindungszeiten und die letzte Arbeit.',
 'Namen speichern':'Teilt diesen Namen über den gemeinsamen Ordner mit deinen anderen Geräten.',
 'Pfad merken':'Speichert die Adresse nur als Merkhilfe auf diesem PC. Zugriff gibst du über die Ordnerauswahl.',
 'Pfad kopieren':'Kopiert die Adresse zum Einfügen in den Windows-Explorer.',
 'Vorlagenordner anzeigen':'Öffnet die Ordnerauswahl am verbundenen Speicherort.',
 'Ordner wechseln':'Verbindet diesen Browser mit einem anderen Ordner. Eigene Vorlagen werden auch dorthin geschrieben.',
 'OneDrive einrichten':'Zeigt in drei Schritten, wie du Vorlagen auf allen Geräten nutzt.',
 'Weiteres Gerät verbinden':'Zeigt dir, welchen Ordner du auf weiteren PCs auswählen musst.',
 'Abgleich trennen':'Stoppt den Abgleich auf diesem PC. Deine Dateien bleiben erhalten.',
 'Jetzt abgleichen':'Liest Änderungen aus dem gemeinsamen Ordner und speichert deine Vorlagen dort. OneDrive übernimmt die Übertragung.',
 'Sicherungsordner auswählen':'Legt bei Änderungen zusätzliche Sicherungen ab. Andere Geräte lesen sie nicht automatisch ein.',
 'Ordner trennen':'Stoppt nur die zusätzlichen Sicherungen.',
 'Bibliothek herunterladen':'Speichert eine Kopie deiner Vorlagen und des Papierkorbs als Datei.',
 'Sicherung einlesen':'Ersetzt nach Rückfrage die Bibliothek dieses Browsers durch eine Sicherung.',
 'Papierkorb':'Hier kannst du entfernte Vorlagen wiederherstellen oder endgültig löschen.',
 'Update-Seite öffnen ↗':'Öffnet die Projektseite. Es wird nichts installiert.',
 'Verbindung prüfen':'Sucht nach weiteren Vorlagendateien im gemeinsamen Ordner.',
 'Erneut prüfen':'Liest den Ordner noch einmal, nachdem OneDrive Zeit zum Übertragen hatte.',
 'Ordner auswählen':'Wähle WALK-Vorlagen in deinem privaten OneDrive und erlaube den Zugriff.',
 'Später einrichten':'Du kannst die Einrichtung jederzeit über Einstellungen starten.',
 'Fertig':'Schließt die Anleitung. Der verbundene Ordner bleibt gespeichert.',
 'Sicherung und Papierkorb':'Eine Kopie speichern, wieder einlesen oder gelöschte Vorlagen zurückholen.',
 'Updates und erweiterte Einstellungen':'Ordner und Pfad verwalten, zusätzliche Sicherungen einrichten oder Version prüfen.',
 'Zusätzliche Sicherung ohne Abgleich':'Erstellt separate Kopien für eine spätere Wiederherstellung.',
 'Version prüfen':'Vergleicht die Versionsnummer einer Update-Datei mit deiner Installation.',
 '▦   Vorlagen verwalten   ›':'Zeigt deine Stilbilder und die Zuordnung zu den Folientypen.',
 'Schließen':'Schließt dieses Fenster.',
 '1 · Ordner wählen':'Gemeinsamen Speicherort auf diesem PC festlegen.',
 '2 · Weitere PCs':'So richtest du denselben Ordner am anderen Gerät ein.',
 '3 · Prüfen':'Prüfe, ob bereits eine weitere Bibliotheksdatei vorliegt.'
};
Object.assign(tips,{refMode:'Kopieren und bearbeiten lässt die gewählte Vorlage bestehen. Original bearbeiten ändert sie direkt. Leer beginnen öffnet eine neue Vorlage.',filterKind:'Zeigt alle Stile für diesen Folientyp, auch Varianten ohne Standardhäkchen.',mirror:'Aktualisiert Bild, Namen, Prompt und zugehörigen Folientyp auch im Muster. Ein gesetzter Standard wird beim Speichern übernommen.',add:'Legt eine neue Vorlage im aktiven Projekt an.',newKind:'Erstellt einen Aufbau mit eigenen Anweisungen.',assigned:'Ordnet den Stil einem Folientyp zu. Der Standard wird nur über das Häkchen geändert.',editKind:'Ändert Name und Aufbau dieses Folientyps im aktiven Projekt.',pasteRef:'Fügt ein kopiertes Bild ein. Alternativ Strg + V drücken.',largeRef:'Vorschau vergrößern oder ein Bild auswählen.',saveRef:'Speichert Bild, Name und Prompt im aktiven Projekt. Im Muster gelten Änderungen für künftige Projekte.',copyRef:'Neue Vorlage mit eigenem Namen und Prompt. Der bisherige Standard bleibt erhalten.',stylePrompt:'Ergänzt den Projekt-Masterprompt bei dieser Stilvorlage. Konkrete Änderungswünsche haben Vorrang.',standard:'Wählt diesen Stil beim Folientyp automatisch. Entfernen löst die Zuordnung als Standard.',findStyle:'Filtert die Stilvorlagen nach Namen.',projectTransfer:'Kopiert oder verschiebt die Auswahl in ein anderes Projekt, auch ins Musterprojekt.',projects:'Projekt wechseln oder anlegen. Standards und Masterprompt gelten nur im aktiven Projekt.',projectMaster:'Die Grundregeln dieses Projekts mit dem Muster vergleichen und anpassen.',settings:'OneDrive einrichten, Vorlagen verwalten oder Sicherungen öffnen.',saveType:'Legt einen Folientyp mit dem gewählten Stil und Aufbau an.',deltype:'Verschiebt den Folientyp auf diesem Gerät in den Papierkorb.',delstyle:'Entfernt diesen Stil nur auf diesem Gerät. Im Papierkorb kannst du ihn wiederherstellen.',trash:buttonHelp.Papierkorb});
let timer;function hide(){clearTimeout(timer);q('tooltip').hidden=true}
function tip(e){
 hide();const t=e.target.closest('button,input,textarea,select,summary,a');if(!t)return;
 const key=t.id.slice(4);
 const txt=key==='cloud'?(sharedDir?'Öffnet die Ordnereinstellungen. Die Uhrzeit zeigt die letzte Prüfung auf diesem Gerät.':buttonHelp['OneDrive einrichten']):
 key==='standard'?tips.standard+(sharedDir?' WALK gleicht diese Wahl über den Ordner ab.':' Die Wahl bleibt lokal, bis du OneDrive einrichtest.'):
 t.dataset.tip||tips[key]||navTips[t.dataset.nav]||viewTips[t.dataset.view]||buttonHelp[t.textContent.trim()]||(t.hasAttribute('list')?'Vorschlag wählen oder eigenen Text eingeben. Leer lassen ist möglich.':'');
 if(!txt)return;
 timer=setTimeout(()=>{if(!t.isConnected)return;const a=t.getBoundingClientRect(),h=q('tooltip');
 (t.closest('dialog')||root).append(h);h.textContent=txt;h.hidden=false;
 h.style.left=Math.max(6,Math.min(innerWidth-h.offsetWidth-8,a.left))+'px';
 h.style.top=Math.max(4,a.bottom+h.offsetHeight+12>innerHeight?a.top-h.offsetHeight-8:a.bottom+6)+'px'},460)
}
q('dialog').addEventListener('close',hide);
root.addEventListener('mouseover',tip);root.addEventListener('focusin',tip);for(let k of ['mouseout','focusout','pointerdown','keydown'])root.addEventListener(k,hide);window.addEventListener('scroll',hide,true);
(async()=>{try{cache=await openDb();catalog=[...new Set([SAMPLE,DORT,...(await read('projects3')||[])])];project=await read('active3')||DORT;
 data=await read(libKey())||(project===DORT?await read('library'):null)||empty();
 if(!await read('projectSeeded3')){
  if(!await read('sharedDir')){const seed=await read('library')||empty();if(!await read(libKey(SAMPLE)))await write(libKey(SAMPLE),seed)}
  await write('projectSeeded3',true)
 }folder=await read('folder')}catch{cache=null}
 cleanNames(data);
 if(cache)try{
  device=await read('syncDevice');
  if(!device){const id=crypto.randomUUID();await write('syncDevice',id);device=id}
  profile=cleanProfile(await read('walkProfile'));sharedDir=await read('sharedDir');syncPath=await read('syncPath')||'';dirty=true
 }catch{sharedDir=null}
 document.body.classList.add('w21open');root.hidden=false;nav('slide');folderInfo();
 if(cache&&device){
  void syncNow();
  const refresh=()=>{if(!document.hidden&&sharedDir&&!writing&&!busyProject)void syncNow()};
  document.addEventListener('visibilitychange',refresh);window.addEventListener('focus',refresh);setInterval(refresh,60000);
  try{if(!sharedDir&&!await read('setupShown')&&!q('dialog').open&&mode==='slide'){wizard(1);await write('setupShown',true)}}catch{}
 }
 if(!cache)notify('Lokaler Speicher blockiert. Bitte Daten exportieren.');
 
})();
})();
// END-WALK-WORKSPACE
