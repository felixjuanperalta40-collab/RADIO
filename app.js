const $=id=>document.getElementById(id);
let freq=98.5;
const fmt=n=>n.toFixed(1);
function renderFreq(){ $('frequency').textContent=fmt(freq); $('stationName').textContent='Frecuencia seleccionada · '+fmt(freq)+' MHz'; }
$('lower').addEventListener('click',()=>{freq=Math.max(87.5,Math.round((freq-.1)*10)/10);renderFreq()});
$('higher').addEventListener('click',()=>{freq=Math.min(108,Math.round((freq+.1)*10)/10);renderFreq()});
$('reset').addEventListener('click',()=>{freq=98.5;renderFreq()});
$('openFm').addEventListener('click',()=>{
 $('fmNotice').textContent='Busca y abre la aplicación “Radio FM” o “Radio” instalada por Motorola. Si no aparece, este teléfono o su software no expone el sintonizador a esta web. La web no puede controlar la frecuencia.';
 // Android intent is not guaranteed from a browser; use a safe informational fallback.
 window.location.href='intent:#Intent;action=android.intent.action.MAIN;category=android.intent.category.APP_MUSIC;end';
 setTimeout(()=>{ $('fmNotice').textContent='Si no se abrió una aplicación, abre manualmente Radio FM desde el menú de aplicaciones. Esta página no puede controlar el sintonizador.'; },1200);
});
function getFav(){try{return JSON.parse(localStorage.getItem('romax-favs')||'[]')}catch(e){return []}}
function setFav(a){localStorage.setItem('romax-favs',JSON.stringify(a));drawFav()}
function drawFav(){const a=getFav();$('favCount').textContent=a.length+' guardados';const root=$('favorites');root.innerHTML='';if(!a.length){root.innerHTML='<p class="empty">Todavía no has guardado frecuencias.</p>';return}a.forEach((f,i)=>{const row=document.createElement('div');row.className='fav-item';const label=document.createElement('b');label.textContent='FM '+f.toFixed(1)+' MHz';const del=document.createElement('button');del.textContent='Quitar';del.onclick=()=>{const b=getFav();b.splice(i,1);setFav(b)};label.onclick=()=>{freq=f;renderFreq()};row.append(label,del);root.append(row)})}
$('saveFav').addEventListener('click',()=>{const a=getFav();if(!a.includes(freq)){a.push(freq);setFav(a)}else{$('fmNotice').textContent='Esa frecuencia ya está en tus favoritos.'}});
let timerId=null;$('timer').addEventListener('change',e=>{if(timerId)clearTimeout(timerId);const mins=Number(e.target.value);if(mins){$('fmNotice').textContent='Temporizador iniciado por '+mins+' minutos. La web mostrará un aviso; no puede apagar la radio del sistema.';timerId=setTimeout(()=>{$('fmNotice').textContent='Terminó el temporizador.';},mins*60000)}});
if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}))}
renderFreq();drawFav();