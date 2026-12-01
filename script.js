document.querySelectorAll('img').forEach(img=>{
 const off=()=>img.classList.add('absent');
 img.addEventListener('error',off);
 if(img.complete&&img.naturalWidth===0)off();
});

// Menu mobile
const burger=document.querySelector('.burger'),menu=document.getElementById('menu');
burger.addEventListener('click',()=>{const o=menu.classList.toggle('ouvert');burger.setAttribute('aria-expanded',o)});

// Slider
const slides=[...document.querySelectorAll('.slide')],pts=document.querySelector('.pts');
let i=0,timer;
slides.forEach((_,k)=>{const b=document.createElement('button');b.setAttribute('aria-label','Diapositive '+(k+1));b.onclick=()=>{go(k);auto()};pts.appendChild(b)});
function go(n){i=(n+slides.length)%slides.length;slides.forEach((s,k)=>s.classList.toggle('on',k===i));[...pts.children].forEach((b,k)=>b.classList.toggle('on',k===i))}
function auto(){clearInterval(timer);if(!matchMedia('(prefers-reduced-motion:reduce)').matches)timer=setInterval(()=>go(i+1),6000)}
document.querySelector('.prev').onclick=()=>{go(i-1);auto()};
document.querySelector('.next').onclick=()=>{go(i+1);auto()};
go(0);auto();

// Vision / Valeurs / Axes
document.querySelectorAll('.trio button').forEach(b=>b.onclick=()=>document.getElementById(b.dataset.d).showModal());
document.querySelectorAll('dialog').forEach(d=>{
 d.querySelector('.fermer').onclick=()=>d.close();
 d.addEventListener('click',e=>{if(e.target===d)d.close()});
});


const fmt=n=>n.toLocaleString('fr-FR');
const io=new IntersectionObserver(es=>es.forEach(e=>{
 if(!e.isIntersecting)return;io.unobserve(e.target);
 const cible=+e.target.dataset.n,t0=performance.now(),d=1500;
 (function step(t){const p=Math.min((t-t0)/d,1);e.target.textContent=fmt(Math.round(cible*p));if(p<1)requestAnimationFrame(step)})(t0);
}),{threshold:.5});
document.querySelectorAll('[data-n]').forEach(el=>io.observe(el));

document.getElementById('nl').addEventListener('submit',e=>{
 e.preventDefault();const f=e.target,m=f.querySelector('.msg');
 if(!f.nom.value.trim()||!/^\S+@\S+\.\S+$/.test(f.email.value)){m.style.color='#c0392b';m.textContent='Renseignez un nom et un email valide.';return}
 m.style.color='';m.textContent='Merci, votre inscription est enregistrée.';f.reset();
});

// Retour en haut
const haut=document.querySelector('.haut');
addEventListener('scroll',()=>haut.style.display=scrollY>500?'block':'none');
haut.onclick=()=>scrollTo({top:0});
