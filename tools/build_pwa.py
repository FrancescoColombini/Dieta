# Costruisce la versione PWA (dati sul dispositivo) da src/ -> pwa/
import os,re,sys
B=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
S=os.path.join(B,'src');O=B;os.makedirs(O,exist_ok=True)
a=open(os.path.join(S,'partA.html')).read();c=open(os.path.join(S,'core.js')).read();v=open(os.path.join(S,'partC.js')).read()
def rep(s,x,y):
    assert x in s,x[:60];return s.replace(x,y)
# HEAD
a=rep(a,'<link rel="preconnect" href="https://fonts.googleapis.com">\n<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">\n',
 '<link rel="manifest" href="manifest.webmanifest">\n<link rel="apple-touch-icon" href="icon-180.png">\n<link rel="icon" href="icon-192.png">\n<meta name="apple-mobile-web-app-capable" content="yes">\n<meta name="mobile-web-app-capable" content="yes">\n<meta name="apple-mobile-web-app-status-bar-style" content="default">\n<meta name="apple-mobile-web-app-title" content="Dieta">\n<meta name="theme-color" content="#f2f2f7" media="(prefers-color-scheme: light)">\n<meta name="theme-color" content="#000000" media="(prefers-color-scheme: dark)">\n')
a=rep(a,'<meta name="viewport" content="width=device-width,initial-scale=1">','<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">')
a=rep(a,'.lt{padding:30px 0 6px;','.lt{padding:calc(30px + env(safe-area-inset-top)) 0 6px;')
a=rep(a,'.sheet .in{background:var(--bg);width:100%;max-width:640px;max-height:92vh;','.sheet .in{background:var(--bg);width:100%;max-width:640px;max-height:calc(100vh - env(safe-area-inset-top) - 20px);')
# CORE: archivio locale + foto in IndexedDB
c=rep(c," const b=$('#banner');b.hidden=false;b.textContent='Dati salvati solo su questo dispositivo: apri la pagina da claude.ai con il tuo account per sincronizzarli.';\n","")
i=c.index('async function initStore(){');j=c.index('/* ---------- Calcoli dieta')
c=c[:i]+r'''const IDB={d:null,open(){return this.d||(this.d=new Promise((r,j)=>{const q=indexedDB.open('dieta',1);q.onupgradeneeded=()=>q.result.createObjectStore('photos');q.onsuccess=()=>r(q.result);q.onerror=()=>j(q.error)}))},
 async tx(mode,fn){const d=await this.open();return new Promise((r,j)=>{const t=d.transaction('photos',mode),st=t.objectStore('photos'),q=fn(st);t.oncomplete=()=>r(q&&q.result);t.onerror=()=>j(t.error)})},
 put(id,b){return this.tx('readwrite',s=>s.put(b,id))},get(id){return this.tx('readonly',s=>s.get(id))},del(id){return this.tx('readwrite',s=>s.delete(id))}};
const URLS=new Map();
function photoUrl(id){if(URLS.has(id))return URLS.get(id);URLS.set(id,'');IDB.get(id).then(b=>{if(b){URLS.set(id,URL.createObjectURL(b));render()}}).catch(()=>{});return''}
async function initStore(){
 useLocal();
 S.assets={upload:async blob=>{const id='p'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);await IDB.put(id,blob);return{id}}};
 try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist()}catch{}
 if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
 render();
}
const blobToDataURL=b=>new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(b)});
function dataURLToBlob(u){const[h,d]=u.split(',');const m=h.match(/:(.*?);/)[1],bin=atob(d),a=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)a[i]=bin.charCodeAt(i);return new Blob([a],{type:m})}
async function exportData(){
 const data={app:'dieta',v:1,at:new Date().toISOString(),profile:S.prof,c:{},photos:{}};
 for(const k in S.c)data.c[k]=[...S.c[k]];
 for(const[,p]of S.c.photos)for(const k of['front','side','back'])if(p[k]){const b=await IDB.get(p[k]).catch(()=>null);if(b)data.photos[p[k]]=await blobToDataURL(b)}
 const name='dieta-backup-'+today()+'.json',file=new File([JSON.stringify(data)],name,{type:'application/json'});
 try{if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:name});lsSet('lastBackup',today());render();return}}catch(e){if(e&&e.name==='AbortError')return}
 const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=name;document.body.append(a);a.click();a.remove();lsSet('lastBackup',today());render();
}
async function importData(file){
 const data=JSON.parse(await file.text());if(data.app!=='dieta')throw new Error('file');
 for(const[id,u]of Object.entries(data.photos||{}))await IDB.put(id,dataURLToBlob(u));
 S.prof=data.profile||null;lsSet('profile',S.prof);
 for(const k in S.c){S.c[k]=new Map(data.c?.[k]||[]);lsSet(k,[...S.c[k]])}
 render();
}
'''+c[j:]
# VISTE
v=rep(v,"img=id=>id?`<img src=\"/_blob/${encodeURIComponent(id)}\" alt=\"\">`:'';","img=id=>{const u=id&&photoUrl(id);return u?`<img src=\"${esc(u)}\" alt=\"\">`:''};")
v=rep(v,"const can=S.mode==='db'&&S.assets,","const can=!!S.assets,")
v=rep(v,"delp(b){del('photos',b.dataset.d)},","delp(b){const p=S.c.photos.get(b.dataset.d)||{};for(const k of['front','side','back'])if(p[k])IDB.del(p[k]).catch(()=>{});del('photos',b.dataset.d)},\n expdata(){exportData().catch(()=>toast('Esportazione non riuscita'))},")
backup=r'''
 <section class="sec">${sh('Backup')}<div class="group">
 <button class="r" data-act="expdata"><span class="m">Esporta backup<small>${lsGet('lastBackup')?'Ultimo: '+esc(fmtD(lsGet('lastBackup'),{day:'numeric',month:'long',year:'numeric'})):'Mai fatto'}</small></span>${CHEV}</button>
 <label class="r" style="cursor:pointer"><span class="m" style="color:var(--ph)">Importa backup<small>Sostituisce i dati di questo telefono</small></span><input type="file" id="impdata" accept="application/json,.json" style="position:absolute;inset:0;opacity:0;min-height:0;width:100%"></label></div>
 <p class="foot">I dati sono salvati solo su questo telefono. Esporta un backup ogni tanto (per esempio su File o iCloud Drive) e reimportalo se cambi telefono.</p></section>
'''
v=rep(v," <section class=\"sec\">${sh('Diete del dietista')}",backup+" <section class=\"sec\">${sh('Diete del dietista')}")
v=rep(v," if(t.id==='pdate'){V.pdate=t.value;render();return}"," if(t.id==='pdate'){V.pdate=t.value;render();return}\n if(t.id==='impdata'&&t.files?.[0]){try{await importData(t.files[0]);toast('Backup importato')}catch{toast('File di backup non valido')}t.value='';return}")
out=a+c+v
open(os.path.join(O,'index.html'),'w').write(out)
print('ok',len(out))
