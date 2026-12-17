# Chacabana Barber Shop - Landing Page

Landing page bilingüe (ES/EN) y optimizada para SEO local para **Chacabana Barber Shop**, barbería con 2 sucursales en San Antonio, TX (Eisenhauer Rd y Schaefer Rd).

Sitio estático sin build step, desplegado en **Cloudflare Pages**.

- **Producción:** https://chacabanabarbershop.com
- **Preview:** https://chacabana-barber.pages.dev
- `www.chacabanabarbershop.com` redirige con 301 al dominio principal mediante `functions/_middleware.ts`.

## ✨ Características

- **Bilingüe ES/EN** con toggle instantáneo (recuerda la preferencia y detecta el idioma del navegador).
- **Agenda por WhatsApp**: formulario que arma el mensaje y abre `wa.me` con todo listo.
- **2 sucursales** con horario, botón de Google Maps y **mapa embebido**.
- **Estado "Abierto / Cerrado" en vivo** por sucursal (zona horaria `America/Chicago`).
- **Sección de reseñas de Google** y rating.
- **SEO local**: JSON-LD (HairSalon + departamentos por sucursal, ofertas con precios, reseñas y FAQPage), `sitemap.xml`, `robots.txt`, Open Graph/Twitter con imagen 1200×630, FAQ visible bilingüe y página de Converse.
- **PWA instalable**: manifest + iconos.
- **Rendimiento**: HTML5 semántico, CSS moderno y JS vanilla, sin dependencias.

## 🚀 Deploy en Cloudflare Pages

1. Sube este repo a GitHub.
2. En Cloudflare Pages: **Create project → Connect to Git**.
3. Build command: *(vacío)* · Output directory: `/`
4. Deploy. Cada push a `main` publica automáticamente.
5. Custom domains: `chacabanabarbershop.com` y `www.chacabanabarbershop.com` (el middleware redirige `www` al dominio raíz).

## 🛠️ Configuración

Edita **`config.js`** (único archivo necesario) para cambiar:

- Número de WhatsApp, Instagram y links de reseñas.
- Sucursales, direcciones, horarios y mapas.
- Servicios y precios (sin duraciones en el catálogo).
- Barberos, reseñas y rating.
- Token de Cloudflare Web Analytics.

## 📁 Estructura

```
index.html            # Estructura semántica
styles.css            # Diseño (rojo/blanco/azul)
app.js                # Lógica: i18n, WhatsApp, estado, reseñas
config.js             # ⚙️ Datos del negocio (editar aquí)
manifest.webmanifest  # PWA
_headers              # Seguridad y caché (Cloudflare Pages)
robots.txt / sitemap.xml
images/  icons/
```

## 🧪 Preview local

```bash
python3 -m http.server 8123
# abre http://localhost:8123
```
