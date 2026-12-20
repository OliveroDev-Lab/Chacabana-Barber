/* ==========================================================================
   Chacabana Barber Shop — config.js
   ⚙️  ÚNICO archivo que necesitas editar para el negocio.
   Todo lo demás (HTML/CSS/JS) es la plantilla reutilizable.
   Los textos de la interfaz (botones, títulos de sección) viven en app.js.
   ========================================================================== */
window.SITE_CONFIG = {

  /* ---------- Identidad ---------- */
  businessName: "Chacabana Barber Shop",

  /* ⚠️ WhatsApp: formato internacional, SIN "+", SIN espacios ni guiones.
     Ej. EE.UU. 210-555-1234  ->  "12105551234" */
  whatsapp: "12104735328",
  /* Teléfono (mismo para todas las sucursales). Formato internacional sin + ni espacios. */
  phone: "12104735328",
  phoneDisplay: "(210) 473-5328",

  /* Redes y perfiles (pon los reales) */
  instagram: "https://www.instagram.com/chacabanabarber/",
  instagramHandle: "@chacabanabarber",
  /* Redes del negocio (para el header y el footer).
     Deja "" en las que aún no tengas: no se muestran. */
  social: {
    instagram: "https://www.instagram.com/chacabanabarber/",
    tiktok: "https://www.tiktok.com/@chacabanabarber",
    facebook: "https://www.facebook.com/chacabanabarbers/"
  },
  /* Tarjetas de la sección "Síguenos" (red, link, handle y subtítulo) */
  socialProfiles: [
    { network: "instagram", url: "https://www.instagram.com/chacabanabarber/", handle: "@chacabanabarber", sub: "Eisenhauer Rd" },
    { network: "facebook", url: "https://www.facebook.com/chacabanabarbers/", handle: "Chacabana Barber Shop", sub: "Facebook" },
    { network: "tiktok", url: "https://www.tiktok.com/@chacabanabarber", handle: "@chacabanabarber", sub: "TikTok" }
  ],
  /* Reseñas de Google vía Places API (a través de /api/reviews).
     Si aún no hay llave configurada, la web usa las reseñas de abajo. */
  reviewsApi: "/api/reviews",
  googleReviewsUrl: "https://search.google.com/local/reviews?placeid=ChIJqatzb2bzXIYRgaB4iY4gjX0",
  googleProfileUrl: "https://maps.app.goo.gl/MfyK2U1XcHo9h5SE6",

  /* Analítica privada de Cloudflare Web Analytics.
     Crea el sitio en Cloudflare Pages > Web Analytics y pega aquí el token.
     Si lo dejas vacío, no se carga ningún script. */
  cloudflareAnalyticsToken: "",

  /* ---------- Portada (Hero) ----------
     Generado por tools/optimize_gallery.py (--hero y --hero-video) */
  hero: {
    image: "images/hero.webp",     // foto de portada (móvil y poster)
    video: "Chacabana-Intro.mp4",  // video de intro (solo desktop, silenciado)
    poster: "images/hero.webp"
  },

  /* Footer */
  developerCredit: "Desarrollado con 💈 para San Antonio, TX.",

  /* ---------- Sucursales ---------- */
  branches: [
    {
      id: "eisenhauer",
      name: "Eisenhauer Rd",
      image: "images/gallery/full/gallery-01.webp",
      placeId: "ChIJqatzb2bzXIYRgaB4iY4gjX0",
      instagram: "https://www.instagram.com/chacabanabarber/",
      instagramHandle: "@chacabanabarber",
      street: "5002 Eisenhauer Rd",
      city: "San Antonio",
      state: "TX",
      zip: "78218",
      address: "5002 Eisenhauer Rd, San Antonio, TX 78218",
      phone: "",                         // opcional: "12105551234"
      maps: "https://maps.app.goo.gl/Dxy3XJ55s1uHZmcH8",
      /* Mapa embebido sin API key: usa la dirección */
      mapQuery: "5002 Eisenhauer Rd, San Antonio, TX 78218",
      geo: { lat: 29.4961439, lng: -98.387513 },
      /* Horario semanal (formato 24h). null = cerrado ese día */
      hours: {
        mon: ["08:00", "22:00"], tue: ["08:00", "22:00"], wed: ["08:00", "22:00"],
        thu: ["08:00", "22:00"], fri: ["08:00", "22:00"], sat: ["08:00", "22:00"],
        sun: ["08:00", "22:00"]
      }
    },
    {
      id: "schaefer",
      name: "Schaefer Rd",
      image: "images/gallery/full/gallery-07.webp",
      placeId: "ChIJjbWYgNbtXIYRx1GVxrRM7NU",
      street: "9204 Schaefer Rd",
      city: "Converse",
      state: "TX",
      zip: "78109",
      address: "9204 Schaefer Rd, Converse, TX 78109",
      phone: "",
      maps: "https://maps.app.goo.gl/WspSJKDveiJwfCVL9",
      mapQuery: "9204 Schaefer Rd, Converse, TX 78109",
      geo: { lat: 29.505439, lng: -98.3062809 },
      hours: {
        mon: ["09:00", "22:00"], tue: ["09:00", "22:00"], wed: ["09:00", "22:00"],
        thu: ["09:00", "22:00"], fri: ["09:00", "22:00"], sat: ["09:00", "22:00"],
        sun: ["09:00", "22:00"]
      }
    }
  ],

  /* Zona horaria del negocio (para el estado "Abierto / Cerrado") */
  timezone: "America/Chicago",

  /* ---------- Servicios (edita precios y duración) ---------- */
  services: [
    { id: "haircut", price: 40,
      name: { es: "Corte", en: "Haircut" },
      desc: { es: "Corte clásico, fade o taper.",
              en: "Classic haircut, fade or taper." } },
    { id: "haircut-beard", price: 45,
      name: { es: "Corte y Barba", en: "Haircut & Beard" },
      desc: { es: "Corte de cabello y arreglo de barba.",
              en: "Haircut and beard grooming." } },
    { id: "kids", price: 35,
      name: { es: "Corte de Niños", en: "Kids Haircut" },
      desc: { es: "Corte para niños.",
              en: "Haircut for kids." } },
    { id: "wax", addon: true, price: 10,
      name: { es: "Cera", en: "Wax" },
      desc: { es: "Servicio de cera.",
              en: "Wax service." } },
    { id: "vip", price: 60, featured: true,
      name: { es: "Servicio VIP", en: "VIP Service" },
      desc: { es: "Corte + barba + máscara facial. La experiencia completa.",
              en: "Haircut + beard + face mask. The full experience." } },
    { id: "massage", addon: true, price: 5,
      name: { es: "Masajes", en: "Massage" },
      desc: { es: "Servicio de masaje.",
              en: "Massage service." } },
    { id: "eyebrow", addon: true, price: 5,
      name: { es: "Cejas", en: "Eyebrow" },
      desc: { es: "Arreglo de cejas.",
              en: "Eyebrow grooming." } },
    { id: "face-mask", addon: true, price: 15,
      name: { es: "Máscara Facial", en: "Face Mask" },
      desc: { es: "Tratamiento con máscara facial.",
              en: "Face mask treatment." } }
  ],

  /* ---------- Barberos (opcional) ---------- */
  barbers: ["Barbero 1", "Barbero 2"],

  /* ---------- Reseñas de Google (REALES, tomadas de Google Maps, nov 2026) ----------
     Calificación combinada de las 2 sucursales: 4.4★ (466 + 37 reseñas).
     Si se configura GOOGLE_PLACES_KEY, /api/reviews las reemplaza por datos en vivo. */
  rating: { value: 4.4, count: 503 },
  reviews: [
    { author: "Nathan V.", rating: 5, date: "Eisenhauer Rd",
      text: { es: "Chico siempre hace un trabajo increíble. Todos los barberos son excelentes y hay buena energía.",
              en: "Chico always doing amazing work. All great barbers and good energy." } },
    { author: "Alex R.", rating: 5, date: "Schaefer Rd",
      text: { es: "Eddy fue mi barbero: mid fade y tijera arriba. Voy a volver y lo recomiendo a todos.",
              en: "Eddy was my barber, got a mid fade and scissors trim up top. I'll be back and recommend this place to everyone." } },
    { author: "James E.", rating: 5, date: "Schaefer Rd",
      text: { es: "Mi hijo es exigente con su pelo y salió sonriendo. Buen precio y un gran corte.",
              en: "My kid is picky with his hair and he walked out smiling. Price wasn't expensive at all and it was a great haircut." } }
  ],

  /* CTA de reseña: mensaje que se envía al cliente tras el corte (idea de automatización) */
  reviewRequestMessage: {
    es: "¡Gracias por tu visita a Chacabana! 💈 ¿Nos regalas una reseña en Google? Nos ayuda muchísimo: ",
    en: "Thanks for visiting Chacabana! 💈 Would you leave us a Google review? It helps us a lot: "
  }
};
