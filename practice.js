const formulas=[null,
['Fillet weld current','I = u × (L²/2) × v / (η × V)','Use an equal-leg triangular fillet. Enter efficiency as a percentage. The 2023 steel energy range is 9.1–10.3 J/mm³.',['Leg L (mm)','Travel v (mm/s)','Voltage V (V)','Efficiency (%)','Energy u (J/mm³)'],[8,30,10,75,9.7],([l,v,V,e,u])=>e>100?'Efficiency must be at most 100%.':fmt(u*l*l*v*50/e/V)+' A'],
['Spindle speed','N = 1000V / (πD)','Convert the speed in metres per minute to millimetres per minute before dividing by circumference.',['Speed V (m/min)','Diameter D (mm)'],[45,30],([v,d])=>fmt(1000*v/Math.PI/d)+' rpm'],
['Differential indexing','Crank = 40/A  ·  Ratio = (A − N) × 40/A','For a 40∶1 head, use an assumed count A that gives a whole number of hole spaces on the chosen circle. Match the absolute ratio with available gears.',['Target N','Assumed A','Circle holes'],[101,100,20],([n,a,h])=>{let k=40*h/a,r=(a-n)*40/a;return ![n,a,h].every(Number.isSafeInteger)?'Use whole numbers.':!Number.isInteger(k)?'Choose a compatible circle or assumed count.':Math.floor(k/h)+' turns + '+(k%h)+' spaces · '+(r?'ratio '+fmt(r)+(r<0?' (opposite)':' (same direction)'):'fixed plate')}],
['Load before necking','Fmax = s × A₀ × K × nⁿ × exp(−n)','For s identical parallel strands sharing load equally, use true strain ε = n at necking and account for area reduction.',['Strands s','Area per strand (mm²)','Strength K (MPa)','Exponent n'],[2,7,450,0.25],([s,a,k,n])=>Number.isSafeInteger(s)?fmt(s*a*k*n**n*Math.exp(-n))+' N':'Use a whole number of strands.'],
['Taylor tool life','T₂ = T₁ × (V₁/V₂)^(1/n)','Use the Taylor exponent for this tool and workpiece. Both speeds must use the same units.',['Initial V₁ (m/min)','Life T₁ (min)','New V₂ (m/min)','Exponent n'],[60,1,15,0.25],([v,t,w,n])=>fmt(t*(v/w)**(1/n))+' min']];
const fmt=n=>!isFinite(n)?'Out of range':n!==0&&Math.abs(n)<.0001?n.toExponential(3):n.toLocaleString('en-US',{maximumFractionDigits:4});
const quizData=[
[1,'Which system suits one custom machine?','Job shop','Mass production','Flow line','Continuous extrusion','A job shop uses flexible equipment and skilled labour for low-volume work.'],
[1,'Who schedules work orders and checks progress?','Production planning and control','Quality control','Product design','Sales','Planning and control coordinates materials, capacity and timing.'],
[2,'Which change usually improves fluidity?','Preheating the mould','Lowering superheat','Increasing viscosity','Increasing surface roughness','Less rapid heat extraction gives the melt more time to flow.'],
[2,'Which feature feeds liquid into a shrinking casting?','Riser','Core','Pattern','Parting line','A riser holds a reservoir of liquid metal for solidification shrinkage.'],
[2,'Which part of a cold-chamber die casting system is separate?','Melting furnace','Ejector pins','Die cavity','Parting surface','Each shot is transferred from a separate furnace.'],
[3,'What is the area of an equal-leg 8 mm fillet?','32 mm²','64 mm²','16 mm²','8 mm²','The deposit is a triangle, so its area is half the base times the height.'],
[3,'Which arc process uses a non-consumable tungsten electrode?','TIG','MIG','SMAW','Flux-cored arc','TIG can add filler separately while the tungsten maintains the arc.'],
[4,'Which operation produces a green compact?','Compaction','Sintering','Atomisation','Blending','Pressing gives handling strength before thermal bonding.'],
[4,'Which process turns a molten stream into droplets?','Atomisation','Reduction','Grinding','Electrolysis','The droplets freeze into powder particles.'],
[5,'How fast should a 30 mm bar turn at 45 m/min?','About 477 rpm','About 48 rpm','About 1,500 rpm','About 942 rpm','N = 45,000 / (30π) = 477.46 rpm.'],
[5,'With A = 100 and N = 101, what signed gear ratio is needed?','−0.4','+0.4','−2.5','+2.5','(100 − 101) × 40/100 gives −0.4. The plate moves opposite to the crank.'],
[5,'If speed falls to one quarter and n = 0.25, by what factor does tool life increase?','256','4','16','64','The factor is 4 raised to the power 1/0.25, or 4⁴.'],
[6,'Which process removes metal by anodic dissolution?','ECM','EDM','Electron beam machining','Hobbing','An electrolyte carries current and the workpiece is the anode.'],
[6,'What chiefly limits spark erosion of a workpiece?','It must conduct electricity','It must be soft','It must be magnetic','It must be transparent','The work must form part of the discharge circuit.'],
[7,'Which test uses a horizontal bar supported at both ends?','Charpy','Izod','Brinell','Rockwell','In Charpy testing the pendulum strikes opposite the notch.'],
[7,'Why does shot peening improve fatigue life?','Surface compression delays crack opening','It removes the shaft load','It produces surface tension','It eliminates elastic deformation','Compressive residual stress counteracts tensile stress at the surface.'],
[7,'For σ = Kεⁿ, when does diffuse necking begin under the ideal power law?','ε = n','ε = K','ε = 1/n','ε = 0','The maximum force occurs where the hardening rate equals true stress.'],
[8,'Which method can find a buried reflector in a steel shaft?','Ultrasonic testing','Visual inspection','Liquid penetrant','Surface dye alone','Ultrasonic pulses travel inside the shaft and reflect at discontinuities.'],
[8,'Which method requires a ferromagnetic component?','Magnetic particle inspection','Liquid penetrant','Radiography','Visual inspection','Flux leakage near a discontinuity attracts the particles.'],
[9,'Which polymer family can be remelted after cooling?','Thermoplastics','Cured thermosets','Cross-linked epoxies','Cured phenolics','Thermoplastics soften on reheating because they lack a permanent cross-linked network.'],
[9,'Which design choice improves mechanical recycling?','Removable clips','Mixed incompatible resins','Permanent bonded layers','Unmarked plastics','Parts can be separated into clean material streams.']];
const processPool=[...new Set(matches.map(a=>a[1]))];
function shuffle(items){let copy=[...items];for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]]}return copy}
const processQuiz=matches.map(([item,right,why])=>[1,'Which process best fits this product? '+item,right,...shuffle(processPool.filter(x=>x!==right)).slice(0,3),why]);
let quiz;
function startQuiz(mode='mixed',retry){
 let pool=retry||(mode==='products'?processQuiz:mode==='numbers'?quizData.filter(x=>[6,10,11,12,17].includes(quizData.indexOf(x)+1)):mode==='mixed'?[...quizData,...processQuiz]:quizData.filter(x=>x[0]==mode));
 quiz={items:shuffle(pool).slice(0,mode==='mixed'?10:pool.length),mode,i:0,miss:[],pick:null};if(location.hash==='#quiz')render();else location.hash='quiz'
}
function quizView(){
 if(!quiz)return practiceView();
 const {items,i,miss,pick,mode}=quiz, n=items.length;
 if(i===n)return '<div class="narrow panel"><div class="label">Quiz complete</div><h1>'+ (n-miss.length)+' / '+n+' correct</h1>'+(miss.length?'<h3>Review these answers</h3>'+miss.map(x=>'<p>'+x[1]+'<br><b>'+x[2]+'</b> · '+x[6]+'</p>').join('')+action('retry','Retry missed questions','primary'):'<p>You got every question right.</p>')+' '+action('again','New round','outline')+' <a class="btn" href="#practice">All quizzes</a></div>';
 let q=items[i];quiz.opts??=shuffle(q.slice(2,6));
 return '<div class="narrow panel"><div class="line"><span class="label">Question '+(i+1)+' of '+n+'</span><a href="#practice">Exit quiz</a></div>'+progress(i,n)+'<h2>'+q[1]+'</h2>'+quiz.opts.map((o,j)=>'<button class="choice '+(pick===null?'':o===q[2]?'right':o===pick?'wrong':'')+'" '+(pick===null?'':'disabled')+' data-act="pick" data-val="'+j+'"><b>'+'ABCD'[j]+'</b>'+o+'</button>').join('')+(pick===null?'':'<aside role="status"><b>'+(pick===q[2]?'Correct.':'The answer is '+q[2]+'.')+'</b> '+q[6]+'</aside>'+action('next',i+1===n?'See score':'Next question','primary'))+'</div>'
}
function practiceView(){return intro('Practice','Choose a quiz. Each answer includes a short explanation.')+'<div class="grid">'+[['mixed','Mixed quiz','10 random questions'],['products','Process selection','All 12 items from Q1(d)'],['numbers','Calculations','5 formula checks'],...units.slice(1).map((x,i)=>[i+1,x[0],quizData.filter(q=>q[0]===i+1).length+' questions'])].map(([v,name,sub])=>'<button data-act="quiz" data-val="'+v+'" class="card quizcard">'+glyph(units[v]?.[4]||'bolt')+'<h3>'+name+'</h3>'+sub+'</button>').join('')+'</div>'}
