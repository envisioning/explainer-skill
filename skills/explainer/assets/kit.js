/* Envisioning explainer kit: https://github.com/envisioning/explainer-skill */
const NS='http://www.w3.org/2000/svg';
/* Theme and accent come from the embed URL: ?theme=light|dark&accent=<hex>. Default dark and the brand lime. */
const KP=new URLSearchParams(location.search),LIGHT=KP.get('theme')==='light';
const KA=/^[0-9a-f]{6}$/i.test(KP.get('accent')||'')?'#'+KP.get('accent'):'#D6F249';
/* On a light panel the accent is darkened so it keeps contrast against the pale ground. */
const kdark=(h,k)=>'#'+[1,3,5].map(i=>Math.round(parseInt(h.slice(i,i+2),16)*k).toString(16).padStart(2,'0')).join('');
const kluma=h=>{const[r,g,b]=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);return .2126*r+.7152*g+.0722*b};
const L=LIGHT&&kluma(KA)>.45?kdark(KA,.62):KA,W=LIGHT?'#1c1d24':'#f2f5f9',BG=LIGHT?'#eef0f3':'#25262e';
document.documentElement.classList.toggle('light',LIGHT);
/* ?flat=1: no panel, the drawing sits on the host page. */
document.documentElement.classList.toggle('flat',KP.get('flat')==='1');
/* ?text=0: the host page shows the headline and caption as its own text. */
document.documentElement.classList.toggle('notext',KP.get('text')==='0');
/* ?labels=0: the drawing alone, for a host too narrow to read its labels. */
document.documentElement.classList.toggle('nolabels',KP.get('labels')==='0');
/* The frame's colour scheme must match the page's, or the browser paints an opaque ground behind the rounded corners. */
document.documentElement.style.colorScheme=LIGHT?'light':'dark';document.documentElement.style.setProperty('--ac',L);
/* SPEED scales every motion. 0.6 = the house pace. */
const SPEED=0.6;
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const el=(p,t,a,x)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(x!=null)e.textContent=x;p.appendChild(e);return e};
const R=(a,b)=>a+Math.random()*(b-a);
/* grid that fades toward the panel edges */
const grid=(s,w,h)=>{const id='gf'+Math.random().toString(36).slice(2,7);const d=el(s,'defs',{});
 const rg=el(d,'radialGradient',{id:id+'r',cx:'50%',cy:'50%',r:'60%'});el(rg,'stop',{offset:'0','stop-color':'#fff','stop-opacity':1});el(rg,'stop',{offset:'.55','stop-color':'#fff','stop-opacity':.6});el(rg,'stop',{offset:'1','stop-color':'#fff','stop-opacity':0});
 const m=el(d,'mask',{id:id,maskUnits:'userSpaceOnUse',x:0,y:0,width:w,height:h});el(m,'rect',{x:0,y:0,width:w,height:h,fill:`url(#${id}r)`});
 const g=el(s,'g',{mask:`url(#${id})`});for(let x=0;x<=w;x+=20)el(g,'line',{class:'g',x1:x,y1:0,x2:x,y2:h});for(let y=0;y<=h;y+=20)el(g,'line',{class:'g',x1:0,y1:y,x2:w,y2:y});queueMicrotask(()=>calm(s,m,w*h));return g};
/* Outlined boxes let the grid through at half strength. The grid's mask does it, so no box needs a ground colour and nothing drawn earlier is veiled. A box that moves takes its patch along; boxes in a moved group and frames around most of the drawing are left alone. */
const calm=(s,m,area)=>{for(const r of s.querySelectorAll('rect.h,rect.hf')){if(r.closest('defs')||+r.getAttribute('width')*+r.getAttribute('height')>area*.4)continue;
 let p=r.parentNode;while(p!==s&&!p.hasAttribute('transform'))p=p.parentNode;if(p!==s)continue;
 const c=el(m,'rect',{fill:'#000','fill-opacity':.5}),A=['x','y','width','height','rx','ry','transform','opacity'],sync=()=>{for(const a of A){const v=r.getAttribute(a);v==null?c.removeAttribute(a):c.setAttribute(a,v)}};
 sync();new MutationObserver(sync).observe(r,{attributes:true,attributeFilter:A})}};
/* station(p,x,y,w,h): a box where work happens. Call the result with 0..1 while the subject is inside (edge, light fill and a line that fills along the foot), and with null when it is idle. */
const station=(p,x,y,w,h)=>{const b=el(p,'rect',{class:'h',x,y,width:w,height:h,rx:4}),f=el(p,'path',{class:'lm',opacity:0});
 return k=>{const on=k!=null;b.classList.toggle('busy',on);f.setAttribute('opacity',on?1:0);if(on)f.setAttribute('d',`M${x+10} ${y+h-6}H${x+10+(w-20)*Math.max(0,Math.min(1,k))}`)}};
const atom=(p,x,y,r=3,c=L)=>{const g=el(p,'g',{transform:`translate(${x},${y})`});el(g,'circle',{r:r*3,fill:c,opacity:.13});el(g,'circle',{r:r*1.8,fill:c,opacity:.22});el(g,'circle',{r,fill:c});return g};
const tag=(p,x,y,lx,ly,t,c='')=>{el(p,'path',{class:'h',d:`M${x} ${y}L${lx} ${ly}`});el(p,'circle',{cx:x,cy:y,r:1.8,fill:W});el(p,'text',{x:lx+(lx>x?4:-4),y:ly+3,'text-anchor':lx>x?'start':'end',class:c},t)};
const hex=(x,y,r)=>[...Array(6)].map((_,i)=>`${x+r*Math.cos(Math.PI/3*i+Math.PI/6)},${y+r*Math.sin(Math.PI/3*i+Math.PI/6)}`).join(' ');
const blob=(r,n=8)=>[...Array(n)].map((_,k)=>{const a=k/n*Math.PI*2,q=r*R(.7,1.1);return `${Math.cos(a)*q},${Math.sin(a)*q}`}).join(' ');
/* loop(f): f(t,dt). t counts frames at house pace; dt is the per-frame step. Reduced motion draws one late frame. */
/* cycle(n): one full cycle of the drawing is n units of t. The kit draws the same progress line on every panel. */
let CYC=0,CYB=null;
/* The cycle shows as a very small ring in the bottom right corner, with no text and no row of its own. The arc is a path, not a dash pattern. */
let RATE=SPEED;const cycle=n=>{let b=null;for(const T of [15,30])for(let k=1;k<=8;k++){const r=k*n/(T*60),e=Math.abs(Math.log(r/SPEED));if(!b||e<b.e)b={T,k,r,e}}RATE=b.r;CYC=b.k*n;const m=document.querySelector('main');if(!m||RM||CYB)return;const w=document.createElement('div');w.className='cy';m.appendChild(w);
 const s=el(w,'svg',{viewBox:'0 0 12 12',width:12,height:12,'aria-hidden':'true'});el(s,'circle',{cx:6,cy:6,r:5,class:'cyt'});CYB=el(s,'path',{class:'cya'})};
const cyArc=k=>{const a=k*2*Math.PI-1e-4,x=6+5*Math.sin(a),y=6-5*Math.cos(a);return `M6 1A5 5 0 ${k>.5?1:0} 1 ${x.toFixed(2)} ${y.toFixed(2)}`};
const loop=f=>{let t=0;if(RM){for(let i=0;i<400;i++){t+=SPEED;f(t,SPEED)}return}const s=()=>{t+=RATE;f(t,RATE);if(CYB&&CYC)CYB.setAttribute('d',cyArc((t%CYC)/CYC));requestAnimationFrame(s)};s()};
/* tells a host page the panel's height, so an iframe needs no scroll bar */
(()=>{const post=()=>{const m=document.querySelector('main');if(!m||window.parent===window)return;window.parent.postMessage({type:'envisioning-explainer-height',src:location.pathname,height:m.getBoundingClientRect().height},'*')};addEventListener('load',post);addEventListener('resize',post);if(window.ResizeObserver)addEventListener('load',()=>new ResizeObserver(post).observe(document.querySelector('main')))})();
