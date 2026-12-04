# knowledgetodecisionAI — sitio web

Sitio estático (HTML + CSS + JS, sin dependencias ni build).

- `index.html` — portada de la empresa (servicios, especialidad en salud con resumen del portafolio, problemas, método, investigación, principios, contacto)
- `portafolio.html` — casos completos: motor de síntesis de evidencia en salud (`#portafolio`), umbrales de magnitud de efecto con simulador (`#umbrales`) y robot de síntesis de evidencia para educación con pregunta PACO (`#educacion`)
- `lab/` — informe de investigación «Robot macro-arquitectura»
- `en/` — versión en inglés (misma estructura: `en/index.html`, `en/lab/`)
- `assets/` — estilos y script compartidos
- `guia/` — guía de colores (paleta y tokens), sin enlace desde el sitio
- `interno/` — páginas internas del informe; ignoradas por git, no se publican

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
- Fondo blanco, líneas finas y poco uso de tarjetas. Dos bandas de color separan bloques: `--tint` (especialidad) y `--ink` (investigación y contacto).
- El titular de la portada va siempre en una línea: su tamaño se calcula según el ancho de la columna (`.hero-head` con `container-type`).
- Efectos de mouse y scroll en `assets/main.js`; se desactivan con «reducir movimiento».
- Vidrio (glass), al estilo de macOS: barra superior flotante, diagrama de portada, tarjetas del portafolio, cifras de investigación y panel de contacto son translúcidos y desenfocan lo que tienen detrás. Los estilos están al final de `assets/style.css` (bloque «Vidrio»): `--glass`, `--glass-bar`, `--glass-sheet` (menú del celular), y los resplandores `--glow-a` / `--glow-b` que van detrás.
- Si el visitante tiene activado «Reducir transparencia» en su sistema (en Mac: Ajustes del Sistema → Accesibilidad → Pantalla), las superficies de vidrio se muestran casi opacas. Chrome respeta ese ajuste; otros navegadores pueden no hacerlo.

## Imágenes de los servicios
Cada servicio de la portada tiene un espacio para imagen: `<figure class="shot">` (proporción 5:3). Hoy contiene una ilustración en SVG. Para usar una imagen real (captura de pantalla o foto):

1. Guarda el archivo en `assets/img/` (ancho recomendado: 1200 px; formato JPG, PNG o WebP).
2. En `index.html` y `en/index.html`, reemplaza el `<svg>…</svg>` que está dentro de `<figure class="shot">` por `<img src="assets/img/archivo.jpg" alt="Descripción de la imagen">` (en `en/` la ruta es `../assets/img/archivo.jpg`).

La imagen se recorta sola para llenar el espacio.

## Datos de ejemplo
Las tarjetas del portafolio marcadas con «Datos de ejemplo» muestran cifras ilustrativas, no resultados de un proyecto. Al reemplazarlas por datos reales, quita esa etiqueta. En celular, las tablas del portafolio (`.mini`) se muestran apiladas y usan el atributo `data-label` de cada celda como etiqueta: si agregas una fila, incluye ese atributo.
