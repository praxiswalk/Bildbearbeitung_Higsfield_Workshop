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
let humanEdit=false;
for(const event of ['keydown','paste','drop','compositionstart','cut','pointerdown'])document.addEventListener(event,e=>{
 if(!e.isTrusted)return;
 const el=editor();if(e.target.closest?.(area)||event==='pointerdown'&&el&&group(el)?.contains(e.target))humanEdit=true
},true);
function note(message){
 let n=document.getElementById('walk-note');if(!n){n=document.createElement('div');n.id='walk-note';n.style.cssText='position:fixed;top:12px;right:14px;max-width:385px;background:#153e47;color:white;padding:16px;border-radius:12px;box-shadow:0 6px 26px #0004;z-index:2147483647;font:15px/1.5 system-ui';document.body.append(n)}
 n.textContent='WALK 2.12.0 · '+message;const close=document.createElement('button');close.textContent='Schließen';close.style.cssText='display:block;color:white;text-decoration:underline;margin-top:8px';close.onclick=()=>n.remove();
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
function composer(el){
 let area=group(el);
 for(let p=el.parentElement,i=0;p&&i<7&&p!==document.body;p=p.parentElement,i++){
  if(p.querySelector?.('button,[role=button]')&&/nano\s*banana\s*3/i.test(p.innerText||'')){area=p;break}
 }
 return area&&area!==document.body&&area!==document.documentElement?area:null
}
function thumbnails(el){
 const box=composer(el);if(!box)return [];
 return [...box.querySelectorAll('img,video[poster],[style*="background-image"]')].filter(e=>{
  if(!visible(e)||e.closest('#walk-note')||/avatar|logo|icon/i.test(e.alt||''))return false;
  const r=e.getBoundingClientRect();
  return r.width>=28&&r.height>=28&&(e.tagName==='IMG'||e.poster||/url\(/.test(e.style.backgroundImage))
 })
}
function previews(el){
 return thumbnails(el).map(e=>e.currentSrc||e.src||e.poster||e.style.backgroundImage||'loading')
}
function added(before,el){return previews(el).length-before.length}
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
  if(!contentMatches(value(el),prompt)){
   try{
    if(clear&&value(el)){
     selectText(el);
     if(el.isContentEditable)document.execCommand('delete',false);
     else setText(el,'');
     await wait(140);
     el=editor();if(humanEdit||!model())return false;
     if(!el||value(el))continue;
    }
    selectText(el);
    if(attempt===1&&el.isContentEditable){
     const dt=new DataTransfer();dt.setData('text/plain',prompt);
     el.dispatchEvent(new ClipboardEvent('paste',{clipboardData:dt,bubbles:true,cancelable:true,composed:true}))
    }else setText(el,prompt)
   }catch{continue}
  }
  await wait(450);
  if(contentMatches(value(editor()),prompt)){
   await wait(550);
   if(model()&&contentMatches(value(editor()),prompt))return true
  }
 }
 return false
}

// Only remove reference chips from this new tab's own composer, never gallery items.
function removal(el){
 const box=composer(el);
 if(!box||box.getBoundingClientRect().height>Math.max(740,window.innerHeight*.88)||!box.contains(el)||box.querySelector('[role=grid],article')||box.closest('[role=dialog]'))return null;
 const images=thumbnails(el);
 const buttons=[...box.querySelectorAll('button,[role=button]')].filter(b=>{
  if(b.disabled||b.getAttribute('aria-disabled')==='true'||b.closest('a,article,[role=dialog]')||b.form&&b.type==='submit'||!b.getClientRects().length)return false;
  const text=[label(b),b.dataset.testid,b.querySelector('svg title')?.textContent].filter(Boolean).join(' ').trim();
  if(/generate|generier|submit|credit|kauf|gallery|history|verlauf|projekt|asset|account|mask|prompt|canvas|library|permanent|job|delete forever/i.test(text))return false;
  const specific=/^(?:remove|clear)[\s_-]*(?:all[\s_-]*)?(?:reference[\s_-]*)?(?:images?|references?|attachments?|uploads?|files?)\b|^(?:alle )?(?:referenzbilder|referenzbild|bilder|bild|anhänge|anhang|referenzen|referenz) (?:entfernen|leeren)/i.test(text);
  if(specific&&!/delete|löschen|from library|aus bibliothek/i.test(text)&&!b.closest('[data-testid*="gallery" i]'))return true;
  if(text&&!/^(?:remove|entfernen|delete|löschen|clear|×|x)$/i.test(text))return false;
  const trash=b.querySelector('svg[data-icon*="trash" i],svg[class*="trash" i],[class*="trash" i],svg[data-lucide*="trash" i]');
  const cross=b.querySelector('svg.lucide-x,svg[data-icon="x"],svg[data-icon="close"]');
  if(!text&&!trash&&!cross)return false;
  for(let p=b.parentElement;p&&p!==box&&!p.contains(el);p=p.parentElement){
   const count=images.filter(img=>p.contains(img)).length;
   if(count&&p.getBoundingClientRect().height<=200&&(trash||count===1))return true
  }
  return false
 });
 return buttons[0]||null
}
function guard(){
 const el=editor();
 if(humanEdit||!model()||!el||!composer(el)||document.querySelector('[role=dialog][aria-modal=true]'))throw Error('Eingabe nicht eindeutig oder manuell geändert. Übergabe gestoppt.');
 return el
}
async function freshComposer(){
 let stable=0,last='',clears=0;
 for(let i=0;i<48;i++){
  await wait(250);
  const el=guard(),pics=previews(el),field=inputFor(el,1);
  const stamp=JSON.stringify([pics,value(el),field?.files.length||0]);
  stable=stamp===last?stable+1:0;last=stamp;
  if(stable<4)continue;
  if(pics.length||field?.files.length){
   const remove=removal(el);
   if(!remove)throw Error('Alte Anhänge nicht sicher entfernbar. Keine neuen Bilder hinzugefügt.');
   remove.click();
   let done=false;
   for(let j=0;j<20;j++){
    await wait(200);
    const current=guard(),n=previews(current).length;
    if(n<pics.length||!n&&!inputFor(current,1)?.files.length){done=true;break}
   }
   if(!done)throw Error('Alte Anhänge noch vorhanden. Keine neuen Bilder hinzugefügt.');
   last='';stable=0;continue
  }
  if(value(el)){
   if(++clears>2)throw Error('Higgsfield stellt alten Text wieder her. Übergabe gestoppt.');
   selectText(el);
   if(el.tagName==='TEXTAREA')setText(el,'');else document.execCommand('delete',false);
   last='';stable=0;continue
  }
  return
 }
 throw Error('Der alte Entwurf ist noch aktiv. Keine neuen Bilder hinzugefügt.')
}
let used=false;
async function send(m){
 if(!target()||used)return {message:'Bitte Modell und Tab prüfen.'};
 used=true;
 let el;
 for(let i=0;i<60;i++){if(!target())return note('Bitte Modell prüfen.');el=editor();if(el&&model())break;await wait(350)}
 if(!el||!model()||controls().some(b=>/^nano banana (pro|2)\b/i.test(label(b))))return note('Nano Banana 3 oder Promptfeld nicht eindeutig erkannt. Keine Übergabe.');
 if(!m.prompt?.trim())return note('Leerer Prompt. Keine Übergabe.');
 const files=filesFor(m);
 if(!m.free){
  guard();await setChoice(['auto','1:1','3:4','4:3','2:3','3:2','9:16','16:9','5:4','4:5','21:9'],'16:9');
  guard();await setChoice(['1k','2k','4k','8k'],'2k')
 }
 await freshComposer();
 if(!await insertPrompt(m.prompt,true))return note('Prompt nicht eindeutig ersetzt. Keine Bilder hinzugefügt.');
 const expected=()=>contentMatches(value(guard()),m.prompt);
 const stop='Die Anhänge stimmen nicht mit dem Auftrag überein. Übergabe gestoppt. Bitte vor dem Generieren prüfen.';
 for(let i=0;i<files.length;i++){
  el=guard();
  const before=previews(el);
  if(before.length!==i||!i&&inputFor(el,1)?.files.length||!expected())return note(stop);
  el.focus();
  const file=files[i];
  if(!dropImages(el,[file])){
   const field=inputFor(el,1);
   if(field&&!field.files.length)submitFiles(field,[file]);
   else el.dispatchEvent(new ClipboardEvent('paste',{clipboardData:batch([file]),bubbles:true,cancelable:true,composed:true}))
  }
  if(await check(before,1)!==1)return note(stop);
  await wait(700);
  if(previews(guard()).length!==i+1)return note(stop);
  if(!expected()&&!await insertPrompt(m.prompt,true))return note('Prompt nach Upload verändert. Übergabe gestoppt.')
 }
 await wait(900);
 if(previews(guard()).length!==files.length||!expected())return note(stop);
 return {message:'Neuer Tab · '+promptStatus(m.prompt)+files.length+' Bildvorschau(en). Reihenfolge und Preis prüfen.'}
}
chrome.runtime.onMessage.addListener((m,s,reply)=>{if(s.id!==chrome.runtime.id||s.url!==chrome.runtime.getURL('walk.html'))return;
 if(m.kind==='ready'){reply(target()&&!used?'walk-fresh-2.12':false);return}
 if(m.kind==='send'){send(m).then(reply).catch(e=>reply(note(e.message||'Übergabe unterbrochen. Bitte Bilder und Text prüfen.')));return true}
})
})();