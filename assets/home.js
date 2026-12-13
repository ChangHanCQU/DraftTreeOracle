const $=s=>document.querySelector(s);
const all=s=>[...document.querySelectorAll(s)];
const root=document.documentElement;
const isZh=()=>root.lang==='zh';
function links(){
  all('[data-local]').forEach(a=>{
    const url=new URL(a.href);
    url.searchParams.set('lang',root.lang);
    a.href=url.href;
  });
}
links();
$('#lang').onclick=()=>{
  root.lang=isZh()?'en':'zh';
  const url=new URL(location.href);
  url.searchParams.set('lang',root.lang);
  history.replaceState(null,'',url);
  links();
  setAutomatic(automatic);
};
const svgNS='http://www.w3.org/2000/svg';
function make(parent,name,attrs,text){
  let el=document.createElementNS(svgNS,name);
  for(const [key,val] of Object.entries(attrs))el.setAttribute(key,val);
  if(text!==undefined)el.textContent=text;
  parent.appendChild(el);
  return el;
}
// Same ranked proposal tree and three rounds as the worked example in chapter six.
const vertices=[[35,123],[171,69],[171,159],[171,209],[310,24],[310,71],[310,118],[310,165],[310,212],[455,19],[455,62],[455,105],[455,165]];
const parentOf=[null,0,0,0,1,1,1,2,2,4,4,5,7];
const keep=new Set([1,2,4,5,6,9]);
const shape=i=>i===0?'root':keep.has(i)?'chosen':'dropped';
const graph=$('#network');
for(let i=1;i<vertices.length;i++){
  const [x,y]=vertices[parentOf[i]], [u,v]=vertices[i];
  const path='M'+x+' '+y+' C'+(x+60)+' '+y+' '+(u-60)+' '+v+' '+u+' '+v;
  make(graph,'path',{d:path,class:shape(i)});
  if(keep.has(i))make(graph,'path',{d:path,pathLength:100,class:'pulse',style:'--delay:'+((x-35)/280)+'s'});
}
vertices.forEach(([x,y],i)=>{
  const node=make(graph,'g',{class:'vertex '+shape(i),transform:'translate('+x+' '+y+')'});
  make(node,'circle',{r:i?15:17});
  make(node,'text',{y:5},i||'s');
});
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let phase=2, automatic=!reduced.matches, timer;
function render(n){
  phase=n;
  $('#solve').dataset.phase=n;
  ['progress','time','rate'].forEach((key,j)=>{
    $('#'+key).textContent=(n?['3.136','4.580','0.685']:['3.275','5.720','0.573'])[j];
  });
  all('[data-step]').forEach((b,i)=>b.setAttribute('aria-pressed',String(n===i)));
  all('.note p').forEach((p,i)=>p.hidden=n!==i);
}
function setAutomatic(value){
  automatic=value;
  clearInterval(timer);
  $('#solve').classList.toggle('still',!value);
  $('#auto span').textContent=value?'Ⅱ':'▶';
  $('#auto').setAttribute('aria-label',value?(isZh()?'暂停':'Pause'):(isZh()?'播放':'Play'));
  if(value)timer=setInterval(()=>{if(!document.hidden)render((phase+1)%3)},5600);
}
all('[data-step]').forEach((b,i)=>b.onclick=()=>{setAutomatic(false);render(i)});
$('#auto').onclick=()=>setAutomatic(!automatic);
reduced.addEventListener('change',()=>{if(reduced.matches)setAutomatic(false)});
render(automatic?0:2);
setAutomatic(automatic);
$('#copy').onclick=async()=>{
  const b=$('#copy'),pre=$('pre');
  try {
    await navigator.clipboard.writeText(pre.textContent);
    b.textContent=isZh()?'已复制':'Copied';
  } catch{
    const r=document.createRange(), s=window.getSelection();
    r.selectNodeContents(pre);s.removeAllRanges();s.addRange(r);
    b.textContent=isZh()?'已选中，请复制':'Selected for copying';
  }
  setTimeout(()=>b.innerHTML='<span class="en">Copy BibTeX</span><span class="zh">复制 BibTeX</span>',2200);
};
