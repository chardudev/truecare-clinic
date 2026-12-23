// mobile menu
  const menuBtn=document.getElementById('menuBtn');
  const menu=document.getElementById('menu');
  menuBtn.addEventListener('click',()=>menu.classList.toggle('open'));
  menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>menu.classList.remove('open')));

  // active link on scroll
  const links=[...document.querySelectorAll('nav a')];
  const sections=['home','about','services'].map(id=>document.getElementById(id));
  window.addEventListener('scroll',()=>{
    let cur='home';
    sections.forEach(s=>{if(window.scrollY>=s.offsetTop-120)cur=s.id});
    links.forEach(l=>l.classList.toggle('active',l.getAttribute('href')==='#'+cur));
  });