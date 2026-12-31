const pn=document.querySelector('#profileName'),ps=document.querySelector('#profileState');
pn.value=localStorage.getItem('profileName')||'';
if(pn.value)ps.textContent='Welcome back, '+pn.value+'. Free local profile active.';
document.querySelector('#saveProfile').onclick=()=>{localStorage.setItem('profileName',pn.value.trim());ps.textContent=pn.value.trim()?'Welcome, '+pn.value.trim()+'. Saved only in this browser.':'Free access, no account needed.'};
const themeBtn=document.querySelector('#theme');
function syncThemeBtn(){themeBtn.setAttribute('aria-pressed',String(document.documentElement.dataset.theme==='dark'));}
themeBtn.onclick=()=>{const next=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=next;try{localStorage.setItem('theme',next);}catch(e){}syncThemeBtn();};
syncThemeBtn();
function cursorSvg(shape,color,outline,size){const paths={arrow:'M8 4 L44 28 L28 32 L38 50 L30 54 L20 37 L10 48 Z',spark:'M32 2 L38 24 L60 30 L38 36 L32 58 L26 36 L4 30 L26 24 Z',heart:'M32 56 C8 38 6 18 20 10 C28 6 32 12 32 16 C32 12 36 6 44 10 C58 18 56 38 32 56 Z',ring:'M32 6 A26 26 0 1 0 32 58 A26 26 0 1 0 32 6 M32 24 A8 8 0 1 1 32 40 A8 8 0 1 1 32 24'};return`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64"><path d="${paths[shape]}" fill="${color}" stroke="${outline}" stroke-width="3" stroke-linejoin="round"/></svg>`}
function cursorCss(svg){return`cursor: url("data:image/svg+xml,${encodeURIComponent(svg)}") 4 4, auto;`}
const $=id=>document.querySelector('#'+id);
function render(){
  const svg=cursorSvg($('shape').value,$('color').value,$('outline').value,+$('size').value);
  const css=cursorCss(svg);
  $('stage').style.cursor=css.replace('cursor: ','').replace(';','');
  $('css').textContent='body {\n  '+css+'\n}';
  $('sizeOut').textContent=$('size').value+' px';
  $('colorHex').textContent=$('color').value.toUpperCase();
  $('outlineHex').textContent=$('outline').value.toUpperCase();
  $('cursorPreview').innerHTML=svg.replace('width="'+$('size').value+'"','width="96"').replace('height="'+$('size').value+'"','height="96"');
  return{svg,css};
}
document.querySelectorAll('input,select').forEach(e=>e.oninput=render);
$('download').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([render().svg],{type:'image/svg+xml'}));a.download='cursor.svg';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);};
let copyTimer;
$('copy').onclick=async()=>{await navigator.clipboard.writeText(render().css);$('copy').textContent='Copied';clearTimeout(copyTimer);copyTimer=setTimeout(()=>{$('copy').textContent='Copy CSS';},2000);};
render();
