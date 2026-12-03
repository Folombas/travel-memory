window.TM=window.TM||{};(function(){"use strict";
var data=window.TRAVEL_DATA,grid=document.getElementById("trip-grid"),dialog=document.getElementById("trip-dialog"),lastFocus=null;
var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
function el(t,c,x){var n=document.createElement(t);if(c)n.className=c;if(x!=null)n.textContent=x;return n}
function card(t){
 var c=el("article","trip-card reveal");c.style.setProperty("--accent",t.accent);
 var img=el("img","trip-card__cover");img.src=t.cover;img.alt=t.country;img.loading="lazy";c.appendChild(img);
 var b=el("div","trip-card__body");
 b.appendChild(el("span","trip-card__date",t.dateLabel));
 b.appendChild(el("h3","trip-card__title",t.flag+" "+t.country));
 b.appendChild(el("p","trip-card__sub",t.subtitle));
 var meta=el("div","trip-card__meta");
 meta.appendChild(el("span","m3-chip m3-chip-filled",t.year));
 if(t.stopovers.length)meta.appendChild(el("span","m3-chip m3-chip-filled","✈ "+t.stopovers.join(", ")));
 b.appendChild(meta);
 if(t.page){var a=el("a","m3-btn m3-btn-filled trip-card__cta m3-state-layer","Открыть лонгрид");a.href=t.page;b.appendChild(a)}
 else{var btn=el("button","m3-btn m3-btn-tonal trip-card__cta m3-state-layer","Карточка маршрута");btn.type="button";btn.dataset.tripId=t.id;b.appendChild(btn)}
 c.appendChild(b);return c}
function render(f){if(!grid)return;grid.innerHTML="";data.trips.slice().sort(function(a,b){return a.sortKey.localeCompare(b.sortKey)}).filter(function(t){return f==="all"||String(t.year)===f}).forEach(function(t){grid.appendChild(card(t))});reveal(grid.querySelectorAll(".reveal"))}
function reveal(nodes){if(reduce||!("IntersectionObserver"in window)){nodes.forEach(function(n){n.classList.add("is-visible")});return}
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("is-visible");io.unobserve(e.target)}})},{threshold:.12});nodes.forEach(function(n){io.observe(n)})}
function openDialog(t,trigger){if(!dialog||!t)return;lastFocus=trigger;
 document.getElementById("trip-dialog-cover").src=t.cover;
 document.getElementById("trip-dialog-title").textContent=t.flag+" "+t.country;
 document.getElementById("trip-dialog-story").textContent=t.story;
 document.getElementById("trip-dialog-date").textContent=t.dateLabel;
 dialog.showModal()}
document.addEventListener("DOMContentLoaded",function(){
 render("all");
 document.querySelectorAll("[data-filter]").forEach(function(b){b.addEventListener("click",function(){document.querySelectorAll("[data-filter]").forEach(function(x){var on=x.dataset.filter===b.dataset.filter;x.classList.toggle("is-active",on);x.setAttribute("aria-pressed",String(on))});render(b.dataset.filter)})});
 if(grid)grid.addEventListener("click",function(e){var b=e.target.closest("[data-trip-id]");if(!b)return;var t=data.trips.find(function(x){return x.id===b.dataset.tripId});openDialog(t,b)});
 if(dialog){dialog.querySelector("[data-close]").addEventListener("click",function(){dialog.close()});dialog.addEventListener("click",function(e){if(e.target===dialog)dialog.close()});dialog.addEventListener("close",function(){if(lastFocus)lastFocus.focus()})}
 reveal(document.querySelectorAll(".reveal"));
 var fab=document.getElementById("fab-top");if(fab){addEventListener("scroll",function(){fab.classList.toggle("is-visible",scrollY>600)},{passive:true});fab.addEventListener("click",function(){scrollTo({top:0,behavior:reduce?"auto":"smooth"})})}
});
window.TM.home={render:render,openDialog:openDialog};
})();
