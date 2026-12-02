window.TM=window.TM||{};(function(){"use strict";
var reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function parallax(){var bg=document.querySelector(".hy-hero-bg");if(!bg||reduce)return;
 window.addEventListener("scroll",function(){var y=window.scrollY;bg.style.transform="translate3d(0,"+(y*0.18)+"px,0)"},{passive:true})}
function rail(){var nav=document.querySelector(".hy-rail");if(!nav||!("IntersectionObserver"in window))return;
 var links=nav.querySelectorAll("a");
 var secs=[].map.call(links,function(l){return document.querySelector(l.getAttribute("href"))}).filter(Boolean);
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(l){l.classList.toggle("is-active",l.getAttribute("href")==="#"+e.target.id)})}})},{rootMargin:"-40% 0px -55% 0px"});
 secs.forEach(function(s){io.observe(s)})}
function dragScroll(){var el=document.querySelector(".yacht-route");if(!el)return;
 var down=false,startX=0,startL=0;
 el.addEventListener("pointerdown",function(e){down=true;startX=e.clientX;startL=el.scrollLeft;el.setPointerCapture(e.pointerId)});
 el.addEventListener("pointermove",function(e){if(!down)return;el.scrollLeft=startL-(e.clientX-startX)});
 ["pointerup","pointercancel","pointerleave"].forEach(function(ev){el.addEventListener(ev,function(){down=false})})}
document.addEventListener("DOMContentLoaded",function(){parallax();rail();dragScroll()});
window.TM.hybrid={parallax:parallax,rail:rail};
})();
