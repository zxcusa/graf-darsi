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
/* Menyu va materiallar bloki menu.js da: shu yerdan yuklanadi */
(function(){const cs=document.currentScript,sc=document.createElement('script');sc.src=(cs&&cs.src?cs.src.replace(/common\.js.*$/,''):'')+'menu.js?v=4';document.head.appendChild(sc)})();
