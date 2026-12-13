const d=portfolio, labels=d.labels;
const number=i=>String(i+1).padStart(2,"0");
const list=(a,fn)=>a.map(fn).join("");
const escapeText=s=>String(s??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
const paras=a=>list(a,p=>`<p>${escapeText(p)}</p>`);
const words=a=>`${escapeText(a[0])} <em>${escapeText(a[1])}</em>`;
const photo=([file,alt,pos],load="lazy")=>`<img src="${escapeText(file)}" alt="${escapeText(alt)}" style="object-position:${pos||'center'}" loading="${load}">`;
const icon=(name="ne")=>{
  const shapes={
    globe:'<circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.8" ry="10"/><path d="M2 12h20M4 6.5q8 2 16 0M4 17.5q8-2 16 0"/>',
    down:'<path d="M12 2v19m-8-8 8 8 8-8"/>',up:'<path d="M12 22V3m-8 8 8-8 8 8"/>',
    ne:'<path d="M5 19 19 5M5 5h14v14"/>', left:'<path d="M22 12H3m8-8-8 8 8 8"/>',right:'<path d="M2 12h19m-8-8 8 8-8 8"/>',
    download:'<path d="M12 2v14m-6-6 6 6 6-6M3 17v4h18v-4"/>',
    chevron:'<path d="m4 8 8 8 8-8"/>',
    star:Array.from({length:10},(_,i)=>'<path stroke-width="2.1" d="M12 .6v22.8" transform="rotate('+i*18+' 12 12)"/>').join("")
  };
  return `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" fill="none">${shapes[name]}</svg>`;
};
const projects=d.projects.items.filter(p=>p.published===true);
const projectPath=p=>p.page || "study.html?id="+encodeURIComponent(p.slug);
const directLinks=()=>[
  d.email&&[labels.email,'mailto:'+d.email],
  d.linkedin&&[labels.linkedin,d.linkedin]
].filter(Boolean);
const education=()=>list(d.skills.education,e=>{
  const title=[e.name,e.provider,e.status].filter(Boolean).join(" · ");
  return e.url?`<a href="${escapeText(e.url)}">${escapeText(title)} ${icon()}</a>`:`<p>${escapeText(title)}</p>`
});
