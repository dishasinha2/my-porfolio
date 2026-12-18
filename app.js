const $=s=>document.querySelector(s),nav=$('nav'),menu=$('.menu');
menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open'));document.querySelectorAll('header a').forEach(a=>a.onclick=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded',false)});
$('#theme').onclick=()=>document.documentElement.classList.toggle('dark');
onscroll=()=>{let i=0;document.querySelectorAll('section').forEach((s,j)=>{if(s.getBoundingClientRect().top<innerHeight*.4)i=j});[...nav.children].forEach((a,j)=>a.classList.toggle('on',j===i))};
$('.track').innerHTML=['Python','React','Next.js','FastAPI','JavaScript','PostgreSQL','Docker','XGBoost','C++'].map(t=>'<span>'+t+'<i class=spark></i></span>').join('').repeat(2);
const data=[["EcoPulse AI","EcoPulse-AI","<path d=\"M15 85Q10 28 85 15Q87 86 15 85L62 42\"/>"],["EdgeAuth","edgeauth-offline-verification","<path d=\"M15 35V15H35M65 15H85V35M85 65V85H65M35 85H15V65M35 40V49M65 40V49M35 62Q50 77 65 62\"/>"],["DreamNest AI","dreamnest-ai-deploy","<path d=\"M10 48L50 12 90 48M22 39V85H78V39M43 85V60H57V85\"/>"]];
const steps=[['Pending','The file is waiting for a worker to pick it up.'],['Extracting','Read the document and pull out its text.'],['Chunking','Split long text into smaller passages for search.'],['Embedding','Represent each passage as numbers so the system can compare meaning.'],['Completed','The passages are ready to search when a student asks a question.']];
let phase=0;$('#next').onclick=()=>{phase=(phase+1)%5;$('#step').textContent='0'+(phase+1)+' / 05';$('#process').textContent=steps[phase][0];$('#explain').textContent=steps[phase][1];document.querySelectorAll('.state b').forEach((b,i)=>b.classList.toggle('lit',i<=phase));$('#next').textContent=phase===4?'Restart ↻':'Next step →'};
const options=document.querySelectorAll('.selector button');function renderLevel(i){const [sets,reps]=[[2,12],[3,10],[4,8]][i];options.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));$('#target').textContent=sets+' sets × '+reps+' reps';$('.reps').innerHTML=('<div>'+'<i></i>'.repeat(reps)+'</div>').repeat(sets)}
options.forEach((b,i)=>b.onclick=()=>renderLevel(i));renderLevel(0);
const more=[['Carbon-aware scheduling for AI jobs that can wait. The prototype pairs a web interface with a containerized worker and uses a fallback when electricity data is unavailable.','FastAPI · Redis · Docker · PostgreSQL'],['A team prototype for verifying workers offline. I worked on the vision pipeline. MediaPipe tracks challenges like blinking, then the app compares face embeddings and queues logs in SQLite for later sync.','Python · MediaPipe · dlib · SQLite'],['A room design prototype that pairs inspiration with budget-based shopping ideas and vendor ratings. The backend uses Express and MySQL, with JWT for authentication.','Express.js · MySQL · JWT']];
data.forEach(([name,repo,icon],i)=>{let a=document.createElement('article');a.innerHTML='<span class=tile><svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">'+icon+'</svg></span><small>0'+(i+3)+' / Prototype</small><h3>'+name+'</h3><p>'+more[i][0]+'</p><div class=tags>'+more[i][1].split(' · ').map(x=>'<span>'+x+'</span>').join('')+'</div><div class=links><a href="https://github.com/dishasinha2/'+repo+'">GitHub ↗</a></div>';$('#projects').append(a)});
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText('disha.sinha2612@gmail.com');$('#copy').textContent='Copied ✓'}catch{const range=document.createRange();range.selectNodeContents($('#email'));getSelection().removeAllRanges();getSelection().addRange(range);$('#copy').textContent='Selected · Ctrl+C'}setTimeout(()=>$('#copy').textContent='Copy email',2500)};
if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('inview');observer.unobserve(e.target)}}));document.querySelectorAll('.cell,.feature,.minor article,.job,.certs div').forEach(el=>observer.observe(el))}
const roles=[['Jul – Aug 2026','AI Summer Intern','Mirai School of Technology','Built Python exercises and experimented with a Streamlit and Gemini chatbot during an eight-week AI internship. Explored neural networks, natural language processing and computer vision.'],['Present','Sub-Head, Training & Placement','Dean Career Cloud · Bennett University','Help organize workshops and outreach for students preparing for placements.'],['2025 – 2026','Campus Ambassador','Entrepreneurship Development Cell · IIT Delhi','Connected students with entrepreneurship programs and events.'],['Jul – Aug 2024','HR Intern','CollegeTips.in','Supported candidate screening, onboarding and communication with hiring teams.']];
roles.forEach(([d,t,o,p])=>$('#jobs').innerHTML+='<div class=job><small>'+d+'</small><h3>'+t+'</h3><strong>'+o+'</strong><p>'+p+'</p></div>');
const sound=$('.sound'),label=$('#label');let voice;
function reset(){sound.classList.remove('playing');sound.setAttribute('aria-pressed','false');label.textContent='Hear intro';voice=null}
sound.onclick=()=>{if(voice){speechSynthesis.cancel();reset();return}const fallback=()=>{reset();location.hash='about'};if(!window.speechSynthesis)return fallback();voice=new SpeechSynthesisUtterance("Hi, I'm Disha Sinha, a computer science student at Bennett University. I build full stack applications and machine learning tools. Start with Study Orbit, the workspace I built to keep my study materials together, or explore Eco Pulse, a carbon aware scheduler for AI jobs.");voice.lang='en-IN';voice.onend=reset;voice.onerror=e=>e.error==='canceled'||e.error==='interrupted'?reset():fallback();sound.classList.add('playing');sound.setAttribute('aria-pressed','true');label.textContent='Stop intro';speechSynthesis.speak(voice)};
onpagehide=()=>{if(voice)speechSynthesis.cancel()};
const canvas=$('.knot'),ctx=canvas.getContext('2d'),{sin,cos,PI}=Math;let angle=.4,tilt=.24,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,drag=false,moved=false;
const mesh=Array.from({length:530},(_,i)=>{let t=i*PI/265,r=96+49*cos(3*t);return [r*cos(2*t),r*sin(2*t),57*sin(3*t)]});
const stamp=document.createElement('canvas');stamp.width=stamp.height=100;let pen=stamp.getContext('2d'),g=pen.createRadialGradient(34,26,1,50,50,50);['#fff','#eee','#898989','#252323','#0a0908','#aa9e93','#fff','#43403d'].forEach((c,i)=>g.addColorStop([0,.25,.47,.52,.65,.75,.9,1][i],c));pen.fillStyle=g;pen.beginPath();pen.arc(50,50,50,0,7);pen.fill();
function draw(){ctx.clearRect(0,0,410,410);mesh.map(([x,y,z])=>{let a=x*cos(angle)-z*sin(angle),b=x*sin(angle)+z*cos(angle);return [a,y*cos(tilt)-b*sin(tilt),b*cos(tilt)+y*sin(tilt)]}).sort((a,b)=>a[2]-b[2]).forEach(([x,y,z])=>{let s=1+z/1250;ctx.drawImage(stamp,205+(x-32)*s,205+(y-32)*s,64*s,64*s)})}
let prev=0;function tick(t){if(playing&&!drag&&scrollY<innerHeight*1.4&&t-prev>33){angle+=.013;tilt+=.005;draw();prev=t}requestAnimationFrame(tick)}draw();tick(0);
canvas.onpointerdown=e=>{drag=true;moved=false;canvas.setPointerCapture(e.pointerId)};canvas.onpointermove=e=>{if(drag){angle+=e.movementX*.02;tilt+=e.movementY*.02;moved=true;draw()}};canvas.onpointerup=()=>{drag=false;if(!moved)playing=!playing};canvas.onpointercancel=()=>drag=false;canvas.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();playing=!playing}};const chapters=[...document.querySelectorAll('.chapters article')],sheets=[...document.querySelectorAll('.sheet')],ticks=[...document.querySelectorAll('.ticks b')],progress=$('.progress'),baseScroll=onscroll;
let lastScene=-1;
function storyScroll(){
 baseScroll();
 let active=0,mid=innerHeight*(innerWidth<=760?.7:.52);
 chapters.forEach((ch,i)=>{if(ch.getBoundingClientRect().top<=mid)active=i});
 if(active!==lastScene){sheets.forEach((el,i)=>{el.classList.toggle('active',i===active);el.classList.toggle('past',i<active);ticks[i].classList.toggle('active',i===active)});lastScene=active}
 progress.style.transform='scaleX('+Math.min(1,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))+')'
}
onscroll=storyScroll;window.addEventListener('resize',storyScroll);storyScroll();
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){$('.hero').addEventListener('pointermove',event=>{if(event.pointerType==='mouse')$('.art').style.setProperty('--x',((event.clientX/innerWidth-.5)*22)+'px')})}

// Track gaze in the source image's units, including object-fit letterboxing.
(()=>{
  const face=$('.portrait'), layer=$('.gaze'), irises=layer.querySelectorAll('.iris');
  const title=$('.copy h1'), letters=[...title.querySelectorAll('span')];
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let x=0,y=0,tx=0,ty=0,frame=0,release;
  function animate(){
    x+=(tx-x)*.21; y+=(ty-y)*.21;
    irises.forEach(el=>el.setAttribute('transform','translate('+x.toFixed(2)+' '+y.toFixed(2)+')'));
    frame=Math.hypot(x-tx,y-ty)>.025?requestAnimationFrame(animate):0;
  }
  function aim(a,b){tx=a;ty=b;if(!frame)frame=requestAnimationFrame(animate)}
  function rest(){layer.classList.remove('tracking');aim(0,0)}
  function follow(e){
    if(reduced.matches)return;
    const box=face.getBoundingClientRect(), side=Math.min(box.width,box.height);
    if(!side||box.bottom<0||box.top>innerHeight)return;
    const dx=e.clientX-(box.left+box.width/2-side*73/1254);
    const dy=e.clientY-(box.bottom-side*862/1254);
    const distance=Math.hypot(dx,dy,side*.17);
    layer.classList.add('tracking');
    aim(15.5*dx/distance,6.8*dy/distance);
    clearTimeout(release);
    if(e.pointerType==='touch')release=setTimeout(rest,1200);
  }
  window.addEventListener('pointermove',follow,{passive:true});
  window.addEventListener('pointerdown',follow,{passive:true});
  document.documentElement.addEventListener('pointerleave',rest);
  window.addEventListener('blur',rest);
  window.addEventListener('scroll',rest,{passive:true});
  function settle(){letters.forEach(el=>{el.style.removeProperty('--lift');el.style.removeProperty('--lean')})}
  title.addEventListener('pointermove',e=>{
    if(reduced.matches)return;
    const box=title.getBoundingClientRect();
    letters.forEach(el=>{
      const cx=box.left+el.offsetLeft-title.offsetLeft+el.offsetWidth/2;
      const cy=box.top+el.offsetTop-title.offsetTop+el.offsetHeight/2;
      const delta=(e.clientX-cx)/(box.height*.32);
      const strength=Math.max(0,1-Math.hypot(delta,(e.clientY-cy)/(box.height*.52)));
      el.style.setProperty('--lift',(-.095*strength)+'em');
      el.style.setProperty('--lean',(delta*strength*14)+'deg');
    });
  });
  title.addEventListener('pointerleave',settle);
  title.addEventListener('pointercancel',settle);
  reduced.addEventListener('change',()=>{rest();settle()});
})();
