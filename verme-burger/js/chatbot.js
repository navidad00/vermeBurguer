/* =========================================================
   VERME BOT · asistente general de la web
   Funciona en el navegador, sin servidor ni API: entiende la
   pregunta por palabras clave y responde con los datos de
   js/data.js (carta, alérgenos, horario, dirección…).
   Para añadir una respuesta nueva, añade un objeto a INTENTS.
   ========================================================= */

const msgs = document.getElementById("msgs"),
      chat = document.getElementById("chat"),
      fab  = document.getElementById("fab");

const ctx = { lastBurger: null, started: false };   // memoria corta de la conversación
const TEL = `<a href="tel:+34${CONFIG.telefono.replace(/\s/g,"")}"><b>${CONFIG.telefono}</b></a>`;
const MAPS = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(CONFIG.mapaQuery)}`;
const WARN = `<span class="warn">⚠️ Información orientativa, deducida de la carta. Las salsas caseras y el pan pueden variar, y se comparten plancha y freidora. <b>Confírmalo siempre en barra antes de pedir.</b></span>`;

/* ---------- utilidades ---------- */
const norm = s => " " + s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
                  .replace(/[¿?¡!.,;:()"]/g, " ").replace(/\s+/g, " ").trim() + " ";
const has  = (t, ws) => ws.some(w => t.includes(w));
const nm   = b => `<b>${b.n}</b> (${eur(b.p)})`;
const byId = id => BURGERS.find(b => b.id === id);
const pick = arr => arr[Math.floor(Math.random() * arr.length)];
const list = items => `<ul>${items.map(i => `<li>${i}</li>`).join("")}</ul>`;

const ALIAS = {
  kentucky:["kentucky"], cheese:["cheeseburguer","cheeseburger","cheese burger","clasica"], lotus:["lotus"],
  kinder:["kinder"], verme:[" la verme","burger verme","hamburguesa verme"], baconjam:["bacon jam","baconjam"], pringosa:["pringosa"],
  iberica:["iberica"], jordan:["jordan"], triple:["triple"], raclette:["raclette"], takis:["takis"],
  italian:["italian","italiana"], mistercorn:["mister corn","mistercorn"], emmy:["emmy"]
};
function findBurgers(t){
  const found = [];
  for (const [id, ws] of Object.entries(ALIAS)) if (ws.some(w => t.includes(w))) found.push(byId(id));
  // "la verme" también aparece en "bienvenido a verme": sólo cuenta si no es el nombre del local en general
  return found;
}
function findKeys(t){
  const a = [], v = [];
  for (const [k, o] of Object.entries(ALG))   if (o.k.some(w => t.includes(w))) a.push(k);
  for (const [k, o] of Object.entries(AVOID)) if (o.k.some(w => t.includes(w))) v.push(k);
  if (t.includes("lactosa") && !a.includes("lacteos")) a.push("lacteos");
  return { a, v };
}

/* Ingredientes que se pueden buscar en positivo ("¿cuál lleva pulled pork?") */
const INGREDIENTS = [
  ["pulled pork",["pulled"]], ["bacon",["bacon","beicon"]], ["Doritos",["dorito"]], ["Takis",["takis"]],
  ["Lotus",["lotus"]], ["Kinder",["kinder"]], ["queso de cabra",["cabra"]], ["trufa",["trufa"]],
  ["raclette",["raclette"]], ["mozzarella",["mozzarella"]], ["cheddar",["cheddar"]], ["edam",["edam"]],
  ["queso ahumado",["ahumado"]], ["pollo",["pollo"]], ["BBQ",["bbq","barbacoa"]], ["carbonara",["carbonara"]],
  ["cebolla caramelizada",["caramelizada"]], ["cebolla crujiente",["crujiente","crispy"]], ["tomate",["tomate"]],
  ["lechuga",["lechuga"]], ["mermelada de bacon",["mermelada"]], ["rubia gallega",["rubia","gallega","dry aged","madurada"]],
  ["Mister Corn",["mister corn","maiz"]], ["mostaza",["mostaza"]], ["ketchup",["ketchup"]]
];
function ingredientSearch(t){
  for (const [label, ws] of INGREDIENTS){
    if (!has(t, ws)) continue;
    const res = BURGERS.filter(b => ws.some(w => norm(b.d).includes(w)));
    if (res.length) return { label, res };
  }
  return null;
}

/* ---------- respuestas sobre burgers ---------- */
function burgerDetail(b){
  return `${nm(b)}<br>${b.d}<br><br>` +
    `${b.chicken ? "🍗 Va con pollo crujiente." : "🥩 Puedes pedirla con carne <b>smash</b> o en <b>medallón</b>."}<br>` +
    `Alérgenos: <span class="no">${b.c.map(k => ALG[k].n).join(", ")}</span>` +
    `${b.q.length ? ` · consultar: <span class="q">${b.q.map(k => ALG[k].n).join(", ")}</span>` : ""}` +
    `<br><br>¿Quieres saber algo más de ella o te recomiendo otra?`;
}
function burgerAllergen(b, keys){
  const r = verdict(b, keys);
  const what = keys.map(k => (ALG[k] || AVOID[k]).n.toLowerCase()).join(", ");
  if (r.st === "no") return `${nm(b)} <span class="no">sí lleva ${r.hit.join(", ").toLowerCase()}</span>.<br>${b.d}` +
    `${r.doubt.length ? `<br>Además habría que consultar: ${r.doubt.join(", ").toLowerCase()}.` : ""}` +
    `${keys.some(k => AVOID[k]) ? "<br>💡 Puedes pedir que te la quiten; coméntalo en barra." : ""}${keys.some(k => ALG[k]) ? WARN : ""}`;
  if (r.st === "q") return `${nm(b)}: <span class="q">no aparece en la carta, pero conviene preguntar</span> (${r.doubt.join(", ").toLowerCase()}): lleva salsa casera o ingredientes sin detallar.<br>${b.d}${WARN}`;
  return `${nm(b)}: <span class="ok">según la carta no lleva ${what}</span>.<br>${b.d}${keys.some(k => ALG[k]) ? WARN : ""}`;
}
function allergenFilter(a, v){
  const keys = [...a, ...v];
  const names = keys.map(k => (ALG[k] || AVOID[k]).n.toLowerCase());
  const ok = [], q = [], no = [];
  BURGERS.forEach(x => { const r = verdict(x, keys); (r.st === "ok" ? ok : r.st === "q" ? q : no).push([x, r]); });
  let h = `Burgers sin <b>${names.join(", ")}</b>:<br>`;
  if (a.includes("gluten"))  h += `<br>🍞 <b>Ojo:</b> todas van en pan brioche, que lleva gluten. Pregunta en barra si tienen pan sin gluten o si te la sirven sin pan.<br>`;
  if (a.includes("lacteos")) h += `<br>🧀 Todas llevan queso y el brioche suele llevar leche. Puedes pedirla sin queso, pero confirma el pan en barra.<br>`;
  if (a.includes("huevo"))   h += `<br>🥚 El brioche suele llevar huevo y varias salsas son tipo mayonesa. Pregúntalo en barra.<br>`;
  if (ok.length) h += `<br><span class="ok">✓ Según la carta no lo llevan:</span>${list(ok.map(([x]) => nm(x)))}`;
  if (q.length)  h += `<br><span class="q">? Consultar en barra</span> (salsa casera o ingrediente sin detallar):${list(q.map(([x, r]) => `${nm(x)} · ${r.doubt.join(", ").toLowerCase()}`))}`;
  if (!ok.length && !q.length) h += `<br><span class="no">Todas las de la carta lo llevan.</span> A veces se puede quitar un ingrediente: pregúntalo al pedir.`;
  else if (no.length && no.length <= 6) h += `<br><span class="no">✕ Sí lo llevan:</span> ${no.map(([x]) => x.n).join(", ")}.`;
  else if (no.length) h += `<br><span class="no">✕ Las otras ${no.length} sí lo llevan.</span>`;
  if (v.length && !a.length) h += `<br><br>💡 Muchas veces se puede pedir sin ese ingrediente. Coméntalo en barra.`;
  return h + (a.length ? WARN : "");
}
function compare(b1, b2){
  return `Comparamos:<br><br>${nm(b1)}<br>${b1.d}<br><br>${nm(b2)}<br>${b2.d}<br><br>` +
    `${b1.p === b2.p ? "Cuestan lo mismo." : `${(b1.p < b2.p ? b1 : b2).n} es ${eur(Math.abs(b1.p - b2.p))} más barata.`} ` +
    `Si te gusta lo contundente, ve a por la ${b1.d.length > b2.d.length ? b1.n.replace("La ","") : b2.n.replace("La ","")}.`;
}
function budget(t){
  const m = t.match(/(\d+(?:[.,]\d+)?)\s*(?:€|e |eur|euros|pavos)/) || t.match(/(?:con|tengo|presupuesto de|menos de|por)\s*(\d+(?:[.,]\d+)?)/);
  if (!m) return null;
  const money = parseFloat(m[1].replace(",", "."));
  const people = (t.match(/(\d+)\s*(?:personas|pers|amigos|somos)/) || t.match(/somos\s*(\d+)/) || [])[1];
  const n = people ? parseInt(people) : (has(t, [" pareja"," dos "," 2 "]) ? 2 : 1);
  const per = money / n;
  const fit = BURGERS.filter(b => b.p <= per).sort((x, y) => y.p - x.p);
  if (!fit.length) return `Con ${eur(per)} por persona no llega para una burger (la más barata es ${nm([...BURGERS].sort((x,y)=>x.p-y.p)[0])}). ¡Otro día! 😅`;
  const rest = per - fit[0].p;
  const starter = ENTRANTES.filter(e => e.p * 1 <= money - fit[0].p * n).sort((x, y) => y.p - x.p)[0];
  return `Con ${eur(money)}${n > 1 ? ` para ${n} (unos ${eur(per)} por persona)` : ""} podéis pedir:` +
    list(fit.slice(0, 4).map(nm)) +
    (starter && n > 1 ? `Y si os sobra, un entrante para compartir: <b>${starter.n}</b> (${eur(starter.p)}).` :
     rest >= 6 ? `Y te sobra para un entrante como los <b>tequeños</b> (6,00 €).` : "") +
    `<br><small>Precios orientativos; la bebida aparte.</small>`;
}

/* ---------- intenciones generales ----------
   Cada una: palabras clave (k) y respuesta (r). Se elige la que más palabras coincida. */
const INTENTS = [
  { k:[" hola "," buenas "," hey "," buenos dias"," buenas tardes"," buenas noches"," que tal "],
    r:() => pick(["¡Hola! 👋 ¿Qué te apetece hoy? Pregúntame por la carta, precios, alérgenos, horario…","¡Buenas! ¿En qué te ayudo? Puedo recomendarte una burger, decirte qué lleva cada una o cómo llegar."]) },
  { k:[" gracias"," genial"," perfecto"," guay"," de lujo"," muchas gracias"],
    r:() => "¡A ti! Te esperamos en Verme 💛" },
  { k:[" adios"," hasta luego"," chao"," nos vemos"],
    r:() => "¡Hasta pronto! Que aproveche 🍔" },
  { k:[" quien eres"," eres un bot"," eres real"," eres humano"," persona real"],
    r:() => `Soy el asistente automático de la web de Verme 🤖. Para algo que yo no sepa, llama al ${TEL}.` },
  { k:[" horario"," hora "," horas"," abris"," abren"," abierto"," cerrais"," cierran"," cuando"," hoy "," domingo"," lunes"," festivo"],
    r:() => `🕗 ${CONFIG.horario}.<br>En festivos puede cambiar; si dudas, llama al ${TEL}.` },
  { k:[" donde"," direccion"," ubicacion"," llegar"," mapa"," calle"," como voy"," esta el local"],
    r:() => `📍 ${CONFIG.direccion}.<br><a href="${MAPS}" target="_blank" rel="noopener"><b>Abrir en Google Maps →</b></a>` },
  { k:[" aparcar"," aparcamiento"," parking"," coche"],
    r:() => `El local está en ${CONFIG.direccion}. Para saber dónde aparcar cerca, lo mejor es preguntar al ${TEL}.` },
  { k:[" telefono"," llamar"," pedir"," encargar"," pedido"," numero"],
    r:() => `📞 Puedes pedir llamando al ${TEL} y pasar a recogerlo. En el local es autoservicio: pides y pagas en barra.` },
  { k:[" domicilio"," reparto"," envio"," glovo"," just eat"," justeat"," uber"," a casa"," delivery"],
    r:() => `Para pedir a domicilio, llama al ${TEL} y te dicen si reparten en tu zona o por qué app hacerlo.` },
  { k:[" para llevar"," recoger"," take away"," llevarmelo"],
    r:() => `¡Claro! Llama al ${TEL}, haz tu pedido y pasa a recogerlo.` },
  { k:[" tarjeta"," bizum"," efectivo"," pagar"," pago"," datafono"],
    r:() => `Se paga en barra al pedir. Para saber si aceptan tarjeta o Bizum, pregunta al ${TEL}.` },
  { k:[" reserv"," mesa"," grupo"," cumpleanos"," celebracion"," evento"," cena de empresa"],
    r:() => `Es un local de autoservicio, normalmente sin reservas. Si venís en grupo grande o es para una celebración, llamad antes al ${TEL} y os lo organizan.` },
  { k:[" terraza"," fuera"," exterior"," aire acondicionado"," climatizado"," calor"],
    r:() => "Sí, hay terraza y el interior está climatizado ☀️❄️" },
  { k:[" nino"," ninos"," infantil"," crio"," peque"," bebe"],
    r:() => `Para los peques, ${nm(byId("cheese"))} o ${nm(byId("kentucky"))} (de pollo) suelen triunfar. Si quieres algo más pequeño, pregunta en barra.` },
  { k:[" perro"," mascota"," animales"],
    r:() => `En la terraza suele haber más facilidad con mascotas. Para estar seguro, pregunta al ${TEL}.` },
  { k:[" wifi"," enchufe"," cargar el movil"],
    r:() => "Eso mejor pregúntalo en barra cuando vengas 😉" },
  { k:[" accesib"," silla de ruedas"," minusval"," movilidad"],
    r:() => `Para dudas de accesibilidad, llama al ${TEL} y te lo confirman.` },
  { k:[" smash"," medallon"," carne"," punto "," al punto"," poco hecha"," ternera"," vaca"],
    r:() => `Casi todas se pueden pedir con dos tipos de carne:${list(["<b>Smash</b>: bola de carne aplastada en la plancha, fina y con bordes crujientes.","<b>Medallón</b>: más grueso y jugoso, de <b>rubia gallega dry aged madurada</b> (180 g)."])}La única que no lleva ternera es la Kentucky, que es de pollo crujiente.` },
  { k:[" dry aged"," madurada"," rubia gallega"," calidad"],
    r:() => "Los medallones son de <b>rubia gallega dry aged madurada</b>: carne madurada en seco, que gana sabor y ternura. Se nota 😋" },
  { k:[" vegetarian"," vegan"," sin carne"," vege"," plant"],
    r:() => "Ahora mismo todas las burgers de la carta llevan carne. De entrantes, los <b>tequeños</b> (de queso) y los <b>nachos</b> pedidos sin pulled pork son opciones sin carne. Pregunta en barra por si hay algo fuera de carta." },
  { k:[" halal"," musulman"," no como cerdo"," sin cerdo"],
    r:() => allergenFilter([], ["cerdo"]) },
  { k:[" picante"," pique"," pica "," spicy"],
    r:() => `La única con toque picante es ${nm(byId("takis"))}, por los Takis Fuego 🔥` },
  { k:[" barat"," economic"," menos cuesta"," mas barata"," precio"," precios"," cuanto cuesta"," cuanto vale"," cara "," caras "],
    r:() => { const s = [...BURGERS].sort((x, y) => x.p - y.p);
      return `Las burgers van de ${eur(s[0].p)} a ${eur(s[s.length-1].p)}. Las más económicas:${list(s.slice(0,3).map(nm))}La más grande es ${nm(s[s.length-1])}. Los entrantes cuestan entre 6 y 7,50 €.<br><small>Precios orientativos, pueden haber cambiado.</small>`; } },
  { k:[" recomienda"," mejor"," favorit"," que pido"," cual pido"," sugier"," primera vez"," top "," la mas pedida"," estrella"," que me pido"],
    r:() => `Si es tu primera vez:${list([`${nm(byId("verme"))}: la de la casa, con pulled pork y salsa Verme.`,`${nm(byId("baconjam"))}: de las favoritas, con mermelada de bacon.`,`${nm(byId("lotus"))}: si te va el dulce-salado.`])}¿Te gusta más lo clásico, lo contundente o lo diferente? Así afino 😉` },
  { k:[" clasic"," normal"," sencill"," simple"," tradicional"],
    r:() => `Para algo clásico: ${nm(byId("cheese"))} (cheddar, ketchup, mostaza y cebolla) o ${nm(byId("emmy"))} (queso ahumado y salsa Emmy).` },
  { k:[" diferente"," original"," rara"," atrevid"," sorprend"," loca"],
    r:() => `Para salir de lo típico:${list([`${nm(byId("lotus"))}: crema y galleta Lotus.`,`${nm(byId("kinder"))}: con crema Kinder.`,`${nm(byId("mistercorn"))}: carbonara y Mister Corn.`,`${nm(byId("jordan"))}: con Doritos.`])}` },
  { k:[" grande"," hambre"," contundente"," bestia"," mas grande"," reto"," enorme"],
    r:() => `Si vienes con hambre: ${nm(byId("takis"))}. Lleva dos medallones de 180 g y pesa unos 600 g 💪` },
  { k:[" ligera"," pequena"," poca hambre"," light"," menos calorias"],
    r:() => `Si no tienes mucha hambre, ${nm(byId("cheese"))} o ${nm(byId("emmy"))}, con carne smash, son las más sencillas.` },
  { k:[" queso"," quesos"," mucho queso"],
    r:() => `Para los muy queseros:${list([`${nm(byId("raclette"))}: raclette fundido a baja temperatura.`,`${nm(byId("pringosa"))}: edam y cheddar líquido.`,`${nm(byId("triple"))}: triple de cheddar.`,`${nm(byId("iberica"))}: con rulo de cabra.`])}` },
  { k:[" dulce"," postre"," tarta"," tartas"],
    r:() => `De postre hay tartas como la <b>Pantera Rosa</b> o la de <b>Kinder Bueno</b> (precio en barra) 🍰.<br>Si quieres el dulce dentro de la burger: ${nm(byId("lotus"))} o ${nm(byId("kinder"))}.` },
  { k:[" entrante"," patata"," nacho"," tequen"," picar"," compartir"," para empezar"],
    r:() => `Para compartir:${list(ENTRANTES.map(x => `<b>${x.n}</b> · ${eur(x.p)}`))}` },
  { k:[" bebida"," refresco"," cerveza"," agua"," beber"," coca"," fanta"," vino"],
    r:() => "Hay refrescos (Coca-Cola, Zero, Zero Zero, Fanta de naranja y limón…) y más bebidas en nevera. Pregunta en barra lo que hay." },
  { k:[" menu "," combo"," oferta"," promocion"," descuento"," 2x1"],
    r:() => `Las ofertas y menús cambian. Pregunta al ${TEL} o en barra si hay alguna promo esta semana.` },
  { k:[" fuera de carta"," especial"," de temporada"," nueva burger"," novedad"],
    r:() => "¡Sí! Suele haber <b>entrantes y burgers fuera de carta</b>. Pregunta en barra cuál hay esta semana 👀" },
  { k:[" salsa verme"," salsa emmy"," salsa onion"," que salsa"," salsas"],
    r:() => "Las salsas Verme, Emmy y onion son recetas de la casa 🤫. Si tienes alguna alergia, pregunta en barra qué llevan antes de pedir." },
  { k:[" cuantas"," cuantos"," todas las burger"," carta completa"," ver la carta"," que burgers"," lista"],
    r:() => `Hay ${BURGERS.length} burgers en carta:${list(BURGERS.map(nm))}Pregúntame por cualquiera y te digo qué lleva.` },
  { k:[" esperar"," tarda"," cuanto tiempo"," tiempo de espera"," rapido"," cola"],
    r:() => `Suele ser rápido: pides en barra y te avisan cuando está lista. Para ahorrarte la espera, llama antes al ${TEL} y pasa a recogerla.` },
  { k:[" como funciona"," autoservicio"," camarero"," pedir en el local"],
    r:() => "Es <b>autoservicio</b>: eliges tu burger y la carne, pides y pagas en barra, y te avisan cuando está lista." },
  { k:[" trabajo"," empleo"," curriculum"," trabajar"," contratando"],
    r:() => `Si quieres trabajar en Verme, pásate por el local o llama al ${TEL}.` },
  { k:[" opinion"," resena"," valoracion"," estrellas"," google"],
    r:() => `¡Nos ayuda mucho tu reseña! <a href="${CONFIG.resenaUrl}" target="_blank" rel="noopener"><b>Déjala aquí en Google →</b></a>` },
  { k:[" sin gluten"," pan sin"," celiac"],
    r:() => allergenFilter(["gluten"], []) }
];

/* ---------- motor de respuesta ---------- */
function answer(raw){
  const t = norm(raw);
  const avoidIntent = has(t, [" sin "," alerg"," intoler"," no puedo"," no como"," no tomo"," no me gusta"," odio"," celiac"," no llev"," que no "," evitar"," libre de"," quitar"]);
  const askAbout    = has(t, [" lleva"," tiene"," contiene"," trae"," con "]);
  let { a, v } = findKeys(t);
  let bs = findBurgers(t);

  // Seguimos hablando de la última burger ("¿y cuánto cuesta?", "¿lleva gluten?")
  const followUp = !bs.length && ctx.lastBurger && t.split(" ").length < 9
    && has(t, [" cuanto cuesta"," cuanto vale"," y cuanto"," precio"," lleva "," tiene "," alergen"," esa "," la misma"," engorda"])
    && !has(t, [" cual"," cuales"," alguna"," que burger"," somos"," €"," euros"," donde"," hora"]);
  if (followUp) bs = [ctx.lastBurger];
  if (bs.length) ctx.lastBurger = bs[0];

  // "queso" / "pan" sólo cuentan como alérgeno si se quiere evitar
  if (!avoidIntent && !askAbout) a = a.filter(k => k !== "lacteos" || t.includes("lact"));
  if (!avoidIntent) a = a.filter(k => k !== "gluten" || has(t, ["gluten","celiac","trigo"]));
  // un ingrediente a evitar sólo cuenta si se dice "sin…", "no me gusta…" o se pregunta por una burger
  if (!avoidIntent && !bs.length) v = [];

  // Dos burgers → comparar
  if (bs.length >= 2) return compare(bs[0], bs[1]);

  // Burger concreta
  if (bs.length === 1){
    const b = bs[0];
    if (a.length || v.length) return burgerAllergen(b, [...a, ...v]);
    if (has(t, [" alergen"])) return burgerDetail(b);
    if (has(t, [" cuanto"," precio"," vale"," cuesta"])) return `${nm(b)}. ${b.big ? "¡Es la más grande de la carta!" : ""}<br><small>Precio orientativo.</small>`;
    if (has(t, [" grande"," hambre"," llena"," engorda"," gramos"])) return b.big ? `La ${b.n.replace("La ","")} es la más bestia: unos 600 g 💪` : `${b.n} ${/180/.test(b.d) ? "lleva un medallón de 180 g" : "lleva carne smash"}. Si quieres algo más grande, prueba ${nm(byId("takis"))}.`;
    return burgerDetail(b);
  }

  // Presupuesto ("somos 3 y tenemos 40€")
  const bud = budget(t);
  if (bud && has(t, ["€"," euro"," pavos"," presupuesto"," tengo"," somos"," con "])) return bud;

  // Filtro por alergias / ingredientes que no se quieren
  if ((a.length && (avoidIntent || has(t, [" alerg"," intoler"]))) || (v.length && avoidIntent) || (a.length && t.split(" ").length <= 4))
    return allergenFilter(a, v);

  // Búsqueda en positivo por ingrediente ("¿cuál lleva pulled pork?")
  const ing = ingredientSearch(t);
  if (ing && !avoidIntent){
    if (ing.res.length === 1) ctx.lastBurger = ing.res[0];
    return `Llevan <b>${ing.label}</b>:${list(ing.res.map(nm))}`;
  }

  // Intenciones generales (gana la que más palabras clave coincide)
  let best = null, score = 0;
  for (const it of INTENTS){
    const s = it.k.filter(w => t.includes(w)).length;
    if (s > score){ score = s; best = it; }
  }
  if (best) return best.r(t);

  return `Ups, eso no lo sé responder 🤔. Puedo ayudarte con:${list(["La carta y los precios: <i>\"¿qué lleva la Verme?\"</i>","Recomendaciones: <i>\"¿cuál me pido?\"</i>, <i>\"somos 3 con 40 €\"</i>","Alergias o gustos: <i>\"sin cebolla\"</i>, <i>\"soy celíaco\"</i>","Horario, dirección, pedidos y terraza"])}Para cualquier otra cosa, llama al ${TEL}.`;
}

/* ---------- interfaz ---------- */
function add(html, cls){
  const d = document.createElement("div");
  d.className = "m " + cls; d.innerHTML = html;
  msgs.appendChild(d); msgs.scrollTop = msgs.scrollHeight; return d;
}
function bot(html, instant){
  if (instant){ add(html, "bot"); setQuick(); return; }
  const tEl = add(`<span class="typing"><i></i><i></i><i></i></span>`, "bot");
  setTimeout(() => { tEl.innerHTML = html; msgs.scrollTop = msgs.scrollHeight; setQuick(); }, 450 + Math.min(html.length, 600) / 3);
}
function setQuick(){
  const base = ["¿Cuál me recomiendas?","Ver todas las burgers","Somos 2 con 30 €","Tengo alergias","Horario","¿Dónde estáis?","¿Hacéis pedidos para llevar?"];
  const q = ctx.lastBurger ? [`¿Qué alérgenos tiene la ${ctx.lastBurger.n.replace("La ","")}?`, ...base.slice(0,5)] : base;
  document.getElementById("quick").innerHTML = q.map(x => `<button type="button">${x}</button>`).join("");
}
function send(text){
  add(text.replace(/</g, "&lt;"), "me");
  if (norm(text) === " tengo alergias ") return bot("Claro. Dime a qué eres alérgico o qué no quieres que lleve (por ejemplo <i>\"frutos secos\"</i>, <i>\"sin lactosa\"</i> o <i>\"sin cebolla ni mostaza\"</i>) y te digo qué burgers puedes pedir.");
  bot(answer(text));
}
function openChat(prefill){
  chat.classList.add("open"); fab.style.display = "none";
  if (!ctx.started){
    ctx.started = true;
    bot(`¡Hola! 👋 Soy <b>Verme Bot</b>. Pregúntame lo que quieras:${list(["Qué lleva cada burger y cuánto cuesta","Qué te recomiendo según tu hambre o tu presupuesto","Alergias o ingredientes que no te gustan","Horario, dirección, pedidos para llevar…"])}`, true);
  }
  const i = document.getElementById("chatIn");
  if (prefill) i.placeholder = prefill;
  i.focus();
}
function closeChat(){ chat.classList.remove("open"); fab.style.display = ""; }

fab.onclick = () => openChat();
document.getElementById("closeChat").onclick = closeChat;
document.getElementById("quick").addEventListener("click", e => { if (e.target.tagName === "BUTTON") send(e.target.textContent); });
document.getElementById("chatForm").addEventListener("submit", e => {
  e.preventDefault();
  const i = document.getElementById("chatIn");
  if (i.value.trim()){ send(i.value.trim()); i.value = ""; }
});
