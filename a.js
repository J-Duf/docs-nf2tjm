(function(){'use strict';
var $=function(i){return document.getElementById(i)},B=JSON.parse($('d').textContent),KC='a:k';
function u8(s){var r=atob(s),a=new Uint8Array(r.length);for(var i=0;i<r.length;i++)a[i]=r.charCodeAt(i);return a}
function b64(a){var s='';for(var i=0;i<a.length;i++)s+=String.fromCharCode(a[i]);return btoa(s)}
function mime(n){return /\.js$/.test(n)?'text/javascript':/\.css$/.test(n)?'text/css':'text/plain'}
async function cleDe(p){var b=await crypto.subtle.importKey('raw',new TextEncoder().encode(String(p).normalize('NFKC').trim()),'PBKDF2',false,['deriveBits']);return new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',salt:u8(B.sel),iterations:B.it,hash:'SHA-256'},b,256))}
async function ouvrir(raw){
  if(!(B.it>=600000))throw new Error('x');
  var k=await crypto.subtle.importKey('raw',raw,'AES-GCM',false,['decrypt']);
  var clair=await crypto.subtle.decrypt({name:'AES-GCM',iv:u8(B.iv)},k,u8(B.d));
  var txt=await new Response(new Blob([clair]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text(),S=JSON.parse(txt),html=S.html;
  Object.keys(S.f).forEach(function(n){var u=URL.createObjectURL(new Blob([S.f[n]],{type:mime(n)}));html=html.split('"'+n+'"').join('"'+u+'"')});
  document.open();document.write(html);document.close();
}
function lire(st){try{return st.getItem(KC)}catch(e){return null}}
function garder(raw,perm){try{localStorage.removeItem(KC);sessionStorage.removeItem(KC);(perm?localStorage:sessionStorage).setItem(KC,b64(raw))}catch(e){}}
async function reprise(){var t=lire(localStorage)||lire(sessionStorage);if(!t)return false;try{await ouvrir(u8(t));return true}catch(e){try{localStorage.removeItem(KC);sessionStorage.removeItem(KC)}catch(x){}return false}}
$('f').addEventListener('submit',async function(e){e.preventDefault();$('b').disabled=true;$('m').textContent='';
  var perm=$('r').checked,raw;try{raw=await cleDe($('c').value);await ouvrir(raw)}catch(x){$('m').textContent='Clé incorrecte.';$('b').disabled=false;return}garder(raw,perm)});   /* après ouvrir(), la page a été remplacée : plus aucun accès au DOM d'origine */
reprise().then(function(ok){if(ok)return;$('p').hidden=false});
if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('sw.js').catch(function(){});
})();