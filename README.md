# knowledgetodecisionAI — sitio web

Sitio estático (HTML + CSS + JS, sin dependencias ni build).

- `index.html` — portada de la empresa, en este orden: inicio, problemas que resolvemos, servicios, especialidad en salud con los cuatro productos, cómo trabajamos (con los compromisos, `#principios`) y contacto
- `productos.html` — cuatro productos, cada uno con su ficha y botón «Solicitar una demo» (abre un correo con el asunto «Demo: nombre del producto»): robot de revisión sistemática (`#revision`), robot de evidencia en educación (`#educacion`), simulador de umbrales de efecto (`#umbrales`) y monitor de agentes de IA (`#agentes`). El estado de cada uno va en `.prod-status`: `ok` (Disponible) o `dev` (En desarrollo). Si agregas o cambias un producto, actualiza también el resumen de la portada (`#productos`) y la versión en inglés.
- `portafolio.html` — tres ejemplos: revisión sistemática de la evidencia científica en salud (`#portafolio`), cuándo un efecto importa, con simulador (`#umbrales`), y qué funciona en educación (`#educacion`)
- `en/` — versión en inglés (misma estructura: `en/index.html`, `en/productos.html`)
- `assets/` — estilos y script compartidos
- `guia/` — guía de colores (paleta y tokens), sin enlace desde el sitio
- `interno/` — páginas internas; ignoradas por git, no se publican. El informe de investigación que antes estaba en `lab/` y `en/lab/` se guardó en `interno/informe-investigacion/` y ya no forma parte del sitio.

## Ver en local

    python3 -m http.server 8000

## Publicar en GitHub Pages
Settings → Pages → Source: *Deploy from a branch* → rama `main`, carpeta `/ (root)`.

## Correo de contacto
`knowledgetodecision.ai@gmail.com`. Aparece dos veces en `index.html` y dos en `en/index.html` (botón «Escríbenos» y «Copiar correo»); para cambiarlo, búscalo y reemplázalo en ambos archivos.

## Idiomas
Cada página en español tiene su par en `en/` con la misma ruta. Al editar un texto, actualiza ambas versiones. El botón ES/EN de la cabecera enlaza a la página equivalente.

## Colores
La paleta está al inicio de `assets/style.css`: azul marino (`--navy-50` a `--navy-950`), turquesa (`--turquoise-50` a `--turquoise-900`, acento de la interfaz), ámbar para avisos y grises fríos. Para diseñar usa los tokens semánticos (`--accent`, `--btn-bg`, `--surface`…), que cambian solos entre tema claro y oscuro. Vista visual en `guia/index.html`.

## Diseño
- Una sola tipografía (Inter) y monoespaciada (JetBrains Mono) solo para etiquetas pequeñas y datos.
- Fondo blanco, líneas finas y poco uso de tarjetas. Dos bandas de color separan bloques: `--tint` (especialidad) y `--ink` (contacto).
- El titular de la portada («De la evidencia científica a la decisión») va en una línea desde 720 px de ancho; en pantallas más angostas va en dos líneas («De la evidencia científica / a la decisión»), porque en una sola quedaría más chico que el texto normal. Su tamaño se calcula según el ancho de la columna (`.hero-head` con `container-type`). Si cambias el titular, hay que volver a medirlo y ajustar los valores `cqi` en `assets/style.css` (el comentario junto a la regla explica cómo).
- El menú superior se convierte en botón de menú bajo 1080 px de ancho. Tiene cuatro enlaces (Servicios, Productos, Portafolio, Contacto). Si agregas otro enlace, revisa que siga cabiendo.
- Efectos de mouse y scroll en `assets/main.js`; se desactivan con «reducir movimiento».
- Vidrio (glass), al estilo de macOS: barra superior flotante, diagrama de portada, tarjetas del portafolio y panel de contacto son translúcidos y desenfocan lo que tienen detrás. Los estilos están al final de `assets/style.css` (bloque «Vidrio»): `--glass`, `--glass-bar`, `--glass-sheet` (menú del celular), y los resplandores `--glow-a` / `--glow-b` que van detrás.
- Si el visitante tiene activado «Reducir transparencia» en su sistema (en Mac: Ajustes del Sistema → Accesibilidad → Pantalla), las superficies de vidrio se muestran casi opacas. Chrome respeta ese ajuste; otros navegadores pueden no hacerlo.

## Imágenes de los servicios
Cada servicio de la portada tiene un espacio para imagen: `<figure class="shot">` (proporción 5:3). Hoy contiene una ilustración en SVG. Para usar una imagen real (captura de pantalla o foto):

1. Guarda el archivo en `assets/img/` (ancho recomendado: 1200 px; formato JPG, PNG o WebP).
2. En `index.html` y `en/index.html`, reemplaza el `<svg>…</svg>` que está dentro de `<figure class="shot">` por `<img src="assets/img/archivo.jpg" alt="Descripción de la imagen">` (en `en/` la ruta es `../assets/img/archivo.jpg`).

La imagen se recorta sola para llenar el espacio.

## Textos: siglas que no se usan
No usar las siglas PICO ni PACO en textos, títulos ni imágenes: en Chile «pico» es un garabato y «paco» es como se le dice a Carabineros (y en Argentina, una droga). La pregunta se describe en cuatro partes con palabras: población (a quiénes), intervención o acción (qué se hace), comparador (contra qué) y desenlace (qué resultado importa). En las tarjetas, cada parte lleva un ícono en vez de una letra: personas, cápsula (o libro en educación), balanza y diana. Los nombres de clase del CSS (`.pico-l`, `.paco`) no se ven en el sitio y se mantienen.

## Datos de ejemplo
Las tarjetas del portafolio marcadas con «Datos de ejemplo» muestran cifras ilustrativas, no resultados de un proyecto. Al reemplazarlas por datos reales, quita esa etiqueta. En celular, las tablas del portafolio (`.mini`) se muestran apiladas y usan el atributo `data-label` de cada celda como etiqueta: si agregas una fila, incluye ese atributo.

## Video

El video del robot de revisión está en YouTube (`rJnkDMSoWVk`, canal de la empresa) y aparece arriba de las fichas en `productos.html#video`, con un enlace desde la portada. La página muestra primero una imagen local (`assets/video-robot.jpg`) y solo carga YouTube (versión sin cookies, `youtube-nocookie.com`) cuando la persona aprieta «Reproducir». Así la página sigue siendo rápida y no hay rastreo de YouTube antes de tiempo.

Para cambiar el video, reemplaza el código `rJnkDMSoWVk` en `productos.html` y `en/productos.html` (en `href` y `data-yt`) y cambia la imagen de portada. Los archivos de video (`.mp4`, `.mov`) no se suben al repositorio (están en `.gitignore`): GitHub no acepta archivos de más de 100 MB.

## Google y vista previa al compartir

- Cada página tiene su dirección canónica, los enlaces entre español e inglés con la dirección completa (Google no acepta las relativas) y las etiquetas de vista previa (`og:` y `twitter:`).
- Imágenes de vista previa: `assets/og-es.png` y `assets/og-en.png` (1200 × 630). Íconos: `assets/apple-touch-icon.png` (iPhone) y `assets/logo-512.png` (logo para Google).
- La portada (`index.html` y `en/index.html`) incluye la ficha de la empresa para Google (bloque `application/ld+json`).
- `sitemap.xml` lista las páginas públicas. Si agregas una página, agrégala ahí y en las etiquetas de su cabecera. Si cambia la dirección del sitio (por ejemplo, con un dominio propio), hay que reemplazar `https://knowledgetodecisionai-star.github.io/knowledgetodecisionAI/` en todas las páginas y en `sitemap.xml`.
- `404.html` es la página que muestra GitHub Pages cuando una dirección no existe. Usa rutas absolutas (`/knowledgetodecisionAI/...`) porque puede aparecer en cualquier carpeta; si cambia la dirección del sitio, hay que ajustarlas.


## Tipografías

Inter y JetBrains Mono se sirven desde `assets/fonts/` (solo los caracteres latinos), declaradas al inicio de `assets/style.css`. El sitio no pide nada a Google Fonts.
