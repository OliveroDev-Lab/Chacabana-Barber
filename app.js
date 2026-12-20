/* ==========================================================================
   Chacabana Barber Shop — app.js
   Bilingüe (ES/EN) · Config-driven · Agenda WhatsApp · Abierto/Cerrado · Reseñas
   Vanilla JS, sin dependencias.
   ========================================================================== */
(function () {
  "use strict";

  var cfg = window.SITE_CONFIG || {};
  var WA = cfg.whatsapp || "12100000000";
  var TZ = cfg.timezone || "America/Chicago";

  /* ===================== TRADUCCIONES (interfaz) ===================== */
  var translations = {
    es: {
      "skip": "Saltar al contenido",
      "branches.tablist": "Sucursales",
      "theme.toLight": "Cambiar a modo claro", "theme.toDark": "Cambiar a modo oscuro",
      "services.addons.title": "Complementos", "services.addons.lead": "Súmalos a tu cita con un toque.",
      "svc.selected": "Tu selección", "svc.reserve": "Reservar", "svc.clear": "Quitar selección", "svc.addons": "Complementos",
      "gallery.f.all": "Todo", "gallery.f.fades": "Fades", "gallery.f.beard": "Barba", "gallery.f.kids": "Niños",
      "gallery.f.designs": "Diseños", "gallery.f.curls": "Rizos y estilo", "gallery.f.videos": "Videos",
      "gallery.more": "Ver más", "gallery.photo": "Foto", "gallery.video": "Video",
      "gallery.filters": "Filtros de galería",
      "lb.want": "Quiero este corte", "lb.share": "Compartir", "lb.copied": "Enlace copiado", "lb.ref": "Referencia",
      "reviews.region": "Reseñas",
      "wiz.s1": "Sucursal", "wiz.s2": "Servicio", "wiz.s3": "Fecha y hora",
      "wiz.q1": "¿Dónde te cortamos?", "wiz.q2": "¿Qué servicio quieres?", "wiz.addons": "Complementos (opcional)",
      "wiz.day": "Día", "wiz.time": "Hora", "wiz.back": "Atrás", "wiz.next": "Continuar",
      "wiz.today": "Hoy", "wiz.tomorrow": "Mañana", "wiz.noslots": "No hay horarios disponibles ese día. Elige otro día.",
      "wiz.sum.branch": "Sucursal", "wiz.sum.service": "Servicio", "wiz.sum.when": "Cuándo", "wiz.sum.total": "Total estimado",
      "wiz.err.branch": "Elige una sucursal para continuar.", "wiz.err.service": "Elige un servicio para continuar.",
      "wiz.err.name": "Escribe tu nombre.", "wiz.err.day": "Elige un día.", "wiz.err.time": "Elige una hora.",
      "wiz.step": "Paso {n} de 3",
      "nav.branches": "Sucursales", "nav.services": "Servicios", "nav.gallery": "Galería", "nav.reviews": "Reseñas", "nav.book": "Agendar Cita",
      "hero.eyebrow": "★ BARBERÍA LATINA · SAN ANTONIO, TX",
      "hero.title": "El mejor corte y estilo fresco en San Antonio, TX",
      "hero.subtitle": "Precisión, sabor latino y comodidad. Tu fade, tu barba y tu estilo en manos expertas — llega como quieras, sal como leyenda.",
      "hero.cta.book": "Agendar Cita por WhatsApp", "hero.cta.locations": "Ver Ubicaciones", "hero.cta.gallery": "Ver nuestro trabajo",
      "hero.stat.rating": "Calificación Google", "hero.stat.branches": "Sucursales", "hero.stat.clients": "Cortes realizados",
      "branches.kicker": "NUESTRAS SUCURSALES", "branches.title": "Elige tu sucursal en San Antonio",
      "branches.lead": "Dos ubicaciones, el mismo estilo inconfundible. Toca una tarjeta para agendar.",
      "branch.badge1": "SUCURSAL 1", "branch.badge2": "SUCURSAL 2",
      "branch.directions": "Cómo llegar (Google Maps)", "branch.book": "Agendar en esta Sucursal",
      "hours.weekdays": "Lun – Sáb", "hours.sunday": "Domingo", "hours.daily": "Todos los días",
      "services.kicker": "MENÚ DE SERVICIOS", "services.title": "Servicios que te dejan listo",
      "services.lead": "Servicios y precios claros para que elijas tu próximo estilo.",
      "svc.featured": "MÁS PEDIDO",
      "gallery.kicker": "GALERÍA", "gallery.title": "Nuestro trabajo habla por sí solo",
      "gallery.lead": "Cortes, barbas y transformaciones reales hechas en el sillón de Chacabana.",
      "gallery.cap1": "Skin Fade", "gallery.cap2": "Diseño de Barba", "gallery.cap3": "Burst Fade",
      "gallery.cap4": "Combo VIP", "gallery.cap5": "Corte de Niños", "gallery.cap6": "Toalla Caliente",
      "gallery.follow": "Síguenos en Instagram",
      "social.kicker": "SÍGUENOS", "social.title": "Síguenos en redes", "social.lead": "Mira nuestros cortes más recientes y no te pierdas los diseños nuevos.",
      "lb.close": "Cerrar", "lb.prev": "Anterior", "lb.next": "Siguiente",
      "gallery.showing": "Mostrando {from}–{to} de {total} fotos",
      "gallery.prev": "Página anterior", "gallery.next": "Página siguiente",
      "gallery.page": "Ir a la página {n}", "gallery.pager": "Paginación de galería",
      "reviews.kicker": "RESEÑAS DE GOOGLE", "reviews.title": "Lo que dicen nuestros clientes",
      "reviews.based": "reseñas en Google", "reviews.seeAll": "Ver todas las reseñas en Google",
      "status.open": "Abierto ahora", "status.closed": "Cerrado", "status.closesAt": "Cierra {t}", "status.opensAt": "Abre {t}",
      "book.title": "¿Listo para tu próximo corte?",
      "book.lead": "Elige sucursal, servicio y horario en 3 pasos y envía tu solicitud por WhatsApp. Te responderemos para confirmar disponibilidad.",
      "book.point1": "Solicitud rápida por WhatsApp", "book.point2": "Elige tu sucursal y servicio", "book.point3": "Sin llamadas ni apps complicadas",
      "book.cta": "Agendar Cita por WhatsApp",
      "faq.kicker": "PREGUNTAS FRECUENTES", "faq.title": "Todo sobre Chacabana Barber Shop",
      "faq.lead": "Horarios, precios, ubicaciones y servicios antes de venir.",
      "faq.q1": "¿Dónde están las dos sucursales?",
      "faq.a1": "En 5002 Eisenhauer Rd, San Antonio, TX 78218, y en 9204 Schaefer Rd, Converse, TX 78109. Ambas atienden a clientes de San Antonio y zonas cercanas.",
      "faq.q2": "¿Cuál es el horario de atención?",
      "faq.a2": "Eisenhauer Rd abre todos los días de 8:00 AM a 10:00 PM. Schaefer Rd en Converse abre todos los días de 9:00 AM a 10:00 PM.",
      "faq.q3": "¿Aceptan clientes sin cita?",
      "faq.a3": "Sí. Puedes llegar sin cita o apartar tu lugar enviándonos un mensaje por WhatsApp.",
      "faq.q4": "¿Qué servicios y precios tienen?",
      "faq.a4": "Corte $40, corte y barba $45, corte de niños $35, servicio VIP $60, cera $10, masajes $5, cejas $5 y máscara facial $15.",
      "faq.q5": "¿Hablan español?",
      "faq.a5": "Sí. La atención es bilingüe en español e inglés en nuestras dos sucursales.",
      "faq.q6": "¿Hacen cortes para niños?",
      "faq.a6": "Sí, el corte de niños cuesta $35. También ofrecemos servicios adicionales como cejas, cera y máscara facial.",
      "footer.tagline": "El mejor corte y estilo fresco en San Antonio, TX. Precisión, sabor latino y comodidad.",
      "footer.reviews": "Basado en reseñas de Google",
      "footer.quote": "“Gran corte, gran precio y un ambiente acogedor.” — Reseña en Google",
      "footer.branches": "Sucursales", "footer.rights": "Todos los derechos reservados.",
      "footer.credit": "Desarrollado con 💈 para San Antonio, TX.",
      "legal.privacy": "Privacidad", "legal.terms": "Términos", "legal.accessibility": "Accesibilidad",
      "footer.madeby": "Sitio web creado por",
      "hero.note": "Aceptamos sin cita",
      "trust.google": "en Google", "trust.locations": "2 sucursales", "trust.walkins": "Aceptamos sin cita",
      "branch.call": "Llamar",
      "bar.book": "Agendar", "bar.call": "Llamar", "bar.directions": "Cómo llegar",
      "svc.book": "Reservar",
      "footer.hoursValue": "Eisenhauer 8 AM–10 PM · Schaefer 9 AM–10 PM · Todos los días",
      "fab.book": "Agendar",
      "form.title": "Solicita tu cita", "form.sub": "",
      "form.name": "Nombre del Cliente", "form.name.ph": "Tu nombre",
      "form.branch": "Sucursal", "form.service": "Servicio",
      "form.barber": "Barbero de preferencia", "form.optional": "(opcional)", "form.barber.any": "Cualquiera disponible",
      "form.date": "Fecha deseada", "form.time": "Hora aproximada",
      "form.notes": "Notas / Comentarios", "form.notes.ph": "Ej. referencia de diseño, alergias, etc.",
      "form.submit": "Enviar solicitud a WhatsApp", "form.hint": "Se abrirá WhatsApp con tu solicitud lista para enviar.",
      "form.required": "Por favor completa los campos obligatorios."
    },
    en: {
      "skip": "Skip to content",
      "branches.tablist": "Locations",
      "theme.toLight": "Switch to light mode", "theme.toDark": "Switch to dark mode",
      "services.addons.title": "Add-ons", "services.addons.lead": "Add them to your visit with one tap.",
      "svc.selected": "Your selection", "svc.reserve": "Book", "svc.clear": "Clear selection", "svc.addons": "Add-ons",
      "gallery.f.all": "All", "gallery.f.fades": "Fades", "gallery.f.beard": "Beard", "gallery.f.kids": "Kids",
      "gallery.f.designs": "Designs", "gallery.f.curls": "Curls & style", "gallery.f.videos": "Videos",
      "gallery.more": "Load more", "gallery.photo": "Photo", "gallery.video": "Video",
      "gallery.filters": "Gallery filters",
      "lb.want": "I want this cut", "lb.share": "Share", "lb.copied": "Link copied", "lb.ref": "Reference",
      "reviews.region": "Reviews",
      "wiz.s1": "Location", "wiz.s2": "Service", "wiz.s3": "Date & time",
      "wiz.q1": "Where should we cut you?", "wiz.q2": "Which service do you want?", "wiz.addons": "Add-ons (optional)",
      "wiz.day": "Day", "wiz.time": "Time", "wiz.back": "Back", "wiz.next": "Continue",
      "wiz.today": "Today", "wiz.tomorrow": "Tomorrow", "wiz.noslots": "No times available that day. Pick another day.",
      "wiz.sum.branch": "Location", "wiz.sum.service": "Service", "wiz.sum.when": "When", "wiz.sum.total": "Estimated total",
      "wiz.err.branch": "Pick a location to continue.", "wiz.err.service": "Pick a service to continue.",
      "wiz.err.name": "Please enter your name.", "wiz.err.day": "Pick a day.", "wiz.err.time": "Pick a time.",
      "wiz.step": "Step {n} of 3",
      "nav.branches": "Locations", "nav.services": "Services", "nav.gallery": "Gallery", "nav.reviews": "Reviews", "nav.book": "Book Now",
      "hero.eyebrow": "★ LATINO BARBERSHOP · SAN ANTONIO, TX",
      "hero.title": "San Antonio's Premier Barber Experience",
      "hero.subtitle": "Precision, Latino flavor and comfort. Your fade, your beard and your style in expert hands — walk in however, walk out a legend.",
      "hero.cta.book": "Book Appointment on WhatsApp", "hero.cta.locations": "View Locations", "hero.cta.gallery": "See our work",
      "hero.stat.rating": "Google Rating", "hero.stat.branches": "Locations", "hero.stat.clients": "Haircuts done",
      "branches.kicker": "OUR LOCATIONS", "branches.title": "Choose your San Antonio location",
      "branches.lead": "Two locations, the same unmistakable style. Tap a card to book.",
      "branch.badge1": "LOCATION 1", "branch.badge2": "LOCATION 2",
      "branch.directions": "Get Directions (Google Maps)", "branch.book": "Book at this Location",
      "hours.weekdays": "Mon – Sat", "hours.sunday": "Sunday", "hours.daily": "Every day",
      "services.kicker": "SERVICE MENU", "services.title": "Services that get you sharp",
      "services.lead": "Clear services and pricing to help you choose your next style.",
      "svc.featured": "MOST POPULAR",
      "gallery.kicker": "GALLERY", "gallery.title": "Our work speaks for itself",
      "gallery.lead": "Real cuts, beards and transformations made in the Chacabana chair.",
      "gallery.cap1": "Skin Fade", "gallery.cap2": "Beard Design", "gallery.cap3": "Burst Fade",
      "gallery.cap4": "VIP Combo", "gallery.cap5": "Kids Cut", "gallery.cap6": "Hot Towel",
      "gallery.follow": "Follow us on Instagram",
      "social.kicker": "FOLLOW US", "social.title": "Follow us", "social.lead": "See our latest cuts and don't miss the new designs.",
      "lb.close": "Close", "lb.prev": "Previous", "lb.next": "Next",
      "gallery.showing": "Showing {from}–{to} of {total} photos",
      "gallery.prev": "Previous page", "gallery.next": "Next page",
      "gallery.page": "Go to page {n}", "gallery.pager": "Gallery pagination",
      "reviews.kicker": "GOOGLE REVIEWS", "reviews.title": "What our clients say",
      "reviews.based": "Google reviews", "reviews.seeAll": "See all reviews on Google",
      "status.open": "Open now", "status.closed": "Closed", "status.closesAt": "Closes {t}", "status.opensAt": "Opens {t}",
      "book.title": "Ready for your next cut?",
      "book.lead": "Pick your location, service and time in 3 steps and send your request on WhatsApp. We'll reply to confirm availability.",
      "book.point1": "Quick request on WhatsApp", "book.point2": "Choose your location and service", "book.point3": "No calls or complicated apps",
      "book.cta": "Book Appointment on WhatsApp",
      "faq.kicker": "FREQUENTLY ASKED QUESTIONS", "faq.title": "Everything about Chacabana Barber Shop",
      "faq.lead": "Hours, prices, locations and services before you come in.",
      "faq.q1": "Where are your two locations?",
      "faq.a1": "5002 Eisenhauer Rd, San Antonio, TX 78218 and 9204 Schaefer Rd, Converse, TX 78109. Both serve San Antonio and nearby communities.",
      "faq.q2": "What are your hours?",
      "faq.a2": "Eisenhauer Rd is open every day 8:00 AM–10:00 PM. Schaefer Rd in Converse is open every day 9:00 AM–10:00 PM.",
      "faq.q3": "Do you take walk-ins?",
      "faq.a3": "Yes. Walk in or message us on WhatsApp to request your spot.",
      "faq.q4": "What services and prices do you offer?",
      "faq.a4": "Haircut $40, haircut and beard $45, kids haircut $35, VIP service $60, wax $10, massage $5, eyebrow $5 and face mask $15.",
      "faq.q5": "Do you speak Spanish?",
      "faq.a5": "Yes. Service is bilingual in Spanish and English at both locations.",
      "faq.q6": "Do you cut kids' hair?",
      "faq.a6": "Yes, kids haircuts are $35. We also offer add-ons such as eyebrows, wax and face masks.",
      "footer.tagline": "San Antonio's premier barber experience. Precision, Latino flavor and comfort.",
      "footer.reviews": "Based on Google reviews",
      "footer.quote": "“Great haircut, great price, and welcoming atmosphere.” — Google review",
      "footer.branches": "Locations", "footer.rights": "All rights reserved.",
      "footer.credit": "Built with 💈 for San Antonio, TX.",
      "legal.privacy": "Privacy", "legal.terms": "Terms", "legal.accessibility": "Accessibility",
      "footer.madeby": "Website by",
      "hero.note": "Walk-ins welcome",
      "trust.google": "on Google", "trust.locations": "2 locations", "trust.walkins": "Walk-ins welcome",
      "branch.call": "Call",
      "bar.book": "Book", "bar.call": "Call", "bar.directions": "Directions",
      "svc.book": "Book",
      "footer.hoursValue": "Eisenhauer 8 AM–10 PM · Schaefer 9 AM–10 PM · Every day",
      "fab.book": "Book",
      "form.title": "Request your appointment", "form.sub": "",
      "form.name": "Client Name", "form.name.ph": "Your name",
      "form.branch": "Location", "form.service": "Service",
      "form.barber": "Preferred barber", "form.optional": "(optional)", "form.barber.any": "Anyone available",
      "form.date": "Preferred date", "form.time": "Approximate time",
      "form.notes": "Notes / Comments", "form.notes.ph": "E.g. style reference, allergies, etc.",
      "form.submit": "Send request on WhatsApp", "form.hint": "WhatsApp will open with your request ready to send.",
      "form.required": "Please fill in the required fields."
    }
  };

  var currentLang = "es";
  function t(key) {
    return (translations[currentLang] && translations[currentLang][key]) || key;
  }

  /* Preferencia manual de idioma (solo se escribe al pulsar ES/EN).
     Se usa una clave propia para no confundirla con el valor antiguo,
     que se guardaba automáticamente en cada carga. */
  var LANG_KEY = "chacabana-lang-choice";

  /* Idioma por defecto: dispositivo primero, navegador después.
     Una web NO puede leer el idioma del sistema operativo directamente. Lo más
     cercano es combinar varias señales:
       1) ?lang=es|en en la URL (para enlaces compartidos y pruebas)
       2) Intl (locale/formatos): en Safari y macOS/iOS/Android sigue el idioma
          del DISPOSITIVO aunque el navegador esté en otro idioma
       3) navigator.languages: lista de idiomas aceptados (Chrome suele incluir
          ahí los idiomas del sistema aunque la interfaz del navegador esté en inglés)
     Si cualquiera de esas señales indica español → español; si no → inglés. */
  function langBase(x) { return String(x || "").toLowerCase().replace("_", "-").split("-")[0]; }
  function detectLang() {
    try {
      var q = new URLSearchParams(location.search).get("lang");
      if (q === "es" || q === "en") return q;
    } catch (e) {}
    var device = [];
    try { device.push(Intl.DateTimeFormat().resolvedOptions().locale); } catch (e) {}
    try { device.push(new Intl.NumberFormat().resolvedOptions().locale); } catch (e) {}
    var browser = [];
    if (navigator.languages && navigator.languages.length) browser = Array.prototype.slice.call(navigator.languages);
    if (navigator.language) browser.push(navigator.language);
    if (navigator.userLanguage) browser.push(navigator.userLanguage);
    var signals = device.concat(browser).map(langBase);
    if (signals.indexOf("es") !== -1) return "es";
    return "en";
  }

  /* ===================== HELPERS ===================== */
  function toMin(hhmm) { var p = hhmm.split(":"); return (+p[0]) * 60 + (+p[1]); }
  function fmt12(hhmm) {
    var p = hhmm.split(":"), h = +p[0], m = p[1];
    var ap = h >= 12 ? "PM" : "AM", hh = h % 12; if (hh === 0) hh = 12;
    return hh + ":" + m + " " + ap;
  }
  function nowInTZ() {
    var parts = new Intl.DateTimeFormat("en-US", {
      timeZone: TZ, weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false
    }).formatToParts(new Date());
    var o = {}; parts.forEach(function (p) { o[p.type] = p.value; });
    var days = { Sun: "sun", Mon: "mon", Tue: "tue", Wed: "wed", Thu: "thu", Fri: "fri", Sat: "sat" };
    var h = parseInt(o.hour, 10); if (h === 24) h = 0;
    return { day: days[o.weekday], minutes: h * 60 + parseInt(o.minute, 10) };
  }

  /* ===================== IMÁGENES: AVIF + fundido de carga ===================== */
  var AVIF_OK = false;
  (function detectAvif() {
    var i = new Image();
    i.onload = function () { AVIF_OK = i.width > 0; };
    i.src = "data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAAB0AAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIAAYAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEAwgMg8f8D///8WfhwB8+ErK42A=";
  })();
  function avifOf(path) { return /\.webp(\?.*)?$/.test(path || "") ? path.replace(/\.webp/, ".avif") : ""; }
  /* <picture> con AVIF (si existe) y WebP de respaldo; devuelve {pic, img} */
  function makePicture(webp) {
    var pic = document.createElement("picture");
    var av = avifOf(webp);
    if (av) { var so = document.createElement("source"); so.type = "image/avif"; so.srcset = av; pic.appendChild(so); }
    var img = document.createElement("img");
    img.src = webp;
    pic.appendChild(img);
    return { pic: pic, img: img, source: pic.firstChild.tagName === "SOURCE" ? pic.firstChild : null };
  }
  function markLoaded(img) { img.classList.add("is-loaded"); }
  document.addEventListener("load", function (e) { if (e.target && e.target.tagName === "IMG") markLoaded(e.target); }, true);
  document.addEventListener("error", function (e) { if (e.target && e.target.tagName === "IMG") markLoaded(e.target); }, true);
  function scanLoaded() { document.querySelectorAll("img").forEach(function (im) { if (im.complete) markLoaded(im); }); }
  function haptic() { if (navigator.vibrate) { try { navigator.vibrate(8); } catch (e) {} } }

  /* ===================== CONFIG → DOM (estático) ===================== */
  var SOCIAL_ICONS = {
    instagram: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor"><path d="M16.5 3c.3 2.1 1.5 3.6 3.6 3.9v2.6c-1.4.1-2.6-.3-3.7-1v5.9c0 3.2-2.4 5.6-5.5 5.6A5.5 5.5 0 0 1 5.4 14.5c0-3 2.4-5.4 5.5-5.3v2.7c-.3-.1-.6-.1-.9-.1-1.5 0-2.7 1.2-2.7 2.7s1.2 2.7 2.7 2.7 2.8-1.2 2.8-2.8V3h2.7Z"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor"><path d="M14 9h2.5l.5-3H14V4.3c0-.9.3-1.5 1.6-1.5H17V.1C16.7.1 15.6 0 14.4 0 11.9 0 10.2 1.5 10.2 4v2H7.5v3h2.7v9H14V9Z"/></svg>'
  };
  var SOCIAL_LABELS = { instagram: "Instagram", tiktok: "TikTok", facebook: "Facebook" };

  function socialLinksHTML(urls) {
    var html = "";
    ["instagram", "tiktok", "facebook"].forEach(function (k) {
      var u = urls && urls[k];
      if (!u) return;
      html += '<a class="social-link social-' + k + '" href="' + u + '" target="_blank" rel="noopener" aria-label="' +
        SOCIAL_LABELS[k] + '">' + SOCIAL_ICONS[k] + "</a>";
    });
    return html;
  }

  function branchById(id) {
    return (cfg.branches || []).filter(function (b) { return b.id === id; })[0];
  }

  function applyConfig() {
    // Enlaces de mapas e Instagram / Google
    document.querySelectorAll("[data-maps-link]").forEach(function (a) {
      var b = branchById(a.getAttribute("data-maps-link"));
      if (b && b.maps) a.href = b.maps;
    });
    document.querySelectorAll("[data-map]").forEach(function (f) {
      var b = branchById(f.getAttribute("data-map"));
      if (b) f.setAttribute("data-src", "https://www.google.com/maps?q=" + encodeURIComponent(b.mapQuery || b.address) + "&output=embed");
    });
    var ig = document.querySelector("[data-instagram]");
    if (ig && cfg.instagram) ig.href = cfg.instagram;
    var gr = document.querySelector("[data-google-reviews]");
    if (gr && cfg.googleReviewsUrl) gr.href = cfg.googleReviewsUrl;

    // Sucursales: dirección + imagen de portada (config.js)
    document.querySelectorAll("[data-branch-id]").forEach(function (card) {
      var b = branchById(card.getAttribute("data-branch-id"));
      var el = card.querySelector(".branch-address");
      if (b && el) el.innerHTML = '<svg class="ico" aria-hidden="true"><use href="#i-pin"/></svg> ' + b.address;
      var media = card.querySelector(".branch-media");
      if (b && media && b.image) media.style.backgroundImage = "url('" + b.image + "')";
    });

    // Redes (header / footer) desde config.social
    document.querySelectorAll("[data-socials]").forEach(function (box) {
      box.innerHTML = socialLinksHTML(cfg.social || { instagram: cfg.instagram });
    });
    renderSocialSection();

    // Instagram por sucursal (icono + handle)
    document.querySelectorAll("[data-instagram-branch]").forEach(function (a) {
      var b = branchById(a.getAttribute("data-instagram-branch"));
      if (b && b.instagram) {
        a.href = b.instagram;
        a.innerHTML = SOCIAL_ICONS.instagram + '<span class="branch-ig-handle">' + (b.instagramHandle || "Instagram") + "</span>";
      } else {
        // Remove the empty anchor entirely (avoid uncrawlable links without href)
        var wrap = a.closest(".branch-social");
        if (wrap) wrap.remove(); else a.remove();
      }
    });

    // Footer: direcciones completas + Instagram (config.js)
    document.querySelectorAll("[data-branch-footer]").forEach(function (p) {
      var b = branchById(p.getAttribute("data-branch-footer"));
      if (!b) return;
      var h = "<strong>" + b.name + "</strong><br>" + b.address;
      if (b.instagram) h += '<br><a class="footer-ig" href="' + b.instagram + '" target="_blank" rel="noopener" aria-label="Instagram ' + (b.instagramHandle || "") + '">' + SOCIAL_ICONS.instagram + " " + (b.instagramHandle || "Instagram") + "</a>";
      p.innerHTML = h;
    });

    // Rating
    updateRating();

    buildStructuredData();
    setupHero();
    wirePhone();
    if (cfg.cloudflareAnalyticsToken) injectAnalytics(cfg.cloudflareAnalyticsToken);
  }

  /* Hero: imagen para todos, video de fondo solo en desktop (ahorra datos) */
  function setupHero() {
    var heroImg = document.querySelector(".hero-img");
    var heroVid = document.querySelector("[data-hero-video]");
    if (cfg.hero) {
      if (heroVid && cfg.hero.poster) heroVid.poster = cfg.hero.poster;
    }
    if (!heroVid || !cfg.hero || !cfg.hero.video) return;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var conn = navigator.connection || {};
    var slow = conn.saveData || /(^|-)2g$|3g/.test(conn.effectiveType || "");
    if (reduce || slow) return;
    heroVid.src = cfg.hero.video;
    heroVid.load();
    var p = heroVid.play();
    if (p && p.catch) p.catch(function () {});
    heroVid.addEventListener("playing", function () { heroVid.classList.add("is-on"); }, { once: true });
  }

  function buildStructuredData() {
    var el = document.getElementById("ldLocal");
    if (!el || !cfg.branches) return;
    var origin = location.origin;
    var dayMap = { mon: "Monday", tue: "Tuesday", wed: "Wednesday", thu: "Thursday", fri: "Friday", sat: "Saturday", sun: "Sunday" };
    function hoursSpec(hours) {
      return Object.keys(hours || {}).map(function (d) {
        var r = hours[d]; if (!r) return null;
        return {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: dayMap[d], opens: r[0], closes: r[1]
        };
      }).filter(Boolean);
    }
    var main = cfg.branches[0];
    function postal(b) {
      return {
        "@type": "PostalAddress",
        streetAddress: b.street || b.address,
        addressLocality: b.city || "San Antonio",
        addressRegion: b.state || "TX",
        postalCode: b.zip || undefined,
        addressCountry: "US"
      };
    }
    function geo(b) {
      return b && b.geo ? {
        "@type": "GeoCoordinates", latitude: b.geo.lat, longitude: b.geo.lng
      } : undefined;
    }
    function branchUrl(b) {
      return b.id === "schaefer" ? origin + "/converse" : origin + "/#sucursales";
    }
    var socials = (cfg.socialProfiles || []).map(function (p) { return p.url; }).filter(Boolean);
    var mapLinks = (cfg.branches || []).map(function (b) { return b.maps; }).filter(Boolean);
    var sameAs = socials.concat(mapLinks);

    /* Local offer catalog: all services with prices (USD) */
    var offerCatalog = cfg.services && cfg.services.length ? {
      "@type": "OfferCatalog",
      name: cfg.businessName + " — Servicios / Services",
      itemListElement: cfg.services.map(function (s) {
        return {
          "@type": "Offer",
          price: s.price,
          priceCurrency: "USD",
          itemOffered: {
            "@type": "Service",
            name: s.name ? (s.name.es || s.name.en) : s.id
          }
        };
      })
    } : undefined;

    var reviews = (cfg.reviews || []).map(function (r) {
      return {
        "@type": "Review",
        author: { "@type": "Person", name: r.author },
        reviewRating: { "@type": "Rating", ratingValue: r.rating || 5, bestRating: 5 },
        reviewBody: reviewText(r)
      };
    });

    var ld = {
      "@context": "https://schema.org",
      "@type": "HairSalon",
      "@id": origin + "/#business",
      name: cfg.businessName,
      alternateName: "Chacabana Barber Shop San Antonio",
      description: "Barbería latina en San Antonio y Converse, TX. Cortes, fades, barba y servicio VIP en dos sucursales.",
      image: origin + "/images/og-chacabana-card.jpg",
      logo: origin + "/icons/icon-512.png",
      url: origin + "/",
      telephone: cfg.phone ? "+" + cfg.phone : undefined,
      priceRange: "$",
      currenciesAccepted: "USD",
      address: postal(main),
      geo: geo(main),
      hasMap: main.maps,
      areaServed: ["San Antonio", "Converse", "Live Oak", "Universal City", "Kirby", "Windcrest", "Northeast San Antonio"],
      sameAs: sameAs,
      aggregateRating: cfg.rating ? {
        "@type": "AggregateRating", ratingValue: String(cfg.rating.value), reviewCount: String(cfg.rating.count)
      } : undefined,
      review: reviews.length ? reviews : undefined,
      hasOfferCatalog: offerCatalog,
      openingHoursSpecification: hoursSpec(main.hours),
      department: cfg.branches.map(function (b) {
        return {
          "@type": "HairSalon",
          "@id": origin + "/#" + b.id,
          name: cfg.businessName + " - " + b.name,
          url: branchUrl(b),
          image: b.image ? origin + "/" + b.image : undefined,
          telephone: cfg.phone ? "+" + cfg.phone : undefined,
          priceRange: "$",
          address: postal(b),
          geo: geo(b),
          hasMap: b.maps,
          openingHoursSpecification: hoursSpec(b.hours)
        };
      })
    };
    el.textContent = JSON.stringify(ld);
  }

  function wirePhone() {
    var num = cfg.phone || cfg.whatsapp || "";
    document.querySelectorAll("[data-phone-number]").forEach(function (el) {
      el.textContent = cfg.phoneDisplay || (num ? "+" + num : "");
    });
    document.querySelectorAll("[data-phone-link]").forEach(function (a) {
      if (!num) { a.style.display = "none"; a.removeAttribute("href"); return; }
      a.href = "tel:+" + num;
    });
  }

  function injectAnalytics(token) {
    var s = document.createElement("script");
    s.defer = true;
    s.src = "https://static.cloudflareinsights.com/beacon.min.js";
    s.setAttribute("data-cf-beacon", JSON.stringify({ token: token }));
    document.head.appendChild(s);
  }

  /* ===================== ESTADO ABIERTO / CERRADO ===================== */
  function statusFor(b) {
    var n = nowInTZ();
    var r = b.hours && b.hours[n.day];
    if (r) {
      var om = toMin(r[0]), cm = toMin(r[1]);
      if (n.minutes >= om && n.minutes < cm) return { open: true, detail: t("status.closesAt").replace("{t}", fmt12(r[1])) };
      if (n.minutes < om) return { open: false, detail: t("status.opensAt").replace("{t}", fmt12(r[0])) };
    }
    // cerrado hoy → busca siguiente día con horario
    var order = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
    var idx = order.indexOf(n.day);
    for (var i = 1; i <= 7; i++) {
      var d = order[(idx + i) % 7], rr = b.hours && b.hours[d];
      if (rr) return { open: false, detail: t("status.opensAt").replace("{t}", fmt12(rr[0])) };
    }
    return { open: false, detail: "" };
  }

  function renderStatuses() {
    var openCount = 0, firstStatus = null;
    document.querySelectorAll("[data-status]").forEach(function (el) {
      var b = branchById(el.getAttribute("data-status"));
      if (!b) return;
      var s = statusFor(b);
      if (!firstStatus) firstStatus = s;
      if (s.open) openCount++;
      el.className = "branch-status " + (s.open ? "is-open" : "is-closed");
      el.innerHTML = '<span class="dot"></span>' + (s.open ? t("status.open") : t("status.closed")) +
        (s.detail ? ' <small>· ' + s.detail + "</small>" : "");
    });
    document.querySelectorAll("[data-tab-dot]").forEach(function (d) {
      var b = branchById(d.getAttribute("data-tab-dot"));
      if (b) d.classList.toggle("is-open", statusFor(b).open);
    });
    // Estado general en el hero y en la barra de confianza
    var isOpen = openCount > 0;
    var label = isOpen ? t("status.open") : t("status.closed");
    var detail = firstStatus && firstStatus.detail ? " <small>· " + firstStatus.detail + "</small>" : "";
    var html = '<span class="dot"></span>' + label + detail;
    var cls = isOpen ? "is-open" : "is-closed";
    var heroEl = document.querySelector("[data-hero-status]");
    if (heroEl) { heroEl.className = "hero-status " + cls; heroEl.innerHTML = html; }
    var trustEl = document.querySelector("[data-trust-live]");
    if (trustEl) { trustEl.className = "trust-item " + cls; trustEl.innerHTML = html; }
  }

  /* ===================== SERVICIOS (desde config) ===================== */
  var SERVICE_ICONS = { haircut: "i-scissors", "haircut-beard": "i-scissors", kids: "i-user", vip: "i-star" };
  var selAddons = [];            // complementos elegidos (compartido: sección servicios + reserva)
  var servicesRendered = false;

  function mainServices() { return (cfg.services || []).filter(function (s) { return !s.addon; }); }
  function addonServices() { return (cfg.services || []).filter(function (s) { return s.addon; }); }
  function serviceById(id) { return (cfg.services || []).filter(function (s) { return s.id === id; })[0]; }
  function money(n) { return "$" + Number(n).toFixed(0); }

  function renderServices() {
    var grid = document.getElementById("svcMain");
    if (!grid || !cfg.services) return;
    grid.innerHTML = "";
    mainServices().forEach(function (s, i) {
      var card = document.createElement("article");
      card.className = "svc-card" + (s.featured ? " svc-card--featured" : "") + (servicesRendered ? "" : " reveal");
      card.style.setProperty("--d", (i * 90) + "ms");
      var icon = SERVICE_ICONS[s.id] || "i-scissors";
      card.innerHTML =
        (s.featured ? '<span class="svc-tag">' + t("svc.featured") + "</span>" : "") +
        '<span class="svc-ico"><svg class="ico" aria-hidden="true"><use href="#' + icon + '"/></svg></span>' +
        '<h3 class="svc-name"></h3>' +
        '<p class="svc-price"><i>$</i><span></span></p>' +
        '<p class="svc-desc"></p>' +
        '<button type="button" class="btn ' + (s.featured ? "btn-primary" : "btn-outline") + '" data-booking-trigger data-service="' + s.id + '">' + t("svc.book") + "</button>";
      card.querySelector(".svc-name").textContent = s.name[currentLang];
      card.querySelector(".svc-price span").textContent = Number(s.price).toFixed(0);
      card.querySelector(".svc-desc").textContent = s.desc[currentLang];
      grid.appendChild(card);
    });
    servicesRendered = true;
    observeReveals();
    renderAddonChips();
  }

  /* Complementos: chips que se activan/desactivan */
  function renderAddonChips() {
    ["addonChips", "pickAddons"].forEach(function (id) {
      var box = document.getElementById(id);
      if (!box) return;
      box.innerHTML = "";
      addonServices().forEach(function (s) {
        var on = selAddons.indexOf(s.id) !== -1;
        var b = document.createElement("button");
        b.type = "button";
        b.className = "addon-chip";
        b.setAttribute("aria-pressed", String(on));
        b.setAttribute("data-addon", s.id);
        b.innerHTML = '<svg class="ico" aria-hidden="true"><use href="#' + (on ? "i-check" : "i-plus") + '"/></svg><span></span><b></b>';
        b.querySelector("span").textContent = s.name[currentLang];
        b.querySelector("b").textContent = money(s.price);
        box.appendChild(b);
      });
    });
    updateSvcBar();
    if (typeof updateSummary === "function") updateSummary();
  }

  function toggleAddon(id) {
    var i = selAddons.indexOf(id);
    if (i === -1) selAddons.push(id); else selAddons.splice(i, 1);
    haptic();
    renderAddonChips();
  }

  function updateSvcBar() {
    var bar = document.getElementById("svcBar");
    if (!bar) return;
    var modalOpen = typeof modal !== "undefined" && modal && !modal.hidden;
    if (!selAddons.length) { bar.hidden = true; return; }
    var names = [], total = 0;
    selAddons.forEach(function (id) { var s = serviceById(id); if (s) { names.push(s.name[currentLang]); total += s.price; } });
    document.getElementById("svcBarText").textContent = names.join(" + ") + " · " + money(total);
    bar.hidden = modalOpen;
  }

  /* ===================== RESEÑAS (desde config) ===================== */
  function reviewText(r) {
    if (typeof r.text === "string") return r.text;
    if (r.text && typeof r.text === "object") return r.text[currentLang] || r.text.es || r.text.en || "";
    return "";
  }
  function renderReviews(list) {
    var grid = document.getElementById("reviewsGrid");
    var data = list || reviewsData || cfg.reviews;
    if (!grid || !data) return;
    grid.innerHTML = "";
    data.forEach(function (r) {
      var card = document.createElement("article");
      card.className = "review-card";
      var rating = Math.max(0, Math.min(5, Math.round(r.rating || 5)));
      var stars = "★★★★★".slice(0, rating) + "☆☆☆☆☆".slice(0, 5 - rating);
      card.innerHTML =
        '<div class="review-top">' +
          '<span class="review-avatar">' + (r.author || "?").charAt(0) + "</span>" +
          "<div><strong></strong><small></small></div>" +
          '<span class="review-stars" aria-label="' + rating + '/5">' + stars + "</span>" +
        "</div>" +
        '<p class="review-text"></p>' +
        '<span class="review-source">Google</span>';
      card.querySelector("strong").textContent = r.author || "Google";
      card.querySelector("small").textContent = r.date || "";
      card.querySelector(".review-text").textContent = reviewText(r);
      grid.appendChild(card);
    });
  }

  function updateRating() {
    if (!cfg.rating) return;
    document.querySelectorAll("[data-rating-value]").forEach(function (el) { el.textContent = Number(cfg.rating.value).toFixed(1); });
    document.querySelectorAll("[data-rating-count]").forEach(function (el) { el.textContent = cfg.rating.count; });
  }

  function loadReviews() {
    if (!window.fetch) return;
    var url = cfg.reviewsApi || "/api/reviews";
    fetch(url, { cache: "no-cache" })
      .then(function (r) { return r.ok ? r.json() : Promise.reject(); })
      .then(function (data) {
        if (!data || !data.configured || !data.reviews || !data.reviews.length) return;
        if (data.rating) {
          cfg.rating = { value: data.rating, count: data.count || (cfg.rating && cfg.rating.count) || 0 };
          updateRating();
        }
        reviewsData = data.reviews.map(function (r) {
          return { author: r.author, rating: r.rating, date: r.time, text: r.text };
        });
        renderReviews(reviewsData);
      })
      .catch(function () { /* conserva las reseñas de config.js */ });
  }

  /* ===================== SECCIÓN "SÍGUENOS" ===================== */
  function renderSocialSection() {
    var mosaic = document.getElementById("socialMosaic");
    var igUrl = (cfg.social && cfg.social.instagram) || cfg.instagram;
    if (mosaic && igUrl && !mosaic.children.length) {
      ["02", "05", "14", "30", "04", "62"].forEach(function (n) {
        var a = document.createElement("a");
        a.className = "sm-item";
        a.href = igUrl; a.target = "_blank"; a.rel = "noopener";
        a.setAttribute("aria-label", "Instagram");
        a.innerHTML = '<picture><source type="image/avif" srcset="images/gallery/thumb/gallery-' + n + '.avif"><img src="images/gallery/thumb/gallery-' + n + '.webp" alt="" width="525" height="700" loading="lazy" decoding="async"></picture>' + SOCIAL_ICONS.instagram;
        mosaic.appendChild(a);
      });
    }
    var grid = document.getElementById("socialGrid");
    if (!grid || !cfg.socialProfiles) return;
    grid.innerHTML = "";
    cfg.socialProfiles.forEach(function (p) {
      if (!p || !p.url) return;
      var a = document.createElement("a");
      a.className = "social-card social-" + (p.network || "");
      a.href = p.url;
      a.target = "_blank";
      a.rel = "noopener";
      // Accessible name comes from the visible handle + network text (WCAG 2.5.3)
      a.innerHTML =
        '<span class="social-card-ico">' + (SOCIAL_ICONS[p.network] || "") + "</span>" +
        '<span class="social-card-body"><strong>' + (p.handle || "") + "</strong><small>" + (p.sub || p.network || "") + "</small></span>" +
        '<span class="social-card-arrow" aria-hidden="true">→</span>';
      grid.appendChild(a);
    });
  }

  /* ===================== NAVEGACIÓN ===================== */
  var menuBtn = document.getElementById("menuBtn");
  var mainNav = document.getElementById("mainNav");
  var reviewsData = null;

  function closeMenu() {
    mainNav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  }
  menuBtn.addEventListener("click", function () {
    var open = mainNav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  mainNav.addEventListener("click", function (e) { if (e.target.closest && e.target.closest("a")) closeMenu(); });

  var navStyle = document.createElement("style");
  navStyle.textContent =
    "@media (max-width:899px){.main-nav{position:fixed;inset:68px 0 auto 0;flex-direction:column;gap:0;" +
    "background:rgba(8,19,36,.98);backdrop-filter:blur(14px);border-bottom:1px solid rgba(111,155,255,.28);" +
    "padding:8px 20px 20px;max-height:0;overflow:hidden;opacity:0;visibility:hidden;transition:max-height .35s ease,opacity .25s ease,visibility .25s;display:flex;}" +
    ".main-nav.open{max-height:520px;opacity:1;visibility:visible}" +
    ".main-nav > a{padding:15px 4px;border-bottom:1px solid rgba(255,255,255,.06);text-align:center}" +
    ".nav-social{justify-content:center;padding:14px 0}" +
    ".main-nav .nav-cta{margin-top:14px;border-bottom:0}}";
  document.head.appendChild(navStyle);

  /* Progreso de scroll + enlace activo del menú */
  var progressEl = document.getElementById("scrollProgress");
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      if (progressEl) progressEl.style.transform = "scaleX(" + (h > 0 ? Math.min(1, window.pageYOffset / h) : 0) + ")";
      ticking = false;
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  function setupNavSpy() {
    if (!("IntersectionObserver" in window)) return;
    var links = {};
    document.querySelectorAll("[data-nav]").forEach(function (a) { links[a.getAttribute("data-nav")] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        Object.keys(links).forEach(function (k) {
          var on = k === en.target.id;
          links[k].classList.toggle("is-active", on);
          if (on) links[k].setAttribute("aria-current", "true"); else links[k].removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(links).forEach(function (k) { var s = document.getElementById(k); if (s) io.observe(s); });
  }

  /* Aparición al hacer scroll */
  var revealIO = null;
  function observeReveals() {
    var els = document.querySelectorAll(".reveal:not(.in)");
    if (!("IntersectionObserver" in window)) { els.forEach(function (el) { el.classList.add("in"); }); return; }
    if (!revealIO) {
      revealIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add("in"); revealIO.unobserve(en.target); }
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    }
    els.forEach(function (el) { revealIO.observe(el); });
  }

  /* Contadores animados del hero */
  function setupCounters() {
    var els = document.querySelectorAll("[data-count]");
    if (!els.length) return;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    function fmt(el, v) {
      var dec = +el.getAttribute("data-decimals") || 0;
      el.textContent = (el.getAttribute("data-prefix") || "") + v.toFixed(dec) + (el.getAttribute("data-suffix") || "");
    }
    function run(el) {
      var target = parseFloat(el.getAttribute("data-count")), start = null, dur = 1300;
      function step(ts) {
        if (!start) start = ts;
        var p = Math.min(1, (ts - start) / dur), e = 1 - Math.pow(1 - p, 3);
        fmt(el, target * e);
        if (p < 1) requestAnimationFrame(step); else fmt(el, target);
      }
      requestAnimationFrame(step);
      setTimeout(function () { fmt(el, target); }, dur + 250);   // por si el navegador pausa la animación
    }
    if (reduce || !("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { run(en.target); io.unobserve(en.target); } });
    }, { threshold: 0.6 });
    els.forEach(function (el) { fmt(el, 0); io.observe(el); });
  }

  /* Spotlight en tarjetas de servicio */
  var svcMain = document.getElementById("svcMain");
  if (svcMain) {
    svcMain.addEventListener("pointermove", function (e) {
      var card = e.target.closest ? e.target.closest(".svc-card") : null;
      if (!card) return;
      var r = card.getBoundingClientRect();
      card.style.setProperty("--mx", (e.clientX - r.left) + "px");
      card.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
  }

  /* ===================== MODO CLARO / OSCURO ===================== */
  var THEME_KEY = "chacabana-theme";
  var themeBtn = document.getElementById("themeToggle");
  function currentTheme() { return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark"; }
  function applyTheme(theme, persist) {
    document.documentElement.setAttribute("data-theme", theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = theme === "light" ? "#f3f6fc" : "#081324";
    if (persist) { try { localStorage.setItem(THEME_KEY, theme); } catch (e) {} }
    updateThemeBtn();
  }
  function updateThemeBtn() {
    if (!themeBtn) return;
    var light = currentTheme() === "light";
    themeBtn.setAttribute("aria-pressed", String(light));
    themeBtn.setAttribute("aria-label", t(light ? "theme.toDark" : "theme.toLight"));
    themeBtn.title = themeBtn.getAttribute("aria-label");
  }
  // Por defecto claro; solo oscuro si el visitante lo eligió antes
  (function initTheme() {
    var saved = null;
    try { saved = localStorage.getItem(THEME_KEY); } catch (e) {}
    applyTheme(saved === "dark" ? "dark" : "light", false);
  })();
  if (themeBtn) themeBtn.addEventListener("click", function () {
    applyTheme(currentTheme() === "light" ? "dark" : "light", true);
  });

  /* ===================== MICROINTERACCIONES ===================== */
  // Onda al tocar botones y chips
  document.addEventListener("pointerdown", function (e) {
    var el = e.target.closest ? e.target.closest(".btn,.addon-chip,.pick-card,.time-chip,.day-chip,.gx-chip,.loc-tab") : null;
    if (!el || el.disabled) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var r = el.getBoundingClientRect(), size = Math.max(r.width, r.height) * 2;
    var d = document.createElement("span");
    d.className = "ripple";
    d.style.width = d.style.height = size + "px";
    d.style.left = (e.clientX - r.left - size / 2) + "px";
    d.style.top = (e.clientY - r.top - size / 2) + "px";
    el.appendChild(d);
    setTimeout(function () { d.remove(); }, 650);
  });
  // Paralaje suave del collage del hero
  (function heroParallax() {
    var hero = document.getElementById("inicio");
    var col = hero && hero.querySelector(".hero-collage");
    if (!col || !window.matchMedia("(hover:hover) and (pointer:fine)").matches) return;
    hero.addEventListener("pointermove", function (e) {
      var r = hero.getBoundingClientRect();
      col.style.setProperty("--px", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
      col.style.setProperty("--py", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    });
    hero.addEventListener("pointerleave", function () { col.style.setProperty("--px", 0); col.style.setProperty("--py", 0); });
  })();
  // Sombra del header al hacer scroll
  var headerEl = document.querySelector(".site-header");
  window.addEventListener("scroll", function () { if (headerEl) headerEl.classList.toggle("is-stuck", window.pageYOffset > 24); }, { passive: true });

  /* ===================== TOAST ===================== */
  var toastEl = document.getElementById("toast"), toastTimer = null;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.hidden = true; }, 2200);
  }

  /* Bloqueo de scroll compartido (modal + lightbox) */
  var lockCount = 0;
  function lockScroll() { lockCount++; document.body.style.overflow = "hidden"; }
  function unlockScroll() { lockCount = Math.max(0, lockCount - 1); if (!lockCount) document.body.style.overflow = ""; }

  /* ===================== IDIOMA ===================== */
  var langButtons = document.querySelectorAll("[data-lang-btn]");

  function applyLang(lang, persist) {
    currentLang = lang;
    document.documentElement.lang = lang;
    document.documentElement.setAttribute("data-lang", lang);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-ph")));
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
    });
    langButtons.forEach(function (b) {
      var active = b.getAttribute("data-lang-btn") === lang;
      b.classList.toggle("active", active);
      b.setAttribute("aria-pressed", String(active));
    });

    document.title = lang === "en"
      ? "Chacabana Barber Shop | Barbershop in San Antonio, TX"
      : "Chacabana Barber Shop | Barbería en San Antonio, TX";

    updateThemeBtn();
    renderServices();
    renderReviews();
    renderStatuses();
    renderGalleryFilters();
    if (galleryAll.length) renderGalleryView(true);
    if (typeof modal !== "undefined" && modal && !modal.hidden) renderWizard();
    if (lightbox && !lightbox.hidden) updateLightbox();
    if (persist) {
      try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
    }
  }

  langButtons.forEach(function (btn) {
    btn.addEventListener("click", function () { applyLang(btn.getAttribute("data-lang-btn"), true); });
  });

  /* ===================== SUCURSALES (pestañas) ===================== */
  var branchTabs = Array.prototype.slice.call(document.querySelectorAll("[data-branch-tab]"));
  function loadMap(id) {
    var f = document.querySelector('[data-map="' + id + '"]');
    if (f && !f.getAttribute("src") && f.getAttribute("data-src")) f.setAttribute("src", f.getAttribute("data-src"));
  }
  function selectBranchTab(id, focus) {
    branchTabs.forEach(function (tab) {
      var on = tab.getAttribute("data-branch-tab") === id;
      tab.setAttribute("aria-selected", String(on));
      tab.tabIndex = on ? 0 : -1;
      var panel = document.getElementById("panel-" + tab.getAttribute("data-branch-tab"));
      if (panel) panel.hidden = !on;
      if (on && focus) tab.focus();
    });
    loadMap(id);
  }
  branchTabs.forEach(function (tab, i) {
    tab.addEventListener("click", function () { selectBranchTab(tab.getAttribute("data-branch-tab"), false); });
    tab.addEventListener("keydown", function (e) {
      var j = null;
      if (e.key === "ArrowRight") j = (i + 1) % branchTabs.length;
      else if (e.key === "ArrowLeft") j = (i - 1 + branchTabs.length) % branchTabs.length;
      else if (e.key === "Home") j = 0;
      else if (e.key === "End") j = branchTabs.length - 1;
      if (j === null) return;
      e.preventDefault();
      selectBranchTab(branchTabs[j].getAttribute("data-branch-tab"), true);
    });
  });
  (function lazyMaps() {
    var sec = document.getElementById("sucursales");
    if (!sec) return;
    var first = branchTabs[0] && branchTabs[0].getAttribute("data-branch-tab");
    if (!("IntersectionObserver" in window)) { if (first) loadMap(first); return; }
    var io = new IntersectionObserver(function (en) {
      if (en[0].isIntersecting) { if (first) loadMap(first); io.disconnect(); }
    }, { rootMargin: "400px 0px" });
    io.observe(sec);
  })();

  /* ===================== RESEÑAS (carrusel) ===================== */
  (function reviewsCarousel() {
    var track = document.getElementById("reviewsGrid");
    var prev = document.getElementById("rvPrev"), next = document.getElementById("rvNext");
    if (!track) return;
    function by(dir) { track.scrollBy({ left: dir * Math.max(280, track.clientWidth * 0.8), behavior: "smooth" }); }
    if (prev) prev.addEventListener("click", function () { by(-1); });
    if (next) next.addEventListener("click", function () { by(1); });
    track.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); by(1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); by(-1); }
    });
  })();

  /* ===================== RESERVA EN 3 PASOS ===================== */
  var modal = document.getElementById("bookingModal");
  var modalClose = document.getElementById("modalClose");
  var form = document.getElementById("bookingForm");
  var formHint = document.getElementById("formHint");
  var nameInput = document.getElementById("f-name");
  var notesInput = document.getElementById("f-notes");
  var btnBack = document.getElementById("wizBack");
  var btnNext = document.getElementById("wizNext");
  var btnSubmit = document.getElementById("wizSubmit");
  var lastFocused = null;
  var bk = { branch: "", service: "", date: "", time: "", step: 1 };
  var lastTotal = null;
  var WD = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];

  function todayInTZ() {
    var parts = new Intl.DateTimeFormat("en-US", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date());
    var o = {}; parts.forEach(function (p) { o[p.type] = p.value; });
    return o.year + "-" + o.month + "-" + o.day;
  }
  function addDays(str, n) {
    var d = new Date(str + "T12:00:00Z");
    d.setUTCDate(d.getUTCDate() + n);
    return d.toISOString().slice(0, 10);
  }
  function dateObj(str) { return new Date(str + "T12:00:00Z"); }
  function fmtDay(str, opts) {
    opts.timeZone = "UTC";
    return new Intl.DateTimeFormat(currentLang === "es" ? "es-US" : "en-US", opts).format(dateObj(str));
  }
  function slotsFor(branchName, dateStr) {
    var b = (cfg.branches || []).filter(function (x) { return x.name === branchName; })[0];
    if (!b || !dateStr) return [];
    var r = b.hours && b.hours[WD[dateObj(dateStr).getUTCDay()]];
    if (!r) return [];
    var open = toMin(r[0]), close = toMin(r[1]);
    var isToday = dateStr === todayInTZ();
    var now = nowInTZ().minutes;
    var out = [];
    for (var m = open; m <= close - 30; m += 30) {
      if (isToday && m <= now + 15) continue;
      out.push(("0" + Math.floor(m / 60)).slice(-2) + ":" + ("0" + (m % 60)).slice(-2));
    }
    return out;
  }
  function firstDayWithSlots() {
    var today = todayInTZ();
    for (var i = 0; i < 14; i++) {
      var d = addDays(today, i);
      if (slotsFor(bk.branch, d).length) return d;
    }
    return today;
  }

  function showError(key) {
    formHint.textContent = t(key);
    formHint.classList.add("is-error");
  }
  function clearError() { formHint.textContent = ""; formHint.classList.remove("is-error"); }

  function renderPickBranches() {
    var box = document.getElementById("pickBranches");
    box.innerHTML = "";
    (cfg.branches || []).forEach(function (b) {
      var s = statusFor(b);
      var el = document.createElement("button");
      el.type = "button";
      el.className = "pick-card";
      el.setAttribute("role", "radio");
      el.setAttribute("aria-checked", String(bk.branch === b.name));
      el.innerHTML = "<strong></strong><small></small>" +
        '<span class="pick-status ' + (s.open ? "is-open" : "") + '"><span class="dot"></span>' +
        (s.open ? t("status.open") : t("status.closed")) + (s.detail ? " · " + s.detail : "") + "</span>";
      el.querySelector("strong").textContent = b.name;
      el.querySelector("small").textContent = b.address;
      el.addEventListener("click", function () {
        bk.branch = b.name;
        haptic();
        bk.date = ""; bk.time = "";
        clearError();
        renderPickBranches();
        setTimeout(function () { if (bk.step === 1) goStep(2); }, 180);
      });
      box.appendChild(el);
    });
  }

  function renderPickServices() {
    var box = document.getElementById("pickServices");
    box.innerHTML = "";
    mainServices().forEach(function (s) {
      var el = document.createElement("button");
      el.type = "button";
      el.className = "pick-card";
      el.setAttribute("role", "radio");
      el.setAttribute("aria-checked", String(bk.service === s.id));
      el.innerHTML = "<strong></strong><span class='pick-price'></span><small></small>";
      el.querySelector("strong").textContent = s.name[currentLang];
      el.querySelector(".pick-price").textContent = money(s.price);
      el.querySelector("small").textContent = s.desc[currentLang];
      el.addEventListener("click", function () {
        bk.service = s.id;
        haptic();
        clearError();
        renderPickServices();
        updateSummary();
      });
      box.appendChild(el);
    });
  }

  function renderDays() {
    var box = document.getElementById("dayChips");
    box.innerHTML = "";
    var today = todayInTZ();
    for (var i = 0; i < 14; i++) {
      (function (i) {
        var d = addDays(today, i);
        var el = document.createElement("button");
        el.type = "button";
        el.className = "day-chip";
        el.setAttribute("role", "radio");
        el.setAttribute("aria-checked", String(bk.date === d));
        var label = i === 0 ? t("wiz.today") : i === 1 ? t("wiz.tomorrow") : fmtDay(d, { weekday: "short" });
        el.setAttribute("aria-label", fmtDay(d, { weekday: "long", month: "long", day: "numeric" }));
        el.innerHTML = "<small></small><b></b>";
        el.querySelector("small").textContent = label;
        el.querySelector("b").textContent = String(+d.slice(8));
        el.addEventListener("click", function () {
          bk.date = d;
          if (slotsFor(bk.branch, d).indexOf(bk.time) === -1) bk.time = "";
          clearError();
          renderDays(); renderTimes(); updateSummary();
        });
        box.appendChild(el);
      })(i);
    }
    var sel = box.querySelector('[aria-checked="true"]');
    if (sel) box.scrollLeft = Math.max(0, sel.offsetLeft - 20);
  }

  function renderTimes() {
    var box = document.getElementById("timeChips");
    box.innerHTML = "";
    var slots = slotsFor(bk.branch, bk.date);
    if (!slots.length) {
      var p = document.createElement("p");
      p.className = "time-empty";
      p.textContent = t("wiz.noslots");
      box.appendChild(p);
      return;
    }
    slots.forEach(function (hhmm) {
      var el = document.createElement("button");
      el.type = "button";
      el.className = "time-chip";
      el.setAttribute("role", "radio");
      el.setAttribute("aria-checked", String(bk.time === hhmm));
      el.textContent = fmt12(hhmm);
      el.addEventListener("click", function () {
        bk.time = hhmm;
        clearError();
        renderTimes(); updateSummary();
      });
      box.appendChild(el);
    });
  }

  function selectedServicesText() {
    var main = serviceById(bk.service);
    var names = [];
    if (main) names.push(main.name[currentLang]);
    selAddons.forEach(function (id) { var s = serviceById(id); if (s) names.push(s.name[currentLang]); });
    return names.join(" + ");
  }
  function totalPrice() {
    var total = 0, main = serviceById(bk.service);
    if (main) total += main.price;
    selAddons.forEach(function (id) { var s = serviceById(id); if (s) total += s.price; });
    return total;
  }

  function updateSummary() {
    var box = document.getElementById("wizSummary");
    if (!box || !modal || modal.hidden) return;
    box.innerHTML = "";
    function add(k, v, cls) {
      var d = document.createElement("div");
      if (cls) d.className = cls;
      d.innerHTML = "<span></span><b></b>";
      d.firstChild.textContent = t(k);
      d.lastChild.textContent = v;
      box.appendChild(d);
    }
    if (bk.branch) add("wiz.sum.branch", bk.branch);
    var sv = selectedServicesText();
    if (sv) add("wiz.sum.service", sv);
    if (bk.date) add("wiz.sum.when", fmtDay(bk.date, { weekday: "short", month: "short", day: "numeric" }) + (bk.time ? " · " + fmt12(bk.time) : ""));
    if (totalPrice()) {
      add("wiz.sum.total", money(totalPrice()), "total");
      var tb = box.querySelector(".total b");
      if (tb && lastTotal !== null && lastTotal !== totalPrice()) { tb.classList.add("bump"); }
      lastTotal = totalPrice();
    }
  }

  function renderWizard() {
    document.querySelectorAll("[data-step-ind]").forEach(function (li) {
      var n = +li.getAttribute("data-step-ind");
      li.classList.toggle("is-active", n === bk.step);
      li.classList.toggle("is-done", n < bk.step);
      if (n === bk.step) li.setAttribute("aria-current", "step"); else li.removeAttribute("aria-current");
    });
    document.querySelectorAll(".wiz-pane").forEach(function (p) {
      p.hidden = +p.getAttribute("data-step") !== bk.step;
    });
    btnBack.hidden = bk.step === 1;
    btnNext.hidden = bk.step === 3;
    btnSubmit.hidden = bk.step !== 3;
    renderPickBranches();
    renderPickServices();
    renderAddonChips();
    if (bk.step === 3) {
      if (!bk.date) bk.date = firstDayWithSlots();
      renderDays(); renderTimes();
    }
    updateSummary();
  }

  function focusStep() {
    var sel = bk.step === 3 ? "#f-name" : bk.step === 2 ? "#pickServices .pick-card" : "#pickBranches .pick-card";
    var target = modal.querySelector(sel);
    if (bk.step === 1 || bk.step === 2) {
      target = modal.querySelector(sel.replace(".pick-card", '.pick-card[aria-checked="true"]')) || target;
    }
    if (target) setTimeout(function () { target.focus(); }, 40);
  }

  function goStep(n) {
    bk.step = n;
    clearError();
    renderWizard();
    focusStep();
    var m = modal.querySelector(".modal");
    if (m) m.scrollTop = 0;
  }

  function openBooking(opts) {
    opts = opts || {};
    lastFocused = document.activeElement;
    var b = opts.branch && (cfg.branches || []).filter(function (x) { return x.name === opts.branch; })[0];
    bk.branch = b ? b.name : "";
    var s = opts.service && serviceById(opts.service);
    bk.service = "";
    if (s) {
      if (s.addon) { if (selAddons.indexOf(s.id) === -1) selAddons.push(s.id); }
      else bk.service = s.id;
    }
    bk.date = ""; bk.time = ""; lastTotal = null;
    notesInput.value = opts.note || "";
    clearError();
    bk.step = !bk.branch ? 1 : (!bk.service ? 2 : 3);
    modal.hidden = false;
    lockScroll();
    updateSvcBar();
    renderWizard();
    focusStep();
  }
  function closeModal() {
    if (modal.hidden) return;
    modal.hidden = true;
    unlockScroll();
    updateSvcBar();
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }

  // Delegación: botones estáticos y generados (servicios, galería…)
  document.addEventListener("click", function (e) {
    var chip = e.target.closest ? e.target.closest("[data-addon]") : null;
    if (chip) { toggleAddon(chip.getAttribute("data-addon")); return; }
    var el = e.target.closest ? e.target.closest("[data-booking-trigger]") : null;
    if (!el) return;
    e.preventDefault();
    closeMenu();
    openBooking({ branch: el.getAttribute("data-branch"), service: el.getAttribute("data-service") });
  });
  modalClose.addEventListener("click", closeModal);
  modal.addEventListener("click", function (e) { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !modal.hidden) { closeModal(); return; }
    if (e.key === "Tab" && !modal.hidden) {                 // trampa de foco
      var list = Array.prototype.filter.call(
        modal.querySelectorAll('button, input, textarea, select, a[href]'),
        function (el) { return !el.disabled && el.offsetParent !== null; });
      if (!list.length) return;
      var first = list[0], last = list[list.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  btnBack.addEventListener("click", function () { if (bk.step > 1) goStep(bk.step - 1); });
  btnNext.addEventListener("click", function () {
    if (bk.step === 1) { if (!bk.branch) return showError("wiz.err.branch"); goStep(2); }
    else if (bk.step === 2) { if (!bk.service) return showError("wiz.err.service"); goStep(3); }
  });
  nameInput.addEventListener("input", function () { nameInput.closest(".field").classList.remove("invalid"); clearError(); });

  /* ===================== ENVÍO A WHATSAPP ===================== */
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (bk.step !== 3) { btnNext.click(); return; }
    var name = nameInput.value.trim();
    if (!name) {
      nameInput.closest(".field").classList.add("invalid");
      showError("wiz.err.name"); nameInput.focus(); return;
    }
    if (!bk.date) return showError("wiz.err.day");
    if (!bk.time) return showError("wiz.err.time");

    /* Mensaje bilingüe: siempre en español e inglés */
    function bilingual(s) { return s.name.es === s.name.en ? s.name.es : s.name.es + " / " + s.name.en; }
    var parts = [];
    var main = serviceById(bk.service);
    if (main) parts.push(bilingual(main));
    selAddons.forEach(function (id) { var s = serviceById(id); if (s) parts.push(bilingual(s)); });
    var notes = notesInput.value.trim();

    var lines = [
      "¡Hola Chacabana Barber Shop! 👋 Deseo agendar una cita:",
      "Hi Chacabana Barber Shop! 👋 I'd like to book an appointment:",
      "",
      "📍 *Sucursal / Location:* " + bk.branch,
      "👤 *Nombre / Name:* " + name,
      "✂️ *Servicio / Service:* " + parts.join(" + "),
      "📅 *Fecha / Date:* " + bk.date,
      "🕐 *Hora / Time:* " + fmt12(bk.time)
    ];
    if (totalPrice()) lines.push("💵 *Total estimado / Est. total:* " + money(totalPrice()));
    if (notes) lines.push("📝 *Notas / Notes:* " + notes);
    lines.push("", "¡Gracias! 🙌 / Thanks! 🙌");

    window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(lines.join("\n")), "_blank", "noopener");
    selAddons = [];
    renderAddonChips();
    closeModal();
  });

  var svcClear = document.getElementById("svcBarClear");
  if (svcClear) svcClear.addEventListener("click", function () { selAddons = []; renderAddonChips(); });

  /* ===================== GALERÍA MODERNA ===================== */
  var galleryAll = [];       // todo el manifiesto (orden mezclado con videos)
  var galleryView = [];      // filtrado actual
  var galFilter = "all";
  var galShown = 0;
  var lbIndex = 0, lightbox = null, lbItems = [], lbLastFocus = null, tsx = 0, tsy = 0;
  var GAL_CATS = ["fades", "beard", "kids", "designs", "curls"];

  function galPageSize() {
    if (window.matchMedia("(min-width:1000px)").matches) return 13;
    if (window.matchMedia("(min-width:760px)").matches) return 11;
    return 9;
  }
  function itemCat(it) {
    if (it.type === "video") return "videos";
    if (galFilter !== "all" && it.tags && it.tags.indexOf(galFilter) !== -1) return galFilter;
    return (it.tags && it.tags[0]) || "fades";
  }
  function altFor(it) {
    var label = it.type === "video" ? t("gallery.f.videos") : t("gallery.f." + itemCat(it));
    return label + " — Chacabana Barber Shop, San Antonio TX";
  }
  /* Orden "Todo": primero las fotos más fuertes; las de baja calidad van al final */
  var GAL_LEAD = ["05", "03", "62", "14", "43", "04", "30", "08", "55", "06", "20", "36"];
  var GAL_LAST = ["13", "26"];
  function rankOf(it) {
    var n = (it.id || "").replace("gallery-", "");
    var l = GAL_LEAD.indexOf(n);
    if (l !== -1) return l - 1000;
    if (GAL_LAST.indexOf(n) !== -1) return 1000;
    return 0;
  }
  function mixVideos(items) {
    var imgs = items.filter(function (i) { return i.type !== "video"; })
      .map(function (it, i) { return { it: it, i: i }; })
      .sort(function (a, b) { return (rankOf(a.it) - rankOf(b.it)) || (a.i - b.i); })
      .map(function (x) { return x.it; });
    var vids = items.filter(function (i) { return i.type === "video"; });
    [3, 8, 14].forEach(function (pos, n) { if (vids[n]) imgs.splice(Math.min(pos, imgs.length), 0, vids[n]); });
    return imgs;
  }

  function renderGalleryFilters() {
    var box = document.getElementById("galFilters");
    if (!box) return;
    if (!galleryAll.length) return;
    box.setAttribute("aria-label", t("gallery.filters"));
    box.innerHTML = "";
    var cats = ["all"].concat(GAL_CATS.filter(function (c) {
      return galleryAll.some(function (i) { return i.tags && i.tags.indexOf(c) !== -1; });
    }));
    if (galleryAll.some(function (i) { return i.type === "video"; })) cats.push("videos");
    cats.forEach(function (c) {
      var n = galleryAll.filter(function (i) { return matchesFilter(i, c); }).length;
      var b = document.createElement("button");
      b.type = "button";
      b.className = "gx-chip";
      b.setAttribute("aria-pressed", String(galFilter === c));
      b.innerHTML = "<span></span><small></small>";
      b.firstChild.textContent = t("gallery.f." + c);
      b.lastChild.textContent = n;
      b.addEventListener("click", function () { galFilter = c; renderGalleryFilters(); renderGalleryView(false); });
      box.appendChild(b);
    });
  }
  function matchesFilter(it, f) {
    if (f === "all") return true;
    if (f === "videos") return it.type === "video";
    return it.type !== "video" && it.tags && it.tags.indexOf(f) !== -1;
  }

  function makeFigure(it, idx, pos) {
    var fig = document.createElement("figure");
    var feature = pos % 9 === 0;
    fig.className = "gx-item" + (feature ? " is-feature" : "");
    fig.style.setProperty("--d", ((pos % 13) * 40) + "ms");
    fig.tabIndex = 0;
    fig.setAttribute("role", "button");
    fig.setAttribute("aria-label", altFor(it) + " " + (idx + 1) + " / " + galleryView.length);
    var mp = makePicture(feature && it.full ? it.full : it.thumb);
    var img = mp.img;
    img.alt = "";
    img.loading = pos < 4 ? "eager" : "lazy";
    img.decoding = "async";
    if (it.width && it.height) { img.width = it.width; img.height = it.height; }
    var tries = 0;
    img.addEventListener("error", function () {
      if (tries++ === 0) {
        if (mp.source) mp.source.remove();          // si falla el AVIF, usa el WebP
        var s = img.getAttribute("src") || ""; img.src = s + (s.indexOf("?") < 0 ? "?" : "&") + "r=" + Date.now();
      } else fig.remove();
    });
    fig.appendChild(mp.pic);
    if (img.complete) markLoaded(img);
    var cap = document.createElement("span");
    cap.className = "gx-cap";
    cap.textContent = it.type === "video" ? t("gallery.f.videos") : t("gallery.f." + itemCat(it));
    fig.appendChild(cap);
    if (it.type === "video") {
      var pl = document.createElement("span");
      pl.className = "gx-play";
      pl.setAttribute("aria-hidden", "true");
      pl.innerHTML = '<svg class="ico" style="margin-left:3px"><use href="#i-play"/></svg>';
      fig.appendChild(pl);
      // vista previa silenciosa al pasar el mouse (solo con puntero fino)
      if (window.matchMedia("(hover:hover) and (pointer:fine)").matches && it.sources && it.sources.length) {
        var vid = null;
        fig.addEventListener("pointerenter", function () {
          if (vid) return;
          vid = document.createElement("video");
          vid.muted = true; vid.loop = true; vid.playsInline = true; vid.preload = "none";
          vid.src = it.sources[0].src;
          fig.insertBefore(vid, cap);
          fig.classList.add("is-playing");
          var p = vid.play(); if (p && p.catch) p.catch(function () {});
        });
        fig.addEventListener("pointerleave", function () {
          if (!vid) return;
          vid.pause(); vid.remove(); vid = null;
          fig.classList.remove("is-playing");
        });
      }
    } else {
      var z = document.createElement("span");
      z.className = "gx-zoom";
      z.setAttribute("aria-hidden", "true");
      z.innerHTML = '<svg class="ico"><use href="#i-plus"/></svg>';
      fig.appendChild(z);
    }
    fig.addEventListener("click", function () { openLightbox(idx); });
    fig.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLightbox(idx); }
    });
    return fig;
  }

  function appendGalleryItems(n) {
    var grid = document.getElementById("galleryGrid");
    var end = Math.min(galShown + n, galleryView.length);
    for (var i = galShown; i < end; i++) grid.appendChild(makeFigure(galleryView[i], i, i));
    galShown = end;
    updateGalleryUI();
  }

  function updateGalleryUI() {
    var more = document.getElementById("galMore");
    var count = document.getElementById("galleryCount");
    if (more) more.hidden = galShown >= galleryView.length;
    if (count) {
      count.textContent = t("gallery.showing").replace("{from}", 1).replace("{to}", galShown).replace("{total}", galleryView.length);
    }
  }

  function renderGalleryView(keepCount) {
    var grid = document.getElementById("galleryGrid");
    if (!grid || !galleryAll.length) return;
    var keep = keepCount ? Math.max(galShown, galPageSize()) : galPageSize();
    galleryView = galFilter === "all" ? galleryAll.slice() : galleryAll.filter(function (i) { return matchesFilter(i, galFilter); });
    grid.innerHTML = "";
    galShown = 0;
    appendGalleryItems(keep);
  }

  function loadGallery() {
    if (!window.fetch) return;
    fetch("gallery.json", { cache: "no-cache" })
      .then(function (r) { return r.ok ? r.json() : Promise.reject(); })
      .then(function (items) {
        if (!Array.isArray(items) || !items.length) return;
        galleryAll = mixVideos(items);
        renderGalleryFilters();
        renderGalleryView(false);
      })
      .catch(function () { /* se mantiene el fallback estático */ });
  }
  var galMoreBtn = document.getElementById("galMore");
  if (galMoreBtn) galMoreBtn.addEventListener("click", function () {
    var from = galShown;
    appendGalleryItems(galPageSize());
    var fig = document.getElementById("galleryGrid").children[from];
    if (fig && fig.focus) fig.focus({ preventScroll: true });
  });

  /* ---------- Lightbox v2 ---------- */
  function ico(id) { return '<svg class="ico" aria-hidden="true"><use href="#' + id + '"/></svg>'; }

  function buildLightbox() {
    var lb = document.createElement("div");
    lb.className = "lightbox";
    lb.id = "lightbox";
    lb.hidden = true;
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-modal", "true");
    lb.innerHTML =
      '<div class="lb-top"><span class="lb-counter"></span><button type="button" class="lb-icon lb-close">' + ico("i-close") + "</button></div>" +
      '<div class="lb-stage">' +
        '<button type="button" class="lb-icon lb-nav lb-prev">' + ico("i-left") + "</button>" +
        '<div class="lb-media"></div>' +
        '<button type="button" class="lb-icon lb-nav lb-next">' + ico("i-right") + "</button>" +
      "</div>" +
      '<div class="lb-bottom">' +
        '<p class="lb-caption"></p>' +
        '<div class="lb-actions">' +
          '<button type="button" class="btn btn-primary lb-want">' + ico("i-scissors") + "<span></span></button>" +
          '<button type="button" class="btn btn-ghost lb-share">' + ico("i-share") + "<span></span></button>" +
        "</div>" +
        '<div class="lb-thumbs"></div>' +
      "</div>";
    document.body.appendChild(lb);

    lb.querySelector(".lb-close").addEventListener("click", closeLightbox);
    lb.querySelector(".lb-next").addEventListener("click", function (e) { e.stopPropagation(); lbStep(1); });
    lb.querySelector(".lb-prev").addEventListener("click", function (e) { e.stopPropagation(); lbStep(-1); });
    lb.querySelector(".lb-want").addEventListener("click", function () {
      var it = lbItems[lbIndex];
      closeLightbox();
      openBooking({ note: t("lb.ref") + ": " + mediaUrl(it) });
    });
    lb.querySelector(".lb-share").addEventListener("click", function () {
      var it = lbItems[lbIndex], url = mediaUrl(it);
      if (navigator.share) {
        navigator.share({ title: cfg.businessName || "Chacabana Barber Shop", url: url }).catch(function () {});
      } else if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(function () { toast(t("lb.copied")); }, function () {});
      }
    });
    lb.addEventListener("click", function (e) {
      if (e.target === lb || e.target.classList.contains("lb-stage") || e.target.classList.contains("lb-media")) closeLightbox();
    });
    lb.addEventListener("touchstart", function (e) { tsx = e.touches[0].clientX; tsy = e.touches[0].clientY; }, { passive: true });
    lb.addEventListener("touchend", function (e) {
      var dx = e.changedTouches[0].clientX - tsx, dy = e.changedTouches[0].clientY - tsy;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) lbStep(dx < 0 ? 1 : -1);
      else if (dy > 90 && Math.abs(dy) > Math.abs(dx) * 1.5) closeLightbox();
    }, { passive: true });
    return lb;
  }

  function mediaUrl(it) {
    var path = it.type === "video" ? (it.sources && it.sources[0] && it.sources[0].src) : it.full;
    try { return new URL(path || "", location.href).href; } catch (e) { return location.href; }
  }
  function preload(i) {
    var it = lbItems[(i + lbItems.length) % lbItems.length];
    if (it && it.type !== "video" && it.full) { var im = new Image(); im.src = (AVIF_OK && avifOf(it.full)) || it.full; }
  }
  function buildThumbs() {
    var box = lightbox.querySelector(".lb-thumbs");
    box.innerHTML = "";
    lbItems.forEach(function (it, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "lb-thumb";
      b.setAttribute("aria-label", (i + 1) + " / " + lbItems.length);
      var tp = makePicture(it.thumb);
      tp.img.alt = ""; tp.img.loading = "lazy"; tp.img.decoding = "async";
      b.appendChild(tp.pic);
      b.addEventListener("click", function () { lbIndex = i; updateLightbox(); });
      box.appendChild(b);
    });
  }
  function updateLightbox() {
    var it = lbItems[lbIndex];
    if (!it) return;
    var media = lightbox.querySelector(".lb-media");
    media.innerHTML = "";
    if (it.type === "video") {
      var v = document.createElement("video");
      v.className = "lb-video";
      v.controls = true; v.autoplay = true; v.muted = true; v.loop = true;
      v.setAttribute("playsinline", "");
      v.poster = it.poster || "";
      (it.sources || []).forEach(function (s) {
        var src = document.createElement("source"); src.src = s.src; src.type = s.type; v.appendChild(src);
      });
      media.appendChild(v);
      var pp = v.play(); if (pp && pp.catch) pp.catch(function () {});
    } else {
      var fp = makePicture(it.full);
      var im = fp.img;
      im.className = "lb-img"; im.alt = altFor(it);
      im.style.opacity = "0";
      im.onload = function () { im.style.opacity = "1"; };
      im.onerror = function () { if (fp.source) { fp.source.remove(); im.src = it.full; } im.style.opacity = "1"; };
      media.appendChild(fp.pic);
    }
    lightbox.setAttribute("aria-label", altFor(it));
    lightbox.querySelector(".lb-counter").textContent = (lbIndex + 1) + " / " + lbItems.length;
    lightbox.querySelector(".lb-caption").textContent = altFor(it);
    lightbox.querySelector(".lb-close").setAttribute("aria-label", t("lb.close"));
    lightbox.querySelector(".lb-prev").setAttribute("aria-label", t("lb.prev"));
    lightbox.querySelector(".lb-next").setAttribute("aria-label", t("lb.next"));
    lightbox.querySelector(".lb-want span").textContent = t("lb.want");
    lightbox.querySelector(".lb-share span").textContent = t("lb.share");
    lightbox.querySelector(".lb-want").hidden = false;
    var thumbs = lightbox.querySelectorAll(".lb-thumb");
    Array.prototype.forEach.call(thumbs, function (b, i) {
      var cur = i === lbIndex;
      b.classList.toggle("is-current", cur);
      if (cur) { var box = b.parentNode; box.scrollLeft = b.offsetLeft - box.clientWidth / 2 + b.clientWidth / 2; }
    });
    preload(lbIndex + 1); preload(lbIndex - 1);
  }
  function openLightbox(i) {
    if (!lightbox) lightbox = buildLightbox();
    lbLastFocus = document.activeElement;
    lbItems = galleryView.slice();
    lbIndex = ((i % lbItems.length) + lbItems.length) % lbItems.length;
    buildThumbs();
    updateLightbox();
    lightbox.hidden = false;
    lockScroll();
    var c = lightbox.querySelector(".lb-close");
    if (c) c.focus();
  }
  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    lightbox.querySelector(".lb-media").innerHTML = "";
    unlockScroll();
    if (lbLastFocus && lbLastFocus.focus) lbLastFocus.focus();
  }
  function lbStep(d) { lbIndex = (lbIndex + d + lbItems.length) % lbItems.length; updateLightbox(); }

  document.addEventListener("keydown", function (e) {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === "Escape") { closeLightbox(); return; }
    if (e.key === "ArrowRight") { lbStep(1); return; }
    if (e.key === "ArrowLeft") { lbStep(-1); return; }
    if (e.key === "Tab") {
      var items = lightbox.querySelectorAll("button, a[href], video");
      var list = Array.prototype.filter.call(items, function (el) { return el.offsetParent !== null || el.tagName === "VIDEO"; });
      if (!list.length) return;
      var first = list[0], last = list[list.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ===================== INIT ===================== */
  document.getElementById("year").textContent = new Date().getFullYear();
  applyConfig();

  var savedLang = null;
  try { savedLang = localStorage.getItem(LANG_KEY); } catch (e) {}
  var initialLang = (savedLang === "es" || savedLang === "en") ? savedLang : detectLang();
  applyLang(initialLang, false);
  scanLoaded();
  observeReveals();
  setupNavSpy();
  setupCounters();
  loadGallery();
  loadReviews();

  setInterval(renderStatuses, 60000);
})();
