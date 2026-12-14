const study=document.body.dataset.view==="study";
const base=study?"index.html":"";
const link=(to,text,arrow="ne",css="line-link",download=false)=>
  `<a class="${css}" href="${escapeText(to)}" ${download?'download aria-label="'+escapeText(text)+' (PDF)"':""}>${escapeText(text)} ${icon(arrow)}</a>`;
const local=(id,text,arrow,style)=>link(base+"#"+id,text,arrow,style);
const cv=()=>d.cv?link(d.cv,labels.cv,"download","line-link",true):"";
const heading=id=>`<h2>${words(d[id].title)}</h2>`;
const tag=id=>`<div class="small section-label"><span>${number(d.order.indexOf(id))}</span> ${d.navigation[id]}</div>`;
const imageBlock=src=>`<figure class="photo">${photo(src)}</figure>`;
function header(){
  return `<a class="skip" href="#main">Skip to content</a>
  <header><div class="wrap bar">
  <a href="${base}#home" aria-label="MM. Milan Manev home" class="mark">MM.</a>
  <nav id="navigation" aria-label="Main">${list(d.order,id=>`<a href="${base}#${id}" data-section="${id}">${d.navigation[id]}</a>`)}</nav>
  <div class="bar-end">${d.email?link("mailto:"+d.email,d.navigation.contact,"ne","contact-link"):local("contact",d.navigation.contact,"ne","contact-link")}
  <button class="menu" aria-expanded="false" aria-controls="navigation"><span>${labels.menu}</span><i></i></button></div>
  </div><div id="progress"></div></header>`;
}
function socials(){
  const items=[
    ["LinkedIn",d.linkedin,'<path d="M4.4 8.4H1.2V22h3.2V8.4ZM2.8 2a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8ZM22.8 14.2c0-4.1-2.2-6-5.1-6-2.3 0-3.4 1.3-4 2.2v-2h-3.2V22h3.2v-7.6c0-2 1.1-3.2 2.8-3.2s2.8 1.2 2.8 3.2V22h3.5v-7.8Z"/>'],
    ["TikTok",d.tiktok,'<path d="M16.7 2c.3 2.5 1.7 4 4.2 4.2v3.2c-1.5.1-2.9-.4-4.2-1.2v6.7c0 3.7-2.5 6-5.8 6-3.1 0-5.5-2.2-5.5-5.1s2.3-5.3 5.6-5.3c.4 0 .8 0 1.2.1V14a4 4 0 0 0-1.1-.2c-1.5 0-2.5.9-2.5 2.1s1 2.1 2.3 2.1c1.5 0 2.5-1 2.5-3.2V2h3.3Z"/>']
  ];
  return '<div class="socials" aria-label="Social profiles">'+items.map(([name,url,path])=>{
    const svg='<svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">'+path+'</svg>';
    return url?'<a href="'+escapeText(url)+'" aria-label="'+name+' profile">'+svg+'<span>'+name+'</span></a>':'<span class="social-pending" aria-label="'+name+' link coming soon">'+svg+'<span>'+name+' <small>coming soon</small></span></span>';
  }).join('')+'</div>';
}
function hero(){
  const {photos,title,kicker,headline,intro}=d.hero;
  return `<div class="wrap first">
    <div class="cover">
      <div class="identity">
        <div class="small kicker">${icon("star")} ${kicker}</div>
        <h1>${list(title,line=>`<span>${escapeText(line)}</span>`)}</h1>
        <div class="standfirst">${words(headline)}</div>
        <p>${intro}</p>
        ${socials()}
        <div class="cta">${projects.length?local("projects",labels.explore,"ne","pill"):local("approach",labels.approach,"ne","pill")}
        ${local("about",labels.about,"down")}</div>
      </div>
      <div class="carousel" role="region" aria-label="Photo gallery" aria-roledescription="carousel">
        <div class="photo-note" aria-hidden="true">PEOPLE / IDEAS / DATA</div><div class="slides">${list(photos,(p,i)=>`<div class="slide" aria-hidden="${!!i}">${photo(p,i?"lazy":"eager")}</div>`)}</div>
        ${photos.length>1?`<div class="controls">
        <div class="counter"><span aria-live="polite" id="count">01</span><span class="meter"><b></b></span>${number(photos.length-1)}</div>
        <div class="arrows"><button aria-label="Previous photograph" data-step="-1">${icon("left")}</button><button aria-label="Next photograph" data-step="1">${icon("right")}</button></div>
        </div>`:""}
      </div>
    </div>
    <div class="folio">
      <div class="place">${icon("globe")} ${d.location}</div>
      <a class="scroll small" href="#about">${icon("down")} ${labels.scroll}</a>
      ${cv()}
    </div>
  </div>`;
}
function section(id,body,theme=""){
  return `<section id="${id}" class="${theme}"><div class="wrap inner">${tag(id)}${body}</div></section>`;
}
function projectList(){
  const p=d.projects;
  if(!projects.length)return section("projects",`<div class="split">${heading("projects")}<div><h3>${p.note}</h3><p>${p.empty}</p>${local("approach",labels.approach,"up")}</div></div>`,"dark");
  return section("projects",`<div class="split">${heading("projects")}<p>${p.intro}</p></div>
  <div class="gallery">${list(projects,(p,i)=>`<a class="project" href="${projectPath(p)}">
  ${imageBlock(p.cover)}<div class="small">${number(i)} &nbsp; / &nbsp; ${p.category} · ${p.status}</div><h3>${p.title}</h3>
  <p>${p.intro}</p><p class="methods">${p.skills.join(" · ")}</p><span class="line-link">${labels.read} ${icon()}</span></a>`)}</div>`,"dark");
}
function faq(){
  return section("faq",`${heading("faq")}<div class="questions">
  ${list(d.faq.rows,([q,a],i)=>`<div class="question">
    <h3><button id="q${i}" aria-expanded="false" aria-controls="a${i}"><span class="small">${number(i)}</span>${escapeText(q)}${icon("chevron")}</button></h3>
    <div id="a${i}" role="region" aria-labelledby="q${i}" aria-hidden="true" class="answer"><div><p>${escapeText(a)}</p></div></div>
  </div>`)}
  </div>`);
}
function contact(){
  return section("contact",`<div class="closing">${heading("contact")}${icon("star")}</div>
    <div class="split"><div>${paras(d.contact.paragraphs)}</div>
    <div class="contact-list">${list(directLinks(),([name,href])=>link(href,name))}${cv()}
      ${link(d.pdf,labels.pdf,"download","line-link",true)}</div></div>
    <footer><span>${d.name} © ${d.year}</span>${local("home",labels.top,"up")}</footer>`,"dark");
}
const sections={
  home:()=>`<section id="home">${hero()}</section>`,
  about:()=>section("about",`<div class="about-grid">${imageBlock(d.about.photo)}<div>${heading("about")}
    <h3>${d.about.opening}</h3>${paras(d.about.paragraphs)}</div></div>
    <div class="about-quote"><blockquote>“${d.about.quote}”</blockquote><span class="question-stamp" aria-hidden="true">WHY<br>NOT?</span></div>`),
  approach:()=>section("approach",`${heading("approach")}<div class="thoughts">
    ${list(d.approach.rows,([title,text],i)=>`<div class="thought"><span>${number(i)}</span><h3>${title}</h3><p>${text}</p></div>`)}
    </div>${experiment()}`,"dark"),
  experience:()=>section("experience",`<div class="split">${heading("experience")}<div>
    ${list(d.experience.roles,r=>`<article><h3>${r.role}</h3><div class="small">${[r.company,r.dates].filter(Boolean).join(" · ")}</div><p>${r.text}</p></article>`)}</div></div>`),
  skills:()=>section("skills",`${heading("skills")}<div class="skills">
    ${list(d.skills.groups,([title,level,text])=>`<div><h3>${title}</h3><span class="small">${level}</span><p>${text}</p></div>`)}
    </div><div class="tools-section"><h3>${escapeText(d.skills.toolsTitle)}</h3>
    <ul class="tools-list">${list(d.skills.tools,([name,logo])=>`<li>${logo?`<img src="assets/tools/${escapeText(logo)}" alt="">`:`<span class="tools-monogram" aria-hidden="true">${escapeText(name==="LLM models"?"AI":name==="Microsoft tools"?"MS":"CC")}</span>`}<span>${escapeText(name)}</span></li>`)}</ul></div>
    ${d.skills.education.length?`<div class="education"><h3>${labels.education}</h3>${education()}</div>`:""}`),
  projects:projectList,
  beyond:()=>section("beyond",`${heading("beyond")}<div class="life">${list(d.beyond.items,item=>`
    <article>${imageBlock(item.photo)}<div class="small">${item.topic}</div><h3>${item.heading}</h3><p>${item.text}</p></article>`)}</div>`),
  faq,contact
};
function renderMedia(m){
  const src=escapeText(m.src),caption=escapeText(m.caption);
  if(m.type==="image")return `<figure>${photo([m.src,m.alt])}<figcaption>${caption}</figcaption></figure>`;
  if(m.type==="chart")return `<figure class="chart"><figcaption>${caption}</figcaption>${list(m.values,([label,v])=>`<div>${escapeText(label)} · ${v}${m.unit||""}<span style="width:${Math.max(0,Math.min(100,v/m.max*100))}%"></span></div>`)}</figure>`;
  if(m.type==="document")return `<iframe loading="lazy" title="${caption}" src="${src}"></iframe>${link(m.src,m.caption)}`;
  return link(m.src,m.caption,m.type==="file"?"download":"ne","line-link",m.type==="file");
}
function casePage(){
  const p=projects.find(s=>s.slug===new URLSearchParams(location.search).get("id"));
  if(!p)return `<article class="wrap case"><h1>${d.projects.note}</h1>${local("projects",labels.all,"left")}</article>`;
  document.title=p.title+" — "+d.name;
  const next=projects[(projects.indexOf(p)+1)%projects.length];
  return `<article class="wrap case">${local("projects",labels.all,"left")}<h1>${p.title}</h1><div class="small">${p.category} · ${p.status}</div>
    <p>${p.intro}</p>${imageBlock(p.cover)}
    ${list(p.sections,(s,i)=>`<section class="chapter"><div class="small">${number(i)} / ${s.title}</div><div>
    ${paras(s.text)}${list(s.media||[],renderMedia)}</div></section>`)}
    <div class="cta">${p.pdf?link(p.pdf,labels.projectPDF,"download","pill",true):""}${p!==next?link(projectPath(next),labels.next,"right"):local("projects",labels.all,"left")}</div></article>`;
}
document.body.insertAdjacentHTML("beforeend",header()+'<main id="main">'+(study?casePage():list(d.order,id=>sections[id]()))+'</main>');
const menu=document.querySelector(".menu"), nav=document.querySelector("nav");
function toggleMenu(open){
  menu.setAttribute("aria-expanded",open);
  menu.querySelector("span").textContent=open?labels.close:labels.menu;
  nav.classList.toggle("open",open);
}
menu.onclick=()=>{const open=menu.getAttribute("aria-expanded")==="false";toggleMenu(open);if(open)nav.querySelector("a").focus()};
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&nav.matches(".open")){toggleMenu(false);menu.focus()}});
document.addEventListener("click",e=>{if(!menu.contains(e.target))toggleMenu(false)});
document.addEventListener("focusin",e=>{if(!e.target.closest("header"))toggleMenu(false)});
document.querySelectorAll(".question button").forEach(btn=>btn.onclick=()=>{
  const expanded=btn.getAttribute("aria-expanded")==="true";
  btn.setAttribute("aria-expanded",!expanded);
  document.getElementById(btn.getAttribute("aria-controls")).setAttribute("aria-hidden",expanded);
});
const slides=[...document.querySelectorAll(".slide")];
if(slides.length>1){
  let current=0, start;
  const show=step=>{
    current=(current+step+slides.length)%slides.length;
    slides.forEach((el,i)=>el.setAttribute("aria-hidden",i!==current));
    document.querySelector("#count").textContent=number(current);
    document.querySelector(".meter b").style.width=(current+1)/slides.length*100+"%";
  };
  show(0);
  document.querySelectorAll("[data-step]").forEach(btn=>btn.onclick=()=>show(+btn.dataset.step));
  const el=document.querySelector(".carousel");
  el.addEventListener("touchstart",e=>start=e.touches[0],{passive:true});
  el.addEventListener("touchend",e=>{
    const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
    if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy))show(dx<0?1:-1);
  });
}
const progress=document.querySelector("#progress"), anchors=[...nav.querySelectorAll("a")];
function update(){
  const end=document.documentElement.scrollHeight-innerHeight;
  progress.style.transform="scaleX("+(end>0?scrollY/end:0)+")";
  if(study)return;
  const visible=d.order.filter(id=>document.getElementById(id).getBoundingClientRect().top<=innerHeight*.31);
  const active=scrollY>=end-4?d.order.at(-1):visible.at(-1)||d.order[0];
  anchors.forEach(a=>a.dataset.section===active?a.setAttribute("aria-current","location"):a.removeAttribute("aria-current"));
}
addEventListener("scroll",update,{passive:true});
addEventListener("resize",update);update();
if("IntersectionObserver"in window&&!matchMedia("(prefers-reduced-motion: reduce)").matches){
  const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
    if(e.isIntersecting){e.target.classList.remove("waiting");observer.unobserve(e.target)}
  }),{rootMargin:"0px 0px 60px"});
  document.querySelectorAll(".thought,.photo,.inner h2,.skills>div,.tools-list li,.question-stamp").forEach(el=>{
    if(el.getBoundingClientRect().top>innerHeight){el.classList.add("waiting");observer.observe(el)}
  });
}

function experiment(){
  const x=d.approach.experiment;
  if(!x)return "";
  return `<div class="experiment"><div>
    <h3>${escapeText(x.title)}</h3><p>${escapeText(x.prompt)}</p>
    <div role="group" aria-label="Choose a headline">${list(x.options,([label],i)=>`<button data-hook="${i}" aria-pressed="${i===0}">${escapeText(label)}</button>`)}</div>
    <p>${escapeText(x.measure)}</p></div>
    <div class="sample" aria-live="polite" aria-atomic="true"><em>${escapeText(x.options[0][1])}</em><p>${escapeText(x.options[0][2])}</p></div></div>`;
}
const hooks=document.querySelectorAll("[data-hook]");
hooks.forEach(button=>button.addEventListener("click",()=>{
  if(button.getAttribute("aria-pressed")==="true")return;
  hooks.forEach(b=>b.setAttribute("aria-pressed",String(b===button)));
  const [,headline,note]=d.approach.experiment.options[button.dataset.hook];
  document.querySelector(".sample em").textContent=headline;
  document.querySelector(".sample p").textContent=note;
  if(matchMedia("(prefers-reduced-motion: no-preference)").matches){
    document.querySelectorAll(".sample > *").forEach((part,i)=>part.animate?.(
      [{opacity:0,transform:"translateY(10px)"},{opacity:1,transform:"translateY(0)"}],
      {duration:330,delay:i*55,easing:"ease-out",fill:"backwards"}
    ));
  }
}));
