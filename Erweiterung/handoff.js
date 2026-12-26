(()=>{
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const area='textarea:not([readonly]):not([disabled]),[contenteditable="true"]';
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
function note(message){
 let n=document.getElementById('walk-note');if(!n){n=document.createElement('div');n.id='walk-note';n.style.cssText='position:fixed;top:12px;right:14px;max-width:385px;background:#153e47;color:white;padding:16px;border-radius:12px;box-shadow:0 6px 26px #0004;z-index:2147483647;font:15px/1.5 system-ui';document.body.append(n)}
 n.textContent='WALK · '+message;const close=document.createElement('button');close.textContent='Schließen';close.style.cssText='display:block;color:white;text-decoration:underline;margin-top:8px';close.onclick=()=>n.remove();n.append(close);return {message}
}
function setText(el,t){
 if(el.tagName==='TEXTAREA'){Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value').set.call(el,t);el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}))}
 else{el.focus();document.execCommand('insertText',false,t)}
}
let used=false;
async function send(m){
 if(!target()||used)return {message:'Bitte Modell und Tab prüfen.'};
 used=true;
 let el;
 for(let i=0;i<50;i++){if(!target())return {message:'Modell prüfen.'};el=editor();if(el&&/nano banana 3/i.test(document.body.innerText))break;await wait(350)}
 if(!el||!/nano banana 3/i.test(document.body.innerText)||controls().some(b=>/^nano banana (pro|2)\b/i.test(label(b))))return note('Nano Banana 3 oder Promptfeld nicht eindeutig erkannt. Bitte manuell übertragen.');
 const previous=(el.value||el.innerText||'').trim();
 if(previous&&!window.confirm('WALK · In Higgsfield steht bereits ein Prompt. Durch den neuen '+(m.correction?'Korrekturprompt aus B':'Folienprompt aus A')+' ersetzen? Vorhandene Bilder bleiben erhalten.'))return note('Alter Prompt beibehalten. Es wurden keine Bilder hinzugefügt.');
 const ratio=await setChoice(['auto','1:1','3:4','4:3','2:3','3:2','9:16','16:9','5:4','4:5','21:9'],'16:9');
 await setChoice(['1k','2k','4k','8k'],'2k');
 el=editor();if(!target()||!el||(el.value||el.innerText||'').trim()!==previous)return note('Eingabefeld prüfen. Keine Übergabe.');
 if(previous&&el.isContentEditable){el.focus();const range=document.createRange();range.selectNodeContents(el);const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range)}
 setText(el,m.prompt);await wait(400);
 if(!target()||clean(editor()?.value||editor()?.innerText||'')!==clean(m.prompt))return note('Prompt nicht vollständig erkannt. Bitte manuell prüfen und Bilder hinzufügen.');
 if(previous)return note('Neuer Prompt eingesetzt. Prüfe alte Bildanhänge und füge die aktuellen Bilder manuell ein.');
 if(!m.images.length)return note('Prompt eingesetzt. Keine Bilder angefordert. Vorhandene Anhänge prüfen.'); // WALK-Kreativ-180
 const inputs=[...document.querySelectorAll('input[type=file]:not([disabled])')].filter(e=>/image|\.png|\.jpg/i.test(e.accept)&&!e.closest('[role=dialog]')&&!/avatar|mask|profile/i.test(e.name+' '+e.id+' '+e.getAttribute('aria-label')));
 if(inputs.length!==1||inputs[0].files.length||(!inputs[0].multiple&&m.images.length>1))return note('Prompt eingesetzt. Kein eindeutiger Mehrfachupload verfügbar. Bitte Bilder manuell hinzufügen und 16:9 auswählen.');
 const input=inputs[0],dt=new DataTransfer();
 for(const [i,url] of m.images.entries()){
 if(!/^data:image\/(png|jpeg|webp|bmp);base64,/.test(url))return note('Bildformat prüfen. Bitte Bilder manuell hinzufügen.');
 const bytes=Uint8Array.from(atob(url.split(',')[1]),x=>x.charCodeAt(0)),type=url.split(';')[0].slice(5);
 dt.items.add(new File([bytes],'WALK-0'+(i+1)+'.'+type.split('/')[1],{type}))
 }
 if(!target()||!input.isConnected)return note('Seite hat sich geändert. Bilder bitte prüfen.');
 input.files=dt.files;input.dispatchEvent(new Event('change',{bubbles:true}));
 return note(m.images.length+' Bild(er) ans Uploadfeld übergeben. Vollständigkeit und Reihenfolge prüfen. '+(ratio?'16:9 erkannt.':'Bitte 16:9 einstellen.')+' 2K und 1 Bild prüfen. Nur bis 1,5 Credits selbst starten.')
}
chrome.runtime.onMessage.addListener((m,s,reply)=>{if(s.id!==chrome.runtime.id||s.url!==chrome.runtime.getURL('walk.html'))return;
 if(m.kind==='ready'){reply(target());return}
 if(m.kind==='send'){send(m).then(reply).catch(()=>reply(note('Übergabe unterbrochen. Bitte Bilder und Text manuell prüfen.')));return true}
})
})();