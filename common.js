const $=id=>document.getElementById(id),NS='http://www.w3.org/2000/svg';
function mk(t,a,p){const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
const fm=n=>Math.round(n).toLocaleString('en').replace(/,/g,' ');
function count(el,to,ms){ms=ms||900;const st=performance.now();(function f(n){const k=Math.min(1,(n-st)/ms);el.textContent=fm(to*k);if(k<1)requestAnimationFrame(f)})(st)}
function venn(host,A,B){
 const s=mk('svg',{viewBox:'0 0 280 190',width:300},host),pos={},cnt={a:0,ab:0,b:0};
 mk('circle',{cx:105,cy:95,r:75,class:'va'},s);mk('circle',{cx:175,cy:95,r:75,class:'vb'},s);
 [[45,25,'A'],[235,25,'B']].forEach(([x,y,t])=>{mk('text',{x,y,class:'tx'},s).textContent=t});
 [...new Set([...A,...B])].sort().forEach(x=>{const ia=A.includes(x),ib=B.includes(x),k=ia&&ib?'ab':ia?'a':'b',cx={a:75,ab:140,b:205}[k],y=55+cnt[k]++*36;
  pos[x]=mk('circle',{cx,cy:y,r:14,class:'dot'},s);mk('text',{x:cx,y:y+5,class:'tx'},s).textContent=x});
 return pos}
(function(){
function init(){
const D=[["01","To‘plamlar va amallar"],["02","Kombinatorika haqida umumiy tushuncha"],["03","O‘rin almashtirish va guruhlash"],["04","Takroriy kombinatsiyalar"],["05","Paskal uchburchagi va Nyuton binomi"],["06","Algoritmlar"],["07","Hosil qiluvchi funksiyalar"],["08","8-dars"],["09","Graflar uchun ma’lumotlar tuzilmalari"],["10","10-dars"],["11","11-dars"],["12","12-dars"]];
const cur=(location.pathname.match(/dars-(\d\d)/)||[])[1];
const b=document.createElement('button');b.id='mb';b.textContent='☰ Darslar';
const p=document.createElement('div');p.id='mp';
const home=document.createElement('a');home.href='index.html';home.textContent='🏠 Bosh sahifa';p.appendChild(home);
D.forEach(d=>{const a=document.createElement('a');a.href='dars-'+d[0]+'.html';a.textContent=d[0]+'. '+d[1];if(d[0]===cur)a.className='cur';p.appendChild(a)});
b.onclick=e=>{e.stopPropagation();p.style.top=(b.getBoundingClientRect().bottom+6)+'px';p.classList.toggle('open')};
document.addEventListener('click',()=>p.classList.remove('open'));
const nav=document.querySelector('nav');
if(nav)nav.insertBefore(b,nav.firstChild);else{b.className='fx';document.body.appendChild(b)}
document.body.appendChild(p)}
if(document.body)init();else addEventListener('DOMContentLoaded',init)})();
