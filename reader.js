const figureSizes = {"1-14": [1265, 836], "1-20": [1173, 837], "1-32": [1797, 708], "1-33": [1951, 521], "1-47": [1434, 680], "1-7": [1027, 559], "2-14": [2054, 1230], "2-27": [634, 464], "2-40": [2089, 1230], "2-52": [512, 368], "2-7": [674, 419], "3-17": [765, 362], "3-30": [540, 181], "3-36": [453, 299], "3-41": [400, 257], "3-44": [746, 361], "3-59": [549, 243], "3-83": [603, 346], "3-9": [577, 319], "4-17": [529, 444], "4-29": [555, 425], "4-33": [675, 287], "4-7": [324, 348], "5-20": [650, 276], "5-48": [323, 192], "5-8": [681, 452], "5p-10": [1116, 755], "5p-17": [264, 288], "5p-26": [1296, 706], "5p-33": [688, 405], "5p-39": [1300, 1000], "5p-48": [1216, 984], "5p-6": [433, 309], "5s-107": [600, 169], "6-13": [551, 602], "6-24": [791, 557], "6-31": [879, 399], "6-45": [548, 168], "6-5": [1731, 1096], "7-21": [613, 363], "7-27": [750, 403], "7-31": [580, 334], "7-34": [800, 557], "7-6": [557, 500], "7-9": [278, 300], "8-10": [480, 480], "8-15": [427, 229], "8-20": [600, 430], "8-23": [600, 430], "8-6": [890, 500]};

const chapterText = t => t.replace(/([fLA])_([zf])/g,'$1<sub>$2</sub>').replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>');
function lectureFigure(line){
 const [key,caption]=line.slice(1).split('|'),[unit,page]=key.split('-');
 const source=({'1':'Intro · Slide','5p':'Part 2 · Page','5s':'Machining · Slide','7':'Slide','8':'Slide'})[unit]||'Page';
 const [w,h]=figureSizes[key];
 return `<figure class="lecture">
 <button data-act="expand" data-val="${key}" aria-label="Enlarge lecture figure from ${source} ${page}">
 <img loading="lazy" src="figures/${key}.webp" width="${w}" height="${h}" alt="${caption}">
 <span>${source} ${page} &nbsp; · &nbsp; Enlarge ↗</span></button>
 <figcaption>${caption}</figcaption></figure>`
}
function chapterBody(lines){
 let html='';
 for(let i=0;i<lines.length;i++){
  const t=lines[i], char=t[0], body=chapterText(t.slice(1));
  if(char==='|'||char==='-'){
   const group=[body];
   while(lines[i+1]?.startsWith(char))group.push(chapterText(lines[++i].slice(1)));
   if(char==='-')html+=list(...group);
   else {const [header,...rows]=group.map(row=>row.split('|'));html+=table(header,rows)}
  }else if(t==='@products')html+=table(['Product','Process','Reason'],matches);
  else if(char==='@')html+=lectureFigure(t);
  else if(char==='!')html+=note(body);
  else if(char==='=')html+=eq(body);
  else if(char==='%')html+=link('formulas/'+body,'Open calculator · '+formulas[body][0]+' →','textlink');
  else html+='<p>'+chapterText(t)+'</p>';
 }
 return html;
}
function chapterPage(i,focus){
 const [name,desc,,,icon]=units[i], sections=chapters[i], url='unit/'+i;
 const xs=all.filter(x=>x.unit==i||x.part==='d'&&x.q===1&&[2,5].includes(+i));
 const toc=[...sections.map(s=>s.title),'Related exam questions'].map((title,j)=>{
  const id=j===sections.length?'exam':String(j+1);
  return link(url+'/'+id,'<b>'+(id==='exam'?'Q':id.padStart(2,'0'))+'</b>'+title,focus===id?'current':'')
 }).join('');
 return `<div class="line">${link('units','← All units','textlink')}${bookmark('u'+i)}</div>
 <div class="chapterHead"><div class="row"><span class="badge b${i-1}">${glyph(icon,25)}</span><span class="label">Unit 0${i} · ${sections.length} sections</span></div>
 <h1>${name}</h1><p>${desc}</p>
 <div class="row">${action('quiz',glyph('bolt')+'Quiz this unit','primary',i)}${link(url+'/exam',xs.length+' exam questions ↓','textlink')}</div></div>
 <div class="reader"><div class="toc panel"><strong>In this chapter</strong>${toc}</div>
 <article>${sections.map((s,j)=>`<section class="panel lesson" id="sec${j+1}">
 <div class="line"><span class="label">${String(j+1).padStart(2,'0')}</span><small>${s.source}</small></div>
 <h2>${s.title}</h2>${chapterBody(s.lines)}${link(url,'↑ Chapter contents','textlink topLink')}</section>`).join('')}
 <section class="panel lesson" id="secexam"><h2>Related exam questions</h2>${related(xs)}
 <div class="row">${action('quiz',glyph('bolt')+'Quiz this unit','primary',i)}${link(url,'↑ Chapter contents','textlink')}</div></section>
 <div class="line">${+i>1?link('unit/'+(i-1),'← Unit 0'+(i-1),'textlink'):link('units','All units','textlink')}
 ${+i<8?link('unit/'+(+i+1),'Next · '+units[+i+1][0]+' →','textlink'):link('units','All units →','textlink')}</div></article></div>`
}
function chapterResults(test){
 return chapters.slice(1).map((sections,i)=>sections.map((s,j)=>
 test('unit '+(i+1)+' '+s.title+' '+s.lines.join(' '))?
 link('unit/'+(i+1)+'/'+(j+1),'Unit '+(i+1)+' · '+s.title,'result'):''
 ).join('')).join('')
}
function setMagnification(zoomed){
 const picture=$('largeImage'),stage=$('zoomStage');
 picture.classList.toggle('magnified',zoomed);
 $('zoomToggle').textContent=zoomed?'Fit image':'Zoom in';
 $('zoomToggle').setAttribute('aria-pressed',String(zoomed));
 stage.scrollLeft=zoomed?(stage.scrollWidth-stage.clientWidth)/2:0;
 stage.scrollTop=zoomed?(stage.scrollHeight-stage.clientHeight)/2:0;
}
function showLectureFigure(button){
 const image=button.querySelector('img'),picture=$('largeImage');
 picture.src=image.src;
 picture.alt=image.alt;
 $('figureCaption').textContent=image.alt;
 $('fullImage').href=image.src;
 $('figureViewer').showModal();
 setMagnification(false);
}

