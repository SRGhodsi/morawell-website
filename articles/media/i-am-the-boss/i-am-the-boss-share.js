(() => { 'use strict';
const url=document.querySelector('link[rel="canonical"]').href;
const title=document.querySelector('meta[property="og:title"]').content;
const status=document.getElementById('mw-share-status');
async function copy(){try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(url)}else{const t=document.createElement('textarea');t.value=url;t.style.position='fixed';t.style.opacity='0';document.body.appendChild(t);t.select();const ok=document.execCommand('copy');t.remove();if(!ok)throw Error('copy');}status.textContent='Article link copied.';}catch(e){status.textContent='Copy unavailable. Article link: '+url;}}
document.getElementById('mw-copy-link').addEventListener('click',copy);
document.getElementById('mw-share-native').addEventListener('click',async()=>{if(navigator.share){try{await navigator.share({title,url});status.textContent='Article shared.';}catch(e){if(e.name!=='AbortError')await copy();}}else await copy();});
})();
