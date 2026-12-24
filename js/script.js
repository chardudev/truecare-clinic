// active link on scroll
  const links=[...document.querySelectorAll('nav a')];
  const sections=['home','about','services'].map(id=>document.getElementById(id));
  window.addEventListener('scroll',()=>{
    let cur='home';
    sections.forEach(s=>{if(window.scrollY>=s.offsetTop-120)cur=s.id});
    links.forEach(l=>l.classList.toggle('active',l.getAttribute('href')==='#'+cur));
  });

// language switch: Chinese text lives in data-zh next to the English text
  const langBtn=document.getElementById('lang');
  const texts=[...document.querySelectorAll('[data-zh]')].map(el=>{
    const prop={IMG:'alt',IFRAME:'title'}[el.tagName]||'innerHTML';
    return {el,prop,en:el[prop],zh:el.dataset.zh};
  });
  function setLang(lang){
    texts.forEach(t=>{t.el[t.prop]=t[lang]});
    document.documentElement.lang=lang==='zh'?'zh-Hans':'en';
    langBtn.textContent=lang==='zh'?'English':'中文';
    langBtn.lang=lang==='zh'?'en':'zh-Hans';
  }
  let lang='en';
  try{if(localStorage.getItem('lang')==='zh')lang='zh'}catch(e){}
  if(lang==='zh')setLang(lang);
  langBtn.addEventListener('click',()=>{
    lang=lang==='zh'?'en':'zh';
    setLang(lang);
    try{localStorage.setItem('lang',lang)}catch(e){}
  });
