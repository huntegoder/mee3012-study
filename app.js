const paths={
search:'M20 20l-4.5-4.5 M17.5 10.5a7 7 0 1 1-14 0 7 7 0 1 1 14 0',
bookmark:'M6 3h12a1 1 0 0 1 1 1v17l-7-4.7L5 21V4a1 1 0 0 1 1-1Z',
book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
paper:'M5 2h10l5 5v15H5zM14 2v6h6M9 12h7M9 16h7',
clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
check:'M4 12l5 5L20 6',bolt:'M14 2 4 14h7l-1 8 10-13h-7z',
grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
list:'M8 5h13M8 12h13M8 19h13M3 5h.2M3 12h.2M3 19h.2',
factory:'M2 21V10l7-4v5l6-4v5h2l1-10h3l1 19zM6 16v1M10 16v1M14 16v1M18 16v1',
cast:'M2 7l10-5 10 5-10 5zM2 7v10l10 5 10-5V7M12 12v10M7 4.5l10 5',
weld:'M3 3l5 5m1-2 3 3-3 3-3-3zM11 11l3 3M17 10l1-4M20 13l3-1M18 17l3 2M13 18l-1 4M3 19h5',
powder:'M4 3h16l-6 8v3h-4v-3zM6 18h.1M12 17h.1M18 18h.1M3 21h.1M9 21h.1M15 21h.1M21 21h.1',
gear:'M10 2h4l1 3 2 1 3-1 2 4-3 2v2l3 2-2 4-3-1-2 1-1 3h-4l-1-3-2-1-3 1-2-4 3-2v-2L2 9l2-4 3 1 2-1zM16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
test:'M3 3v18h18M6 17l6-11q4-4 7 4m-2 1 4-2m-3-1 2 4',
waves:'M2 12h4l3-9 5 18 3-9h5',
poly:'M9 3l5 3v6l-5 3-5-3V6zM14 12l6 3v5l-6 3-5-3v-5M14 6l6-3',
compare:'M3 4h18v16H3zM3 10h18M3 15h18M12 4v16',
down:'M6 9l6 6 6-6',star:'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z'};
const glyph=(n,s=19)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[n]}"/></svg>`;
const $=id=>document.getElementById(id), main=$('main');
let state={done:[],saved:[],view:'grid'};
try{Object.assign(state,JSON.parse(localStorage.getItem('mee3012:v1')))}catch{}
function save(){try{localStorage.setItem('mee3012:v1',JSON.stringify(state))}catch{document.querySelector('footer span').textContent='Storage unavailable. Progress is temporary.'}}
const action=(a,t,c='',v='')=>`<button class="${c}" data-act="${a}" data-val="${v}">${t}</button>`;
const link=(url,t,c='')=>`<a class="${c}" href="#${url}">${t}</a>`;
const byId=id=>all.find(x=>x.id===id),forYear=y=>all.filter(x=>x.year==y);
const ref=x=>`20${x.year} · Q${x.q}(${x.part.replace('.',')(')})`;
const progress=(v,n)=>`<div class="track"><div style="width:${v/n*100}%"></div></div>`;
const bookmark=id=>`<button class="icon saved" data-act="saved" data-val="${id}" aria-pressed="${state.saved.includes(id)}" aria-label="${state.saved.includes(id)?'Remove bookmark':'Bookmark'}" title="Bookmark">${glyph('bookmark')}</button>`;
const intro=(t,desc='')=>`<div class="intro"><span class="label">${link('home','MEE3012')} &nbsp; / &nbsp; SEMESTER 1</span><h1>${t}</h1>${desc?'<p>'+desc+'</p>':''}</div>`;
const iconBtn=(act,name,title)=>`<button class="icon" aria-label="${title}" title="${title}" data-act="${act}">${glyph(name,21)}</button>`;
$('tools').innerHTML=iconBtn('search','search','Search (Ctrl K)')+link('saved',glyph('bookmark',21)+'<span class="sr">Bookmarks</span>','icon');
const thumb=y=>`<svg class="thumb" viewBox="0 0 116 120" aria-hidden="true">
<g transform="rotate(10 58 60)"><rect x="31" y="15" width="69" height="91" rx="5" fill="currentColor" opacity=".25"/><rect x="27" y="12" width="69" height="91" rx="5" fill="white" stroke="currentColor" stroke-opacity=".55"/></g>
<g transform="rotate(-9 58 60)"><rect x="18" y="14" width="72" height="93" rx="5" fill="currentColor" opacity=".16"/><rect x="17" y="10" width="72" height="93" rx="5" fill="#fff" stroke="currentColor" stroke-width="1.4"/>
<rect x="27" y="20" width="25" height="4" rx="1" fill="currentColor"/><path stroke="currentColor" stroke-width="2" opacity=".5" d="M27 30h50M27 37h40M27 72h52M27 79h37M27 86h50M27 93h24"/><g stroke="currentColor" fill="none" stroke-width="1.35">${y===24?'<path d="M28 65V45m0 20h48M31 62l10-13q14-12 25 3l7 5"/><circle cx="41" cy="49" r="2"/><path d="M41 51v13m25-12v13" stroke-dasharray="2 2"/>':'<g transform="translate(39 42)"><path d="'+paths.gear+'"/></g><path d="M26 54h51M51 40v28" stroke-dasharray="4 2"/>'}</g></g></svg>`;
function papers(){return `<div class="papers">${[24,23].map(y=>{
 let xs=forYear(y),count=xs.filter(x=>state.done.includes(x.id)).length;
 return link('paper/'+y,`<div class="thumbbox">${thumb(y)}</div><div class="papertext"><h3>December 20${y}</h3><div class="meta">${glyph('clock',16)} 2 hours <i></i> 5 questions <i></i> 100 marks</div><div class="stat">${progress(count,xs.length)}<small>${count}/${xs.length} reviewed</small></div></div>`,'paper card y'+y)
}).join('')}</div>`}
function unitGrid(){return `<div class="line section"><h2>Unit chapters</h2><div class="seg">${['grid','list'].map(v=>`<button class="icon" data-act="layout" data-val="${v}" aria-label="${v} view" aria-pressed="${state.view===v}">${glyph(v,18)}</button>`).join('')}</div></div><div class="grid ${state.view}">${units.slice(1).map(([name,desc,,,icon],i)=>link('unit/'+(i+1),`<span class="badge b${i}">${glyph(icon,24)}</span><div><div class="label">Unit 0${i+1} · ${chapters[i+1]?chapters[i+1].length+' sections':'Summary'}</div><h3>${name}</h3></div><p>${desc}</p>`,'card unit')).join('')}</div>`}
const papersHead=()=>`<div class="line section"><h2>Past papers</h2>${link('compare',glyph('compare',17)+'Compare topics','textlink')}</div>`;
function home(){return `<section class="hero"><div class="art"></div><div class="copy"><div class="course"><b>MEE3012</b> Semester 1</div><h1>Manufacturing Processes</h1><div class="facts"><span>${glyph('book')}9 units</span><span>${glyph('paper')}2 past papers</span><span>${glyph('check')}47 worked answers</span></div><div class="row">${link(state.last||'paper/24',glyph('book')+(state.last?'Resume studying':'Start studying'),'btn mint')}${action('quiz',glyph('bolt')+'Quick quiz','glass','mixed')}</div></div></section>${papersHead()}${papers()}${unitGrid()}`}
const partLink=(x,label=ref(x))=>link('paper/'+x.year+'/'+x.q+'/'+x.id,label,'textlink');
function related(xs){return xs.map(x=>`<div class="line result">${partLink(x,`<span>${ref(x)}</span> ${x.title}`)}${bookmark(x.id)}</div>`).join('')}
function unitPage(i){
 const [name,desc,bits,src,icon]=units[i], xs=all.filter(x=>x.unit==i||x.part==='d'&&x.q===1&&[2,5,9].includes(+i));
 return `<div class="narrow"><div class="line">${link('units','All units','textlink')}${bookmark('u'+i)}</div><div class="panel"><div class="row"><span class="badge b${i-1}">${glyph(icon,26)}</span><span class="label">Unit 0${i}</span></div><h1>${name}</h1><p>${desc}</p>${bits.map(t=>'<h3>'+t.split('|')[0]+'</h3><p>'+t.split('|')[1]+'</p>').join('')}<p class="source">${src}</p><div class="row">${action('quiz',glyph('bolt')+'Quiz this unit','primary',i)}${+i<9?link('unit/'+(+i+1),'Next unit','btn outline'):link('units','All units','btn outline')}</div></div><h2>Related exam questions</h2><div class="panel">${related(xs)}</div></div>`
}
function answer(x,focus){
 const shown=focus===x.id,done=state.done.includes(x.id);
 return `<article class="panel" id="p${x.id}"><div class="line"><div class="row"><b class="tag">Q${x.q}(${x.part.replace('.',')(')})</b><small>${x.m} marks</small>${link('unit/'+x.unit,'Unit '+x.unit,'textlink')}</div>${bookmark(x.id)}</div><h3>${x.title}</h3><p>${x.prompt}</p>${x.q===1&&x.part==='d'?'<ol type="i" class="products">'+matches.map(x=>'<li>'+x[0]+'</li>').join('')+'</ol>':''}
<details ${shown?'open':''}><summary>${glyph('down',16)}<span>Show answer</span><span>Hide answer</span></summary><div class="answer">${x.answer}<div class="source">${x.source}</div>${x.calc?link('formulas/'+x.calc,'Try the calculator','btn outline'):''}</div></details>
<div class="line lower">${action('done',(done?glyph('check',17)+'Reviewed':'Mark reviewed'),done?'done':'outline',x.id)}${x.other?partLink(byId(x.other),'Also in '+ref(byId(x.other))):''}</div></article>`
}
function paperPage(y,q=1,focus){
 const xs=forYear(y),ys=xs.filter(x=>x.q==q),done=xs.filter(x=>state.done.includes(x.id)).length;
 state.last='paper/'+y+'/'+q+(ys.some(x=>x.id===focus)?'/'+focus:'');save();
 return `<div class="line"><div class="label">${link('papers','Past papers')} &nbsp; / &nbsp; December 20${y}</div>${link('paper/'+(y==24?23:24),'Switch to 20'+(y==24?23:24),'textlink')}</div><div class="examgrid"><div class="side panel"><h3>December 20${y}</h3><p>2 hours · 100 marks</p><small id="meter">${done} of ${xs.length} parts reviewed${progress(done,xs.length)}</small>${titles[y].map((t,i)=>link('paper/'+y+'/'+(i+1),`<b>Q${i+1}</b> <span>${t}</span>`,i+1==q?'selected':'')).join('')}<small>Answer Q1 and any three others. Allow about 30 minutes each.</small></div><div><h1>${titles[y][q-1]}</h1><div class="line"><span class="muted">Question ${q} · 25 marks · ${q==1?'Compulsory':'Optional'}</span>${action('reveal','Show all','plain')}</div>${ys.map(x=>answer(x,focus)).join('')}<div class="row">${q>1?link('paper/'+y+'/'+(q-1),'Previous question','btn outline'):''}${q<5?link('paper/'+y+'/'+(+q+1),'Next question','btn primary'):link('papers','All papers','btn primary')}</div><p class="source">Study answers based on the lectures and extra explanations. No official marking scheme was supplied.</p></div></div>`
}
function compare(){
 return intro('Compare topics','See where the two papers overlap. Select a reference to open its worked answer.')+'<div class="panel">'+table(['Topic','December 2024','December 2023'],all.filter(x=>x.year===24||!x.other).map(x=>[x.title,...[24,23].map(y=>{const item=x.year===y?x:byId(x.other);return item?partLink(item,ref(item).slice(7)+' · '+item.m+' marks'):'—'})]))+'</div>'
}
function formulaPage(f){
 return intro('Formula sheet','Edit the exam values to check your working. Each calculator links to both worked examples.')+'<div class="row">'+formulas.slice(1).map(([name],i)=>link('formulas/'+(i+1),name,'btn outline')).join('')+'</div>'+formulas.slice(1).map(([name,rule,info,fields,values,calc],i)=>`<form class="panel" id="f${i+1}" data-n="${i+1}"><div class="line"><h2>${name}</h2><button type="reset" class="plain">Reset</button></div>${eq(rule)}<p>${info}</p><div class="fields">${fields.map((t,j)=>`<label>${t}<input type="number" step="any" value="${values[j]}" min="0"></label>`).join('')}</div><output>${calc(values)}</output><div class="row">${all.filter(x=>x.calc===i+1).map(x=>partLink(x)).join('')}</div></form>`).join('')
}
function updateForm(form){
 const values=[...form.querySelectorAll('input')].map(x=>+x.value);
 form.querySelector('output').textContent=values.every(v=>v>0&&isFinite(v))?formulas[form.dataset.n][5](values):'Enter positive values for every field.'
}
function savedView(){return intro('Bookmarks','Saved in this browser. Use the bookmark icon on a unit or question to add it here.')+(state.saved.length?'<div class="panel">'+state.saved.map(id=>byId(id)?related([byId(id)]):`<div class="line result">${link('unit/'+id.slice(1),units[id.slice(1)][0],'textlink')}${bookmark(id)}</div>`).join('')+'</div>':'<div class="panel">No bookmarks yet. '+link('papers','Browse past papers','textlink')+'</div>')}
function render(){
 const [route='home',a,b,c]=location.hash.slice(1).split('/'), area=({paper:'papers',compare:'papers',unit:'units',quiz:'practice'})[route]||route||'home';
 document.querySelector('nav').innerHTML=[['home','Overview'],['papers','Past papers'],['units','Units'],['formulas','Formulas'],['practice','Practice']].map(([v,n])=>link(v,n,v===area?'active':'')).join('');
 const views={home,papers:()=>intro('Past papers','Both exams require Question 1 and three of the remaining four questions. Each is worth 25 marks.')+papers()+papersHead().replace('<h2>Past papers</h2>','<h2>Exam strategy</h2>')+'<div class="panel"><h3>Start with the 12 process choices</h3><p>These account for 12 marks in Q1 on both papers. Then try the five recurring calculations and redraw the Charpy and Izod diagrams from memory.</p>'+action('quiz','Practise Q1(d)','primary','products')+'</div>',units:unitGrid,unit:()=>chapters[a]?chapterPage(a,b):unitPage(a),paper:()=>paperPage(a,b,c),practice:practiceView,quiz:quizView,formulas:()=>formulaPage(a),compare,saved:savedView};
 const valid=Object.hasOwn(views,route)&&['unit','paper'].every(r=>route!==r||(r==='unit'?/^[1-9]$/.test(a):/^(23|24)$/.test(a)&&(!b||/^[1-5]$/.test(b))));
 main.innerHTML=valid?views[route]():home();
 const focus=route==='unit'&&b?$('sec'+b):route==='paper'&&c?$('p'+c):route==='formulas'&&a?$('f'+a):null;
 if(focus)focus.scrollIntoView({block:'start'});else scrollTo(0,0)
}
const dialog=document.querySelector('dialog');
function search(){
 const clean=t=>t.replace(/<[^>]+>/g,' ').toLowerCase().replace(/molding/g,'moulding'), query=clean($('find').value.trim()).split(/\s+/),test=t=>query.every(word=>clean(t).includes(word));
 $('results').innerHTML=units.slice(1).map((u,i)=>test('unit '+(i+1)+' '+u.join(' '))?link('unit/'+(i+1),'Unit '+(i+1)+' · '+u[0],'result'):'' ).join('')+formulas.slice(1).map((x,i)=>test(x.slice(0,3).join(' '))?link('formulas/'+(i+1),'Formula · '+x[0],'result'):'').join('')+all.filter(x=>test([ref(x),x.title,x.prompt,x.answer].join(' '))).map(x=>link('paper/'+x.year+'/'+x.q+'/'+x.id,ref(x)+' · '+x.title,'result')).join('')+($('find').value.trim()?chapterResults(test):'')||'<p>No matches. Try “weld”, “gear” or “fatigue”.</p>'
}
function openSearch(){if($('figureViewer').open)$('figureViewer').close();dialog.showModal();$('find').value='';search();$('find').focus()}
$('find').oninput=search;$('close').onclick=()=>dialog.close();
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openSearch()}});
document.addEventListener('click',e=>{
 const a=e.target.closest('a');if(a){if(dialog.open)dialog.close();if(a.hash&&a.hash===location.hash&&!e.ctrlKey&&!e.metaKey){e.preventDefault();render()}return}
 const btn=e.target.closest('[data-act]');if(!btn)return;
 let {act,val}=btn.dataset;
 if(act==='expand')showLectureFigure(btn);
 if(act==='search')openSearch();
 if(act==='layout'){state.view=val;save();document.querySelector('.grid').className='grid '+val;document.querySelectorAll('[data-act=layout]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.val===val))}
 if(act==='done'||act==='saved'){
 let s=state[act],index=s.indexOf(val);if(index>=0)s.splice(index,1);else s.push(val);save();
 if(act==='saved'){if(location.hash==='#saved')render();else btn.outerHTML=bookmark(val)}
 else{const y=byId(val).year,xs=forYear(y),n=xs.filter(x=>s.includes(x.id)).length;
 $('meter').innerHTML=n+' of '+xs.length+' parts reviewed'+progress(n,xs.length);
 btn.className=index<0?'done':'outline';btn.innerHTML=index<0?glyph('check',17)+'Reviewed':'Mark reviewed'}
 }
 if(act==='reveal'){const ds=[...main.querySelectorAll('details')],open=ds.some(x=>!x.open);ds.forEach(x=>x.open=open);btn.textContent=open?'Hide all':'Show all'}
 if(act==='quiz')startQuiz(val);
 if(act==='pick'&&quiz.pick===null){quiz.pick=quiz.opts[val];let q=quiz.items[quiz.i];if(quiz.pick!==q[2])quiz.miss.push(q);main.innerHTML=quizView();main.querySelector('[data-act=next]').focus({preventScroll:true})}
 if(act==='next'){quiz.i++;quiz.opts=null;quiz.pick=null;render()}
 if(act==='again')startQuiz(quiz.mode);
 if(act==='retry')startQuiz(quiz.mode,quiz.miss)
});
main.addEventListener('toggle',()=>{const b=main.querySelector('[data-act=reveal]');if(b)b.textContent=main.querySelector('details:not([open])')?'Show all':'Hide all'},true);
main.addEventListener('input',e=>{if(e.target.form)updateForm(e.target.form)});
main.addEventListener('reset',e=>setTimeout(()=>updateForm(e.target),0));
main.addEventListener('submit',e=>e.preventDefault());
$('zoomToggle').onclick=$('largeImage').onclick=()=>setMagnification(!$('largeImage').classList.contains('magnified'));
$('closeFigure').onclick=()=>$('figureViewer').close();
$('figureViewer').onclick=e=>{if(e.target===$('figureViewer'))$('figureViewer').close()};
window.addEventListener('hashchange',()=>{if($('figureViewer').open)$('figureViewer').close();render()});
render();
