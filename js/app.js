/* Behaviour for the static pages written by build.js: menu, gallery, image viewer, collection filter, enquiry form and motion. */
const $=s=>document.querySelector(s);
let PAGE,T;

/* image viewer */
let cur=[],ci=0;
function show(k){ci=(k+cur.length)%cur.length;const i=cur[ci];const L_=$("#li");L_.style.animation="none";L_.offsetWidth;L_.style.animation="";L_.src=IMG[i[0]];L_.alt=i[1];$("#lc").textContent=i[1]+" · "+(i[2]=="render"?"Concept visual":"Photograph");$("#ln").textContent=`${ci+1} / ${cur.length}`;$("#lt").innerHTML=cur.map((c,j)=>`<img src="${IMG[c[0]]}" data-j="${j}" alt="Image ${j+1}" aria-current="${j==ci}">`).join("")}
function open_(p,k){cur=p.imgs;if(!cur.length)return;$("#lb").classList.add("on");show(k);$("#lx").focus()}
$("#lx").onclick=()=>$("#lb").classList.remove("on");$("#lp").onclick=()=>show(ci-1);$("#lnx").onclick=()=>show(ci+1);
document.addEventListener("keydown",e=>{if(!$("#lb").classList.contains("on"))return;if(e.key=="Escape")$("#lx").click();if(e.key=="ArrowLeft")show(ci-1);if(e.key=="ArrowRight")show(ci+1)});
let sx=0;$("#lb").addEventListener("touchstart",e=>sx=e.touches[0].clientX,{passive:true});$("#lb").addEventListener("touchend",e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>50)show(ci+(d<0?1:-1))});

/* per-page set-up: runs on first load and after every in-place page swap */
function initPage(){PAGE=document.body.dataset.page;T=P.find(x=>x.id==document.body.dataset.piece);
/* piece page gallery */
if(PAGE=="piece"&&T){let k=0;const mn=$("#mn");const set=n=>{k=n;const i=T.imgs[n];if(!i)return;mn.innerHTML=img(i)+badge(i);document.querySelectorAll("[data-th]").forEach(x=>x.setAttribute("aria-current",x.dataset.th==n))};
document.querySelectorAll("[data-th]").forEach(x=>x.onclick=()=>set(+x.dataset.th));mn.onclick=()=>open_(T,k)}

/* collection filter: shows or hides the cards already on the page */
document.addEventListener("click",e=>{const c=e.target.closest("[data-m]");if(c){const m=c.dataset.m;let n=0;
document.querySelectorAll("[data-m]").forEach(x=>x.setAttribute("aria-pressed",x==c));
document.querySelectorAll(".st .card").forEach(x=>{const on=m=="all"||x.dataset.mount==m;x.hidden=!on;if(on)n++});
$("#cnt").textContent=`${n} of ${P.length} mirrors`;return}
const j=e.target.dataset?.j;if(j!==undefined)show(+j)});

/* enquiry page: name the mirror from ?mirror=id */
if(PAGE=="enquire"){const p=P.find(x=>x.id==new URLSearchParams(location.search).get("mirror"));
if(p){$("#eqw").innerHTML=enquireHead(p);$('#fm [name="p"]').value=p.name;document.title=`Enquire about ${p.name} | Konge Studios`}}}

document.addEventListener("submit",e=>{if(e.target.id!="fm")return;e.preventDefault();const fd=Object.fromEntries(new FormData(e.target));const pc=fd.p||"";const m=msg(fd,pc);
if(e.submitter.value=="wa")window.open(wa(m),"_blank","noopener");else location.href=`mailto:${CONFIG.email}?subject=${encodeURIComponent("Enquiry"+(pc?": "+pc:""))}&body=${encodeURIComponent(m)}`});

$("#bg").onclick=()=>{const o=$("#nav").classList.toggle("open");$("#bg").setAttribute("aria-expanded",o)};
addEventListener("scroll",()=>{$("#nav").classList.toggle("on",scrollY>60);pxReq()},{passive:true});addEventListener("resize",pxReq);

/* ---- Motion system: tokens live in css/style.css (--ease, --ease2). Everything below is a no-op when reduced motion is requested. ---- */
const MO=document.documentElement.classList.contains("mo");
let io=null,pxs=[],pxT=false;
function frameSVG(){const W=200,H=260,t=24;let k=0,s="";
const strip=(len,x,y,rot)=>{const n=Math.round(len/t),w=len/n;let g=`<g transform="translate(${x} ${y}) rotate(${rot})">`;
for(let i=0;i<n;i++){const q=i*w,p=i%2?`${q},0 ${q+w},0 ${q+w/2},${t}`:`${q},${t} ${q+w/2},0 ${q+w},${t}`;
g+=`<polygon points="${p}" style="--dx:${(k%5-2)*46}px;--dy:${((k*3)%5-2)*46}px;--r:${(k*47)%100-50}deg;--i:${k++}"/>`}return g+"</g>"};
s+=strip(W,0,0,0)+strip(H,W,0,90)+strip(W,W,H,180)+strip(H,0,H,-90);
return `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true">${s}</svg>`}
function motion(){
const tag=(sel,type,stag)=>document.querySelectorAll(sel).forEach((e,i)=>{if(e.closest(".rv,.hero,.card .pic")&&type!="fade"||e.closest(".rv,.hero"))return;e.dataset.r=type;e.style.setProperty("--rd",stag?i%4:0)});
tag("#app h2","fade");tag("#app .split p, #app .pillars>div, #app .steps li","fade",1);tag("#app .pic","mask",1);tag("#app .zig","line");
if(!document.querySelector("#app .st"))tag("#app .card","fade",1);
const els=document.querySelectorAll("[data-r]");
if(!MO||!("IntersectionObserver" in window))els.forEach(e=>e.classList.add("in"));
else{io&&io.disconnect();io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){(x.target._m||[x.target]).forEach(e=>e.classList.add("in"));io.unobserve(x.target)}}),{threshold:.12,rootMargin:"0px 0px -6% 0px"});/* a clipped (masked) element reports zero visibility, so masks are triggered by their parent */els.forEach(e=>{const t=e.dataset.r=="mask"?e.parentElement:e;(t._m=t._m||[]).push(e);io.observe(t)})}
pxs=MO?[...document.querySelectorAll(".hero .ph img,#app .pic img")].filter(e=>!e.closest(".card")):[];
pxs.forEach(e=>e.parentElement.classList.add("px"));pxReq()}
function pxReq(){if(!MO||pxT||!pxs.length)return;pxT=true;requestAnimationFrame(()=>{pxT=false;const vh=innerHeight;pxs.forEach(e=>{const r=e.parentElement.getBoundingClientRect();if(r.bottom<-50||r.top>vh+50)return;e.style.setProperty("--py",(-(r.top+r.height/2-vh/2)/vh*34).toFixed(1)+"px")})})}
/* Page wipe + in-place swap, as in the original single-page site: a click inside the site raises the wipe (.43 s) while the
   next page is fetched, its content is swapped in under the cover, then the wipe lifts (.47 s) and the page's entrance plays.
   Each page is still a real HTML file, so a refresh, a new tab or a search engine gets the full page. */
const pages=new Map();
const get=u=>{if(!pages.has(u))pages.set(u,fetch(u).then(r=>{if(!r.ok)throw r.status;return r.text()}).catch(e=>{pages.delete(u);throw e}));return pages.get(u)};
const inside=e=>{const a=e.target.closest&&e.target.closest("a[href]");if(!a||a.target||a.hasAttribute("download"))return null;const u=new URL(a.href,location.href);return u.origin==location.origin?u:null};
let busy=false;
async function go(href,push){if(busy)return;busy=true;const t=$("#pt"),anim=MO&&t;if(anim)t.className="in";
try{const [html]=await Promise.all([get(href),new Promise(r=>setTimeout(r,anim?440:0))]);
const d=new DOMParser().parseFromString(html,"text/html"),app=d.querySelector("#app");if(!app)throw 0;
if(push)history.pushState(null,"",href);document.title=d.title;
const b=document.body.dataset;b.page=d.body.dataset.page||"";if(d.body.dataset.piece)b.piece=d.body.dataset.piece;else delete b.piece;
$("#lk").innerHTML=d.querySelector("#lk").innerHTML;$("#app").innerHTML=app.innerHTML;
$("#lb").classList.remove("on");$("#nav").classList.remove("open");$("#bg").setAttribute("aria-expanded","false");
scrollTo({top:0,behavior:"instant"});initPage();motion();
if(anim){t.className="out";setTimeout(()=>{t.className="";busy=false;if(location.href!=href)go(location.href,false)},480)}else busy=false}
catch(e){location.href=href}}
document.addEventListener("click",e=>{if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;const u=inside(e);if(!u)return;
if(u.pathname==location.pathname&&u.search==location.search){if(!u.hash)e.preventDefault();return}
e.preventDefault();go(u.href,true)});
/* start fetching a page as soon as a pointer or finger is on its link, so the swap rarely waits */
["mouseover","touchstart","focusin"].forEach(n=>document.addEventListener(n,e=>{const u=inside(e);if(u&&u.pathname!=location.pathname)get(u.href).catch(()=>{})},{passive:true}));
addEventListener("popstate",()=>go(location.href,false));
if("scrollRestoration" in history)history.scrollRestoration="manual";
/* intro: home page, first visit per session, 2.2 s; any click, Escape or Skip ends it */
function boot(){initPage();let seen=false;try{seen=sessionStorage.getItem("ki")}catch(e){}
motion();const el=$("#intro");
if(!MO||PAGE!="home"||seen||!el){el&&el.remove();document.documentElement.classList.add("ready");return}
el.innerHTML=frameSVG()+'<div class="wm">KONGE</div><button class="sk" id="sk">Skip intro</button>';
let d=0;const fin=()=>{if(d)return;d=1;el.classList.add("out");document.documentElement.classList.add("ready");setTimeout(()=>el.remove(),1000)};
setTimeout(fin,2200);el.onclick=fin;$("#sk").focus({preventScroll:true});addEventListener("keydown",e=>{if(e.key=="Escape")fin()});
try{sessionStorage.setItem("ki","1")}catch(e){}}
boot();
