window.TM=window.TM||{};(function(){"use strict";
var cards=[].slice.call(document.querySelectorAll(".ep-card[data-ep]"));
var dlg=document.getElementById("ep-dialog");
if(!cards.length||!dlg)return;
var visible=cards.slice(),cur=0,lastFocus=null;
function plural(n){return n+" "+(n%10===1&&n%100!==11?"часть":(n%10>=2&&n%10<=4&&(n%100<10||n%100>=20)?"части":"частей"))}
function applyFilter(f){visible=cards.filter(function(c){var show=f==="all"||c.dataset.day===f;c.classList.toggle("is-hidden",!show);return show});
 var cnt=document.getElementById("ep-count");if(cnt)cnt.textContent=plural(visible.length);
 document.querySelectorAll("[data-epf]").forEach(function(b){var on=b.dataset.epf===f;b.classList.toggle("is-active",on);b.setAttribute("aria-pressed",String(on))})}
function fill(c){cur=visible.indexOf(c);if(cur<0)cur=0;
 var d=c.dataset;
 document.getElementById("ep-thumb").style.setProperty("--ep1",d.g1);
 document.getElementById("ep-thumb").style.setProperty("--ep2",d.g2);
 document.getElementById("ep-num").textContent=d.series;
 document.getElementById("ep-dur").textContent=d.dur;
 document.getElementById("ep-dur2").textContent=d.dur;
 document.getElementById("ep-kicker").textContent="Серия "+d.series+(d.part?" · часть "+d.part:"")+" · "+d.place;
 document.getElementById("ep-title").textContent=d.title;
 document.getElementById("ep-day").textContent="День "+d.day;
 document.getElementById("ep-date").textContent=d.date;
 document.getElementById("ep-pub").textContent=d.pub;
 document.getElementById("ep-likes").textContent="❤️ "+d.likes;
 document.getElementById("ep-shares").textContent="↪ "+d.shares;
 document.getElementById("ep-youtube").href="https://www.youtube.com/results?search_query="+encodeURIComponent("Доминиканский Дневник "+d.title)}
function open(c){lastFocus=document.activeElement;fill(c);dlg.showModal()}
function step(dir){if(!visible.length)return;cur=(cur+dir+visible.length)%visible.length;fill(visible[cur])}
cards.forEach(function(c){c.addEventListener("click",function(){open(c)});
 c.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();open(c)}})});
document.querySelectorAll("[data-epf]").forEach(function(b){b.addEventListener("click",function(){applyFilter(b.dataset.epf)})});
document.getElementById("ep-prev").addEventListener("click",function(){step(-1)});
document.getElementById("ep-next").addEventListener("click",function(){step(1)});
document.getElementById("ep-close").addEventListener("click",function(){dlg.close()});
dlg.addEventListener("click",function(e){if(e.target===dlg)dlg.close()});
dlg.addEventListener("keydown",function(e){if(e.key==="ArrowLeft"){e.preventDefault();step(-1)}if(e.key==="ArrowRight"){e.preventDefault();step(1)}});
dlg.addEventListener("close",function(){if(lastFocus)lastFocus.focus()});
applyFilter("all");
})();
