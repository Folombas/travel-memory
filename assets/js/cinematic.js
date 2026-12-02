(function(){"use strict";
var reduce=window.matchMedia("(prefers-reduced-motion:reduce)").matches;
function reveal(){if(reduce||!("IntersectionObserver"in window)){document.querySelectorAll("[data-cin-reveal]").forEach(function(n){n.style.opacity=1;n.style.transform="none"});return}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.style.opacity=1;e.target.style.transform="none";io.unobserve(e.target)}})},{threshold:.15});
document.querySelectorAll("[data-cin-reveal]").forEach(function(n){n.style.opacity=0;n.style.transform="translateY(40px)";n.style.transition="opacity 1s var(--cin-ease),transform 1s var(--cin-ease)";io.observe(n)})}
function parallax(){if(reduce)return;var imgs=document.querySelectorAll(".cin-parallax__img,.cin-hero__bg");window.addEventListener("scroll",function(){imgs.forEach(function(img){var r=img.parentElement.getBoundingClientRect();var p=(r.top/window.innerHeight)*30;img.style.transform="translate3d(0,"+p+"px,0)"})},{passive:true})}
function stickyNav(){var nav=document.querySelector(".cin-sticky-nav");if(!nav)return;var links=nav.querySelectorAll("a");var secs=[].map.call(links,function(l){return document.querySelector(l.getAttribute("href"))}).filter(Boolean);
if(!("IntersectionObserver"in window))return;
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(l){l.classList.toggle("is-active",l.getAttribute("href")==="#"+e.target.id)})}})},{rootMargin:"-40% 0px -55% 0px"});
secs.forEach(function(s){io.observe(s)})}
document.addEventListener("DOMContentLoaded",function(){reveal();parallax();stickyNav()});
})();
