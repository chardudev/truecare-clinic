// active link on scroll
  const links=[...document.querySelectorAll('nav a')];
  const sections=['home','about','services'].map(id=>document.getElementById(id));
  window.addEventListener('scroll',()=>{
    let cur='home';
    sections.forEach(s=>{if(window.scrollY>=s.offsetTop-120)cur=s.id});
    links.forEach(l=>l.classList.toggle('active',l.getAttribute('href')==='#'+cur));
  });