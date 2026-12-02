window.TM=window.TM||{};(function(){"use strict";
var reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function ripple(e){if(reduce)return;var t=e.currentTarget,r=t.getBoundingClientRect(),d=Math.max(r.width,r.height),s=document.createElement("span");s.className="m3-ripple";s.style.width=s.style.height=d+"px";s.style.left=(e.clientX-r.left-d/2)+"px";s.style.top=(e.clientY-r.top-d/2)+"px";t.appendChild(s);setTimeout(function(){s.remove()},650)}
function initRipples(){document.querySelectorAll(".m3-btn,.m3-chip,.m3-icon-btn,.m3-fab,.trip-card__cta").forEach(function(b){b.addEventListener("pointerdown",ripple)})}
function initTheme(){var btn=document.getElementById("theme-toggle");var saved=localStorage.getItem("tm-theme");var sys=window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";var theme=saved||sys;document.documentElement.setAttribute("data-theme",theme);
 if(btn)btn.addEventListener("click",function(){theme=theme==="dark"?"light":"dark";document.documentElement.setAttribute("data-theme",theme);localStorage.setItem("tm-theme",theme);var ic=btn.querySelector(".theme-icon");if(ic)ic.textContent=theme==="dark"?"◐":"◑"})}
function initFab(){var fab=document.getElementById("fab-top");if(!fab)return;window.addEventListener("scroll",function(){fab.classList.toggle("is-visible",window.scrollY>600)},{passive:true});fab.addEventListener("click",function(){window.scrollTo({top:0,behavior:reduce?"auto":"smooth"})})}
function initNav(){var links=document.querySelectorAll(".m3-navbar a");var secs=document.querySelectorAll("[id]");if(!("IntersectionObserver"in window))return;
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(l){l.classList.toggle("is-active",l.getAttribute("href")==="#"+e.target.id)})}})},{rootMargin:"-40% 0px -50% 0px"});
 document.querySelectorAll("section[id],header[id]").forEach(function(s){io.observe(s)})}
function initParallax(){var glow=document.querySelector(".hero__glow");if(!glow||reduce)return;window.addEventListener("scroll",function(){glow.style.transform="translateY("+(window.scrollY*.06)+"px)"},{passive:true})}
document.addEventListener("DOMContentLoaded",function(){initTheme();initRipples();initFab();initNav();initParallax()});
window.TM.m3={ripple:ripple};
})();
