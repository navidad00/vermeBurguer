/* =========================================================
   ILUSTRACIONES DE BURGERS (SVG generado por ingredientes)
   ========================================================= */
function burgerSVG(layers, opts={}){
  const W=260, cx=130; let parts=[]; let y=0;
  const L = [...layers].reverse(); // dibujamos de arriba a abajo
  const H = {patty:22,thick:34,chicken:30,cheese:8,cheeseDrip:12,bacon:10,lettuce:12,tomato:10,onionRaw:8,crispy:12,caramel:10,
             sauce:6,sauceRed:6,sauceBBQ:6,sauceWhite:7,spreadBrown:8,spreadChoc:8,crumbBrown:8,jam:10,bits:7,doritos:14,takis:14,
             pulled:16,goat:12,mozza:9,corn:8};
  // bun top
  const top = 58;
  parts.push(`<path d="M${cx-118} ${top} C ${cx-118} 8, ${cx+118} 8, ${cx+118} ${top} Z" fill="url(#bunG)"/>`);
  parts.push(`<path d="M${cx-118} ${top} C ${cx-118} 8, ${cx+118} 8, ${cx+118} ${top}" fill="none" stroke="#7a3f12" stroke-opacity=".35" stroke-width="2"/>`);
  parts.push(`<ellipse cx="${cx-38}" cy="26" rx="26" ry="7" fill="#fff" opacity=".18" transform="rotate(-12 ${cx-38} 26)"/>`);
  y = top;
  const wave = (yy,amp,col,w=114,extra="")=>{
    let d=`M${cx-w} ${yy}`; const n=9;
    for(let i=0;i<n;i++){const x1=cx-w+(2*w/n)*(i+.5), x2=cx-w+(2*w/n)*(i+1); d+=` Q ${x1} ${yy+(i%2?-amp:amp)} ${x2} ${yy}`;}
    return `<path d="${d}" fill="none" stroke="${col}" stroke-width="${extra||6}" stroke-linecap="round"/>`;
  };
  for(const l of L){
    const h=H[l]||10;
    switch(l){
      case "patty": parts.push(`<rect x="${cx-116}" y="${y}" width="232" height="${h}" rx="11" fill="#5a2e17"/><path d="M${cx-108} ${y+6} h216" stroke="#3a1c0c" stroke-width="3" stroke-dasharray="8 6" opacity=".7"/><path d="M${cx-112} ${y+h-4} h224" stroke="#8a4a22" stroke-width="2" opacity=".6"/>`);break;
      case "thick": parts.push(`<rect x="${cx-110}" y="${y}" width="220" height="${h}" rx="16" fill="#4e2814"/><path d="M${cx-100} ${y+10} h200 M${cx-100} ${y+22} h200" stroke="#2f160a" stroke-width="3" stroke-dasharray="10 7" opacity=".7"/><rect x="${cx-110}" y="${y}" width="220" height="5" rx="3" fill="#7a3f1c" opacity=".6"/>`);break;
      case "chicken": parts.push(`<rect x="${cx-112}" y="${y}" width="224" height="${h}" rx="14" fill="#c98a2e"/>${[...Array(14)].map((_,i)=>`<circle cx="${cx-100+i*15}" cy="${y+8+(i%3)*6}" r="3.2" fill="#a86a1c"/>`).join("")}`);break;
      case "cheese": parts.push(`<path d="M${cx-120} ${y} H${cx+120} L${cx+100} ${y+h} L${cx+86} ${y+h+10} L${cx+72} ${y+h} H${cx-60} L${cx-74} ${y+h+12} L${cx-88} ${y+h} H${cx-120}Z" fill="#ffb81c"/>`);break;
      case "cheeseDrip": parts.push(`<path d="M${cx-120} ${y} H${cx+120} V${y+h} C${cx+110} ${y+h} ${cx+106} ${y+h+20} ${cx+96} ${y+h+20} S${cx+84} ${y+h} ${cx+60} ${y+h} H${cx-20} C${cx-30} ${y+h} ${cx-32} ${y+h+26} ${cx-44} ${y+h+26} S${cx-56} ${y+h} ${cx-80} ${y+h} H${cx-120}Z" fill="#ffc22e"/>`);break;
      case "bacon": parts.push(wave(y+5,5,"#b4382a",118,"9"),wave(y+5,5,"#f2b8a2",118,"2.5"));break;
      case "lettuce": parts.push(wave(y+6,6,"#5fae3c",124,"12"));break;
      case "tomato": parts.push(`<rect x="${cx-112}" y="${y}" width="104" height="${h}" rx="5" fill="#e0402b"/><rect x="${cx+8}" y="${y}" width="104" height="${h}" rx="5" fill="#e0402b"/>`);break;
      case "onionRaw": parts.push(`${[...Array(6)].map((_,i)=>`<ellipse cx="${cx-95+i*38}" cy="${y+4}" rx="17" ry="4" fill="none" stroke="#efe0f0" stroke-width="2.5"/>`).join("")}`);break;
      case "crispy": parts.push(`${[...Array(22)].map((_,i)=>`<rect x="${cx-112+i*10.5}" y="${y+(i%3)*3}" width="9" height="5" rx="2" fill="${i%2?'#c27a2a':'#9a5a18'}" transform="rotate(${(i*37)%50-25} ${cx-108+i*10.5} ${y+4})"/>`).join("")}`);break;
      case "caramel": parts.push(wave(y+5,4,"#8a4a1a",116,"8"));break;
      case "sauce": parts.push(wave(y+3,3,"#f3d9a4",120,"6"));break;
      case "sauceRed": parts.push(wave(y+3,3,"#c8261c",116,"6"));break;
      case "sauceBBQ": parts.push(wave(y+3,3,"#5e1f0f",118,"6"));break;
      case "sauceWhite": parts.push(wave(y+3,4,"#fff6e2",118,"7"));break;
      case "spreadBrown": parts.push(wave(y+4,3,"#a8662a",118,"8"));break;
      case "spreadChoc": parts.push(wave(y+4,3,"#4a2410",118,"8"),wave(y+4,3,"#f2ece0",80,"2"));break;
      case "crumbBrown": parts.push(`${[...Array(16)].map((_,i)=>`<circle cx="${cx-100+i*13.5}" cy="${y+3+(i%2)*3}" r="3.5" fill="#c58640"/>`).join("")}`);break;
      case "jam": parts.push(wave(y+5,4,"#6e1c14",118,"10"));break;
      case "bits": parts.push(`${[...Array(18)].map((_,i)=>`<rect x="${cx-104+i*12}" y="${y+(i%2)*2}" width="7" height="5" rx="1.5" fill="#b4382a"/>`).join("")}`);break;
      case "doritos": parts.push(`${[...Array(9)].map((_,i)=>`<path d="M${cx-110+i*25} ${y+h} l12 -${h} l12 ${h}z" fill="#f07c1a" stroke="#c4560c" stroke-width="1.5"/>`).join("")}`);break;
      case "takis": parts.push(`${[...Array(10)].map((_,i)=>`<rect x="${cx-112+i*23}" y="${y+2}" width="20" height="9" rx="4.5" fill="#b0132e" transform="rotate(${(i*29)%40-20} ${cx-102+i*23} ${y+6})"/>`).join("")}`);break;
      case "pulled": parts.push(`${[...Array(9)].map((_,i)=>`<path d="M${cx-110+i*25} ${y+4} q8 ${i%2?8:-2} 22 ${4}" stroke="#7a3a1a" stroke-width="6" fill="none" stroke-linecap="round"/>`).join("")}<path d="M${cx-108} ${y+12} h216" stroke="#5e2a12" stroke-width="5" stroke-linecap="round"/>`);break;
      case "goat": parts.push(`${[...Array(4)].map((_,i)=>`<ellipse cx="${cx-78+i*52}" cy="${y+6}" rx="24" ry="6" fill="#f6f1e6" stroke="#d9cdb4" stroke-width="2"/>`).join("")}`);break;
      case "mozza": parts.push(wave(y+4,3,"#fbf6ea",118,"8"));break;
      case "corn": parts.push(`${[...Array(26)].map((_,i)=>`<circle cx="${cx-110+i*8.8}" cy="${y+3+(i%3)*2}" r="2.4" fill="#ffd33d"/>`).join("")}`);break;
    }
    y += h;
  }
  // bottom bun
  parts.push(`<path d="M${cx-116} ${y} H${cx+116} V${y+18} Q${cx+116} ${y+34} ${cx+100} ${y+34} H${cx-100} Q${cx-116} ${y+34} ${cx-116} ${y+18}Z" fill="url(#bunB)"/>`);
  y += 36;
  const id = Math.random().toString(36).slice(2,7);
  return `<svg viewBox="0 0 ${W} ${y+6}" role="img" aria-label="Ilustración de ${opts.name||'burger'}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bunG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0a845"/><stop offset="1" stop-color="#c9741f"/></linearGradient>
      <linearGradient id="bunB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2a04a"/><stop offset="1" stop-color="#b8651c"/></linearGradient>
    </defs>${parts.join("")}</svg>`.replace(/bunG/g,"bunG"+id).replace(/bunB/g,"bunB"+id);
}
const icons = {
  fries:`<svg viewBox="0 0 48 48"><path d="M10 20h28l-4 24H14z" fill="#e8452c"/>${[14,19,24,29,34].map((x,i)=>`<rect x="${x-2}" y="${6+(i%2)*4}" width="4.5" height="18" rx="1.5" fill="#ffc527"/>`).join("")}<path d="M10 20h28l-4 24H14z" fill="#e8452c"/></svg>`,
  teq:`<svg viewBox="0 0 48 48">${[0,1,2].map(i=>`<rect x="8" y="${10+i*11}" width="32" height="8" rx="4" fill="#d9953a" transform="rotate(-8 24 ${14+i*11})"/>`).join("")}</svg>`,
  chk:`<svg viewBox="0 0 48 48"><path d="M10 30c0-10 8-18 18-18 6 0 10 4 10 9 0 10-10 17-20 17-5 0-8-3-8-8z" fill="#c98a2e"/><circle cx="20" cy="26" r="2" fill="#a86a1c"/><circle cx="28" cy="22" r="2" fill="#a86a1c"/><circle cx="26" cy="31" r="2" fill="#a86a1c"/></svg>`,
  nachos:`<svg viewBox="0 0 48 48"><path d="M6 36 18 10l10 26z" fill="#f2b33c"/><path d="M20 38 32 12l10 26z" fill="#e9a52a"/><path d="M8 34c10-4 22-4 32 0" stroke="#ffc527" stroke-width="5" fill="none"/></svg>`,
  cake:`<svg viewBox="0 0 48 48"><rect x="10" y="20" width="28" height="18" rx="3" fill="#f5a9c4"/><rect x="10" y="34" width="28" height="5" fill="#4a2410"/><path d="M10 22c4 0 4 6 8 6s4-6 8-6 4 6 8 6 4-6 4-6v-2H10z" fill="#e97aa3"/></svg>`,
  cake2:`<svg viewBox="0 0 48 48"><rect x="10" y="20" width="28" height="18" rx="3" fill="#c9a07a"/><rect x="10" y="34" width="28" height="5" fill="#3a1c0c"/><path d="M10 22c4 0 4 6 8 6s4-6 8-6 4 6 8 6 4-6 4-6v-2H10z" fill="#5a2c12"/></svg>`,
  can:`<svg viewBox="0 0 48 48"><rect x="15" y="6" width="18" height="36" rx="4" fill="#d81e1e"/><rect x="15" y="16" width="18" height="10" fill="#fff" opacity=".9"/></svg>`,
  can2:`<svg viewBox="0 0 48 48"><rect x="15" y="6" width="18" height="36" rx="4" fill="#f07c1a"/><circle cx="24" cy="22" r="5" fill="#ffd33d"/></svg>`,
  can3:`<svg viewBox="0 0 48 48"><rect x="9" y="10" width="14" height="30" rx="3" fill="#3a82d6"/><rect x="25" y="8" width="14" height="32" rx="3" fill="#4cc38a"/></svg>`
};

/* =========================================================
   RENDER
   ========================================================= */
const eur = p => p==null ? "Consultar" : p.toFixed(2).replace(".",",")+" €";
const artOf = b => b.foto ? `<img src="${b.foto}" alt="${b.n}" loading="lazy">` : burgerSVG(b.layers,{name:b.n});

document.getElementById("heroBurger").innerHTML = burgerSVG(["thick","cheeseDrip","bacon","lettuce","tomato","crispy","sauce"],{name:"hamburguesa Verme"});
const mq = ["Smash","Rubia gallega dry aged","Al estilo smash","Arcos de la Frontera","Bacon jam","Pulled pork","Queso fundido"].map(t=>`<span>${t}</span><span>✦</span>`).join("");
document.getElementById("marq").innerHTML = mq+mq;

const feat = [["verme","La de la casa"],["baconjam","Favorita de los clientes"],["takis","Para valientes · 600 g"]];
document.getElementById("featured").innerHTML = feat.map(([id,tag])=>{
  const b=BURGERS.find(x=>x.id===id);
  return `<article class="feat"><span class="tag">${tag}</span><div class="art">${artOf(b)}</div><h3>${b.n}</h3><p>${b.d}</p><div class="price">${eur(b.p)}</div></article>`;
}).join("");

const selected = new Set();
const chipDefs = [...Object.entries(ALG).map(([k,v])=>[k,v.n,"alg"]), ...Object.entries(AVOID).map(([k,v])=>[k,"Sin "+v.n.toLowerCase(),"av"])];
document.getElementById("chips").innerHTML = chipDefs.map(([k,n])=>`<button class="chip" data-k="${k}" type="button">${n}</button>`).join("");
document.getElementById("chips").addEventListener("click",e=>{
  const c=e.target.closest(".chip"); if(!c) return;
  const k=c.dataset.k; selected.has(k)?selected.delete(k):selected.add(k);
  c.classList.toggle("on"); renderGrid();
});

function verdict(item, keys){
  let st="ok", hit=[], doubt=[];
  for(const k of keys){
    if(AVOID[k]){ if((item.a||[]).includes(k)) hit.push(AVOID[k].n); continue; }
    if((item.c||[]).includes(k)) hit.push(ALG[k].n);
    else if((item.q||[]).includes(k)) doubt.push(ALG[k].n);
  }
  if(hit.length) st="no"; else if(doubt.length) st="q";
  return {st,hit,doubt};
}
function renderGrid(){
  const keys=[...selected]; let shown=0;
  document.getElementById("grid").innerHTML = BURGERS.map(b=>{
    const v = verdict(b,keys);
    if(v.st!=="no") shown++;
    const status = !keys.length ? "" :
      v.st==="ok" ? `<span class="status ok">✓ Sin lo que has marcado según la carta</span>` :
      v.st==="q" ? `<span class="status q">? Consultar: ${v.doubt.join(", ")}</span>` :
      `<span class="status" style="background:rgba(232,69,44,.13);color:#ff9d8c">✕ Lleva: ${v.hit.join(", ")}</span>`;
    return `<article class="card ${v.st==="no"&&keys.length?'no':''}">
      <div class="art">${artOf(b)}<span class="meat">${b.chicken?"Pollo crujiente":"Smash o medallón"}</span></div>
      <div class="body">
        <div class="row"><h3>${b.n}</h3><span class="price">${eur(b.p)}</span></div>
        <p>${b.d}</p>${status}
        <div class="alg">${b.c.map(k=>`<span class="c">${ALG[k].n}</span>`).join("")}${b.q.map(k=>`<span class="q">${ALG[k].n}?</span>`).join("")}</div>
      </div></article>`;
  }).join("");
  document.getElementById("filterCount").textContent = keys.length ? `${shown} de ${BURGERS.length} podrían servirte (las demás se muestran atenuadas)` : `Mostrando las ${BURGERS.length} burgers`;
}
renderGrid();

const li = x => `<div class="li"><div class="ic">${icons[x.ic]||""}</div><div class="t"><b>${x.n}</b><small>${x.d||""}${x.c?`${x.d?" · ":""}Lleva: ${x.c.map(k=>ALG[k].n.toLowerCase()).join(", ")}`:""}</small></div><span class="price">${eur(x.p)}</span></div>`;
document.getElementById("list-entrantes").innerHTML = ENTRANTES.map(li).join("");
document.getElementById("list-postres").innerHTML = POSTRES.map(li).join("");
document.getElementById("list-bebidas").innerHTML = BEBIDAS.map(li).join("");

document.querySelectorAll(".tab").forEach(t=>t.addEventListener("click",()=>{
  document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("on",x===t));
  ["burgers","entrantes","postres","bebidas"].forEach(p=>document.getElementById("pane-"+p).classList.toggle("hidden",p!==t.dataset.tab));
}));

document.getElementById("cfgAddr").textContent = CONFIG.direccion;
document.getElementById("cfgHours").textContent = CONFIG.horario;
document.getElementById("cfgMap").src = "https://maps.google.com/maps?q="+encodeURIComponent(CONFIG.mapaQuery)+"&z=17&output=embed";
document.getElementById("cfgDirections").href = "https://www.google.com/maps/dir/?api=1&destination="+encodeURIComponent(CONFIG.mapaQuery);
document.getElementById("cfgReview").href = CONFIG.resenaUrl;

