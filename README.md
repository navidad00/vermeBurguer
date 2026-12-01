# Verme Burger · Web

Web de **Verme Burger** (Al estilo smash), hamburguesería de Arcos de la Frontera.
Es una web estática (HTML, CSS y JavaScript), así que no necesita servidor ni base de datos y se puede alojar gratis en GitHub Pages.

## Qué incluye

- Portada, hamburguesas destacadas y carta completa (burgers, entrantes, postres y bebidas)
- Filtro de alérgenos e ingredientes en la carta
- **Verme Bot**, un asistente que responde sobre la carta, precios, recomendaciones, presupuesto, alergias, horario, ubicación y pedidos. Funciona en el navegador, sin API ni coste.
- Mapa de Google y botón «Cómo llegar»
- Diseño adaptado a móvil

## Estructura

```
├── index.html        → estructura de la página
├── css/styles.css    → estilos
├── js/data.js        → DATOS: carta, precios, alérgenos, horario, dirección
├── js/app.js         → pinta la carta, las ilustraciones y el filtro
├── js/chatbot.js     → el asistente Verme Bot
└── fotos/            → aquí van las fotos reales de las burgers
```

## Cómo actualizar la web

Casi todo se cambia en **`js/data.js`**:

- **Horario, dirección o teléfono:** edita el objeto `CONFIG` del principio.
- **Precios o ingredientes:** edita la burger en `BURGERS` (`p` = precio, `d` = descripción).
- **Alérgenos:** `c` = los contiene, `q` = consultar. Revísalos con la tabla oficial del local.
- **Fotos reales:** sube la foto a `fotos/` y añade `foto: "fotos/la-verme.jpg"` a esa burger. Si una burger no tiene foto, se muestra una ilustración.
- **Burger nueva:** copia una existente en `BURGERS` y cambia sus datos. Para que el chatbot la reconozca por su nombre, añádela también a `ALIAS` en `js/chatbot.js`.

## Publicar en GitHub Pages

1. Sube todos los archivos a un repositorio.
2. Ve a **Settings → Pages**.
3. En *Source* elige **Deploy from a branch**, la rama `main` y la carpeta `/ (root)`. Pulsa *Save*.
4. En uno o dos minutos la web estará en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`.

### Usar el dominio vermeburger.com

1. En *Settings → Pages → Custom domain*, escribe `www.vermeburger.com`. GitHub crea un archivo `CNAME`.
2. En el proveedor del dominio, crea un registro **CNAME** de `www` a `TU-USUARIO.github.io`.
   Para el dominio sin `www`, crea registros **A** a `185.199.108.153`, `185.199.109.153`, `185.199.110.153` y `185.199.111.153`.
3. Marca **Enforce HTTPS** cuando esté disponible.

> ⚠️ Ahora mismo el dominio apunta a Google Sites. Cámbialo solo con permiso del dueño.

## Antes de publicarla oficialmente

- [ ] Quitar la línea `<meta name="robots" content="noindex, nofollow">` de `index.html`. Está puesta para que Google no indexe la demo.
- [ ] Confirmar el horario y los precios.
- [ ] Revisar los alérgenos con la tabla oficial del local.
- [ ] Añadir fotos reales.

## Aviso sobre alérgenos

Los alérgenos están deducidos de los ingredientes de la carta y son orientativos. La web y el chatbot avisan siempre de que hay que confirmarlo en barra.
