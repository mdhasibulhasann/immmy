const envelope=document.getElementById('envelope'), inside=document.getElementById('inside'), music=document.getElementById('bgMusic'), musicToggle=document.getElementById('musicToggle');
let opened=false;
function musicLabel(t){musicToggle.querySelector('span').textContent=t}
function playMusic(){music.volume=.42;music.play().then(()=>musicLabel('Music on')).catch(()=>musicLabel('Tap for music'))}
function toggleMusic(){if(music.paused){playMusic()}else{music.pause();musicLabel('Music off')}}
musicToggle.addEventListener('click',toggleMusic);
window.addEventListener('load',()=>playMusic());
function openEnvelope(){
 if(opened)return;opened=true;envelope.classList.add('open');document.querySelector('.intro').classList.add('opened');
 const plane=document.createElementNS('http://www.w3.org/2000/svg','svg');plane.setAttribute('viewBox','0 0 120 90');plane.classList.add('opening-plane');plane.innerHTML='<path d="M8 39 111 5 78 82 57 54 8 39Z"/><path d="m8 39 103-34-54 49-19 28 8-28"/><path d="m57 54 54-49"/>';document.body.appendChild(plane);setTimeout(()=>plane.remove(),2500);
 playMusic();document.getElementById('tapHint').textContent='Your birthday surprise is here!';
 setTimeout(()=>{document.getElementById('scrollPrompt').classList.add('show');document.getElementById('tapHint').textContent='';},1450);
 setTimeout(()=>{inside.classList.remove('hidden');observe();},1850);
}
envelope.addEventListener('click',openEnvelope);envelope.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openEnvelope()}});
function observe(){const io=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');io.unobserve(entry.target)}}),{threshold:.12,rootMargin:'0px 0px -30px 0px'});document.querySelectorAll('#inside .reveal').forEach(el=>io.observe(el))}
const candles=[...document.querySelectorAll('.candle')],wish=document.getElementById('wishMessage');
candles.forEach(c=>c.addEventListener('click',()=>{c.classList.add('out');if(candles.every(x=>x.classList.contains('out'))){wish.textContent='Wish made! May this year be your loveliest one yet. ✨';burst()}else{wish.textContent=`${candles.filter(x=>x.classList.contains('out')).length} down… keep going, birthday girl!`}}));
function burst(){const symbols=['✦','✧','♡','☆','〰'];for(let i=0;i<48;i++){const e=document.createElement('span');e.className='confetti';e.textContent=symbols[i%symbols.length];e.style.left=Math.random()*100+'vw';e.style.top='-25px';e.style.fontSize=(12+Math.random()*17)+'px';e.style.color=['#e6c987','#f4eadb','#c9a45c','#e7a4aa'][i%4];e.style.setProperty('--dx',(Math.random()-.5)*180+'px');document.body.appendChild(e);setTimeout(()=>e.remove(),2400)}}
