const toggle=document.getElementById('languageToggle');
let current='en';
toggle.addEventListener('click',()=>{
  current=current==='en'?'zh':'en';
  document.body.classList.toggle('zh',current==='zh');
  document.documentElement.lang=current==='zh'?'zh-Hant':'en';
  document.querySelectorAll('[data-en][data-zh]').forEach(el=>{el.innerHTML=el.dataset[current];});
  toggle.textContent=current==='en'?'繁中':'EN';
});
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
document.getElementById('year').textContent=new Date().getFullYear();
