window.TM=window.TM||{};(function(){"use strict";
var bar=document.querySelector(".m3-appbar,.site-header");
function onScroll(){if(bar)bar.classList.toggle("is-scrolled",window.scrollY>8)}
window.addEventListener("scroll",onScroll,{passive:true});onScroll();
document.querySelectorAll(".reveal").forEach(function(el){
  var kids=el.parentNode?Array.prototype.filter.call(el.parentNode.children,function(c){return c.classList&&c.classList.contains("reveal")}):[];
  el.style.setProperty("--i",Math.max(0,kids.indexOf(el)));
});
var sb=document.getElementById("snackbar"),timer=null;
function snackbar(msg){if(!sb)return;sb.textContent=msg;sb.classList.add("is-visible");clearTimeout(timer);timer=setTimeout(function(){sb.classList.remove("is-visible")},2600)}
window.TM.snackbar=snackbar;
var tt=document.getElementById("theme-toggle");
if(tt)tt.addEventListener("click",function(){setTimeout(function(){var t=document.documentElement.getAttribute("data-theme");snackbar(t==="light"?"☀️ Светлая тема включена":"🌙 Тёмная тема включена")},0)});
document.querySelectorAll(".playlist__track").forEach(function(tr){tr.addEventListener("click",function(){var s=tr.querySelector("strong");snackbar("🎵 "+(s?s.textContent:"Трек")+" — Tarkan")})});
var calc=document.getElementById("savingsAmount");
["guidePrice","localPrice","tripCount"].forEach(function(id){var el=document.getElementById(id);if(el)el.addEventListener("change",function(){snackbar("💰 Экономия: "+(calc?calc.textContent:"$0"))})});
})();
