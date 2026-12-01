# knowledgetodecisionAI — sitio web

Sitio estático (HTML + CSS + JS, sin dependencias ni build).

- `index.html` — portada de la empresa (servicios, método, investigación, contacto)
- `lab/` — informe de investigación «Robot macro-arquitectura»
- `en/` — versión en inglés (misma estructura: `en/index.html`, `en/lab/`)
- `assets/` — estilos y script compartidos
- `interno/` — páginas internas del informe; ignoradas por git, no se publican

## Ver en local

    python3 -m http.server 8000

## Publicar en GitHub Pages
Settings → Pages → Source: *Deploy from a branch* → rama `main`, carpeta `/ (root)`.

## Pendiente
- Correo de contacto real en `index.html` (buscar `contacto@tudominio.cl`).

## Idiomas
Cada página en español tiene su par en `en/` con la misma ruta. Al editar un texto, actualiza ambas versiones. El botón ES/EN de la cabecera enlaza a la página equivalente.
