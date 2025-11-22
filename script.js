const cursorGlow=document.getElementById('cursor-glow');
const cursorCanvas=document.getElementById('cursorCanvas');
const heroCanvas=document.getElementById('heroParticles');
const cube=document.getElementById('neonCube');
const cubeToggle=document.getElementById('cubeToggle');
const typewriterEl=document.getElementById('typewriter');
const modal=document.getElementById('projectModal');
const modalTitle=document.getElementById('modalTitle');
const modalDesc=document.getElementById('modalDesc');
const modalAnimation=document.getElementById('modalAnimation');
const modalBackdrop=document.getElementById('modalBackdrop');
const modalClose=document.getElementById('modalClose');
let cubeRotating=true;
let mx=0,my=0;

function setCursorGlow(e){mx=e.clientX;my=e.clientY;cursorGlow.style.left=mx-150+'px';cursorGlow.style.top=my-150+'px'}
window.addEventListener('mousemove',setCursorGlow);

function neonTrailInit(){const ctx=cursorCanvas.getContext('2d');let w,h;function resize(){w=cursorCanvas.width=window.innerWidth;h=cursorCanvas.height=window.innerHeight}resize();window.addEventListener('resize',resize);const particles=[];function add(x,y){particles.push({x,y,vx:(Math.random()-.5)*1.2,vy:(Math.random()-.5)*1.2,life:1,size:Math.random()*6+3,color:['#a45bff','#ff2da4','#2fffdc'][Math.floor(Math.random()*3)]})}
window.addEventListener('mousemove',e=>{for(let i=0;i<3;i++)add(e.clientX+(Math.random()-0.5)*12,e.clientY+(Math.random()-0.5)*12)});
function loop(){ctx.clearRect(0,0,w,h);for(let i=particles.length-1;i>=0;i--){const p=particles[i];p.x+=p.vx;p.y+=p.vy;p.life-=0.02;p.size*=0.98;if(p.life<=0)particles.splice(i,1);else{const g=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.size);g.addColorStop(0,p.color);g.addColorStop(1,'rgba(0,0,0,0)');ctx.globalCompositeOperation='lighter';ctx.fillStyle=g;ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill();ctx.globalCompositeOperation='source-over'}}requestAnimationFrame(loop)}
loop()}
neonTrailInit();

function heroParticlesInit(){const ctx=heroCanvas.getContext('2d');let w,h;function resize(){w=heroCanvas.width=heroCanvas.clientWidth;h=heroCanvas.height=heroCanvas.clientHeight}resize();window.addEventListener('resize',resize);const particles=[];for(let i=0;i<120;i++){particles.push({x:Math.random()*w,y:h*Math.random(),speed:.6+Math.random()*1.4,size:1+Math.random()*2,color:['#a45bff','#ff2da4','#2fffdc'][Math.floor(Math.random()*3)]})}
function loop(){ctx.clearRect(0,0,w,h);particles.forEach(p=>{p.y-=p.speed;if(p.y<0){p.y=h;p.x=Math.random()*w;p.speed=.6+Math.random()*1.4}ctx.shadowBlur=18;ctx.shadowColor=p.color;ctx.fillStyle=p.color;ctx.globalAlpha=.7;ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1});requestAnimationFrame(loop)}
loop()}
heroParticlesInit();

cubeToggle.addEventListener('click',()=>{cubeRotating=!cubeRotating;cube.style.animation=cubeRotating?'cuberoll 10s linear infinite':'none'});

function typewriter(lines,speed){let i=0,j=0;function tick(){if(i>=lines.length){return}const line=lines[i];typewriterEl.textContent=line.slice(0,j);j++;if(j>line.length){i++;j=0;setTimeout(tick,1000)}else{setTimeout(tick,speed)}}tick()}
typewriter(["Designing cyber-neon experiences","Building intelligent ML systems","Crafting data-driven products"],45);

function revealOnScroll(){const elms=[...document.querySelectorAll('.reveal')];const io=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible')}})},{threshold:.2});elms.forEach(el=>io.observe(el))}
revealOnScroll();

function skillBars(){const bars=[...document.querySelectorAll('.bar')];const io=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible')}})},{threshold:.6});bars.forEach(b=>io.observe(b))}
skillBars();

function tiltInit(){const tiltEls=[...document.querySelectorAll('.tilt')];tiltEls.forEach(el=>{let rx=0,ry=0;const rect=()=>el.getBoundingClientRect();function onMove(e){const r=rect();const x=e.clientX-r.left;const y=e.clientY-r.top;const dx=(x/r.width-.5)*2;const dy=(y/r.height-.5)*2;rx=-dy*8;ry=dx*8;el.style.transform=`perspective(600px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(10px)`}
function onLeave(){el.style.transform='perspective(600px) rotateX(0) rotateY(0) translateZ(0)'}
el.addEventListener('mousemove',onMove);el.addEventListener('mouseleave',onLeave)});
document.addEventListener('mousemove',e=>{tiltEls.forEach(el=>{const r=el.getBoundingClientRect();const cx=r.left+r.width/2;const cy=r.top+r.height/2;const dist=Math.hypot(e.clientX-cx,e.clientY-cy);if(dist<180){el.style.transform='translateZ(12px)'}})})}
tiltInit();

function rippleInit(){document.querySelectorAll('.btn').forEach(btn=>{btn.addEventListener('click',e=>{const r=document.createElement('span');r.className='ripple';const rect=btn.getBoundingClientRect();const x=e.clientX-rect.left;const y=e.clientY-rect.top;const size=Math.max(rect.width,rect.height);r.style.left=x+'px';r.style.top=y+'px';r.style.width=size+'px';r.style.height=size+'px';r.style.background='radial-gradient(circle, rgba(255,45,164,.5), transparent 60%)';btn.appendChild(r);setTimeout(()=>r.remove(),600)})})}
rippleInit();

function dynamicBackground(){let tx=0,ty=0;window.addEventListener('mousemove',e=>{tx=(e.clientX/window.innerWidth-.5)*2;ty=(e.clientY/window.innerHeight-.5)*2;document.body.style.backgroundPosition=`${tx*20}px ${ty*20}px`})}
dynamicBackground();

function parallax(){const skyline=document.querySelector('.skyline');window.addEventListener('mousemove',()=>{skyline.style.transform=`translateY(${(my/window.innerHeight)*10}px)`});window.addEventListener('scroll',()=>{const s=window.scrollY;document.querySelector('.neon-sweep').style.transform=`rotate(8deg) translateY(${s*.06}px)`})}
parallax();

function projectsInit(){document.querySelectorAll('.project-card').forEach(card=>{card.addEventListener('click',()=>{modal.classList.add('show');modalTitle.textContent=card.dataset.title;modalDesc.textContent=card.dataset.desc;modalAnimation.innerHTML='';const anim=document.createElement('div');anim.style.width='100%';anim.style.height='100%';anim.style.borderRadius='14px';anim.style.background='conic-gradient(from 0deg, #a45bff, #ff2da4, #2fffdc, #a45bff)';anim.style.animation='spin 3s linear infinite';modalAnimation.appendChild(anim)})});modalBackdrop.addEventListener('click',()=>modal.classList.remove('show'));modalClose.addEventListener('click',()=>modal.classList.remove('show'));const style=document.createElement('style');style.textContent='@keyframes spin{to{transform:rotate(360deg)}}';document.head.appendChild(style)}
projectsInit();

function contactForm(){const form=document.querySelector('.contact-form');const send=document.getElementById('sendBtn');form.addEventListener('submit',e=>{e.preventDefault();send.textContent='Sent';setTimeout(()=>{send.textContent='Send Message'},2000)})}
contactForm();

function resumeTilt(){const btn=document.getElementById('resumeDownload');btn.addEventListener('mousemove',e=>{const r=btn.getBoundingClientRect();const dx=(e.clientX-r.left)/r.width-.5;const dy=(e.clientY-r.top)/r.height-.5;btn.style.transform=`perspective(600px) rotateX(${dy*-10}deg) rotateY(${dx*10}deg)`});btn.addEventListener('mouseleave',()=>btn.style.transform='perspective(600px)')}
resumeTilt();

function scrollZoomProjects(){const io=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.style.transform='translateZ(32px) scale(1.03)'}})},{threshold:.5});document.querySelectorAll('.project-card').forEach(c=>io.observe(c))}
scrollZoomProjects();

function ambientSparks(){const root=document.body;setInterval(()=>{const s=document.createElement('div');s.style.position='fixed';s.style.left=Math.random()*window.innerWidth+'px';s.style.top=Math.random()*window.innerHeight+'px';s.style.width='2px';s.style.height='2px';s.style.background=['#a45bff','#ff2da4','#2fffdc'][Math.floor(Math.random()*3)];s.style.boxShadow='0 0 16px '+s.style.background;s.style.opacity='.9';root.appendChild(s);setTimeout(()=>s.remove(),500)},400)}
ambientSparks();

function nearLift(){document.addEventListener('mousemove',e=>{document.querySelectorAll('.project-card,.skill-badge').forEach(el=>{const r=el.getBoundingClientRect();const cx=r.left+r.width/2;const cy=r.top+r.height/2;const dist=Math.hypot(e.clientX-cx,e.clientY-cy);const lift=Math.max(0,180-dist)/18;el.style.transform=`translateZ(${lift}px)`})})}
nearLift();