(()=>{
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const area='textarea:not([readonly]):not([disabled]),[contenteditable="true"],[contenteditable="plaintext-only"]';
const visible=e=>e&&e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden';
const all=q=>[...document.querySelectorAll(q)].filter(visible);
const label=e=>[e.innerText,e.getAttribute('aria-label'),e.title].filter(Boolean).join(' ').trim();
const target=()=>location.origin==='https://higgsfield.ai'&&/^\/(?:[a-z]{2}\/)?ai\/image\/?$/.test(location.pathname)&&new URL(location.href).searchParams.get('model')==='nano-banana-3';
function editor(){
 const list=all(area);const marked=list.filter(e=>/prompt|describe|beschreib|imagine|eingabe/i.test([e.placeholder,e.dataset.placeholder,e.getAttribute('aria-label')].join(' ')));
 return marked.length===1?marked[0]:list.length===1?list[0]:null
}
const controls=()=>all('button,[role="button"],[role="combobox"]').filter(b=>!b.disabled&&!/generate|erstellen|generieren|credits?|submit|buy|kaufen/i.test(label(b)));
const clean=x=>x.replace(/\s/g,'').toLowerCase();
async function setChoice(options,want){
 const list=controls().filter(b=>options.includes(clean(label(b))));
 if(list.length!==1)return false;
 const b=list[0];if(clean(label(b))===want)return true;
 if(b.getAttribute('aria-haspopup')||b.getAttribute('role')==='combobox'||b.dataset.state==='closed'){
 b.click();await wait(300);
 const choices=all('[role=option],[role=menuitem],[role=menuitemradio],[role=radio],button').filter(c=>clean(label(c))===want&&c!==b&&!c.disabled);
 if(choices.length!==1){if(b.getAttribute('aria-expanded')==='true')b.click();return false}
 choices[0].click();await wait(300);return controls().some(c=>clean(label(c))===want)
 }return false
}
let pendingFiles=[],retryText='',humanEdit=false;
for(const event of ['keydown','paste','drop','compositionstart','cut'])document.addEventListener(event,e=>{
 if(e.isTrusted&&e.target.closest?.(area))humanEdit=true
},true);
function note(message){
 let n=document.getElementById('walk-note');if(!n){n=document.createElement('div');n.id='walk-note';n.style.cssText='position:fixed;top:12px;right:14px;max-width:385px;background:#153e47;color:white;padding:16px;border-radius:12px;box-shadow:0 6px 26px #0004;z-index:2147483647;font:15px/1.5 system-ui';document.body.append(n)}
 n.textContent='WALK 2.10.1 · '+message;const close=document.createElement('button');close.textContent='Schließen';close.style.cssText='display:block;color:white;text-decoration:underline;margin-top:8px';close.onclick=()=>n.remove();if(pendingFiles.length){
 const line=document.createElement('div');line.textContent='Fehlende Bilder kannst du hier ins Promptfeld ziehen.';n.append(line);
 pendingFiles.forEach(f=>{const i=f.name.startsWith('WALK-02-')?1:0;
 const b=document.createElement('span');b.draggable=true;b.textContent='Bild '+(i+1)+' ↗';b.style.cssText='display:inline-block;background:white;color:#153e47;padding:6px;margin:6px;cursor:grab;border-radius:4px';
 b.ondragstart=e=>{e.dataTransfer.items.add(f);e.dataTransfer.effectAllowed='copy'};n.append(b);
 const retry=document.createElement('button');retry.type='button';retry.textContent='Bild '+(i+1)+' einzeln einfügen';retry.style.cssText='color:white;text-decoration:underline';
 retry.onclick=async()=>{
  const el=editor();if(!model()||!el){line.textContent='Nano Banana 3 und Promptfeld prüfen.';return}
  retry.disabled=true;const before=previews(el);
  try{
   el.focus();
   if(!dropImages(el,[f]))el.dispatchEvent(new ClipboardEvent('paste',{clipboardData:batch([f]),bubbles:true,cancelable:true,composed:true}));
   if(await check(before,1)){pendingFiles=pendingFiles.filter(x=>x!==f);note('Neue Vorschau für '+f.name+' erkannt. Prompt und Reihenfolge prüfen.')}else line.textContent='Keine neue Vorschau erkannt. Bild bitte direkt hineinziehen.'
  }catch{line.textContent='Bild bitte direkt hineinziehen.'}finally{retry.disabled=false}
 };n.append(retry)
 })
}
if(retryText&&!same(value(editor()),retryText)){
 const retry=document.createElement('button');retry.type='button';retry.textContent='Nur Prompt erneut einsetzen';
 retry.style.cssText='display:block;background:white;color:#153e47;padding:8px;margin-top:8px;border-radius:6px;cursor:pointer';
 retry.onclick=async()=>{
  retry.disabled=true;humanEdit=false;
  try{const ok=await insertPrompt(retryText,true);retry.textContent=ok?'Prompt eingesetzt ✓':'Nicht bestätigt · erneut versuchen';retry.disabled=ok}
  catch{retry.disabled=false}
 };
 n.append(retry)
}
n.append(close);return {message}
}
function setText(el,t){
 if(el.tagName==='TEXTAREA'){Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value').set.call(el,t);el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}))}
 else{el.focus();document.execCommand('insertText',false,t.replace(/[ \t]*[\r\n]+[ \t]*/g,' '))}
}
const value=el=>(el?.value??el?.innerText??'').trim();
const normalized=t=>t.replace(/[\u200b\ufeff]/g,'').replace(/\s+/g,' ').trim();
const same=(a,b)=>normalized(a)===normalized(b);
const contentMatches=(a,b)=>normalized(a).replace(/\s/g,'')===normalized(b).replace(/\s/g,'');
function promptStatus(text){
 const current=value(editor());
 return same(current,text)?'Prompt vorhanden. ':contentMatches(current,text)?'Prompt vorhanden, Abstände prüfen. ':'Prompt nicht vollständig bestätigt. Bitte prüfen. '
}
function dropImages(el,files){
 if(typeof DragEvent!=='function'||!model())return false;
 const dt=batch(files),send=type=>el.dispatchEvent(new DragEvent(type,{bubbles:true,cancelable:true,composed:true,dataTransfer:dt}));
 send('dragenter');
 if(send('dragover')){send('dragleave');return false}
 send('drop');return true
}
const model=()=>target()&&/nano\s*banana\s*3\b/i.test(document.body.innerText);
const group=el=>el.closest('form,[role=form],[data-testid*="composer" i],[data-testid*="prompt-container" i]')||el.parentElement?.parentElement||el.parentElement;
function previews(el){
 let area=group(el);
 for(let p=el.parentElement,i=0;p&&i<7&&p!==document.body;p=p.parentElement,i++){
  if(p.querySelector?.('button,[role=button]')&&/nano\s*banana\s*3/i.test(p.innerText||'')){area=p;break}
 }
 return new Set([...area.querySelectorAll('img')].filter(e=>visible(e)&&!e.closest('#walk-note')&&!/avatar|logo|icon/i.test(e.alt||'')&&e.getBoundingClientRect().width>=28).map(e=>e.currentSrc||e.src).filter(Boolean))
}
function added(before,el){return [...previews(el)].filter(x=>!before.has(x)).length}
function inputFor(el,n){
 const area=group(el);
 const list=[...document.querySelectorAll('input[type=file]:not([disabled])')].filter(e=>{
  const id=[e.name,e.id,e.getAttribute('aria-label'),e.dataset.testid].join(' ');
  return (!e.form||!el.closest('form')||e.form===el.closest('form'))&&
    (!e.closest('[role=dialog]')||e.closest('[role=dialog]').contains(el))&&
    !/avatar|mask|profile|logo|video|audio|upscale|end.frame|start.frame/i.test(id)&&
    (/image|\.png|\.jpe?g|\.webp/i.test(e.accept)||(!e.accept&&area.contains(e)))
 });
 const local=list.filter(e=>area.contains(e));let candidates=local.length?local:list;
 if(n>1&&candidates.some(e=>e.multiple))candidates=candidates.filter(e=>e.multiple);
 if(candidates.length>1){
  const refs=candidates.filter(e=>/reference|referenz/i.test([e.name,e.id,e.getAttribute('aria-label'),e.dataset.testid].join(' ')));
  if(refs.length===1)return refs[0]
 }
 return candidates.length===1?candidates[0]:null
}
function filesFor(m){
 return m.images.map((url,i)=>{
  if(!/^data:image\/(png|jpeg|webp|bmp);base64,/.test(url))throw Error('Bildformat prüfen.');
  const type=url.split(';')[0].slice(5),bytes=Uint8Array.from(atob(url.split(',')[1]),x=>x.charCodeAt(0));
  const role=m.correction?['Original','Markierungen'][i]:m.labels?.[i]||'Bild';
  return new File([bytes],'WALK-0'+(i+1)+'-'+role+'.'+type.split('/')[1],{type})
 })
}
function batch(files){const dt=new DataTransfer();for(const f of files)dt.items.add(f);return dt}
function submitFiles(input,files){
 if(!model()||!input.isConnected||input.files.length)throw Error('Uploadfeld belegt oder nicht erreichbar.');
 input.files=batch(files).files;
 input.dispatchEvent(new Event('input',{bubbles:true}));
 input.dispatchEvent(new Event('change',{bubbles:true}))
}
async function check(before,n){
 let count=0;
 for(let j=0;j<32;j++){
  await wait(250);const el=editor();if(!model()||!el)continue;
  count=added(before,el);if(count>=n)return count
 }
 return count
}
function selectText(el){
 el.focus();
 if(el.tagName==='TEXTAREA'){el.select();return}
 const range=document.createRange();range.selectNodeContents(el);
 const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range)
}
async function insertPrompt(prompt,clear){
 if(!prompt?.trim())return false;
 for(let attempt=0;attempt<3;attempt++){
  await wait(attempt?350:200);
  let el=editor();if(humanEdit||!model())return false;
  if(!el)continue;
  if(!same(value(el),prompt)){
   try{
    if(clear&&value(el)){
     selectText(el);
     if(el.isContentEditable)document.execCommand('delete',false);
     else setText(el,'');
     await wait(140);
     el=editor();if(humanEdit||!model())return false;
     if(!el)continue;
    }
    selectText(el);
    if(attempt===1&&el.isContentEditable){
     const dt=new DataTransfer();dt.setData('text/plain',prompt);
     el.dispatchEvent(new ClipboardEvent('paste',{clipboardData:dt,bubbles:true,cancelable:true,composed:true}))
    }else setText(el,prompt)
   }catch{continue}
  }
  await wait(450);
  if(same(value(editor()),prompt)){
   await wait(550);
   if(model()&&same(value(editor()),prompt))return true
  }
 }
 return false
}
let used=false;
async function send(m){
 if(!target()||used)return {message:'Bitte Modell und Tab prüfen.'};
 used=true;
 let el;
 for(let i=0;i<60;i++){if(!target())return note('Bitte Modell prüfen.');el=editor();if(el&&model())break;await wait(350)}
 if(!el||!model()||controls().some(b=>/^nano banana (pro|2)\b/i.test(label(b))))return note('Nano Banana 3 oder Promptfeld nicht eindeutig erkannt. Keine Übergabe.');
 if(!m.prompt?.trim())return note('Leerer Prompt. Keine Übergabe.');
 const files=filesFor(m);retryText=m.prompt;

 if(!m.free){
  await setChoice(['auto','1:1','3:4','4:3','2:3','3:2','9:16','16:9','5:4','4:5','21:9'],'16:9');
  await setChoice(['1k','2k','4k','8k'],'2k')
 }
 // The prompt and image transfers have separate checks.
 await insertPrompt(m.prompt,m.clearPrompt);
 if(humanEdit)return note('Du bearbeitest das Feld. Automatische Übergabe gestoppt.');
 if(!files.length)return note(promptStatus(m.prompt)+'Keine Bilder angefordert.');
 el=editor();
 if(!model()||!el)return note('Modell oder Eingabefeld gewechselt. Keine Bilder gesendet.');
 const initial=previews(el),snapshot=value(el);
 if(inputFor(el,files.length)?.files.length||initial.size){
  const result=note(promptStatus(m.prompt)+'Mögliche alte Anhänge erkannt. Entferne unerwünschte Bilder und prüfe die Auswahl.');
  const next=document.createElement('button');next.type='button';next.textContent='Neue Bilder hinzufügen';
  next.style.cssText='display:block;background:white;color:#153e47;padding:8px;margin-top:8px;border-radius:6px;cursor:pointer';
  next.onclick=async()=>{
   next.disabled=true;const current=editor();
   if(!model()||!current||(!same(value(current),snapshot)&&!contentMatches(value(current),m.prompt))){note('Eingabe geändert. Übergabe bitte in WALK neu starten.');return}
   try{await deliver(m,files,previews(current),value(current))}catch{note('Übergabe unterbrochen. Bitte Bilder prüfen.')}
  };
  document.getElementById('walk-note')?.append(next);
  return result
 }
 return deliver(m,files,initial,snapshot)
}
async function deliver(m,files,initial,snapshot){
 let el;
 const roles=(m.correction?['Original','Markierungen']:m.labels||[]).slice(0,files.length);
 let delivered=0;
 for(let i=0;i<files.length;i++){
  el=editor();if(!model()||!el)return note('Eingabefeld gewechselt. Bitte Anhänge prüfen.');
  if(humanEdit)return note('Eingabe geändert. Bitte Anhänge prüfen.');
  if(!same(value(el),snapshot)&&!contentMatches(value(el),m.prompt)){
   await insertPrompt(m.prompt,m.clearPrompt);el=editor();
   if(humanEdit||!el||!model())return note('Eingabe geändert. Bitte Anhänge prüfen.')
  }
  if(added(initial,el)>i)break;
  const before=previews(el);
  note('Bild '+(i+1)+' von '+files.length+' · '+(roles[i]||'Bild')+' wird eingefügt …');
  el.focus();
  const file=files[i];
  // Same single-file path as the individual insert button.
  if(!dropImages(el,[file])){
   const field=inputFor(el,1);
   if(field&&!field.files.length)submitFiles(field,[file]);
   else el.dispatchEvent(new ClipboardEvent('paste',{clipboardData:batch([file]),bubbles:true,cancelable:true,composed:true}))
  }
  if(!await check(before,1))break;
  await wait(550);
  const updated=editor();
  if(!updated||!model()||added(initial,updated)!==i+1)break;
  delivered=i+1
 }
 el=editor();if(!el||!model())return note('Modell oder Eingabe prüfen.');
 if(!humanEdit&&!same(value(el),m.prompt))await insertPrompt(m.prompt,m.clearPrompt);
 const observed=added(initial,editor()||el);
 const ok=observed===files.length&&delivered===files.length;
 pendingFiles=ok?[]:files.slice(Math.min(observed,delivered));
 const result=ok?observed+' von '+files.length+' neuen Bildvorschauen erkannt. '+roles.join(' → ')+'. Reihenfolge und Preis prüfen.':
 'Bildvorschauen nicht eindeutig bestätigt. Vor dem erneuten Einfügen prüfen, welche Bilder fehlen.';
 return note(promptStatus(m.prompt)+result)
}
chrome.runtime.onMessage.addListener((m,s,reply)=>{if(s.id!==chrome.runtime.id||s.url!==chrome.runtime.getURL('walk.html'))return;
 if(m.kind==='ready'){reply(target());return}
 if(m.kind==='send'){send(m).then(reply).catch(()=>reply(note('Übergabe unterbrochen. Bitte Bilder und Text manuell prüfen.')));return true}
})
})();