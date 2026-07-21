// scroll reveal
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){ e.target.classList.add('visible'); io.unobserve(e.target); }
  });
}, { threshold: 0.12 });
revealEls.forEach(el=>io.observe(el));

// header scroll state
const header = document.getElementById('siteHeader');
window.addEventListener('scroll', ()=>{
  header.classList.toggle('scrolled', window.scrollY > 8);
});

// mobile menu (simple toggle -> reveal nav links as a stacked panel)
const menuBtn = document.querySelector('.menu-btn');
const navlinks = document.querySelector('.navlinks');
menuBtn.addEventListener('click', ()=>{
  const open = navlinks.style.display === 'flex';
  navlinks.style.display = open ? 'none' : 'flex';
  navlinks.style.cssText += open ? '' : 'position:absolute;top:64px;left:0;right:0;flex-direction:column;background:var(--bg-2);padding:20px 24px;border-bottom:1px solid var(--border);align-items:flex-start;gap:16px;';
});
navlinks.querySelectorAll('a').forEach(a=>a.addEventListener('click', ()=>{
  if(window.innerWidth <= 860){ navlinks.style.display = 'none'; }
}));
