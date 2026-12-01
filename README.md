# knowledgetodecisionAI — sitio web

Sitio estático (HTML + CSS + JS, sin dependencias ni build).

- `index.html` — portada de la empresa (servicios, método, investigación, contacto)
- `lab/` — informe de investigación «Robot macro-arquitectura»
- `assets/` — estilos y script compartidos
- `interno/` — páginas internas del informe; ignoradas por git, no se publican

## Ver en local

    python3 -m http.server 8000

## Publicar en GitHub Pages
Settings → Pages → Source: *Deploy from a branch* → rama `main`, carpeta `/ (root)`.

## Pendiente
- Correo de contacto real en `index.html` (buscar `contacto@tudominio.cl`).
