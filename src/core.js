/* ---------- Alimenti: valori per 100 g (crudi, fonti CREA / etichette medie) ---------- */
const FOODS={
whey:['Whey protein',380,78,6,6],yog:['Yogurt greco bianco magro',57,10,4,0.2],
milkyog:['Milkpro Yogurt Greco ciocc. e nocciole',110,9,9,4],dess:['Dessert proteico',75,10,6.5,1.3],
skyr:['Skyr bianco s/latt.',63,11,4,0.2],hipro:['Yogurt proteico (HiPro)',55,10,4.5,0.2],
lidl:['Bevanda proteica LIDL',65,7.6,6,0.9],milkpro:['Latte proteico s/latt. (MilkPro)',52,6,4.8,0.9],
latte:['Latte parz. scremato s/latt.',46,3.3,5,1.5],phil:['Philadelphia Protein',92,15,4,1.8],
aff:['Affettato magro pollo/tacchino',100,20,1,1.5],bres:['Bresaola',151,32,0.5,2.6],
uova:['Uova intere',128,12.4,0.5,8.7],albume:['Albume d’uovo',43,10.7,0.7,0.1],
pollo:['Petto di pollo',100,23.3,0,0.8],tacch:['Petto/fesa di tacchino',107,24,0,1.2],
vitello:['Carne di vitello magra',110,21,0,2.7],cotto:['Prosciutto cotto light',110,20,1,3],
mozlight:['Mozzarella light',160,20,1,8.5],quark:['Quark magro',67,12,4,0.2],
mozpro:['Mozzarella proteica',125,22,1,3.8],fiocchi:['Fiocchi di latte',100,12,3,4.3],
legsec:['Legumi secchi',300,22,50,2.5],legsca:['Legumi in scatola/freschi',100,7,14,1],
pastaleg:['Pasta di legumi',340,25,50,2.5],
fette:['Fette biscottate',410,11,75,6],fetteint:['Fette biscottate integrali',400,13,67,6],
avena:['Fiocchi d’avena',370,13,60,7],farav:['Farina d’avena',375,13,63,7],
cornf:['Cornflakes integrali',375,9,75,2.5],muesli:['Muesli/granola',400,10,65,9],
soff:['Riso/farro soffiato',380,7,84,1],paneint:['Pane integrale/di segale',230,8,46,1.5],
bauletto:['Pan bauletto integrale',270,9,45,5],biscint:['Biscotti integrali/d’avena',450,8,66,16],
oro:['Oro Saiwa Fibrattiva',430,8,69,13],riso:['Riso basmati/venere/integrale',350,7.5,78,0.6],
pasta:['Pasta di semola',355,12.5,72,1.5],farro:['Farro/orzo/couscous/quinoa',340,12,68,2.5],
pastafr:['Pasta fresca (es. orecchiette)',290,10,55,2.5],gnocchi:['Gnocchi di patate',160,4,34,0.3],
wasa:['Fette Wasa integrali',345,9,65,1.5],gallette:['Gallette di riso/mais/farro',385,8,81,2.8],
patate:['Patate',80,2,18,0.1],piadina:['Piadina Romagnola (con olio)',310,8,50,8.5],
marm:['Marmellata',230,0.5,57,0],olio:['Olio extravergine d’oliva',900,0,0,100],
avocado:['Avocado',160,2,2,15],grana:['Grana',392,33,0,28],olive:['Olive in salamoia',145,1,1,15],
pesto:['Pesto di basilico',450,5,4,45],ciocc:['Cioccolato fondente ≥70%',580,8,34,42],
mandorle:['Mandorle',600,22,5,52],anacardi:['Anacardi',580,18,27,46],arachidi:['Arachidi',590,26,8,50],
burroara:['Burro di arachidi/mandorle',600,25,12,50],nocciole:['Nocciole',650,14,6,63],
noci:['Noci',680,15,5,65],brasil:['Noci brasiliane',680,14,4,67],macad:['Noci di macadamia',740,8,5,76],
pecan:['Noci pecan',700,9,4,72],semi:['Semi (chia, lino, girasole, sesamo)',550,20,10,45],
cocco:['Cocco grattugiato',660,6,6,63],
fr1:['Frutta 1° tipo (mela, pera, arancia, kiwi…)',50,0.5,12,0.2],
fr2:['Frutta 2° tipo (banana, uva, cachi, fichi…)',75,1,18,0.2],
fr3:['Frutta 3° tipo (anguria, fragole, melone)',30,0.7,7,0.2],
spremuta:['Spremuta d’arancia',40,0.6,9,0.1],verd:['Insalata o verdure',22,1.5,3.5,0.3]};
const food=id=>{const a=FOODS[id],o=S.prof?.foodOv?.[id];return{n:a[0],k:a[1],p:a[2],c:a[3],f:a[4],...(o||{})}};

/* ---------- Piano base: Dieta 3 (2400 kcal) del dietista, con le sue alternative ---------- */
const PROT_SNACK=[[['yog',200]],[['yog',170],['marm',20]],[['dess',200]],[['skyr',170],['marm',20]],[['hipro',180]],[['lidl',165]],[['milkpro',250]],[['latte',200],['whey',20]],[['whey',30]]];
const PROT_MAIN=[[['pollo',100]],[['tacch',100]],[['vitello',100]],[['bres',70]],[['cotto',100]],[['aff',100]],[['uova',55],['albume',100]],[['albume',200]],[['mozlight',125]],[['quark',150]],[['mozpro',100]],[['phil',100]],[['fiocchi',200]],[['legsec',100]],[['legsca',200]],[['pastaleg',90]]];
const CARB_PRA=[[['riso',120]],[['pasta',120]],[['farro',120]],[['paneint',160]],[['pastafr',150]],[['bauletto',150]],[['gnocchi',260]],[['wasa',120]],[['gallette',115]],[['pasta',75],['paneint',60]],[['pasta',60],['patate',300]],[['paneint',80],['patate',300]],[['piadina',150]]];
const CARB_CEN=[[['pasta',100]],[['riso',100]],[['farro',100]],[['paneint',130]],[['patate',500]],[['pastafr',130]],[['bauletto',125]],[['gnocchi',220]],[['wasa',100]],[['gallette',90]],[['pasta',55],['paneint',60]],[['pasta',50],['patate',250]],[['paneint',65],['patate',250]],[['piadina',100]]];
const FAT_MAIN=[[['olio',20]],[['avocado',80]],[['olio',15],['grana',15]],[['olio',15],['olive',30]],[['pesto',40]]];
const FRUIT=[[['fr1',200]],[['fr2',150]],[['fr3',400]]];
const NUTS=[[['ciocc',15]],[['mandorle',15]],[['anacardi',15]],[['arachidi',15]],[['burroara',15]],[['nocciole',15]],[['noci',15]],[['brasil',15]],[['macad',12]],[['pecan',12]],[['semi',15]],[['cocco',15]]];
const front=(l,id)=>[...l.filter(o=>o[0][0]===id),...l.filter(o=>o[0][0]!==id)];
const MEALS=[
{id:'col',n:'Colazione',s:[
 {id:'p',n:'Proteine',g:'P',o:[[['whey',30]],[['yog',200]],[['yog',170],['marm',20]],[['milkyog',180]],[['dess',200]],[['skyr',170],['marm',20]],[['hipro',180]],[['lidl',165]],[['milkpro',250]],[['latte',200],['whey',20]],[['phil',150]],[['aff',100]],[['bres',80]],[['uova',110]],[['uova',55],['albume',100]],[['albume',200]]]},
 {id:'c',n:'Carboidrati',g:'C',o:[[['fette',50],['marm',20]],[['avena',60]],[['farav',60]],[['cornf',60]],[['muesli',60]],[['soff',60]],[['fetteint',60]],[['paneint',70],['marm',10]],[['bauletto',50],['marm',30]],[['bauletto',75]],[['paneint',85]],[['biscint',50]],[['oro',60]]]},
 {id:'fr',n:'Frutta',g:null,o:[...FRUIT,[['spremuta',200]]]}]},
{id:'spu',n:'Spuntino',s:[{id:'p',n:'Proteine',g:'P',o:PROT_SNACK},{id:'f',n:'Grassi',g:'F',o:NUTS}]},
{id:'pra',n:'Pranzo',s:[{id:'c',n:'Carboidrati',g:'C',o:CARB_PRA},{id:'p',n:'Proteine',g:'P',o:PROT_MAIN},{id:'f',n:'Condimento',g:'F',o:FAT_MAIN},{id:'v',n:'Verdure',g:null,o:[[['verd',200]]]},{id:'fr',n:'Frutta',g:null,o:FRUIT}]},
{id:'mer',n:'Merenda',s:[{id:'p',n:'Proteine',g:'P',o:front([...PROT_SNACK,[['mozpro',100]]],'dess')}]},
{id:'cen',n:'Cena',s:[{id:'c',n:'Carboidrati',g:'C',o:CARB_CEN},{id:'p',n:'Proteine',g:'P',o:front(PROT_MAIN,'mozpro')},{id:'f',n:'Condimento',g:'F',o:FAT_MAIN},{id:'v',n:'Verdure',g:null,o:[[['verd',200]]]},{id:'fr',n:'Frutta',g:null,o:FRUIT}]}];
const GKEY={P:'p',C:'c',F:'f'};
const PHASES={cut:'Cut',man:'Mantenimento',bulk:'Bulk'};
const DIETS=[['11 feb 2025',2300,'Dieta 1'],['27 apr 2025',2300,'Dieta 1.1'],['5 giu 2025',2200,'Dieta 2 · definizione'],['23 lug 2025',2400,'Dieta 3 · normocalorica'],['25 set 2025',2500,'Dieta 4 · massa'],['—',2800,'Dieta 5 · massa'],['—',2900,'Dieta 6 · massa']];
const MEAS=[['petto','Petto (capezzoli)'],['braccio','Braccio sx contratto'],['vita','Vita (punto più stretto)'],['addome','Addome (punto più largo)'],['fianchi','Fianchi e glutei'],['coscia','Coscia sx']];
const POSES=[['front','Frontale'],['side','Laterale'],['back','Schiena']];
const DEF_PROF={h:168,w:75,tdee:2400,pk:2,fk:0.8,cut:400,bulk:300,phase:'man'};

/* ---------- Utilità ---------- */
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const iso=d=>{const z=new Date(d.getTime()-d.getTimezoneOffset()*6e4);return z.toISOString().slice(0,10)};
const pd=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const today=()=>iso(new Date());
const addDays=(s,n)=>{const d=pd(s);d.setDate(d.getDate()+n);return iso(d)};
const daysBetween=(a,b)=>Math.round((pd(b)-pd(a))/864e5);
const fmtD=(s,o={day:'numeric',month:'short'})=>pd(s).toLocaleDateString('it-IT',o);
const n1=x=>(Math.round(x*10)/10).toLocaleString('it-IT');
const n0=x=>Math.round(x).toLocaleString('it-IT');
const num=v=>{const x=parseFloat(String(v).replace(',','.'));return isFinite(x)?x:NaN};
const rnd=g=>g<=0?0:g<10?Math.round(g):Math.round(g/5)*5;
const sgn=x=>(x>0?'+':x<0?'−':'')+n1(Math.abs(x));
const toast=m=>{const t=$('#toast');t.textContent=m;t.style.display='block';clearTimeout(toast.t);toast.t=setTimeout(()=>t.style.display='none',2600)};

/* ---------- Archivio dati (claude db, oppure solo questo dispositivo) ---------- */
const S={mode:'wait',db:null,ref:null,assets:null,sample:null,prof:null,profLoaded:false,
 c:{weights:new Map,measures:new Map,photos:new Map,foods:new Map,days:new Map},q:{}};
const LS='dieta-v1:';
function lsGet(k){try{return JSON.parse(localStorage.getItem(LS+k))}catch{return null}}
function lsSet(k,v){try{localStorage.setItem(LS+k,JSON.stringify(v))}catch{}}
function chain(key,fn){const p=(S.q[key]||Promise.resolve()).then(fn,fn);S.q[key]=p.catch(()=>{});return p}
async function put(coll,id,data){
 S.c[coll].set(id,data);render();
 if(S.mode==='db')return chain(coll+'/'+id,()=>S.ref.collection(coll).doc(id).set(data)).catch(e=>toast(e?.code==='quota_exceeded'?'Spazio esaurito: dato non salvato':'Salvataggio non riuscito, riprova'));
 lsSet(coll,[...S.c[coll]]);
}
async function del(coll,id){
 S.c[coll].delete(id);render();
 if(S.mode==='db')return chain(coll+'/'+id,()=>S.ref.collection(coll).doc(id).delete()).catch(()=>toast('Eliminazione non riuscita'));
 lsSet(coll,[...S.c[coll]]);
}
function prof(){return{...DEF_PROF,...(S.prof||{})}}
async function saveProf(patch){
 S.prof={...prof(),...patch};render();
 if(S.mode==='db')return chain('profile',()=>S.ref.set(S.prof)).catch(()=>toast('Salvataggio non riuscito'));
 lsSet('profile',S.prof);
}
function useLocal(){
 if(S.mode!=='wait')return;S.mode='local';
 S.prof=lsGet('profile');S.profLoaded=true;
 for(const k in S.c)S.c[k]=new Map(lsGet(k)||[]);
 const b=$('#banner');b.hidden=false;b.textContent='Dati salvati solo su questo dispositivo: apri la pagina da claude.ai con il tuo account per sincronizzarli.';
 render();
}
async function initStore(){
 const timer=setTimeout(useLocal,15000);
 try{
  const db=await window.claude?.use?.('db');const user=db?await window.claude.use('user'):null;const uid=user?await user.id():null;
  if(!db||!uid){clearTimeout(timer);useLocal();return}
  clearTimeout(timer);if(S.mode==='local'){$('#banner').hidden=true}
  S.mode='db';S.db=db;S.ref=db.doc('data/users/'+uid+'/profile');
  S.ref.onSnapshot(s=>{if(s.exists)S.prof={...s.data()};if(!s.metadata.fromCache||s.exists)S.profLoaded=true;render()},()=>{});
  for(const k in S.c){S.c[k]=new Map();S.ref.collection(k).onSnapshot(qs=>{for(const ch of qs.docChanges()){if(ch.type==='removed')S.c[k].delete(ch.doc.id);else S.c[k].set(ch.doc.id,{...ch.doc.data()})}render()},()=>{})}
  render();
  window.claude.use('assets').then(a=>{S.assets=a;render()});
  window.claude.use('sample').then(async s=>{try{if(s&&(await s.limits()).images){S.sample=s;render()}}catch{}});
 }catch{clearTimeout(timer);useLocal()}
}

/* ---------- Calcoli dieta ---------- */
function targets(p=prof(),phase=p.phase){
 const kcal=p.tdee+(phase==='cut'?-p.cut:phase==='bulk'?+p.bulk:0);
 const pr=p.pk*p.w,fa=p.fk*p.w,ca=Math.max(0,(kcal-4*pr-9*fa)/4);
 return{kcal,p:pr,f:fa,c:ca};
}
function vec(items){const v={k:0,p:0,c:0,f:0};for(const it of items){for(const m in v)v[m]+=it.per[m]*it.g/100}return v}
function addv(a,b,s=1){for(const m in a)a[m]+=b[m]*s;return a}
function optItems(opt,mult){return opt.map(([id,g])=>({id,n:FOODS[id][0],per:food(id),g:rnd(g*mult)}))}
function solve(T){
 const G={P:{k:0,p:0,c:0,f:0},C:{k:0,p:0,c:0,f:0},F:{k:0,p:0,c:0,f:0}},X={k:0,p:0,c:0,f:0};
 for(const M of MEALS)for(const sl of M.s){const v=vec(optItems(sl.o[0],1).map((x,i)=>({...x,g:sl.o[0][i][1]})));addv(sl.g?G[sl.g]:X,v)}
 const r=['p','f','c'],cols=['P','F','C'];
 const A=r.map(m=>cols.map(g=>G[g][m])),b=r.map(m=>T[m]-X[m]);
 const det=a=>a[0][0]*(a[1][1]*a[2][2]-a[1][2]*a[2][1])-a[0][1]*(a[1][0]*a[2][2]-a[1][2]*a[2][0])+a[0][2]*(a[1][0]*a[2][1]-a[1][1]*a[2][0]);
 const D=det(A),out={};
 cols.forEach((g,j)=>{const Aj=A.map((row,i)=>row.map((x,k)=>k===j?b[i]:x));out[g]=Math.min(3,Math.max(0.3,det(Aj)/D))});
 return out;
}
function planFor(phase){return solve(targets(prof(),phase))}
function emptyDay(){return{sel:{},adj:{},done:{},extra:[],lock:{}}}
function planOv(){const p=S.prof?.plan||{};return{sel:p.sel||{},adj:p.adj||{}}}
function getDay(d){const x=S.c.days.get(d);return{...emptyDay(),...(x?JSON.parse(JSON.stringify(x)):{})}}
function dayPhase(d,day){return day.phase||prof().phase}
function compute(day,mult){
 const out=[];
 MEALS.forEach((M,mi)=>{
  const slots=M.s.map(sl=>{
   const key=M.id+'.'+sl.id,PO=planOv(),a=day.adj[key]??PO.adj[key]??1,sel=key in day.sel?day.sel[key]:PO.sel[key],m=sl.g?mult[sl.g]:1;
   let items,base,custom=false;
   const pa=PO.adj[key]??1,dayAdj=key in day.adj,fromPlan=!(key in day.sel)&&(key in PO.sel||key in PO.adj);
   if(sel&&typeof sel==='object'){custom=true;items=[{n:sel.cf.n,per:sel.cf,g:rnd(sel.g*a)}];base=[{n:sel.cf.n,per:sel.cf,g:rnd(sel.g*pa)}]}
   else{const o=sl.o[sel|0]||sl.o[0];items=optItems(o,m*a);base=optItems(o,m*pa)}
   return{key,sl,items,base,a,pa,dayAdj,fromPlan,custom,idx:typeof sel==='number'?sel:0,v:vec(items)};
  });
  const extra=(day.extra||[]).filter(e=>e.meal===M.id).map(e=>({...e,v:vec([{per:e.cf,g:e.g}])}));
  const v={k:0,p:0,c:0,f:0};slots.forEach(s=>addv(v,s.v));extra.forEach(e=>addv(v,e.v));
  out.push({M,mi,slots,extra,v,done:!!day.done[M.id]});
 });
 const tot={k:0,p:0,c:0,f:0};out.forEach(m=>addv(tot,m.v));
 return{meals:out,tot};
}
const THR={c:6,f:3,p:12};
/* Ribilancia: compensa l'eccesso/difetto sui pasti successivi non ancora consumati */
function balance(day,mult,fromMi){
 const plan=compute(emptyDay(),mult).tot;
 const work=JSON.parse(JSON.stringify(day));
 const cur=compute(work,mult);
 const need={c:cur.tot.c-plan.c,f:cur.tot.f-plan.f,p:cur.tot.p-plan.p};
 const order=[];
 for(let i=MEALS.length-1;i>fromMi;i--)order.push(i);
 for(let i=fromMi-1;i>=0;i--)order.push(i);
 const locked=new Set([...Object.keys(day.sel),...Object.keys(day.lock||{})]);
 const changes=[];
 for(const m of ['c','f','p']){
  if(Math.abs(need[m])<=THR[m])continue;
  const G=m.toUpperCase();
  for(const mi of order){
   if(Math.abs(need[m])<=THR[m]/2)break;
   const cm=compute(work,mult).meals[mi];if(cm.done)continue;
   for(const s of cm.slots){
    if(s.sl.g!==G||locked.has(s.key)||Math.abs(need[m])<=THR[m]/2)continue;
    const a=s.a,full=s.v[m]/(a||1);if(full<=0)continue;
    let na;
    if(need[m]>0){const take=Math.min(need[m],s.v[m]);na=Math.max(0,a-take/full)}
    else{const room=Math.max(0,1.8-a)*full,give=Math.min(-need[m],room);na=a+give/full}
    if(Math.abs(na-a)<0.02)continue;
    const before=s.items,after=compute({...work,adj:{...work.adj,[s.key]:na}},mult).meals[mi].slots.find(x=>x.key===s.key);
    addv(need,{k:0,...(()=>{const d={};for(const k of ['p','c','f'])d[k]=after.v[k]-s.v[k];return d})()});
    work.adj[s.key]=Math.round(na*1000)/1000;
    changes.push({mi,key:s.key,meal:cm.M.n,before,after:after.items});
   }
  }
 }
 // unisci cambi sullo stesso slot
 const byKey=new Map();for(const ch of changes){const p=byKey.get(ch.key);byKey.set(ch.key,p?{...ch,before:p.before}:ch)}
 return{adj:work.adj,changes:[...byKey.values()],need,cur:cur.tot,plan};
}

