
const bar=document.querySelector('.progress span');
const links=[...document.querySelectorAll('.guide a[href^="#"]')];
const secs=links.map(a=>document.querySelector(a.getAttribute('href'))).filter(Boolean);
function update(){
 const h=document.documentElement.scrollHeight-innerHeight;
 if(bar) bar.style.width=(h>0?Math.min(100,scrollY/h*100):0)+'%';
 let cur=secs[0];secs.forEach(s=>{if(s.getBoundingClientRect().top<145)cur=s});
 links.forEach(a=>a.classList.toggle('active',cur&&a.getAttribute('href')==='#'+cur.id));
}
addEventListener('scroll',update,{passive:true});update();
