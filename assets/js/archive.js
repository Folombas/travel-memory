window.TM=window.TM||{};(function(){"use strict";
var CH=[
{n:1,id:"turkey-2017",title:"Турция, весна 2017",flag:"🇹🇷",href:"trips/turkey-2017.html",ready:true,days:7},
{n:2,id:"dominican-2017",title:"Доминикана, лето 2017",flag:"🇩🇴",href:"trips/dominican-2017.html",ready:true,days:8},
{n:3,id:"balkans-2018",title:"Балканы, лето 2018",flag:"🇦🇱",href:null,ready:false,days:0},
{n:4,id:"thailand-2018",title:"Таиланд, НГ 2018–2019",flag:"🇹🇭",href:null,ready:false,days:0},
{n:5,id:"philippines-2019",title:"Филиппины, лето 2019",flag:"🇵🇭",href:null,ready:false,days:0},
{n:6,id:"vietnam-2019",title:"Вьетнам, осень 2019",flag:"🇻🇳",href:null,ready:false,days:0},
{n:7,id:"spain-2020",title:"Испания, весна 2020",flag:"🇪🇸",href:null,ready:false,days:0}];
var KEY="tm-read-progress";
var body=document.body,page=body.dataset.page,trip=body.dataset.trip;
var pre=page==="longread"?"../":"";
function load(){try{return JSON.parse(localStorage.getItem(KEY)||"null")}catch(e){return null}}
function save(o){try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}}
function ready(){return CH.filter(function(c){return c.ready})}
function el(t,c,x){var n=document.createElement(t);if(c)n.className=c;if(x!=null)n.textContent=x;return n}
function ring(done,total){
 var r=52,c=2*Math.PI*r,off=c*(1-done/total);
 return '<svg viewBox="0 0 128 128" class="ring__svg" aria-hidden="true"><circle cx="64" cy="64" r="'+r+'" class="ring__track"/><circle cx="64" cy="64" r="'+r+'" class="ring__bar" stroke-dasharray="'+c.toFixed(1)+'" stroke-dashoffset="'+off.toFixed(1)+'"/></svg><span class="ring__label"><b>'+done+'</b>/'+total+'<i>глав</i></span>'}
function home(){
 var host=document.getElementById("about");if(!host||document.getElementById("archive"))return;
 var done=ready().length,sec=el("section","section");sec.id="archive";
 sec.innerHTML='<div class="section__head reveal"><p class="label-lg">Состояние архива</p><h2 class="headline-lg">Оцифровано '+done+' из '+CH.length+' глав</h2><p class="body-lg">Каждая глава — это посты ВК, скрины и видео, разобранные по разделам. Остальные ждут своей очереди.</p></div>'+
 '<div class="archive-panel reveal"><div class="ring">'+ring(done,CH.length)+'</div>'+
 '<ul class="status-list">'+CH.map(function(c){
   return '<li class="status-row'+(c.ready?" is-ready":"")+'"><span class="status-row__flag">'+c.flag+'</span><span class="status-row__title">'+c.title+'</span>'+
   (c.ready?'<a class="chip chip-sea" href="'+c.href+'">лонгрид готов →</a>':'<span class="chip">ожидает оцифровки</span>')+'</li>'}).join("")+'</ul>'+
 '<div class="archive-stats"><span class="chip chip-sand">15 дней в двух главах</span><span class="chip">2 страны</span><span class="chip chip-sea">9 карточек сериала</span><span class="chip">7 реальных кадров</span></div></div>';
 host.parentNode.insertBefore(sec,host);
 var nav=document.querySelector(".m3-appbar__nav");
 if(nav&&!nav.querySelector('[href="#archive"]')){var a=el("a",null,"Архив");a.href="#archive";nav.insertBefore(a,nav.firstChild)}
 var p=load(),acts=document.querySelector(".hero-actions");
 if(p&&acts&&p.id){var c=CH.filter(function(x){return x.id===p.id})[0];
  if(c&&c.ready&&!acts.querySelector(".resume")){
   var b=el("a","m3-btn m3-btn--tonal m3-btn--lg resume","▶ Продолжить: "+c.flag+" "+Math.round(p.pct||0)+"%");
   b.href=c.href;b.addEventListener("click",function(){try{sessionStorage.setItem("tm-resume",JSON.stringify({id:p.id,y:p.y}))}catch(e){}});
   acts.appendChild(b)}}
 if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("is-visible");io.unobserve(e.target)}})},{threshold:.12});
  sec.querySelectorAll(".reveal").forEach(function(n){io.observe(n)})}else{sec.querySelectorAll(".reveal").forEach(function(n){n.classList.add("is-visible")})}}
function chapter(){
 var art=document.querySelector(".longread");if(!art)return;
 var words=(art.textContent||"").trim().split(/\s+/).length,mins=Math.max(1,Math.round(words/180));
 var idx=-1;CH.forEach(function(c,i){if(c.id===trip)idx=i});
 var cur=CH[idx]||CH[0],list=ready(),pos=-1;list.forEach(function(c,i){if(c.id===trip)pos=i});
 var prev=pos>0?list[pos-1]:null,next=pos>=0&&pos<list.length-1?list[pos+1]:null;
 var foot=document.querySelector(".longread-footer");
 var nav=el("nav","pager reveal");nav.setAttribute("aria-label","Навигация по главам");
 nav.innerHTML=(prev?'<a class="pager__side" href="'+pre+prev.href+'"><i>←</i><span>Глава '+prev.n+' · '+prev.title+'</span></a>':'<a class="pager__side" href="'+pre+'index.html"><i>←</i><span>Все главы</span></a>')+
 '<div class="pager__mid"><span class="pager__now">'+cur.flag+' Глава '+cur.n+' из '+CH.length+'</span><span class="pager__time">~'+mins+' мин чтения</span><span class="pager__hint">Alt + ← / →</span></div>'+
 (next?'<a class="pager__side pager__side--next" href="'+pre+next.href+'"><span>Глава '+next.n+' · '+next.title+'</span><i>→</i></a>':'<a class="pager__side pager__side--next" href="'+pre+'index.html"><span>Все главы</span><i>→</i></a>');
 if(foot)foot.parentNode.insertBefore(nav,foot);else art.appendChild(nav);
 nav.classList.add("is-visible");
 document.addEventListener("keydown",function(e){
  if(!e.altKey||e.ctrlKey||e.metaKey)return;
  if(e.key==="ArrowLeft"&&prev){e.preventDefault();location.href=pre+prev.href}
  if(e.key==="ArrowRight"){e.preventDefault();location.href=next?pre+next.href:pre+"index.html"}});
 var t=null;
 function tick(){var max=document.documentElement.scrollHeight-innerHeight;
  save({id:trip,y:Math.round(scrollY),pct:max>0?Math.min(100,scrollY/max*100):0,title:cur.title,ts:Date.now()})}
 addEventListener("scroll",function(){clearTimeout(t);t=setTimeout(tick,400)},{passive:true});
 addEventListener("beforeunload",tick);
 try{var r=JSON.parse(sessionStorage.getItem("tm-resume")||"null");
  if(r&&r.id===trip){sessionStorage.removeItem("tm-resume");setTimeout(function(){scrollTo({top:r.y,behavior:"auto"})},60)}}catch(e){}}
document.addEventListener("DOMContentLoaded",function(){if(page==="home")home();else if(page==="longread")chapter()});
window.TM.archive={chapters:CH,progress:load};
})();
