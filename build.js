/* Writes every page as a static HTML file, plus sitemap.xml and robots.txt.
   Run after editing js/data.js or js/views.js:  node build.js   (no packages needed) */
const fs=require("fs"),path=require("path"),vm=require("vm");
const ROOT=__dirname,SITE="https://konge-studios.github.io";
const code=["js/data.js","js/views.js"].map(f=>fs.readFileSync(path.join(ROOT,f),"utf8")).join("\n");
const {U,V,piece,navLinks,footLinks,footContact,kes,P,IMG}=vm.runInNewContext(code+"\n;({U,V,piece,navLinks,footLinks,footContact,kes,P,IMG})");
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const BRAND="Konge Studios | African design house, Nairobi";
const og=id=>fs.existsSync(path.join(ROOT,`assets/og/${id}.jpg`))?{src:`/assets/og/${id}.jpg`,w:1200,h:630}:null;

/* old links used #collection, #piece-twiga and so on; send them to the new addresses */
const LEGACY=`<script>(function(h){if(!h)return;var m={home:"/",collection:"/collection/",story:"/story/",craft:"/craft/",commissions:"/commissions/",trade:"/trade/"},a=h.split("-"),k=a.shift(),b=a.join("-"),u=m[h]||(k=="piece"&&b?"/mirrors/"+b+"/":k=="enquire"?"/enquire/"+(b?"?mirror="+b:""):"");if(u&&u!=location.pathname+location.search)location.replace(u)})(location.hash.slice(1))</script>`;

function page({key,url,title,desc,html,act,img,alt,ld,pieceId,index=true}){
const im=img||og("home");
return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
${index?`<link rel="canonical" href="${SITE}${url}">`:`<meta name="robots" content="noindex">`}
<meta property="og:site_name" content="Konge Studios">
<meta property="og:type" content="${pieceId?"product":"website"}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${SITE}${url}">
<meta property="og:image" content="${SITE}${im.src}">
${im.w?`<meta property="og:image:width" content="${im.w}">\n<meta property="og:image:height" content="${im.h}">\n`:""}<meta property="og:image:alt" content="${esc(alt||"Handmade Konge Studios mirrors in reclaimed timber")}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#171411">
<link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48">
<link rel="icon" type="image/png" sizes="192x192" href="/assets/icons/icon-192.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400&family=Instrument+Sans:wght@400;500&display=swap" rel="stylesheet">
${key=="home"?LEGACY+"\n":""}<script>document.documentElement.classList.add(matchMedia("(prefers-reduced-motion: no-preference)").matches?"mo":"no-mo");setTimeout(function(){document.documentElement.classList.add("ready")},5000)</script>
<link rel="stylesheet" href="/css/style.css">
${ld?`<script type="application/ld+json">${JSON.stringify(ld).replace(/</g,"\\u003c")}</script>\n`:""}</head><body data-page="${key}"${pieceId?` data-piece="${pieceId}"`:""}>
${key=="home"?'<div id="intro"></div>\n':""}<div id="pt" aria-hidden="true"><div class="pm"><b style="--i:0"></b><b style="--i:1"></b><b style="--i:2"></b><b style="--i:3"></b><b style="--i:4"></b></div></div>
<nav id="nav"><div class="wrap"><a class="logo" href="/" aria-label="Konge Studios home"><i></i>KONGE</a>
<button class="burger" id="bg" aria-expanded="false" aria-controls="lk" aria-label="Menu"><span class="bl"></span><span class="bl"></span></button>
<ul class="links" id="lk">${navLinks(act)}</ul></div></nav>
<main id="app"><div class="view">${html}</div></main>
<footer><div class="wrap"><div><a class="logo" href="/"><i></i>KONGE STUDIOS</a><p style="margin-top:1rem" class="mut">Objects with a past. Designed for the future.<br>Nairobi, Kenya.</p></div>
<div><ul id="fl">${footLinks()}</ul></div><div><ul id="fc">${footContact()}</ul></div></div>
<div class="wrap"><div class="zig" style="margin:2rem 0 1rem"></div><p class="note">&copy; ${new Date().getFullYear()} Konge Studios. Prices in Kenya shillings.</p></div></footer>
<div class="lb" id="lb" role="dialog" aria-modal="true" aria-label="Image viewer"><button class="x" id="lx">Close</button><img id="li" alt=""><p id="lc" class="mut" style="margin:.8rem 0 0;text-align:center"></p><div class="bar"><button id="lp">Previous</button><span id="ln" class="mut"></span><button id="lnx">Next</button></div><div class="th" id="lt"></div></div>
<script src="/js/data.js"></script>
<script src="/js/views.js"></script>
<script src="/js/app.js"></script>
</body></html>
`}

const PAGES=[
{key:"home",url:"/",title:BRAND,desc:"Konge Studios is a contemporary African design house in Nairobi making handmade geometric mirrors from reclaimed timber."},
{key:"collection",url:"/collection/",title:"The Collection | Konge Studios",desc:`${P.length} handmade geometric mirrors in reclaimed timber, with sizes and prices in Kenya shillings. Made to order in Nairobi.`},
{key:"story",url:"/story/",title:"Our Story | Konge Studios",desc:"Why Konge works with reclaimed timber and African geometry: craft meeting time, old material given renewed purpose."},
{key:"craft",url:"/craft/",title:"The Craft | Konge Studios",desc:"Six stages from timber to finished mirror, each done by hand in Nairobi."},
{key:"commissions",url:"/commissions/",title:"Commissions | Konge Studios",desc:"Commission a custom Konge mirror in your size, shape or finish. Enquire by WhatsApp or email."},
{key:"trade",url:"/trade/",title:"Trade & Hospitality | Konge Studios",desc:"For interior designers, architects, hotels and restaurants: specifications, imagery and custom work from Konge Studios."},
{key:"enquire",url:"/enquire/",act:"collection",title:"Enquire | Konge Studios",desc:"Enquire about a Konge Studios mirror by WhatsApp or email."}
].map(p=>({...p,act:p.act||p.key,html:V[p.key]()}));

for(const p of P){const im=og(p.id)||{src:IMG[p.imgs[0][0]]};
PAGES.push({key:"piece",pieceId:p.id,act:"collection",url:U.piece(p.id),html:piece(p.id),img:im,alt:`${p.name}, ${p.type.toLowerCase()} by Konge Studios`,
title:`${p.name}, ${p.type.toLowerCase()} | Konge Studios`,desc:`${p.type}, ${p.size}, ${kes(p.price)}. ${p.d}`,
ld:{"@context":"https://schema.org","@type":"Product",name:`${p.name} ${p.type.toLowerCase()}`,description:p.d,image:p.imgs.map(i=>SITE+IMG[i[0]]),brand:{"@type":"Brand",name:"Konge Studios"},material:p.finish,
offers:{"@type":"Offer",price:p.price,priceCurrency:"KES",availability:"https://schema.org/MadeToOrder",url:SITE+U.piece(p.id)}}})}

PAGES.push({key:"notfound",act:"",url:"/404.html",file:"404.html",index:false,title:"Page not found | Konge Studios",desc:"This page has moved or no longer exists.",html:V.notfound()});

for(const p of PAGES){const file=p.file||path.join(p.url.slice(1),"index.html");const out=path.join(ROOT,file);
fs.mkdirSync(path.dirname(out),{recursive:true});fs.writeFileSync(out,page(p));console.log("wrote",file)}

fs.writeFileSync(path.join(ROOT,"sitemap.xml"),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${PAGES.filter(p=>p.index!==false&&p.key!="enquire").map(p=>`<url><loc>${SITE}${p.url}</loc></url>`).join("\n")}\n</urlset>\n`);
fs.writeFileSync(path.join(ROOT,"robots.txt"),`User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
console.log("wrote sitemap.xml, robots.txt");
