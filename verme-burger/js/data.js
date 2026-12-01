/* =========================================================
   CONFIGURACIÓN · edita aquí los datos del local
   ========================================================= */
const CONFIG = {
  direccion: "C. Pozo Hondón, local 3 · 11630 Arcos de la Frontera (Cádiz)",
  mapaQuery: "Verme Burger, C. Pozo Hondón 3, 11630 Arcos de la Frontera",
  horario: "Todos los días de 20:00 a 00:00",   // ← confirmar con el local
  telefono: "641 47 74 13",
  resenaUrl: "https://www.google.com/maps/search/?api=1&query=Verme+Burger+Arcos+de+la+Frontera"
};

/* =========================================================
   ALÉRGENOS (14 de declaración obligatoria en la UE)
   ========================================================= */
const ALG = {
  gluten:{n:"Gluten",k:["gluten","celiac","trigo","harina","pan "]},
  lacteos:{n:"Lácteos",k:["lact","leche","queso","nata","mantequilla"]},
  huevo:{n:"Huevo",k:["huevo"]},
  frutos:{n:"Frutos de cáscara",k:["frutos secos","fruto seco","frutos de cascara","avellana","nuez","nueces","almendra","pistacho","anacardo"]},
  cacahuete:{n:"Cacahuete",k:["cacahuete","mani"]},
  soja:{n:"Soja",k:["soja"]},
  mostaza:{n:"Mostaza",k:["mostaza"]},
  apio:{n:"Apio",k:["apio"]},
  sesamo:{n:"Sésamo",k:["sesamo"]},
  sulfitos:{n:"Sulfitos",k:["sulfito"]},
  pescado:{n:"Pescado",k:["pescado"]},
  crustaceos:{n:"Crustáceos",k:["crustaceo","marisco","gamba","langostino"]},
  moluscos:{n:"Moluscos",k:["molusco"]},
  altramuces:{n:"Altramuces",k:["altramu"]}
};
/* Ingredientes que la gente suele querer evitar */
const AVOID = {
  cebolla:{n:"Cebolla",k:["cebolla"]},
  bacon:{n:"Bacon",k:["bacon","beicon","bacon"]},
  cerdo:{n:"Cerdo",k:["cerdo","pulled","halal"]},
  tomate:{n:"Tomate",k:["tomate"]},
  picante:{n:"Picante",k:["picante","pica","takis"]},
  cabra:{n:"Queso de cabra",k:["cabra"]},
  trufa:{n:"Trufa",k:["trufa"]},
  dulce:{n:"Toques dulces",k:["dulce","azucar"]}
};

/* Pan brioche: lo marcamos de forma conservadora */
const BUN = {c:["gluten","huevo","lacteos"], q:["sesamo","soja"]};

/* =========================================================
   CARTA
   c = contiene · q = consultar · a = ingredientes a evitar
   ========================================================= */
const BURGERS = [
 {id:"kentucky",n:"La Kentucky",p:9.5,d:"Solomillo de pollo crujiente, lechuga iceberg, tomate, queso cheddar, queso edam, bacon y mayo ahumada.",
  c:["gluten","huevo","lacteos"],q:["soja","mostaza"],a:["bacon","tomate","cerdo"],chicken:true,
  layers:["chicken","cheese","bacon","tomato","lettuce","sauce"]},
 {id:"cheese",n:"La Cheeseburguer",p:10,d:"2 pattys de 100 g smash, queso cheddar, ketchup, mostaza y cebolla.",
  c:["gluten","lacteos","mostaza"],q:[],a:["cebolla"],
  layers:["patty","cheese","patty","cheese","onionRaw","sauceRed"]},
 {id:"lotus",n:"La Lotus",p:12.5,d:"Patty de 180 g de rubia gallega dry aged madurada, queso cheddar, bacon, crema Lotus, topping de galleta y cebolla crujiente.",
  c:["gluten","lacteos","soja"],q:[],a:["bacon","cebolla","cerdo","dulce"],
  layers:["thick","cheese","bacon","crispy","spreadBrown","crumbBrown"]},
 {id:"kinder",n:"La Kinder",p:13,d:"Patty de 180 g de rubia gallega dry aged madurada, queso cheddar, bacon y crema Kinder.",
  c:["gluten","lacteos","frutos","soja"],q:[],a:["bacon","cerdo","dulce"],
  layers:["thick","cheese","bacon","spreadChoc"]},
 {id:"verme",n:"La Verme",p:13.5,d:"Patty de 180 g de rubia gallega dry aged madurada, pulled pork, queso ahumado, bacon y salsa Verme.",
  c:["gluten","lacteos"],q:["mostaza","apio","huevo","sulfitos"],a:["bacon","cerdo"],sig:true,
  layers:["thick","cheese","bacon","pulled","sauce"]},
 {id:"baconjam",n:"La Bacon Jam",p:13.5,d:"2 pattys de 100 g smash, queso ahumado, mermelada de bacon ahumada y salsa onion.",
  c:["gluten","lacteos"],q:["mostaza","huevo","sulfitos"],a:["bacon","cebolla","cerdo"],
  layers:["patty","cheese","patty","cheese","jam","sauce"]},
 {id:"pringosa",n:"La Pringosa",p:12.5,d:"2 pattys de 100 g smash, queso edam, bacon bits, queso cheddar líquido y salsa mayo ahumada.",
  c:["gluten","lacteos","huevo"],q:["mostaza"],a:["bacon","cerdo"],
  layers:["patty","cheese","patty","cheeseDrip","bits","sauce"]},
 {id:"iberica",n:"La Ibérica",p:13.5,d:"Patty de 180 g de rubia gallega dry aged madurada, bacon, queso ahumado, rulo de cabra madurado, cebolla crujiente y salsa mayo trufada.",
  c:["gluten","lacteos","huevo"],q:["mostaza"],a:["bacon","cebolla","cabra","trufa","cerdo"],
  layers:["thick","cheese","goat","bacon","crispy","sauce"]},
 {id:"jordan",n:"La Jordan",p:12.5,d:"2 pattys de 100 g smash, topping de Doritos, queso edam, salsa mayo ahumada y bacon.",
  c:["gluten","lacteos","huevo"],q:["soja","mostaza"],a:["bacon","cerdo"],
  layers:["patty","cheese","patty","bacon","doritos","sauce"]},
 {id:"triple",n:"La Triple Moment",p:12.5,d:"2 pattys smash de 100 g, bacon, triple de cheddar, salsa BBQ y cebolla caramelizada.",
  c:["gluten","lacteos"],q:["mostaza","apio","sulfitos"],a:["bacon","cebolla","cerdo"],
  layers:["patty","cheese","cheese","patty","cheese","bacon","caramel","sauceBBQ"]},
 {id:"raclette",n:"La Raclette",p:13.5,d:"Patty de 180 g de rubia gallega dry aged madurada, queso raclette fundido a baja temperatura, cebolla crujiente, salsa BBQ y bacon.",
  c:["gluten","lacteos"],q:["mostaza","apio","sulfitos"],a:["bacon","cebolla","cerdo"],
  layers:["thick","cheeseDrip","bacon","crispy","sauceBBQ"]},
 {id:"takis",n:"La Cheese Takis",p:15.5,d:"2 pattys de 180 g de rubia gallega dry aged madurada, 4 lonchas de queso edam, bacon, Takis Fuego y salsa Verme. ¡Unos 600 g!",
  c:["gluten","lacteos"],q:["soja","mostaza","apio","huevo","sulfitos"],a:["bacon","picante","cerdo"],big:true,
  layers:["thick","cheese","cheese","thick","cheese","cheese","bacon","takis","sauce"]},
 {id:"italian",n:"La Italian Burger",p:13.5,d:"2 pattys de 100 g smash, queso cheddar, pan brioche rebanado, base de tomate, mozzarella, cebolla crispy y salsa Verme.",
  c:["gluten","lacteos"],q:["mostaza","apio","huevo","sulfitos"],a:["tomate","cebolla"],
  layers:["patty","cheese","patty","sauceRed","mozza","crispy","sauce"]},
 {id:"mistercorn",n:"La Mister Corn",p:12.5,d:"2 pattys de 100 g smash, queso ahumado, salsa carbonara, Mister Corn en polvo y bacon bits.",
  c:["gluten","lacteos","huevo"],q:["soja"],a:["bacon","cerdo"],
  layers:["patty","cheese","patty","cheese","sauceWhite","corn","bits"]},
 {id:"emmy",n:"La Emmy",p:12.5,d:"2 pattys de 100 g smash, queso ahumado y salsa Emmy.",
  c:["gluten","lacteos"],q:["mostaza","huevo","sulfitos"],a:[],
  layers:["patty","cheese","patty","cheese","sauce"]}
];
/* Para poner fotos reales: añade foto:"fotos/la-verme.jpg" a cualquier burger. */
BURGERS.forEach(b=>{
  b.c=[...new Set([...b.c,...BUN.c])];
  b.q=[...new Set([...b.q,...BUN.q])].filter(x=>!b.c.includes(x));
});

const ENTRANTES = [
 {n:"Tequeños",p:6,d:"Palitos crujientes rellenos de queso.",ic:"teq",c:["gluten","lacteos"],q:["huevo"]},
 {n:"Piezas de solomillo crujiente",p:6,d:"Tiras de pollo rebozado.",ic:"chk",c:["gluten"],q:["huevo","lacteos","mostaza"]},
 {n:"Patatas con queso, mermelada de bacon y salsa onion",p:7.5,d:"",ic:"fries",c:["lacteos"],q:["gluten","huevo","mostaza"],a:["bacon","cebolla","cerdo"]},
 {n:"Patatas con queso, bacon y cheddar",p:7.5,d:"",ic:"fries",c:["lacteos"],q:["gluten"],a:["bacon","cerdo"]},
 {n:"Patatas con queso y pulled pork",p:7.5,d:"",ic:"fries",c:["lacteos"],q:["gluten","mostaza","apio"],a:["cerdo"]},
 {n:"Nachos con cheddar y pulled pork",p:7.5,d:"",ic:"nachos",c:["lacteos"],q:["gluten","mostaza","apio"],a:["cerdo"]}
];
const POSTRES = [
 {n:"Tarta Pantera Rosa",p:null,d:"Mousse rosa sobre base de bizcocho de chocolate.",ic:"cake"},
 {n:"Tarta Kinder Bueno",p:null,d:"Mousse de chocolate con cobertura y trocitos de Kinder Bueno.",ic:"cake2"}
];
const BEBIDAS = [
 {n:"Coca-Cola",p:null,d:"Original, Zero y Zero Zero",ic:"can"},
 {n:"Fanta",p:null,d:"Naranja y limón",ic:"can2"},
 {n:"Más refrescos y bebidas",p:null,d:"Pregunta en barra lo que hay en nevera",ic:"can3"}
];

