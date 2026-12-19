
/* ---------- Stato vista ---------- */
const V={date:today(),wRange:90,mMetric:'vita',cmpA:null,cmpB:null,cmpPose:'front',pending:null,scope:'day',cfMode:'100'};
function tab(){const h=location.hash.slice(1);return['oggi','peso','misure','foto','profilo'].includes(h)?h:'oggi'}
function setPhaseColor(ph){document.documentElement.style.setProperty('--ph',`var(--${ph==='cut'?'cut':ph==='bulk'?'bulk':'man'})`)}
const MLAB={p:'proteine',c:'carboidrati',f:'grassi'};
const MCOL={P:'var(--P)',C:'var(--C)',F:'var(--F)'};
const CHEV='<svg class="chev" viewBox="0 0 8 14"><path d="M1 1l6 6-6 6"/></svg>';
const CHK='<svg class="checkm" viewBox="0 0 18 18"><path d="M3 9.5l4 4 8-9"/></svg>';
const TICK='<svg viewBox="0 0 16 16"><path d="M3 8.5l3.5 3.5L13 4.5"/></svg>';
const ICO={peso:'<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><path d="M8.5 10.5a3.5 3.5 0 0 1 7 0M12 10.5l1.6-2"/>',mis:'<rect x="2.5" y="8" width="19" height="8" rx="2"/><path d="M6.5 8v3M10.5 8v4M14.5 8v3M18.5 8v4"/>',foto:'<path d="M3.5 8.5h3.2l1.8-3h7l1.8 3h3.2v11h-17z"/><circle cx="12" cy="13.5" r="3.5"/>'};
const ic=(k,bg)=>`<span class="ic" style="background:${bg}"><svg viewBox="0 0 24 24">${ICO[k]}</svg></span>`;

/* ---------- Render ---------- */
let rq=0;
function render(){if(rq)return;rq=requestAnimationFrame(()=>{rq=0;draw()})}
function draw(){
 const t=tab();
 document.querySelectorAll('nav.tabs a').forEach(a=>{if(a.dataset.tab===t)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 const ae=document.activeElement;if(ae&&ae.closest&&ae.closest('#view')&&ae.matches('input,select')&&ae.dataset.keep)return;
 $('#view').innerHTML={oggi:vOggi,peso:vPeso,misure:vMisure,foto:vFoto,profilo:vProfilo}[t]();
 if(t==='peso')drawWeightChart();
 if(t==='misure')drawMeasChart();
}
function lt(title,sub,nav){return`<div class="lt"><div class="t"><small>${esc(sub)}</small><h1>${esc(title)}</h1></div>${nav?`<div class="nav2"><button class="cb" data-act="dprev" aria-label="Giorno precedente"><svg viewBox="0 0 18 18"><path d="M11 3L5 9l6 6"/></svg></button><button class="cb" data-act="dnext" aria-label="Giorno successivo"><svg viewBox="0 0 18 18"><path d="M7 3l6 6-6 6"/></svg></button></div>`:''}</div>`}
const sh=(t,right='')=>`<div class="sh"><h2>${t}</h2>${right}</div>`;
function itemsTxt(items){return items.map(it=>`${esc(it.n)} <b>${n0(it.g)} g</b>`).join(' + ')}

/* ---------- Dieta ---------- */
function vOggi(){
 const day=getDay(V.date),ph=dayPhase(V.date,day);setPhaseColor(ph);
 const p=prof(),T=targets(p,ph),mult=planFor(ph),C=compute(day,mult),PL=compute(emptyDay(),mult).tot;
 const dev={c:C.tot.c-PL.c,f:C.tot.f-PL.f,p:C.tot.p-PL.p},off=['c','f','p'].filter(m=>Math.abs(dev[m])>THR[m]);
 const R=54,CI=2*Math.PI*R,pct=Math.min(1,C.tot.k/T.kcal),isToday=V.date===today();
 const changed=Object.keys(day.sel).length||Object.keys(day.adj).length||(day.extra||[]).length;
 const diff=T.kcal-C.tot.k;
 return`<div class="wrap">${lt(isToday?'Oggi':fmtD(V.date,{weekday:'long'}),fmtD(V.date,{weekday:isToday?'long':undefined,day:'numeric',month:'long'}),true)}
 <div class="seg" role="group" aria-label="Fase">${Object.entries(PHASES).map(([k,l])=>`<button data-act="phase" data-v="${k}" aria-pressed="${ph===k}">${l}</button>`).join('')}</div>
 <section class="sec" style="margin-top:22px">${sh('Riepilogo',`<button class="link" data-act="goals">Modifica</button>`)}
 <div class="card"><div class="sum">
  <div class="ring"><svg viewBox="0 0 124 124"><circle cx="62" cy="62" r="${R}" fill="none" stroke="var(--fill)" stroke-width="12"/><circle cx="62" cy="62" r="${R}" fill="none" stroke="var(--ph)" stroke-width="12" stroke-linecap="round" stroke-dasharray="${CI}" stroke-dashoffset="${CI*(1-pct)}"/></svg><div class="c"><b class="num">${n0(C.tot.k)}</b><span>kcal</span></div></div>
  <div class="goal"><b>Obiettivo ${esc(PHASES[ph].toLowerCase())}</b><span class="num">${n0(T.kcal)} <small>kcal</small></span><p>${Math.abs(diff)<25?'Il piano è in linea con l\'obiettivo.':diff>0?`Mancano ${n0(diff)} kcal all'obiettivo.`:`${n0(-diff)} kcal sopra l'obiettivo.`}</p></div>
 </div>
 <div class="macros">${[['p','Proteine','P'],['c','Carboidrati','C'],['f','Grassi','F']].map(([m,l,g])=>`<div><b><span class="dot" style="background:${MCOL[g]};width:8px;height:8px"></span>${l}</b><span class="num">${n0(C.tot[m])}<small> / ${n0(T[m])} g</small></span><div class="track"><i style="width:${Math.min(100,C.tot[m]/T[m]*100)}%;background:${MCOL[g]}"></i></div></div>`).join('')}</div></div>
 ${off.length?`<div class="alert" style="margin-top:12px"><h4><span class="dot"></span>Giornata fuori equilibrio</h4><p class="note">${off.map(m=>`${sgn(dev[m])} g di ${MLAB[m]}`).join(', ')} rispetto al piano, per via delle modifiche di oggi.</p><button class="btn tint full" data-act="rebal">Ribilancia i pasti rimanenti</button></div>`:''}
 </section>
 ${isToday?`<section class="sec">${sh('Da fare')}${checksGroup()}</section>`:''}
 ${C.meals.map(m=>`<section class="sec${m.done?' done':''}"><div class="meal-h"><div class="t"><h2>${esc(m.M.n)}</h2><span>${n0(m.v.k)} kcal · P ${n0(m.v.p)} · C ${n0(m.v.c)} · G ${n0(m.v.f)}</span></div><button class="tick" data-act="done" data-m="${m.M.id}" aria-pressed="${m.done}" aria-label="Segna ${esc(m.M.n)} come fatto"><i>${TICK}</i></button></div>
  <div class="group">${m.slots.map(s=>{const ch=s.dayAdj&&s.items.some((it,i)=>s.base[i]&&s.base[i].g!==it.g);
   const tag=s.custom&&!s.fromPlan?'sostituito':s.fromPlan?'piano fisso':s.idx?'alternativa':ch?(s.a<s.pa?'ridotto':'aumentato'):'';
   return`<button class="r food" data-act="swap" data-k="${s.key}"><span class="m">${s.items.map(it=>esc(it.n)).join(' + ')}<small>${esc(s.sl.n)} · ${n0(s.v.k)} kcal${tag?` · <i>${tag}</i>`:''}</small></span><span class="g">${ch?`<s>${s.base.map(b=>n0(b.g)).join(' + ')}</s>`:''}${s.items.map(it=>n0(it.g)).join(' + ')} g</span>${CHEV}</button>`}).join('')}
  ${m.extra.map(e=>`<div class="r food"><span class="m">${esc(e.cf.n)}<small>Fuori piano · ${n0(e.v.k)} kcal</small></span><span class="g">${n0(e.g)} g</span><button class="cb" style="background:none;color:var(--mute)" data-act="rmextra" data-id="${esc(e.id)}" aria-label="Rimuovi">✕</button></div>`).join('')}</div>
 </section>`).join('')}
 <section class="sec stack"><button class="btn tint full" data-act="extra">Aggiungi un alimento fuori piano</button>${changed?`<button class="btn sec full" data-act="resetday">Ripristina il piano di oggi</button>`:''}</section>
 <p class="foot" style="margin-top:14px">Tocca un alimento per cambiarlo o modificarne i grammi. Grammature a crudo e al netto degli scarti.</p>
 </div>`;
}
function lastOf(map){const k=[...map.keys()].sort();return k.length?k[k.length-1]:null}
function checksGroup(){
 const t=today(),w=S.c.weights.get(t),lm=lastOf(S.c.measures),lp=lastOf(S.c.photos);
 const md=lm?7-daysBetween(lm,t):0,pdue=lp?28-daysBetween(lp,t):0;
 const st=(d,ok)=>d<=0?'<span class="pill due">Da fare</span>':`<span class="pill ok">tra ${d} gg</span>`;
 return`<div class="group">
 <div class="r ind">${ic('peso','var(--P)')}<span class="m">Peso${w?`<small>Registrato stamattina</small>`:`<small>A digiuno, dopo il bagno</small>`}</span>${w?`<span class="tr"><b>${n1(w.kg)}</b> kg</span>`:`<input class="inl" style="width:64px" id="qw" data-keep="1" inputmode="decimal" placeholder="kg" aria-label="Peso di oggi"><button class="link" data-act="qw">Salva</button>`}</div>
 <a class="r ind" href="#misure">${ic('mis','var(--C)')}<span class="m">Misure<small>${lm?'Ultime il '+esc(fmtD(lm)):'Una volta a settimana'}</small></span>${st(md)}${CHEV}</a>
 <a class="r ind" href="#foto">${ic('foto','var(--F)')}<span class="m">Foto<small>${lp?'Ultime il '+esc(fmtD(lp)):'Ogni 4 settimane'}</small></span>${st(pdue)}${CHEV}</a>
 </div>`;
}

/* ---------- Peso ---------- */
function weights(){return[...S.c.weights.entries()].map(([d,v])=>({d,kg:v.kg})).filter(x=>isFinite(x.kg)).sort((a,b)=>a.d<b.d?-1:1)}
function avg7(list,d){const xs=list.filter(x=>x.d<=d&&daysBetween(x.d,d)<7);return xs.length?xs.reduce((s,x)=>s+x.kg,0)/xs.length:NaN}
function vPeso(){
 setPhaseColor(prof().phase);
 const L=weights(),last=L[L.length-1],t=today(),first=L[0];
 const a7=last?avg7(L,last.d):NaN,a7p=last?avg7(L,addDays(last.d,-7)):NaN,wk=isFinite(a7)&&isFinite(a7p)?a7-a7p:NaN;
 return`<div class="wrap">${lt('Peso','Ogni mattina, a digiuno')}
 <section class="sec" style="margin-top:20px"><div class="card"><div class="stats">
 <div><b>Ultimo</b><span class="num">${last?n1(last.kg):'—'}<small> kg</small></span></div>
 <div><b>Media 7 gg</b><span class="num">${isFinite(a7)?n1(a7):'—'}<small> kg</small></span></div>
 <div><b>Settimana</b><span class="num">${isFinite(wk)?sgn(wk):'—'}<small> kg</small></span></div></div></div>
 ${first&&last&&first!==last?`<p class="foot">Dal ${esc(fmtD(first.d,{day:'numeric',month:'long',year:'numeric'}))}: ${sgn(last.kg-first.kg)} kg in ${daysBetween(first.d,last.d)} giorni.</p>`:''}</section>
 <section class="sec">${sh('Nuova pesata')}<div class="group">
 <label class="r"><span class="m">Data</span><input class="inl" type="date" id="wd" data-keep="1" value="${t}" max="${t}"></label>
 <label class="r"><span class="m">Peso</span><input class="inl" id="wk" data-keep="1" inputmode="decimal" placeholder="75,0 kg" value="${S.c.weights.get(t)?n1(S.c.weights.get(t).kg):''}"></label></div>
 <button class="btn full" style="margin-top:12px" data-act="savew">Salva</button></section>
 <section class="sec">${sh('Andamento')}
 <div class="seg" style="margin:0 0 12px" role="group" aria-label="Periodo">${[[30,'30 G'],[90,'3 M'],[365,'1 A'],[0,'Tutto']].map(([v,l])=>`<button data-act="wr" data-v="${v}" aria-pressed="${V.wRange===v}">${l}</button>`).join('')}</div>
 <div class="card chart"><svg id="wsvg" role="img" aria-label="Andamento del peso"></svg><div class="tip" id="wtip"></div><div class="legend"><span><i class="d" style="background:var(--ph)"></i>Pesata</span><span><i></i>Media 7 giorni</span></div></div></section>
 <section class="sec">${sh('Registro',L.length?`<span>${L.length} pesate</span>`:'')}
 <div class="group">${L.length?L.slice().reverse().slice(0,45).map(x=>`<div class="r"><span class="m">${esc(fmtD(x.d,{weekday:'long',day:'numeric',month:'long'}))}<small>Media 7 gg ${n1(avg7(L,x.d))} kg</small></span><span class="tr"><b>${n1(x.kg)}</b> kg</span><button class="cb" style="background:none;color:var(--mute)" data-act="delw" data-d="${x.d}" aria-label="Elimina">✕</button></div>`).join(''):'<p class="empty">Nessuna pesata ancora.</p>'}</div></section>
 </div>`;
}
function niceStep(r){const p=10**Math.floor(Math.log10(r||1)),m=r/p;return(m<1.5?1:m<3?2:m<7?5:10)*p}
function lineChart(svg,tip,pts,opt){
 const drawIt=()=>{
  const W=svg.clientWidth||320,H=220,pl=40,pr=12,pt=14,pb=26;
  if(!pts.length){svg.innerHTML=`<text x="${W/2}" y="${H/2}" text-anchor="middle" fill="currentColor" opacity=".5" font-size="15">Nessun dato nel periodo</text>`;return}
  const xs=pts.map(p=>pd(p.d).getTime()),ys=pts.flatMap(p=>[p.y,p.a].filter(isFinite));
  let x0=Math.min(...xs),x1=Math.max(...xs);if(x1===x0){x0-=864e5*3;x1+=864e5*3}
  let y0=Math.min(...ys),y1=Math.max(...ys);const padY=Math.max(.5,(y1-y0)*.15);y0-=padY;y1+=padY;
  const X=v=>pl+(v-x0)/(x1-x0)*(W-pl-pr),Y=v=>pt+(1-(v-y0)/(y1-y0))*(H-pt-pb);
  const step=niceStep((y1-y0)/4);let g='';
  for(let v=Math.ceil(y0/step)*step;v<=y1;v+=step)g+=`<line x1="${pl}" x2="${W-pr}" y1="${Y(v)}" y2="${Y(v)}" stroke="currentColor" opacity=".08"/><text x="${pl-8}" y="${Y(v)+4}" text-anchor="end" font-size="12" fill="currentColor" opacity=".5">${n1(v)}</text>`;
  const nT=Math.min(4,Math.max(2,Math.floor(W/100)));
  for(let i=0;i<nT;i++){const v=x0+(x1-x0)*i/(nT-1);g+=`<text x="${X(v)}" y="${H-4}" text-anchor="${i===0?'start':i===nT-1?'end':'middle'}" font-size="12" fill="currentColor" opacity=".5">${new Date(v).toLocaleDateString('it-IT',{day:'numeric',month:'short'})}</text>`}
  const line=k=>{const q=pts.filter(p=>isFinite(p[k]));return q.length>1?`<path d="${q.map((p,i)=>(i?'L':'M')+X(pd(p.d).getTime()).toFixed(1)+' '+Y(p[k]).toFixed(1)).join('')}" fill="none" stroke="var(--ph)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`:''};
  const dots=pts.map(p=>`<circle cx="${X(pd(p.d).getTime())}" cy="${Y(p.y)}" r="${opt.avg?3.5:5}" fill="var(--ph)" opacity="${opt.avg?.3:1}" stroke="var(--card)" stroke-width="2"/>`).join('');
  svg.innerHTML=g+(opt.avg?line('a'):line('y'))+dots+`<line id="cx" y1="${pt}" y2="${H-pb}" stroke="currentColor" opacity="0" stroke-dasharray="3 3"/>`;
  svg.onpointermove=e=>{const r=svg.getBoundingClientRect(),mx=e.clientX-r.left;let best=null,bd=1e9;for(const p of pts){const d=Math.abs(X(pd(p.d).getTime())-mx);if(d<bd){bd=d;best=p}}
   if(!best)return;const cx=X(pd(best.d).getTime());const l=svg.querySelector('#cx');l.setAttribute('x1',cx);l.setAttribute('x2',cx);l.setAttribute('opacity',.3);
   tip.style.display='block';tip.style.left=Math.min(Math.max(cx,70),W-70)+'px';tip.style.top=(Y(best.y)+14)+'px';
   tip.textContent=`${fmtD(best.d)} · ${n1(best.y)} ${opt.unit}${opt.avg&&isFinite(best.a)?` (media ${n1(best.a)})`:''}`};
  svg.onpointerleave=()=>{tip.style.display='none';svg.querySelector('#cx')?.setAttribute('opacity',0)};
 };
 drawIt();
 if(svg._ro)svg._ro.disconnect();const ro=new ResizeObserver(drawIt);ro.observe(svg);svg._ro=ro;
}
function drawWeightChart(){
 const L=weights(),t=today(),from=V.wRange?addDays(t,-V.wRange):'0000';
 lineChart($('#wsvg'),$('#wtip'),L.filter(x=>x.d>=from).map(x=>({d:x.d,y:x.kg,a:avg7(L,x.d)})),{avg:true,unit:'kg'});
}

/* ---------- Misure ---------- */
function meas(){return[...S.c.measures.entries()].map(([d,v])=>({d,...v})).sort((a,b)=>a.d<b.d?-1:1)}
function vMisure(){
 setPhaseColor(prof().phase);
 const L=meas(),t=today(),last=L[L.length-1],first=L[0],due=last?7-daysBetween(last.d,t):0,cur=S.c.measures.get(t)||{};
 const lastVal=k=>{for(let i=L.length-1;i>=0;i--)if(L[i][k]!=null)return[L[i][k],L.slice(0,i).reverse().find(x=>x[k]!=null)?.[k]];return[null,null]};
 const short=l=>l.split(' (')[0];
 return`<div class="wrap">${lt('Misure',last?(due<=0?'Oggi tocca alle misure':`Prossime tra ${due} giorni`):'Una volta a settimana')}
 <section class="sec" style="margin-top:20px"><div class="mgrid">${MEAS.map(([k,l])=>{const[v,pv]=lastVal(k),d=v!=null&&pv!=null?v-pv:NaN;return`<button class="mc" data-act="mm" data-v="${k}" aria-pressed="${V.mMetric===k}"><b>${esc(short(l))}</b><span><span class="num">${v!=null?n1(v):'—'}${v!=null?'<small> cm</small>':''}</span>${isFinite(d)&&d!==0?`<span class="d ${d<0?'down':'up'}">${sgn(d)}</span>`:''}</span></button>`}).join('')}</div></section>
 <section class="sec">${sh(esc(short(MEAS.find(m=>m[0]===V.mMetric)[1])),'<span>andamento</span>')}<div class="card chart"><svg id="msvg" role="img" aria-label="Andamento circonferenza"></svg><div class="tip" id="mtip"></div></div></section>
 <section class="sec">${sh('Nuove misure')}<div class="group">
 <label class="r"><span class="m">Data</span><input class="inl" type="date" id="md" data-keep="1" value="${t}" max="${t}"></label>
 ${MEAS.map(([k,l])=>`<label class="r"><span class="m">${esc(l)}</span><input class="inl" style="width:90px" id="m_${k}" data-keep="1" inputmode="decimal" value="${cur[k]!=null?n1(cur[k]):''}" placeholder="${last&&last[k]!=null?n1(last[k]):'—'} cm"></label>`).join('')}</div>
 <p class="foot">Al mattino, metro aderente ma non stretto. Braccio e coscia sinistri, braccio in contrazione.</p>
 <button class="btn full" style="margin-top:14px" data-act="savem">Salva misure</button></section>
 ${L.length?`<section class="sec">${sh('Storico','<span>ultime 4</span>')}<div class="group scroll"><table><thead><tr><th>cm</th>${L.slice(-4).map(x=>`<th class="n">${esc(fmtD(x.d))}</th>`).join('')}${L.length>1?'<th class="n">Totale</th>':''}</tr></thead><tbody>
 ${MEAS.map(([k,l])=>{const v=L.slice(-4),d=first[k]!=null&&last[k]!=null?last[k]-first[k]:NaN;return`<tr><td>${esc(short(l))}</td>${v.map(x=>`<td class="n">${x[k]!=null?n1(x[k]):'—'}</td>`).join('')}${L.length>1?`<td class="n ${d<0?'down':d>0?'up':''}">${isFinite(d)?sgn(d):'—'}</td>`:''}</tr>`}).join('')}
 </tbody></table></div>
 <div class="group" style="margin-top:12px">${L.slice().reverse().slice(0,8).map(x=>`<div class="r"><span class="m">${esc(fmtD(x.d,{weekday:'long',day:'numeric',month:'long'}))}<small>${MEAS.filter(([k])=>x[k]!=null).length} misure</small></span><button class="link" style="color:var(--warn)" data-act="delm" data-d="${x.d}">Elimina</button></div>`).join('')}</div></section>`:''}
 </div>`;
}
function drawMeasChart(){const k=V.mMetric;lineChart($('#msvg'),$('#mtip'),meas().filter(x=>x[k]!=null).map(x=>({d:x.d,y:x[k]})),{avg:false,unit:'cm'})}

/* ---------- Foto ---------- */
function vFoto(){
 setPhaseColor(prof().phase);
 const t=today(),dates=[...S.c.photos.keys()].sort(),last=dates[dates.length-1],due=last?28-daysBetween(last,t):0;
 const cur=S.c.photos.get(V.pdate||t)||{},img=id=>id?`<img src="/_blob/${encodeURIComponent(id)}" alt="">`:'';
 if(!V.cmpA&&dates.length)V.cmpA=dates[0];if(!V.cmpB&&dates.length)V.cmpB=last;
 const can=S.mode==='db'&&S.assets,fd=d=>esc(fmtD(d,{day:'numeric',month:'short',year:'numeric'}));
 return`<div class="wrap">${lt('Foto',last?(due<=0?'Oggi tocca alle foto':`Prossime tra ${due} giorni`):'Ogni 4 settimane')}
 <section class="sec" style="margin-top:20px">${sh('Nuova sessione')}
 ${can?`<div class="group"><label class="r"><span class="m">Data</span><input class="inl" type="date" id="pdate" value="${V.pdate||t}" max="${t}"></label></div>
 <div class="photos" style="margin-top:12px">${POSES.map(([k,l])=>`<div><label class="ph">${img(cur[k])}<span>${cur[k]?'':'+ Aggiungi'}</span><input type="file" accept="image/*" data-pose="${k}" aria-label="Foto ${l}"></label><p class="cap">${l}</p></div>`).join('')}</div>
 <p class="foot">Stessa luce, stessa posizione, stessa ora. Tocca un riquadro per scattare o scegliere la foto.</p>`:`<div class="group"><p class="empty">${S.mode==='wait'?'Collegamento all\'archivio…':'Per salvare le foto apri la pagina da claude.ai con il tuo account.'}</p></div>`}</section>
 ${dates.length?`<section class="sec">${sh('Prima e dopo')}
 <div class="seg" style="margin:0 0 12px" role="group" aria-label="Posa">${POSES.map(([k,l])=>`<button data-act="pose" data-v="${k}" aria-pressed="${V.cmpPose===k}">${l}</button>`).join('')}</div>
 <div class="group"><label class="r"><span class="m">Prima</span><select class="inl" id="ca" style="width:auto">${dates.map(d=>`<option value="${d}" ${d===V.cmpA?'selected':''}>${fd(d)}</option>`).join('')}</select></label><label class="r"><span class="m">Dopo</span><select class="inl" id="cb" style="width:auto">${dates.map(d=>`<option value="${d}" ${d===V.cmpB?'selected':''}>${fd(d)}</option>`).join('')}</select></label></div>
 <div class="cmp" style="margin-top:12px">${[V.cmpA,V.cmpB].map(d=>{const p=S.c.photos.get(d)||{},id=p[V.cmpPose];return`<div><div class="ph${id?'':' nil'}">${img(id)}${id?'':'<span>Nessuna foto</span>'}</div><p class="cap">${fd(d)}${S.c.weights.get(d)?' · '+n1(S.c.weights.get(d).kg)+' kg':''}</p></div>`}).join('')}</div></section>
 <section class="sec">${sh('Archivio')}<div class="stack">${dates.slice().reverse().map(d=>{const p=S.c.photos.get(d);return`<div class="card" style="padding:16px"><div class="row" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><b style="font-weight:600">${esc(fmtD(d,{day:'numeric',month:'long',year:'numeric'}))}</b><button class="link" style="color:var(--warn);min-height:32px" data-act="delp" data-d="${d}">Elimina</button></div><div class="photos">${POSES.map(([k,l])=>`<div class="ph${p[k]?'':' nil'}">${img(p[k])}${p[k]?'':`<span>${l}</span>`}</div>`).join('')}</div></div>`}).join('')}</div></section>`:''}
 </div>`;
}
async function compress(file){
 const url=URL.createObjectURL(file);
 try{const im=await new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=j;i.src=url});
  const s=Math.min(1,1400/Math.max(im.naturalWidth,im.naturalHeight));const c=document.createElement('canvas');c.width=Math.round(im.naturalWidth*s);c.height=Math.round(im.naturalHeight*s);
  c.getContext('2d').drawImage(im,0,0,c.width,c.height);return await new Promise(r=>c.toBlob(r,'image/jpeg',.85))}finally{URL.revokeObjectURL(url)}
}

/* ---------- Impostazioni ---------- */
function slotName(key){const[mid,sid]=key.split('.'),M=MEALS.find(m=>m.id===mid);return M?M.n+' · '+M.s.find(s=>s.id===sid).n:key}
function vProfilo(){
 const p=prof();setPhaseColor(p.phase);
 const T=targets(p,'man'),PO=planOv(),keys=[...new Set([...Object.keys(PO.sel),...Object.keys(PO.adj)])];
 const L=weights(),a7=L.length?avg7(L,L[L.length-1].d):NaN,ov=Object.keys(p.foodOv||{}).length;
 return`<div class="wrap">${lt('Impostazioni',`${n0(p.h)} cm · ${n1(p.w)} kg · BMI ${n1(p.w/((p.h/100)**2))}`)}
 <section class="sec" style="margin-top:20px">${sh('Obiettivi',`<button class="link" data-act="goals">Modifica</button>`)}
 <div class="group">${Object.entries(PHASES).map(([k,l])=>{const t=targets(p,k);return`<button class="r" data-act="goals"><span class="dot" style="background:var(--${k})"></span><span class="m">${l}<small>P ${n0(t.p)} · C ${n0(t.c)} · G ${n0(t.f)} g</small></span><span class="tr"><b>${n0(t.kcal)}</b> kcal</span>${CHEV}</button>`}).join('')}</div>
 ${isFinite(a7)&&Math.abs(a7-p.w)>=0.3?`<button class="btn tint full" style="margin-top:12px" data-act="usew" data-v="${a7}">Usa la media 7 giorni come peso (${n1(a7)} kg)</button>`:''}</section>
 <section class="sec">${sh('Calcolo dei macro')}<div class="group">
 <div class="r"><span class="m">Proteine<small>${n1(p.pk)} g × ${n1(p.w)} kg</small></span><span class="tr"><b>${n0(T.p)} g</b> · ${n0(T.p*4)} kcal</span></div>
 <div class="r"><span class="m">Grassi<small>${n1(p.fk)} g × ${n1(p.w)} kg</small></span><span class="tr"><b>${n0(T.f)} g</b> · ${n0(T.f*9)} kcal</span></div>
 <div class="r"><span class="m">Carboidrati<small>(${n0(T.kcal)} − ${n0(T.p*4)} − ${n0(T.f*9)}) ÷ 4</small></span><span class="tr"><b>${n0(T.c)} g</b> · ${n0(T.c*4)} kcal</span></div></div>
 <p class="foot">Esempio in mantenimento. In Cut e Bulk proteine e grassi restano uguali, cambiano solo i carboidrati.</p></section>
 <section class="sec">${sh('Piano fisso',keys.length?`<button class="link" style="color:var(--warn)" data-act="resetplan">Azzera</button>`:'')}
 <div class="group">${keys.length?keys.map(k=>{const s=PO.sel[k],a=PO.adj[k];return`<div class="r"><span class="m">${esc(slotName(k))}<small>${s&&typeof s==='object'?esc(s.cf.n):typeof s==='number'?'Alternativa scelta':'Porzione modificata'}${a?` · ×${n1(a)}`:''}</small></span><button class="link" style="color:var(--warn)" data-act="rmplan" data-k="${k}">Togli</button></div>`}).join(''):'<p class="empty">Nessuna modifica fissa.</p>'}</div>
 <p class="foot">Quando cambi un alimento o i grammi scegliendo "Sempre", la modifica compare qui e vale per tutti i giorni.</p></section>
 <section class="sec">${sh('Alimenti')}<div class="group">
 <button class="r" data-act="foods"><span class="m">Valori nutrizionali<small>${Object.keys(FOODS).length} alimenti${ov?` · ${ov} modificati`:''}</small></span>${CHEV}</button>
 ${[...S.c.foods.entries()].map(([id,f])=>`<button class="r" data-act="myfood" data-id="${esc(id)}"><span class="m">${esc(f.n)}<small>Mio alimento · ${n0(f.k)} kcal per 100 g</small></span>${CHEV}</button>`).join('')}</div>
 <p class="foot">Gli alimenti che aggiungi nelle sostituzioni vengono salvati qui.</p></section>
 <section class="sec">${sh('Diete del dietista')}<div class="group">${DIETS.map(([d,k,n])=>`<div class="r"><span class="m">${esc(n)}<small>${esc(d)}</small></span><span class="tr"><b>${k}</b> kcal</span></div>`).join('')}</div>
 <p class="foot">La base dell'app è la Dieta 3 (2400 kcal). ${S.mode==='db'?'I tuoi dati sono nel tuo spazio privato e li vedi solo tu, da qualsiasi dispositivo.':S.mode==='local'?'Dati salvati solo su questo dispositivo.':''}</p></section>
 </div>`;
}

/* ---------- Sheet ---------- */
function openSheet(html){const s=$('#sheet'),inn=$('#sheetIn'),sc=s.hidden?0:inn.scrollTop;inn.innerHTML='<div class="grab"></div>'+html;inn.scrollTop=sc;s.hidden=false;document.body.style.overflow='hidden'}
function closeSheet(){$('#sheet').hidden=true;document.body.style.overflow='';V.pending=null}
const shHd=t=>`<div class="shd"><span></span><h3>${t}</h3><button data-act="close">Fine</button></div>`;
const row=(label,inner)=>`<label class="r"><span class="m">${label}</span>${inner}</label>`;
function goalsSheet(){
 const p=prof();
 openSheet(shHd('Obiettivi')+`<div id="goals">
 <div class="sh"><h2 style="font-size:17px">Calorie</h2></div><div class="group">
 ${row('Mantenimento',`<input class="inl" id="g_tdee" inputmode="numeric" value="${Math.round(p.tdee)}">`)}
 ${row('Cut',`<input class="inl" id="g_cutk" inputmode="numeric" value="${Math.round(p.tdee-p.cut)}">`)}
 ${row('Bulk',`<input class="inl" id="g_bulkk" inputmode="numeric" value="${Math.round(p.tdee+p.bulk)}">`)}</div>
 <div class="sh" style="margin-top:26px"><h2 style="font-size:17px">Macro</h2></div><div class="group">
 ${row('Proteine (g per kg)',`<input class="inl" style="width:80px" id="g_pk" inputmode="decimal" value="${n1(p.pk)}">`)}
 ${row('Grassi (g per kg)',`<input class="inl" style="width:80px" id="g_fk" inputmode="decimal" value="${n1(p.fk)}">`)}
 ${row('Peso di riferimento (kg)',`<input class="inl" style="width:80px" id="g_w" inputmode="decimal" value="${n1(p.w)}">`)}
 ${row('Altezza (cm)',`<input class="inl" style="width:80px" id="g_h" inputmode="numeric" value="${n0(p.h)}">`)}</div>
 <p class="foot">I carboidrati sono calcolati da soli: quello che resta dopo proteine e grassi.</p>
 <div class="sh" style="margin-top:26px"><h2 style="font-size:17px">Anteprima</h2></div><div class="pv" id="g_pv"></div></div>
 <button class="btn full" style="margin-top:22px" data-act="savegoals">Salva</button>`);
 goalsPreview();
}
function readGoals(){const g=id=>num($('#g_'+id).value);const tdee=g('tdee'),o={tdee,w:g('w'),pk:g('pk'),fk:g('fk'),h:g('h'),cut:tdee-g('cutk'),bulk:g('bulkk')-tdee};for(const k in o)if(!isFinite(o[k]))delete o[k];return o}
function goalsPreview(){const el=$('#g_pv');if(!el)return;const p={...prof(),...readGoals()};el.innerHTML=Object.entries(PHASES).map(([k,l])=>{const t=targets(p,k);return`<div><b>${l}</b><span class="num">${n0(t.kcal)}</span><small>P ${n0(t.p)} · C ${n0(t.c)}<br>G ${n0(t.f)} g</small></div>`}).join('')}
function slotCtx(key){
 const day=getDay(V.date),ph=dayPhase(V.date,day),mult=planFor(ph),C=compute(day,mult);
 const [mid]=key.split('.'),mi=MEALS.findIndex(m=>m.id===mid),s=C.meals[mi].slots.find(x=>x.key===key);
 return{day,ph,mult,C,mi,s,sl:s.sl,M:MEALS[mi]};
}
function primary(sl){return sl.g?GKEY[sl.g]:'c'}
function slotTarget(x){return vec(optItems(x.sl.o[0],x.sl.g?x.mult[x.sl.g]:1))}
function eqGrams(per,x){const tv=slotTarget(x),m=primary(x.sl);return per[m]>0?rnd(tv[m]/per[m]*100):NaN}
function scopeSeg(){return`<div class="seg" style="margin:0 0 6px" role="group" aria-label="Vale per"><button data-act="scope" data-v="day" aria-pressed="${V.scope==='day'}">Solo oggi</button><button data-act="scope" data-v="plan" aria-pressed="${V.scope==='plan'}">Tutti i giorni</button></div>`}
function swapSheet(key){
 const x=slotCtx(key),m=x.sl.g?x.mult[x.sl.g]:1,pm=primary(x.sl),PO=planOv();
 const opts=x.sl.o.map((o,i)=>{const it=optItems(o,m),v=vec(it),cur=!x.s.custom&&x.s.idx===i;return`<button class="r opt" data-act="pick" data-k="${key}" data-i="${i}" aria-current="${cur}"><span class="m">${itemsTxt(it)}<small>${n0(v.k)} kcal · P ${n0(v.p)} · C ${n0(v.c)} · G ${n0(v.f)}</small></span>${cur?CHK:''}</button>`}).join('');
 const mine=[...S.c.foods.entries()].map(([id,f])=>{const g=eqGrams(f,x),v=isFinite(g)?vec([{per:f,g}]):null;return`<button class="r opt" data-act="pickfood" data-k="${key}" data-id="${esc(id)}"><span class="m">${esc(f.n)} ${isFinite(g)?`<b>${n0(g)} g</b>`:''}<small>${v?`${n0(v.k)} kcal · P ${n0(v.p)} · C ${n0(v.c)} · G ${n0(v.f)}`:'Porzione intera'}</small></span></button>`}).join('');
 const it0=x.s.items[0];
 openSheet(shHd(`${esc(x.M.n)}`)+`${scopeSeg()}
 <p class="foot" id="scnote" style="margin:0 4px 0">${V.scope==='plan'?'Le modifiche entrano nel piano fisso e valgono per tutti i giorni.':'Le modifiche valgono solo per questa giornata.'}</p>
 <section class="sec" style="margin-top:20px">${sh(esc(x.sl.n))}<div class="card"><div class="stepper"><button data-act="step" data-k="${key}" data-d="-1" aria-label="Meno">−</button><div><span class="num">${n0(it0.g)} g</span><small>${esc(it0.n)}</small></div><button data-act="step" data-k="${key}" data-d="1" aria-label="Più">+</button></div>
 <p class="note" style="text-align:center;margin-top:14px">${n0(x.s.v.k)} kcal · P ${n0(x.s.v.p)} · C ${n0(x.s.v.c)} · G ${n0(x.s.v.f)}${x.s.items.length>1?`<br>insieme a ${itemsTxt(x.s.items.slice(1))}`:''}</p></div></section>
 <section class="sec"><button class="btn full" data-act="custom" data-k="${key}">Usa un alimento non in lista</button></section>
 ${mine?`<section class="sec">${sh('I miei alimenti')}<div class="group">${mine}</div></section>`:''}
 <section class="sec">${sh('Alternative')}<div class="group">${opts}</div><p class="foot">Le alternative del dietista, già riportate alla fase attuale. Equivalenza calcolata sui ${MLAB[pm]}.</p></section>
 ${key in x.day.sel||key in x.day.adj||key in PO.sel||key in PO.adj?`<section class="sec"><div class="group">${key in x.day.sel||key in x.day.adj?`<button class="r" style="color:var(--ph);justify-content:center" data-act="unswap" data-k="${key}">Ripristina per oggi</button>`:''}${key in PO.sel||key in PO.adj?`<button class="r" style="color:var(--warn);justify-content:center" data-act="rmplan" data-k="${key}">Togli dal piano fisso</button>`:''}</div></section>`:''}`);
}
function customSheet(key){
 const x=key?slotCtx(key):null;
 openSheet(shHd(x?'Nuovo alimento':'Fuori piano')+`
 ${x?`${scopeSeg()}<p class="foot" style="margin:0 4px">Sostituisce ${esc(x.sl.n.toLowerCase())} a ${esc(x.M.n.toLowerCase())}.</p>`:'<p class="foot" style="margin:0 4px">Aggiungi qualcosa che hai mangiato oltre al piano: il resto della giornata viene ricalcolato.</p>'}
 ${S.sample?`<section class="sec" style="margin-top:20px"><label class="btn sec full" style="position:relative">Leggi i valori dall'etichetta<input type="file" accept="image/*" id="lbl" style="position:absolute;inset:0;opacity:0;min-height:0;width:100%"></label><p class="foot" id="lblst"></p></section>`:''}
 <section class="sec" style="margin-top:20px"><div class="group">${row('Nome',`<input class="inl" style="width:60%" id="cf_n" placeholder="Barretta proteica">`)}</div>
 <div class="seg" style="margin-top:18px" role="group" aria-label="Valori riferiti a"><button data-act="cfmode" data-v="100" aria-pressed="true">Valori per 100 g</button><button data-act="cfmode" data-v="por" aria-pressed="false">Per porzione</button></div>
 <div class="group" style="margin-top:12px">
 ${row('Calorie',`<input class="inl" style="width:90px" id="cf_k" inputmode="decimal" placeholder="kcal">`)}
 ${row('Proteine',`<input class="inl" style="width:90px" id="cf_p" inputmode="decimal" placeholder="g">`)}
 ${row('Carboidrati',`<input class="inl" style="width:90px" id="cf_c" inputmode="decimal" placeholder="g">`)}
 ${row('Grassi',`<input class="inl" style="width:90px" id="cf_f" inputmode="decimal" placeholder="g">`)}
 ${row('Peso porzione',`<input class="inl" style="width:90px" id="cf_por" inputmode="decimal" placeholder="g">`)}
 ${x?'':row('Pasto',`<select class="inl" style="width:auto" id="cf_meal">${MEALS.map(M=>`<option value="${M.id}">${M.n}</option>`).join('')}</select>`)}</div>
 <div class="group" style="margin-top:12px">${row('Salva tra i miei alimenti','<input type="checkbox" class="sw" id="cf_save" checked>')}</div></section>
 <div id="cf_out"></div>
 <button class="btn full" style="margin-top:22px" data-act="cfcalc" data-k="${key||''}">Calcola</button>`);
 V.cfMode='100';
}
function readCF(){
 const n=$('#cf_n').value.trim()||'Alimento',vals={k:num($('#cf_k').value),p:num($('#cf_p').value),c:num($('#cf_c').value),f:num($('#cf_f').value)},por=num($('#cf_por').value);
 for(const k of ['p','c','f'])if(!isFinite(vals[k]))vals[k]=0;
 if(!isFinite(vals.k))vals.k=vals.p*4+vals.c*4+vals.f*9;
 if(V.cfMode==='por'){if(!(por>0))return{err:'Con i valori per porzione serve il peso della porzione.'};for(const k in vals)vals[k]=vals[k]/por*100}
 return{cf:{n,...vals,por:por>0?por:null}};
}
function deltaTxt(d){return['p','c','f'].filter(m=>Math.abs(d[m])>=1).map(m=>`${sgn(d[m])} g di ${MLAB[m]}`).join(', ')||'macro quasi identici'}
function cfCalc(key){
 const r=readCF(),out=$('#cf_out');
 if(r.err){out.innerHTML=`<section class="sec"><div class="alert"><h4><span class="dot"></span>Manca un dato</h4><p class="note">${esc(r.err)}</p></div></section>`;return}
 const cf=r.cf;
 if($('#cf_save').checked){put('foods','f'+Date.now().toString(36),cf);$('#cf_save').checked=false}
 if(!key){const g=cf.por||100;V.pending={type:'extra',cf,meal:$('#cf_meal').value};
  out.innerHTML=`<section class="sec"><div class="group">${row('Quanti grammi hai mangiato?',`<input class="inl" style="width:80px" id="cf_g" inputmode="decimal" value="${n0(g)}">`)}</div><button class="btn full" style="margin-top:12px" data-act="cfapply" data-mode="extra">Aggiungi e ricalcola</button></section>`;out.scrollIntoView({behavior:'smooth',block:'start'});return}
 const x=slotCtx(key),g=eqGrams(cf,x),orig=x.s.v;
 const choices=[];if(isFinite(g))choices.push([g,'Quantità equivalente']);if(cf.por)choices.push([cf.por,'Porzione intera']);
 if(!choices.length){out.innerHTML=`<section class="sec"><div class="alert"><h4><span class="dot"></span>Non equivalente</h4><p class="note">Questo alimento non contiene ${MLAB[primary(x.sl)]}: indica il peso della porzione per usarlo comunque.</p></div></section>`;return}
 V.pending={type:'swap',key,cf};
 out.innerHTML=`<section class="sec">${sh('Quanto mangiarne')}<div class="stack">`+choices.map(([gr,l])=>{const v=vec([{per:cf,g:gr}]),d={p:v.p-orig.p,c:v.c-orig.c,f:v.f-orig.f},big=Math.abs(d.c)>THR.c||Math.abs(d.f)>THR.f||Math.abs(d.p)>THR.p;
  return`<div class="alert ${big?'':'ok'}"><h4><span class="dot"></span>${l}: ${n0(gr)} g</h4><p class="note">${n0(v.k)} kcal. Rispetto al piano: ${deltaTxt(d)}.${big?' Il resto della giornata verrà corretto.':''}</p><button class="btn ${big?'':'tint'} full" data-act="cfapply" data-mode="swap" data-g="${gr}">Mangio ${n0(gr)} g</button></div>`}).join('')+'</div></section>';
 out.scrollIntoView({behavior:'smooth',block:'start'});
}
function foodsSheet(){
 const ov=prof().foodOv||{};
 openSheet(shHd('Valori nutrizionali')+`<input class="search" id="fsearch" type="search" placeholder="Cerca" aria-label="Cerca alimento">
 <div class="group" id="flist">${Object.keys(FOODS).map(id=>{const f=food(id);return`<button class="r opt" data-act="editfood" data-id="${id}" data-n="${esc(f.n.toLowerCase())}"><span class="m">${esc(f.n)}<small>${n0(f.k)} kcal · P ${n1(f.p)} · C ${n1(f.c)} · G ${n1(f.f)}${ov[id]?' · <span style="color:var(--ph)">modificato</span>':''}</small></span>${CHEV}</button>`}).join('')}</div>
 <p class="foot">Valori per 100 g a crudo. Tocca un alimento per correggerlo con i dati della tua etichetta.</p>`);
}
function foodEditSheet(id,mine){
 const f=mine?S.c.foods.get(id):food(id);if(!f)return;
 const isOv=!mine&&(prof().foodOv||{})[id];
 openSheet(`<div class="shd"><button data-act="${mine?'close':'foods'}" style="justify-self:start;font-weight:400">${mine?'Annulla':'Indietro'}</button><h3>${mine?'Mio alimento':'Modifica'}</h3><button data-act="savefood" data-id="${esc(id)}" data-mine="${mine?1:''}">Salva</button></div>
 ${mine?`<div class="group">${row('Nome',`<input class="inl" style="width:60%" id="fe_n" value="${esc(f.n)}">`)}</div>`:`<p style="font-size:22px;font-weight:700;margin:4px 4px 0">${esc(f.n)}</p>`}
 <section class="sec" style="margin-top:20px">${sh('Per 100 g','')}<div class="group">
 ${row('Calorie',`<input class="inl" style="width:90px" id="fe_k" inputmode="decimal" value="${n1(f.k)}">`)}
 ${row('Proteine',`<input class="inl" style="width:90px" id="fe_p" inputmode="decimal" value="${n1(f.p)}">`)}
 ${row('Carboidrati',`<input class="inl" style="width:90px" id="fe_c" inputmode="decimal" value="${n1(f.c)}">`)}
 ${row('Grassi',`<input class="inl" style="width:90px" id="fe_f" inputmode="decimal" value="${n1(f.f)}">`)}
 ${mine?row('Porzione (g)',`<input class="inl" style="width:90px" id="fe_por" inputmode="decimal" value="${f.por?n0(f.por):''}">`):''}</div></section>
 ${mine?`<section class="sec"><div class="group"><button class="r" style="color:var(--warn);justify-content:center" data-act="delfood" data-id="${esc(id)}">Elimina alimento</button></div></section>`:isOv?`<section class="sec"><div class="group"><button class="r" style="color:var(--ph);justify-content:center" data-act="resetfood" data-id="${id}">Ripristina valori originali</button></div></section>`:''}`);
}
function saveDay(day){put('days',V.date,JSON.parse(JSON.stringify(day)))}
function setPlan(fn){const p=prof(),pl={sel:{...(p.plan?.sel||{})},adj:{...(p.plan?.adj||{})}};fn(pl);saveProf({plan:pl})}
function clearDayKey(day,key){delete day.sel[key];delete day.adj[key];if(day.lock)delete day.lock[key]}
function afterChange(day,mi,label){
 const mult=planFor(dayPhase(V.date,day)),b=balance(day,mult,mi);
 if(!b.changes.length){
  const left=Object.keys(b.need).filter(m=>Math.abs(b.need[m])>THR[m]);
  openSheet(shHd('Fatto')+`<div class="alert ${left.length?'':'ok'}"><h4><span class="dot"></span>${esc(label)}</h4><p class="note">${left.length?`Non c'è più margine nei pasti rimanenti: la giornata chiude a ${left.map(m=>`${sgn(b.need[m])} g di ${MLAB[m]}`).join(', ')}.`:'La giornata resta in equilibrio, non serve correggere altro.'}</p></div><button class="btn full" style="margin-top:20px" data-act="close">OK</button>`);
  return;
 }
 V.pending={type:'adj',adj:b.adj};
 const d={c:b.cur.c-b.plan.c,f:b.cur.f-b.plan.f,p:b.cur.p-b.plan.p};
 openSheet(shHd('Puoi mangiarlo')+`<div class="alert"><h4><span class="dot"></span>${esc(label)}</h4><p class="note">La giornata adesso ha ${deltaTxt(d)} rispetto al piano. Per rientrare:</p>
 <ul>${b.changes.map(c=>`<li><b>${esc(c.meal)}</b>: ${c.after.map((it,i)=>`${esc(it.n.toLowerCase())} da ${n0(c.before[i]?.g??0)} a <b>${n0(it.g)} g</b>`).join(', ')}</li>`).join('')}</ul></div>
 <div class="stack" style="margin-top:20px"><button class="btn full" data-act="applyadj">Applica la correzione</button><button class="btn sec full" data-act="close">Non correggere</button></div>`);
}
/* ---------- Azioni ---------- */
const A={
 dprev(){V.date=addDays(V.date,-1);render()},
 dnext(){V.date=addDays(V.date,1);render()},
 phase(b){const v=b.dataset.v;if(V.date===today()||!S.c.days.get(V.date)){saveProf({phase:v});const day=getDay(V.date);if(day.phase){delete day.phase;saveDay(day)}}else{const day=getDay(V.date);day.phase=v;saveDay(day)}},
 done(b){const day=getDay(V.date);day.done[b.dataset.m]=!day.done[b.dataset.m];saveDay(day)},
 goals(){goalsSheet()},
 savegoals(){const o=readGoals();if(!(o.tdee>800)){toast('Calorie non valide');return}saveProf(o);closeSheet();toast('Obiettivi salvati')},
 swap(b){swapSheet(b.dataset.k)},
 close(){closeSheet()},
 scope(b){V.scope=b.dataset.v;b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));const n=$('#scnote');if(n)n.textContent=V.scope==='plan'?'Le modifiche entrano nel piano fisso e valgono per tutti i giorni.':'Le modifiche valgono solo per questa giornata.'},
 step(b){const key=b.dataset.k,x=slotCtx(key),it0=x.s.items[0];
  const unit=x.s.custom?(x.day.sel[key]||planOv().sel[key]).g:(x.sl.o[x.s.idx]||x.sl.o[0])[0][1]*(x.sl.g?x.mult[x.sl.g]:1);
  const st=it0.g<10?1:5,ng=Math.max(0,it0.g+st*(+b.dataset.d)),na=Math.round(ng/unit*1000)/1000;
  if(V.scope==='plan'){setPlan(pl=>{pl.adj[key]=na});const day=getDay(V.date);if(key in day.adj){delete day.adj[key];if(day.lock)delete day.lock[key];saveDay(day)}}
  else{const day=getDay(V.date);day.adj[key]=na;day.lock={...(day.lock||{}),[key]:true};saveDay(day)}
  swapSheet(key)},
 pick(b){const key=b.dataset.k,i=+b.dataset.i,x=slotCtx(key),day=getDay(V.date);
  const it=optItems(x.sl.o[i],x.sl.g?x.mult[x.sl.g]:1),label=it.map(z=>z.n+' '+n0(z.g)+' g').join(' + ');
  if(V.scope==='plan'){setPlan(pl=>{if(i)pl.sel[key]=i;else delete pl.sel[key];delete pl.adj[key]});clearDayKey(day,key);saveDay(day);closeSheet();toast('Piano fisso aggiornato');return}
  clearDayKey(day,key);day.sel[key]=i;saveDay(day);afterChange(day,x.mi,label)},
 pickfood(b){const key=b.dataset.k,f=S.c.foods.get(b.dataset.id);if(!f)return;const x=slotCtx(key),g=eqGrams(f,x),gr=isFinite(g)?g:f.por;
  if(!gr){toast('Serve il peso della porzione');return}
  const sel={cf:{n:f.n,k:f.k,p:f.p,c:f.c,f:f.f},g:gr},day=getDay(V.date);clearDayKey(day,key);
  if(V.scope==='plan'){setPlan(pl=>{pl.sel[key]=sel;delete pl.adj[key]});saveDay(day);closeSheet();toast('Piano fisso aggiornato');return}
  day.sel[key]=sel;saveDay(day);afterChange(day,x.mi,`${f.n} ${n0(gr)} g`)},
 unswap(b){const day=getDay(V.date);clearDayKey(day,b.dataset.k);saveDay(day);closeSheet()},
 rmplan(b){const k=b.dataset.k;setPlan(pl=>{delete pl.sel[k];delete pl.adj[k]});if(!$('#sheet').hidden)closeSheet();toast('Tolto dal piano fisso')},
 resetplan(){saveProf({plan:{sel:{},adj:{}}});toast('Piano fisso azzerato')},
 custom(b){customSheet(b.dataset.k)},
 extra(){customSheet(null)},
 cfmode(b){V.cfMode=b.dataset.v;b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b))},
 cfcalc(b){cfCalc(b.dataset.k)},
 cfapply(b){const P=V.pending;if(!P)return;const day=getDay(V.date);
  if(b.dataset.mode==='extra'){const g=num($('#cf_g').value);if(!(g>0)){toast('Inserisci i grammi');return}
   day.extra=[...(day.extra||[]),{id:'e'+Date.now().toString(36),meal:P.meal,cf:P.cf,g}];saveDay(day);
   afterChange(day,MEALS.findIndex(m=>m.id===P.meal),`${P.cf.n} ${n0(g)} g`);return}
  const g=+b.dataset.g,sel={cf:P.cf,g};clearDayKey(day,P.key);
  if(V.scope==='plan'){setPlan(pl=>{pl.sel[P.key]=sel;delete pl.adj[P.key]});saveDay(day);closeSheet();toast('Piano fisso aggiornato');return}
  day.sel[P.key]=sel;saveDay(day);afterChange(day,slotCtx(P.key).mi,`${P.cf.n} ${n0(g)} g`)},
 applyadj(){const P=V.pending;if(!P)return;const day=getDay(V.date);day.adj=P.adj;saveDay(day);closeSheet();toast('Correzione applicata')},
 rebal(){const day=getDay(V.date),C=compute(day,planFor(dayPhase(V.date,day))),first=C.meals.findIndex(m=>!m.done);afterChange(day,first<0?MEALS.length-1:first-1,'Ribilancia la giornata')},
 rmextra(b){const day=getDay(V.date);day.extra=(day.extra||[]).filter(e=>e.id!==b.dataset.id);saveDay(day)},
 resetday(){const day=getDay(V.date);saveDay({...emptyDay(),done:day.done,...(day.phase?{phase:day.phase}:{})});toast('Giornata ripristinata')},
 qw(){const v=num($('#qw').value);if(!(v>25&&v<300)){toast('Peso non valido');return}document.activeElement?.blur();put('weights',today(),{kg:v,at:Date.now()});toast('Peso salvato')},
 savew(){const d=$('#wd').value||today(),v=num($('#wk').value);if(!(v>25&&v<300)){toast('Peso non valido');return}document.activeElement?.blur();put('weights',d,{kg:v,at:Date.now()});toast('Peso salvato')},
 delw(b){del('weights',b.dataset.d)},
 wr(b){V.wRange=+b.dataset.v;render()},
 savem(){const d=$('#md').value||today(),o={};let any=false;for(const[k]of MEAS){const v=num($('#m_'+k).value);if(v>0){o[k]=v;any=true}}if(!any){toast('Inserisci almeno una misura');return}document.activeElement?.blur();put('measures',d,{...(S.c.measures.get(d)||{}),...o});toast('Misure salvate')},
 delm(b){del('measures',b.dataset.d)},
 mm(b){V.mMetric=b.dataset.v;render()},
 pose(b){V.cmpPose=b.dataset.v;render()},
 delp(b){del('photos',b.dataset.d)},
 foods(){foodsSheet()},
 editfood(b){foodEditSheet(b.dataset.id,false)},
 myfood(b){foodEditSheet(b.dataset.id,true)},
 savefood(b){const g=id=>num($('#fe_'+id).value),v={k:g('k'),p:g('p'),c:g('c'),f:g('f')};if(Object.values(v).some(x=>!isFinite(x)||x<0)){toast('Valori non validi');return}
  if(b.dataset.mine){const id=b.dataset.id,por=g('por');put('foods',id,{...S.c.foods.get(id),...v,n:$('#fe_n').value.trim()||'Alimento',por:por>0?por:null});closeSheet();toast('Alimento salvato');return}
  saveProf({foodOv:{...(prof().foodOv||{}),[b.dataset.id]:v}});foodsSheet();toast('Valori aggiornati')},
 resetfood(b){const o={...(prof().foodOv||{})};delete o[b.dataset.id];saveProf({foodOv:o});foodsSheet()},
 delfood(b){del('foods',b.dataset.id);closeSheet()},
 usew(b){saveProf({w:Math.round(+b.dataset.v*10)/10});toast('Peso di riferimento aggiornato')},
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b||b.tagName==='SELECT'||b.tagName==='INPUT')return;const f=A[b.dataset.act];if(f)f(b)});
$('#sheet').addEventListener('click',e=>{if(e.target.id==='sheet')closeSheet()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#sheet').hidden)closeSheet();if(e.key==='Enter'&&e.target.id==='qw')A.qw();if(e.key==='Enter'&&e.target.id==='wk')A.savew()});
document.addEventListener('input',e=>{
 if(e.target.closest?.('#goals'))goalsPreview();
 if(e.target.id==='fsearch'){const q=e.target.value.trim().toLowerCase();document.querySelectorAll('#flist .opt').forEach(o=>o.hidden=!!q&&!o.dataset.n.includes(q))}
});
document.addEventListener('change',async e=>{
 const t=e.target;
 if(t.id==='ca'||t.id==='cb'){V.cmpA=$('#ca').value;V.cmpB=$('#cb').value;render();return}
 if(t.id==='pdate'){V.pdate=t.value;render();return}
 if(t.dataset.pose&&t.files?.[0]){
  const d=V.pdate||today(),pose=t.dataset.pose;toast('Caricamento foto…');
  try{const blob=await compress(t.files[0]);const r=await S.assets.upload(blob);put('photos',d,{...(S.c.photos.get(d)||{}),[pose]:r.id});toast('Foto salvata')}catch(err){toast('Caricamento non riuscito')}
  return}
 if(t.id==='lbl'&&t.files?.[0]){
  const st=$('#lblst');st.textContent='Leggo l\'etichetta…';
  try{const blob=await compress(t.files[0]);
   const r=await S.sample.json('Questa è la foto di un\'etichetta nutrizionale di un alimento. Leggi i valori PER 100 g (se ci sono solo per porzione, convertili in per 100 g usando il peso della porzione). Rispondi solo con JSON: {"nome":string|null,"kcal":number,"proteine":number,"carboidrati":number,"grassi":number,"porzione_g":number|null}.',{images:[blob]});
   if(r){if(r.nome&&!$('#cf_n').value)$('#cf_n').value=r.nome;const set=(id,v)=>{if(isFinite(+v))$(id).value=String(Math.round(+v*10)/10).replace('.',',')};set('#cf_k',r.kcal);set('#cf_p',r.proteine);set('#cf_c',r.carboidrati);set('#cf_f',r.grassi);if(r.porzione_g)set('#cf_por',r.porzione_g);
    A.cfmode(document.querySelector('[data-act=cfmode][data-v="100"]'));st.textContent='Valori letti: controllali prima di calcolare.'}}
  catch(err){st.textContent=err?.code==='rate_limited'?'Troppe richieste, riprova tra poco.':'Non sono riuscito a leggere l\'etichetta: inserisci i valori a mano.'}
 }
});
addEventListener('hashchange',()=>{closeSheet();scrollTo(0,0);render()});
addEventListener('focusout',()=>setTimeout(()=>{if(!document.activeElement||document.activeElement===document.body)render()},50));
render();initStore();
}
</script>
</body>
</html>
