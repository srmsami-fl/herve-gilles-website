const PAGES=[["index.html","Home"],["about.html","About"],["music.html","Music"],["videos.html","Videos"],["gallery.html","Gallery"],["events.html","Events"],["contact.html","Contact"]];
const here=location.pathname.split("/").pop()||"index.html";
const ico=SITE.socials.map(s=>`<a href="${s.u}" target="_blank" rel="noopener noreferrer" aria-label="${s.n}"><i class="bi ${s.i}"></i></a>`).join("");
document.getElementById("site-header").innerHTML=`<nav class="nav"><a class="brand" href="index.html"><img src="assets/images/logo.svg" alt="" width="44" height="44"><span>Hervé Gilles</span></a>
<button class="burger" aria-label="Menu" aria-expanded="false"><i class="bi bi-list"></i></button>
<ul class="links">${PAGES.map(p=>`<li><a href="${p[0]}" ${p[0]===here?'class="on" aria-current="page"':''}>${p[1]}</a></li>`).join("")}</ul></nav>`;
document.getElementById("site-footer").innerHTML=`<div class="foot bg" style="--loc:url(assets/images/20.jpg);--fb:var(--fb2);--o:.85"><div class="wrap"><img class="logo" src="assets/images/logo.svg" alt="Hervé Gilles logo"><h2>Hervé Gilles</h2>
<p class="lead">Composer, pianist, orchestrator. Music for people who want more than three chords.</p>
<ul class="flinks">${PAGES.map(p=>`<li><a href="${p[0]}">${p[1]}</a></li>`).join("")}</ul>
<div class="soc">${ico}</div><a class="btn btn-gold" href="${SITE.channelUrl}" target="_blank" rel="noopener noreferrer">Watch on YouTube</a>
<p class="small">© ${new Date().getFullYear()} Hervé Gilles. Site copy is editorial; artist statements are marked as his own words.</p></div></div>
<button id="top" aria-label="Back to top"><i class="bi bi-arrow-up"></i></button>`;
const nav=document.querySelector(".nav"),bg=document.querySelector(".burger");
bg.onclick=()=>{const o=nav.classList.toggle("open");bg.setAttribute("aria-expanded",o)};
addEventListener("scroll",()=>{nav.classList.toggle("solid",scrollY>60);document.getElementById("top").classList.toggle("show",scrollY>700);
 if(!matchMedia("(prefers-reduced-motion:reduce)").matches)document.querySelectorAll(".bg.px").forEach(e=>{const r=e.getBoundingClientRect();e.style.backgroundPositionY=`calc(50% + ${r.top*-.12}px)`})},{passive:true});
document.getElementById("top").onclick=()=>scrollTo({top:0,behavior:"smooth"});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll(".rv").forEach(e=>io.observe(e));
document.addEventListener("error",e=>{const t=e.target;if(t.tagName==="IMG"&&t.src.includes("maxresdefault"))t.src=t.src.replace("maxresdefault","hqdefault")},true);
function openVideo(id){const m=document.getElementById("vm");m.querySelector(".box").innerHTML=`<iframe src="https://www.youtube.com/embed/${id}?autoplay=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen title="Hervé Gilles video"></iframe>`;m.classList.add("open")}
function closeVideo(){const m=document.getElementById("vm");m.classList.remove("open");m.querySelector(".box").innerHTML=""}
const vm=document.createElement("div");vm.id="vm";vm.innerHTML=`<button aria-label="Close" class="x"><i class="bi bi-x-lg"></i></button><div class="box"></div>`;document.body.appendChild(vm);
vm.onclick=e=>{if(!e.target.closest("iframe"))closeVideo()};addEventListener("keydown",e=>{if(e.key==="Escape")closeVideo()});
const card=v=>`<button class="vcard" onclick="openVideo('${v.id}')"><img loading="lazy" src="${thumb(v.id)}" alt="Video thumbnail: ${v.title}"><span class="play"><i class="bi bi-play-fill"></i></span><span class="meta"><b>${v.title}</b><small>${v.category}</small></span></button>`;
document.querySelectorAll("[data-videos]").forEach(el=>{const [a,b]=el.dataset.videos.split("-").map(Number);el.innerHTML=VIDEOS.slice(a,b).map(card).join("")});
const g=document.getElementById("gallery");if(g){let n=9;const lm=document.getElementById("more");const draw=()=>{g.innerHTML=VIDEOS.slice(0,n).map(card).join("");lm.style.display=n>=VIDEOS.length?"none":""};lm.onclick=()=>{n+=6;draw()};draw()}
const f=document.getElementById("cf");if(f){f.onsubmit=e=>{e.preventDefault();const s=document.getElementById("cs");let ok=true;
 f.querySelectorAll("[required]").forEach(i=>{const bad=!i.value.trim()||(i.type==="email"&&!/^\S+@\S+\.\S+$/.test(i.value));i.classList.toggle("bad",bad);if(bad)ok=false});
 s.className="status "+(ok?"ok":"err");s.textContent=ok?"Form checked. No backend is connected yet, so nothing was sent. Please use the social links below, or connect this form to a service such as Formspree.":"Please complete the highlighted fields with a valid email."}}

function openImg(n){const m=document.getElementById("vm");m.querySelector(".box").innerHTML=`<img class="full" src="assets/images/${n}.jpg" alt="Gallery image ${n}">`;m.classList.add("open")}
const ph=document.getElementById("photos");if(ph){ph.innerHTML=Array.from({length:PHOTO_COUNT},(_,i)=>`<button onclick="openImg(${i+1})" aria-label="Open image ${i+1}"><img loading="lazy" src="assets/images/${i+1}.jpg" alt="Gallery image ${i+1}"></button>`).join("")}
const ev=document.getElementById("events");if(ev){ev.innerHTML=EVENTS.length?EVENTS.map(e=>`<div class="ev"><b>${e.date}</b><div><h3>${e.title}</h3><small>${e.place||""}</small></div>${e.url?`<a class="btn-line" href="${e.url}" target="_blank" rel="noopener noreferrer">Details</a>`:""}</div>`).join(""):`<div class="panel"><h3>No events announced yet</h3><p>No concerts or appearances have been confirmed for this site. New dates are announced on his social channels, so follow him there.</p></div>`}
