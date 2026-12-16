const EMAIL='krutu223@gmail.com';
const tick=()=>{document.getElementById('clock').textContent=new Date().toLocaleTimeString('en-IN',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit',second:'2-digit'})};
tick();setInterval(tick,1000);
document.querySelectorAll('.folder').forEach(b=>b.onclick=()=>{
  const open=b.getAttribute('aria-expanded')!=='true';
  document.querySelectorAll('.folder').forEach(x=>x.setAttribute('aria-expanded',open&&x===b));
  document.querySelectorAll('[data-g]').forEach(c=>c.hidden=!(open&&c.dataset.g===b.dataset.f));
});
document.addEventListener('touchstart',()=>{},{passive:true});
document.getElementById('peek').onclick=()=>document.getElementById('cv').showModal();
document.addEventListener('click',e=>{
  const b=e.target.closest('.btn');
  if(!b)return;
  const r=b.getBoundingClientRect(),s=document.createElement('span');
  s.className='ripple';
  s.style.left=(e.clientX?e.clientX-r.left:r.width/2)+'px';
  s.style.top=(e.clientY?e.clientY-r.top:r.height/2)+'px';
  b.append(s);
  setTimeout(()=>s.remove(),600);
});
const copy=document.getElementById('copy');
copy.onclick=async()=>{
  try{await navigator.clipboard.writeText(EMAIL);copy.textContent='Email copied'}
  catch{copy.textContent=EMAIL}
};
