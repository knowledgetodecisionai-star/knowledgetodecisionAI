# knowledgetodecisionAI — sitio web

Sitio estático (HTML + CSS + JS, sin dependencias ni build).

- `index.html` — portada de la empresa (servicios, especialidad en salud con resumen del portafolio, problemas, método, investigación, principios, contacto)
- `portafolio.html` — casos completos: motor de síntesis de evidencia y umbrales de magnitud de efecto (con simulador)
- `lab/` — informe de investigación «Robot macro-arquitectura»
- `en/` — versión en inglés (misma estructura: `en/index.html`, `en/lab/`)
- `assets/` — estilos y script compartidos
- `guia/` — guía de colores (paleta y tokens), sin enlace desde el sitio
- `interno/` — páginas internas del informe; ignoradas por git, no se publican

## Ver en local

    python3 -m http.server 8000

## Publicar en GitHub Pages
Settings → Pages → Source: *Deploy from a branch* → rama `main`, carpeta `/ (root)`.

## Pendiente
- Correo de contacto real en `index.html` (buscar `contacto@tudominio.cl`).

## Idiomas
Cada página en español tiene su par en `en/` con la misma ruta. Al editar un texto, actualiza ambas versiones. El botón ES/EN de la cabecera enlaza a la página equivalente.

## Colores
La paleta está al inicio de `assets/style.css`: azul marino (`--navy-50` a `--navy-950`), turquesa (`--turquoise-50` a `--turquoise-900`, acento de la interfaz), ámbar para avisos y grises fríos. Para diseñar usa los tokens semánticos (`--accent`, `--btn-bg`, `--surface`…), que cambian solos entre tema claro y oscuro. Vista visual en `guia/index.html`.

## Diseño
- Una sola tipografía (Inter) y monoespaciada (JetBrains Mono) solo para etiquetas pequeñas y datos.
- Fondo blanco, líneas finas y poco uso de tarjetas. Dos bandas de color separan bloques: `--tint` (especialidad) y `--ink` (investigación y contacto).
- El titular de la portada va siempre en una línea: su tamaño se calcula según el ancho de la columna (`.hero-head` con `container-type`).
- Efectos de mouse y scroll en `assets/main.js`; se desactivan con «reducir movimiento».
