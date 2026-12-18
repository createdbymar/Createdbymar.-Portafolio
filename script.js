/* ============ EDIT HERE ============
   Replace "" with an image path or link (e.g. "images/photo.jpg"). */
const SITE = {
  email: "createdbymar.26@gmail.com",
  instagram: "https://www.instagram.com/_createdbymar/", instagramHandle: "@_createdbymar",
  logoHeader: "assets/img/logoHeader.png",   // your handwritten "mar." logo
  logoFooter: "assets/img/logoFooter.png",   // your "created by mar." logo
  homePhoto: "assets/img/homePhoto.jpg",    // full-page photo for HOME
  aboutPhoto: "assets/img/aboutPhoto.jpg",
  aboutCut: "assets/img/aboutCut.webp",
  starPink: "assets/img/starPink.png", starNavy: "assets/img/starNavy.png", starCream: "assets/img/starCream.png",
  waveNavy: "assets/img/waveNavy.png", wavePink: "assets/img/wavePink.png"    // photo for ABOUT
};
/* To add a project: copy one block, give it a unique "slug" (lowercase, letters, numbers, hyphens).
   cover = cover image. gallery = list of images, e.g. ["a.jpg","b.jpg"]. Leave "" / [] to show empty slots. */
const TBD = "To be added";
const P = (slug,name,category) => ({slug,name,category:category||TBD,client:TBD,role:TBD,year:TBD,duration:TBD,description:"",cover:"",gallery:[],board:"",tagline:""});
const PROJECTS = [
  /* Branding first */
  P("nak-rolls-branding","Nak Rolls","Branding"),
  P("nakrolls-visual-identity","Nak Rolls","Branding"),
  P("orea","OR<span class='edot'>E</span>A","Branding"),
  P("little-wonders","Little Wonders","Branding"),
  /* Everything else */
  P("kido","Kido","Environmental Graphics & Signage"), P("alo","Alo","Campaign Design"), P("cherry-abc","Cherry ABC","Typography"),
  P("mcdonalds-x-takashi-murakami","McDonald's x Takashi Murakami","Packaging"),
  P("senaletica-barcelona","Barcelona Wayfinding Manual","Environmental Signage"),
  P("toy-story-playing-cards","Toy Story Playing Cards","Packaging")
];
/* Cover images (square). Replace a link/path to change one. */
const COVERS={"nakrolls-visual-identity": "assets/covers/nakrolls-visual-identity.jpg", "nak-rolls-branding": "assets/covers/nak-rolls-branding.jpg", "kido": "assets/covers/kido.jpg", "alo": "assets/covers/alo.jpg", "orea": "assets/covers/orea.jpg", "cherry-abc": "assets/covers/cherry-abc.jpg", "mcdonalds-x-takashi-murakami": "assets/covers/mcdonalds-x-takashi-murakami.jpg", "little-wonders": "assets/covers/little-wonders.jpg", "toy-story-playing-cards": "assets/covers/toy-story-playing-cards.jpg", "senaletica-barcelona": "assets/covers/senaletica-barcelona.jpg"};
const zw=s=>String(s).replace(/f(?=[ifl])/g,"f\u200C");
const BOARDS={"nak-rolls-branding": "assets/boards/nak-rolls-branding.webp", "cherry-abc": "assets/boards/cherry-abc.webp", "little-wonders": "assets/boards/little-wonders.webp", "orea": "assets/boards/orea.webp", "mcdonalds-x-takashi-murakami": "assets/boards/mcdonalds-x-takashi-murakami.webp", "alo": "assets/boards/alo.webp", "toy-story-playing-cards": "assets/boards/toy-story-playing-cards.webp", "senaletica-barcelona": "assets/boards/senaletica-barcelona.webp", "kido": "assets/boards/kido.webp", "nakrolls-visual-identity": "assets/boards/nakrolls-visual-identity.webp"};
const LINKS={"kido": {"text": "VIEW FULL MANUAL", "url": "https://heyzine.com/flip-book/cbadb28f36.html"}, "senaletica-barcelona": {"text": "VIEW FULL MANUAL", "url": "https://heyzine.com/flip-book/66add88655.html"}, "nakrolls-visual-identity": {"text": "VIEW FULL MANUAL", "url": "https://heyzine.com/flip-book/eed26c41ad.html"}};
const INFO={"nak-rolls-branding": {"tagline": "Rebranding & Visual Identity", "client": "Nak Rolls · Food & Beverage", "role": "Visual Identity Design", "year": "2026", "duration": "1 month", "description": "Nak Rolls wanted to refresh its visual identity to better reflect its personality while staying true to its essence. Guided by the client's brief, I began a creative process of gathering inspiration, exploring visual directions, and sketching ideas. My proposal focused on developing a brand mark with organic shapes inspired by rolled ice cream, complemented by a new color palette, typography, and graphic elements that convey warmth and energy. The visual identity was applied across different touchpoints, including cups, stickers, and a catering cart. As part of a collaborative project, I independently developed this rebranding proposal, which was later presented to the client alongside my team.", "clientLabel": "CLIENT"}, "nakrolls-visual-identity": {"tagline": "", "client": "Nak Rolls · Food & Beverage", "role": "Visual Identity Design", "year": "2026", "duration": "1 week", "description": "Following the approval of the Nak Rolls rebranding proposal, I developed a brand guidelines manual to establish how the new visual identity should be used across different applications. The manual brings together the brand's essence, logo variations, color palette, typography, graphic elements, and visual applications, ensuring consistency throughout its identity. I independently designed and laid out the entire manual, which was later presented to the client alongside my team as part of a collaborative academic project.", "clientLabel": "CLIENT"}, "alo": {"tagline": "Advertising Campaign & Creative Concept", "client": "ALO · Activewear", "role": "Campaign Design", "year": "2026", "duration": "1 week", "description": "UNBOUND was an academic group project that explored a more inclusive approach to activewear by considering the different needs and realities of the people who wear it. The campaign proposed adaptable ALO clothing and accessories designed to accommodate prostheses, ostomy bags, cochlear implants, and other medical devices while maintaining comfort and style. I contributed to both the visual design and copywriting, helping bring the campaign's message to life. Our proposal was selected from all the campaigns developed in our class and was later approved and published on Ads of the World.", "clientLabel": "BRAND", "name": "ALO — UNBOUND", "category": "Publicity", "link": {"text": "VIEW CAMPAIGN", "url": "https://www.adsoftheworld.com/campaigns/unbound"}}, "cherry-abc": {"tagline": "", "client": "", "role": "Typography Design", "year": "2024", "duration": "2 weeks", "description": "Cherry ABC was an academic typography project focused on exploring creative ways to design letterforms. I began the process by creating over 50 sketches, experimenting with different ideas, objects, and shapes. After exploring several possibilities, I chose cherries as the main visual element and developed an entire alphabet incorporating their shapes and playful characteristics. I worked independently on the project, from the initial sketches to the final alphabet.", "clientLabel": "CLIENT"}, "mcdonalds-x-takashi-murakami": {"tagline": "Packaging Design", "client": "McDonald's · Food & Beverage", "role": "Packaging Design", "year": "2026", "duration": "1 week", "description": "This academic final project focused on designing a Happy Meal packaging concept through an imagined collaboration between McDonald's and an artist of my choice. I selected Takashi Murakami, taking inspiration from his colorful and playful artistic style. The goal was to bring together the recognizable identity of McDonald's and Murakami's visual world, creating a fun and creative packaging experience. I developed the entire proposal independently, from the initial concept to the final packaging design.", "clientLabel": "BRAND"}, "toy-story-playing-cards": {"tagline": "Typography & Playing Card Design", "client": "Academic", "role": "Typography & Graphic Design", "year": "2026", "duration": "1 week", "description": "Toy Story Playing Cards was an academic typography project inspired by the playful and nostalgic world of Toy Story. I wanted to create a deck of cards that reflected the personality of the film by incorporating recognizable objects, symbols, and visual elements from its universe. Through typography and graphic design, I explored ways to bring the movie's essence into a different format. I developed the entire project independently, from the creative concept to the final card designs.", "clientLabel": "PROJECT"}, "senaletica-barcelona": {"tagline": "", "client": "", "role": "Visual Identity & Signage Design", "year": "2026", "duration": "1 month", "description": "Barcelona was an academic project focused on creating a wayfinding and signage system for tourism within the city. I developed a collection of pictograms designed to help visitors identify different locations and navigate their surroundings more easily. The project also included a wayfinding manual, human-scale visualizations, and mockups to show how the signage would look in real spaces. I worked independently on the entire process, from the design of the pictograms to their final applications.", "clientLabel": "CLIENT", "category": "Environmental Signage"}, "orea": {"tagline": "", "client": "Orea", "role": "Branding & Visual Identity Design", "year": "2026", "duration": "1 month", "description": "Orea was an academic rebranding project developed directly with the client. The goal was to refresh the brand's visual identity while staying true to its essence and personality. Through research, creative exploration, and design, I developed a new visual proposal that reflected the brand's identity. I worked independently throughout the entire process, from the initial concept to the final design.", "clientLabel": "CLIENT"}, "kido": {"tagline": "Environmental Graphics & Signage", "client": "Kido · Childcare & Education", "role": "Environmental Graphics & Signage", "year": "2026", "duration": "1 month", "clientLabel": "CLIENT", "description": "Kido was an academic project developed for a real childcare center, taking inspiration from its creative and educational spaces. The project focused on designing a collection of pictograms to help identify the different areas within the institution, along with environmental graphics that complemented its spaces. The goal was to create a visual system that felt friendly, playful, and easy to understand while making navigation more intuitive for children and adults."}, "little-wonders": {"tagline": "Rebranding & Visual Identity", "client": "Little Wonders", "role": "Branding", "year": "2026", "duration": "1 month", "clientLabel": "CLIENT", "description": "Little Wonders was an academic project developed for a real brand with the goal of refreshing its visual identity. Throughout the creative process, I explored different visual directions and developed a new identity that better reflected the brand's personality and essence. I worked independently on the entire project, from the initial ideas to the final design proposal."}};
PROJECTS.forEach(p=>{if(COVERS[p.slug])p.cover=COVERS[p.slug];if(BOARDS[p.slug])p.board=BOARDS[p.slug];Object.assign(p,INFO[p.slug]||{});if(LINKS[p.slug])p.link=LINKS[p.slug];["name","category","client","role"].forEach(k=>p[k]=zw(p[k]))});
/* ================================== */

const star=(s,k="starNavy")=>`<img class="star" alt="" src="${SITE[k]}" style="${s}">`;
const wave="";
const HS=[];
const hs=()=>HS.map(([k,p,w,r,c])=>`<img class="hs ${c}" alt="" src="${SITE[k]}" style="${p};width:clamp(26px,${w}vw,230px);transform:rotate(${r}deg)">`).join("");
const CS=[["starPink","left:2.5%;top:1.2vw",8,-12,"",110],["starNavy","left:27%;top:3.5vw",4.6,18,"",66],["starPink","left:55%;top:1.5vw",5.5,-8,"",80],["starNavy","right:3%;top:1.2vw",7,14,"",100],["starNavy","left:3%;bottom:1.2vw",6.5,-16,"",92],["starPink","left:26%;bottom:3vw",4.2,12,"",60],["starNavy","left:52%;bottom:1.5vw",5,-20,"",72],["starPink","right:4%;bottom:1vw",8,8,"",112],["starPink","left:.8%;top:36%",3.6,-16,"m",52],["starNavy","right:.8%;top:48%",4,10,"m",58],["starNavy","left:1%;top:68%",3.2,22,"m",46],["starPink","right:1%;top:24%",3.4,-20,"m",50],["starNavy","left:49.2%;top:30%",3,20,"g",44],["starPink","left:48.8%;top:70%",3.6,-14,"g",52]];
const cs=()=>CS.map(([k,p,w,r,c,m])=>`<img class="cs ${c}" alt="" src="${SITE[k]}" style="${p};width:clamp(36px,${w}vw,${m}px);transform:rotate(${r}deg)">`).join("");
const bg = u => u ? `style="background-image:url('${u}')"` : "";
const logo = (el,src,alt)=>{ if(src) el.innerHTML=`<img src="${src}" alt="${alt}">`; };
logo(document.getElementById("hLogo"),SITE.logoHeader,"mar.");
logo(document.getElementById("fLogo"),SITE.logoFooter,"created by mar.");
document.documentElement.style.setProperty("--wv",`url(${SITE.wavePink})`);document.documentElement.style.setProperty("--wn",`url(${SITE.waveNavy})`);igL.href=SITE.instagram; emL.href="mailto:"+SITE.email;

const pages = {
home: ()=>`<section id="home" class="page on" ${bg(SITE.homePhoto)}>${hs()}
  
  <div class="txt"><h1>Hello, I'm Maria.</h1>${wave}
  <p>I'm a graphic designer passionate about creating meaningful designs, exploring creativity, and bringing ideas to life through visual storytelling.</p>
  <a class="btn" href="#projects">VIEW PROJECTS</a></div></section>`,
about: ()=>`<section class="page on"><div class="abm"><h2>Who Am I</h2><img class="ph" src="${SITE.aboutCut}" alt="Maria Fernanda Santos">
  <div class="box bio">Hi! I'm María, a graphic designer who enjoys transforming ideas into meaningful and visually engaging experiences. I love exploring creativity through branding, visual identity and different areas of design.</div>
  <div class="crow cl"><div class="w">Creativity</div><div class="p">Adaptability</div><div class="w">Teamwork</div><div class="p">Communication</div></div>
  <h3>My Creative<br>Philosophy</h3>
  <div class="box phi">I believe every project has its own personality. My creative process is about experimenting, designing with intention, and finding meaningful ways to communicate ideas. For me, design is not just about making things look beautiful, but about creating connections and telling stories.</div>
  <img class="st" alt="" src="${SITE.starCream}" style="left:calc(50% - var(--ph) - var(--u)*3.8);top:57%;transform:rotate(-12deg)"><img class="st" alt="" src="${SITE.starCream}" style="left:calc(50% + var(--ph) - var(--u)*3.3);top:77.5%;transform:rotate(14deg)"></div></section>`,
projects: ()=>`<section class="page on wrap"><div class="head">${star("right:0;top:0")}<h2>Projects</h2>${wave}</div>
  <div class="grid">${PROJECTS.map(p=>`<a class="card" href="#project-${p.slug}"><div class="slot" ${bg(p.cover)}>${p.cover?"":"Cover image"}</div><h3>${p.name}</h3><small>${p.category}</small></a>`).join("")}</div></section>`,
contact: ()=>`<section class="page on wrap ct">${cs()}<div class="contact">
  <div style="position:relative"><h2>Let's work together!</h2>${wave}
    <p>Have a project in mind or want to collaborate? I'd love to hear from you. Let's create something meaningful together!</p>
    <div class="ico-row"><a class="ico" href="${SITE.instagram}" target="_blank" rel="noopener" aria-label="Instagram" title="Instagram"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 7a5 5 0 100 10 5 5 0 000-10zm0 8.2a3.2 3.2 0 110-6.4 3.2 3.2 0 010 6.4zM17.3 5.5a1.2 1.2 0 100 2.4 1.2 1.2 0 000-2.4zM7.5 2h9A5.5 5.5 0 0122 7.5v9a5.5 5.5 0 01-5.5 5.5h-9A5.5 5.5 0 012 16.5v-9A5.5 5.5 0 017.5 2zm0 1.8A3.7 3.7 0 003.8 7.5v9a3.7 3.7 0 003.7 3.7h9a3.7 3.7 0 003.7-3.7v-9a3.7 3.7 0 00-3.7-3.7z"/></svg></a><a class="ico" href="mailto:${SITE.email}" aria-label="Email" title="Email"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 7l8.5 6.5L20.5 7"/></svg></a></div></div>
  <form id="f"><label>NAME<input name="n" required></label><label>EMAIL<input name="e" type="email" required></label>
    <label>MESSAGE<textarea name="m" rows="6" required></textarea></label>
    <button class="btn dark" type="submit">SEND MESSAGE</button><div id="note" role="status"></div></form></div></section>`
};
function projectPage(slug){
  const p=PROJECTS.find(x=>x.slug===slug); if(!p) return pages.projects();
  const slots = p.gallery.length ? p.gallery.map(g=>`<img src="${g}" alt="${p.name}">`).join("")
    : ["Design","Brandboard","Mockup","Photography","Design","Mockup"].map((t,i)=>`<div class="slot ${i==0?"wide":""}">${t} — add image</div>`).join("");
  const meta=[["CATEGORY",p.category],[p.clientLabel||"CLIENT",p.client],["ROLE",p.role],["YEAR",p.year],["DURATION",p.duration]].filter(([,v])=>v!=="").map(([k,v])=>`<div><b>${k}</b>${v}</div>`).join("");
  return `<section class="page on"><div class="wrap"><a class="back" href="#projects">← ALL PROJECTS</a>
  <h2 style="font-size:clamp(38px,6vw,72px);margin-top:20px">${p.name}</h2>${p.tagline?`<p style="margin:10px 0 0;font-size:18px">${p.tagline}</p>`:""}
  <div class="meta">${meta}</div>
  <h3 style="font-size:26px;margin-bottom:10px">Project Description</h3><p style="max-width:720px">${p.description||TBD}</p>
  ${p.link?`<p style="margin-top:22px"><a class="btn dark" href="${p.link.url}" target="_blank" rel="noopener">${p.link.text}</a></p>`:""}</div>
  ${p.board?`<img class="board" src="${p.board}" alt="${p.name.replace(/<[^>]+>/g,"")} board">`:""}
  ${(!p.board||p.gallery.length)?`<div class="wrap"><h3 style="font-size:26px">Project Gallery</h3><div class="gal">${slots}</div></div>`:""}</section>`;
}
function route(){
  const h=(location.hash||"#home").slice(1); let key=h, html;
  if(h.startsWith("project-")){ html=projectPage(h.slice(8)); key="projects"; }
  else html=(pages[h]||pages.home)();
  document.getElementById("app").innerHTML=html;document.getElementById("app").dataset.pg=key;
  document.querySelectorAll("nav a").forEach(a=>a.classList.toggle("on",a.dataset.p===key));
  const f=document.getElementById("f");
  if(f) f.onsubmit=e=>{e.preventDefault();const d=new FormData(f);
    location.href=`mailto:${SITE.email}?subject=${encodeURIComponent("Portfolio message from "+d.get("n"))}&body=${encodeURIComponent(d.get("m")+"\n\n"+d.get("n")+" ("+d.get("e")+")")}`;
    document.getElementById("note").textContent="Opening your email app to send the message…";};
  window.scrollTo(0,0);
}
addEventListener("hashchange",route); route();
