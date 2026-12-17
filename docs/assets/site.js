document.addEventListener('DOMContentLoaded',()=>{
 const btn=document.querySelector('.menu'),nav=document.querySelector('.nav');
 if(btn&&nav){btn.addEventListener('click',()=>{let b=nav.classList.toggle('open');btn.setAttribute('aria-expanded',String(b));btn.textContent=b?'Close':'Menu'});}
 const search=document.getElementById('search'),year=document.getElementById('year'),type=document.getElementById('type'),count=document.getElementById('count');
 if(search&&year&&type){const filter=()=>{let n=0;document.querySelectorAll('.paper').forEach(p=>{const show=p.textContent.toLowerCase().includes(search.value.trim().toLowerCase())&&(!year.value||p.dataset.year===year.value)&&(!type.value||p.dataset.type===type.value);p.hidden=!show;if(show)n++});document.querySelectorAll('.year-group').forEach(g=>g.hidden=!g.querySelector('.paper:not([hidden])'));count.textContent=n+' '+(n===1?'publication':'publications')+' shown';};[search,year,type].forEach(el=>el.addEventListener('input',filter));filter();}
});
