// The print edition shares website copy. Use Chrome's Save as PDF with backgrounds on.
const isCV=document.body.dataset.view==="cv";
const contacts=()=>list(directLinks(),([title,url])=>`<a class="external" href="${escapeText(url)}">${title===labels.email?d.email:title} ${icon()}</a>`);
const docs=d.publicURL?'<a class="external" href="'+d.publicURL+'">Portfolio '+icon()+'</a>':"";
const pagePhoto=p=>photo(p,"eager");
const roles=()=>list(d.experience.roles,r=>`<article><h3>${r.role}</h3><b class="small">${[r.company,r.dates].filter(Boolean).join(" · ")}</b><p>${r.text}</p></article>`);
const topics=()=>list(d.skills.groups,([t,level,s])=>`<article><h3>${t}</h3><span class="small">${level}</span><p>${s}</p></article>`);
const title=id=>`<h2>${words(d[id].title)}</h2>`;
function edition(){
  const views={
  home:()=>`<div class="opening"><div class="small">${icon('star')}${d.hero.kicker}</div><h1>${d.hero.title.join("<br>")}</h1><h3>${words(d.hero.headline)}</h3><p>${d.hero.intro}</p><a class="jump" href="#about">${labels.about}${icon("right")}</a></div><figure>${pagePhoto(d.hero.photos[0])}</figure>`,
  about:()=>`<figure>${pagePhoto(d.about.photo)}</figure><div>${title("about")}<h3>${d.about.opening}</h3>${paras(d.about.paragraphs)}</div>`,
  approach:()=>`${title("approach")}<div class="rows">${list(d.approach.rows,([label,body],i)=>`<article><span>${number(i)}</span><h3>${label}</h3><p>${body}</p></article>`)}</div>`,
  experience:()=>`<div>${title("experience")}${roles()}</div><figure>${pagePhoto(d.hero.photos[1]||d.about.photo)}</figure>`,
  skills:()=>`${title("skills")}<div class="rows">${topics()}</div><div class="print-tools"><span class="small">${escapeText(d.skills.toolsTitle)}</span><p>${d.skills.tools.map(t=>escapeText(t[0])).join(" · ")}</p></div>${d.skills.education.length?'<div class="credentials">'+education()+'</div>':""}`,
  beyond:()=>`${title("beyond")}<div class="triptych">${list(d.beyond.items,i=>`<article><figure>${pagePhoto(i.photo)}</figure><div class="small">${i.topic}</div><h3>${i.heading}</h3><p>${i.text}</p></article>`)}</div>`,
  faq:()=>`${title("faq")}<div class="answers">${list(d.faq.rows,([q,a],i)=>`<article><span>${number(i)}</span><div><h3>${escapeText(q)}</h3><p>${escapeText(a)}</p></div></article>`)}</div>`,
  contact:()=>`<div class="end">${title("contact")}${icon("star")}</div><div class="last"><div>${paras(d.contact.paragraphs)}</div><div class="links">${contacts()}${docs}<a href="#home">${labels.top} ${icon('up')}</a></div></div>`,
  projects:()=>`${title("projects")}<div class="print-projects" data-count="${projects.length}">${list(projects,p=>`<article><figure>${pagePhoto(p.cover)}</figure><div><span class="small">${p.category} · ${p.status}</span><h3>${p.title}</h3><p>${p.intro}</p><p class="small">${p.skills.join(" · ")}</p>${d.publicURL?'<a href="'+d.publicURL+projectPath(p)+'">'+labels.read+' '+icon()+'</a>':''}</div></article>`)}</div>`
  };
  const order=d.order.filter(id=>id!=="projects"||projects.length);
  return list(order,(id,i)=>`<section class="page ${["approach","contact"].includes(id)?"dark":""}" id="${id}">
    <header><a href="#home" class="mark" aria-label="MM. Home">MM.</a>
    <span class="small">${id==="home"?d.name+" &nbsp; / &nbsp; "+d.year:d.navigation[id]}</span>
    <span class="small">${number(i)} &nbsp; / &nbsp; ${number(order.length-1)}</span></header>
    <main>${views[id]()}</main>
    <footer class="small"><span>${id==="home"?d.location:d.name+" &nbsp; © "+d.year}</span>
    ${id==="contact"?d.location:`<a href="#contact">${d.navigation.contact} ${icon('ne')}</a>`}</footer></section>`);
}
function resume(){
  return `<section class="resume"><div class="small">${d.location} &nbsp; / &nbsp; Digital marketing</div>
  <h1>${d.name}</h1><p>${d.hero.intro} ${d.contact.paragraphs[1].split(". ")[0]}.</p>
  <div class="links">${contacts()}${docs}</div>
  <h2>Experience</h2>${roles()}
  <h2>Skills & learning</h2>${topics()}${d.skills.education.length?"<h2>Education</h2>"+education():""}
  <footer class="small">${d.name} &nbsp; / &nbsp; ${d.year}</footer></section>`;
}
document.body.innerHTML=isCV?resume():edition();
if(isCV)document.head.insertAdjacentHTML("beforeend","<style>@page{size:A4;margin:0}</style>");
