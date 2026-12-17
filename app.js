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
      "nav.branches": "Sucursales", "nav.services": "Servicios", "nav.gallery": "Galería", "nav.book": "Agendar Cita",
      "hero.eyebrow": "★ BARBERÍA LATINA · SAN ANTONIO, TX",
      "hero.title": "El mejor corte y estilo fresco en San Antonio, TX",
      "hero.subtitle": "Precisión, sabor latino y comodidad. Tu fade, tu barba y tu estilo en manos expertas — llega como quieras, sal como leyenda.",
      "hero.cta.book": "Agendar Cita por WhatsApp", "hero.cta.locations": "Ver Ubicaciones",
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
      "book.lead": "Completa tus datos y envía tu solicitud por WhatsApp. Te responderemos para confirmar disponibilidad.",
      "book.point1": "✅ Solicitud rápida por WhatsApp", "book.point2": "✅ Elige tu sucursal y servicio", "book.point3": "✅ Sin llamadas ni apps complicadas",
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
      "form.title": "Solicita tu cita", "form.sub": "Completa los datos y te llevamos a WhatsApp con tu solicitud lista.",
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
      "nav.branches": "Locations", "nav.services": "Services", "nav.gallery": "Gallery", "nav.book": "Book Now",
      "hero.eyebrow": "★ LATINO BARBERSHOP · SAN ANTONIO, TX",
      "hero.title": "San Antonio's Premier Barber Experience",
      "hero.subtitle": "Precision, Latino flavor and comfort. Your fade, your beard and your style in expert hands — walk in however, walk out a legend.",
      "hero.cta.book": "Book Appointment on WhatsApp", "hero.cta.locations": "View Locations",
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
      "book.lead": "Fill in your details and send your request on WhatsApp. We'll reply to confirm availability.",
      "book.point1": "✅ Quick request on WhatsApp", "book.point2": "✅ Choose your location and service", "book.point3": "✅ No calls or complicated apps",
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
      "form.title": "Request your appointment", "form.sub": "Fill in your details and we'll take you to WhatsApp with your request ready.",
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

  /* Detecta el idioma del navegador del visitante.
     Recorre navigator.languages en orden de preferencia y devuelve
     "es" o "en" para el primero que esté soportado. Fallback: "en". */
  function detectLang() {
    var supported = ["es", "en"];
    var prefs = [];
    if (navigator.languages && navigator.languages.length) {
      prefs = Array.prototype.slice.call(navigator.languages);
    }
    if (navigator.language) prefs.push(navigator.language);
    if (navigator.userLanguage) prefs.push(navigator.userLanguage);
    for (var i = 0; i < prefs.length; i++) {
      var base = String(prefs[i] || "").toLowerCase().split("-")[0];
      if (supported.indexOf(base) !== -1) return base;
    }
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
      if (b) f.src = "https://www.google.com/maps?q=" + encodeURIComponent(b.mapQuery || b.address) + "&output=embed";
    });
    var ig = document.querySelector("[data-instagram]");
    if (ig && cfg.instagram) ig.href = cfg.instagram;
    var gr = document.querySelector("[data-google-reviews]");
    if (gr && cfg.googleReviewsUrl) gr.href = cfg.googleReviewsUrl;

    // Sucursales: dirección + imagen de portada (config.js)
    document.querySelectorAll("[data-branch-id]").forEach(function (card) {
      var b = branchById(card.getAttribute("data-branch-id"));
      var el = card.querySelector(".branch-address");
      if (b && el) el.innerHTML = '<span aria-hidden="true">📍</span> ' + b.address;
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

    // Sucursales en el <select> del formulario
    var branchSelect = document.getElementById("f-branch");
    if (branchSelect && cfg.branches) {
      branchSelect.innerHTML = "";
      cfg.branches.forEach(function (b) {
        var o = document.createElement("option");
        o.value = b.name; o.textContent = b.name;
        branchSelect.appendChild(o);
      });
    }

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
      if (heroImg && cfg.hero.image) heroImg.src = cfg.hero.image;
      if (heroVid && cfg.hero.poster) heroVid.poster = cfg.hero.poster;
    }
    if (!heroVid || !cfg.hero || !cfg.hero.video) return;
    var desktop = window.matchMedia("(min-width:768px)").matches;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var save = navigator.connection && navigator.connection.saveData;
    if (!desktop || reduce || save) return;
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
  function renderServices() {
    var grid = document.querySelector(".services-grid");
    if (!grid || !cfg.services) return;
    grid.innerHTML = "";
    cfg.services.forEach(function (s) {
      var card = document.createElement("article");
      card.className = "service-card" + (s.featured ? " service-card--featured" : "");
      var tag = s.featured ? '<span class="service-tag">' + t("svc.featured") + "</span>" : "";
      card.innerHTML =
        tag +
        '<div class="service-head"><h3></h3><span class="service-price"></span></div>' +
        '<p class="service-desc"></p>' +
        '<button type="button" class="btn btn-outline service-book" data-booking-trigger data-service="' + s.id + '">' + t("svc.book") + "</button>";
      card.querySelector("h3").textContent = s.name[currentLang];
      card.querySelector(".service-price").textContent = "$" + Number(s.price).toFixed(0);
      card.querySelector(".service-desc").textContent = s.desc[currentLang];
      grid.appendChild(card);
    });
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

  /* ===================== SERVICIOS EN FORM ===================== */
  function renderServiceOptions() {
    var sel = document.getElementById("f-service");
    if (!sel || !cfg.services) return;
    var prev = sel.value;
    sel.innerHTML = "";
    cfg.services.forEach(function (s) {
      var o = document.createElement("option");
      o.value = s.id;
      o.textContent = s.name[currentLang];
      sel.appendChild(o);
    });
    if (prev) sel.value = prev;
  }

  /* ===================== NAVEGACIÓN ===================== */
  var menuBtn = document.getElementById("menuBtn");
  var mainNav = document.getElementById("mainNav");

  function closeMenu() {
    mainNav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  }
  menuBtn.addEventListener("click", function () {
    var open = mainNav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });

  var navStyle = document.createElement("style");
  navStyle.textContent =
    "@media (max-width:899px){.main-nav{position:fixed;inset:68px 0 auto 0;flex-direction:column;gap:0;" +
    "background:rgba(8,19,36,.98);backdrop-filter:blur(14px);border-bottom:1px solid rgba(111,155,255,.28);" +
    "padding:8px 20px 20px;max-height:0;overflow:hidden;opacity:0;transition:max-height .35s ease,opacity .25s ease;display:flex;}" +
    ".main-nav.open{max-height:420px;opacity:1}" +
    ".main-nav > a{padding:15px 4px;border-bottom:1px solid rgba(255,255,255,.06);text-align:center}" +
    ".nav-social{justify-content:center;padding:14px 0}" +
    ".main-nav .nav-cta{margin-top:14px;border-bottom:0}}";
  document.head.appendChild(navStyle);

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
    langButtons.forEach(function (b) {
      var active = b.getAttribute("data-lang-btn") === lang;
      b.classList.toggle("active", active);
      b.setAttribute("aria-pressed", String(active));
    });

    // Meta / título
    if (lang === "en") {
      document.title = "Chacabana Barber Shop | Barbershop in San Antonio, TX";
    } else {
      document.title = "Chacabana Barber Shop | Barbería en San Antonio, TX";
    }

    renderServices();
    renderReviews();
    renderServiceOptions();
    renderStatuses();
    if (galleryItems.length) renderGalleryPage(false);
    // Solo se guarda la preferencia cuando el usuario elige idioma manualmente
    if (persist) {
      try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
    }
  }

  langButtons.forEach(function (btn) {
    btn.addEventListener("click", function () { applyLang(btn.getAttribute("data-lang-btn"), true); });
  });

  /* ===================== MODAL ===================== */
  var modal = document.getElementById("bookingModal");
  var modalClose = document.getElementById("modalClose");
  var form = document.getElementById("bookingForm");
  var branchSelect = document.getElementById("f-branch");
  var serviceSelect = document.getElementById("f-service");
  var dateInput = document.getElementById("f-date");
  var formHint = document.querySelector(".form-hint");
  var lastFocused = null;

  /* Minimum date = today in the business timezone (America/Chicago), not UTC */
  function todayInTZ() {
    var parts = new Intl.DateTimeFormat("en-US", {
      timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit"
    }).formatToParts(new Date());
    var o = {}; parts.forEach(function (p) { o[p.type] = p.value; });
    return o.year + "-" + o.month + "-" + o.day;
  }
  dateInput.min = todayInTZ();

  function openModal(branch, service) {
    lastFocused = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    if (branch) {
      var opt = Array.prototype.slice.call(branchSelect.options).filter(function (o) { return o.value === branch; })[0];
      if (!opt) {
        var nb = branchById(branch);
        if (nb) { var o = document.createElement("option"); o.value = nb.name; o.textContent = nb.name; branchSelect.appendChild(o); }
      }
      branchSelect.value = branch;
    }
    if (service) {
      var sopt = Array.prototype.slice.call(serviceSelect.options).filter(function (o) { return o.value === service; })[0];
      if (sopt) serviceSelect.value = service;
    }
    setTimeout(function () { document.getElementById("f-name").focus(); }, 60);
  }
  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocused) lastFocused.focus();
  }

  // Delegación: cubre botones estáticos y los generados dinámicamente (servicios)
  document.addEventListener("click", function (e) {
    var el = e.target.closest ? e.target.closest("[data-booking-trigger]") : null;
    if (!el) return;
    e.preventDefault();
    closeMenu();
    openModal(el.getAttribute("data-branch"), el.getAttribute("data-service"));
  });
  modalClose.addEventListener("click", closeModal);
  modal.addEventListener("click", function (e) { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !modal.hidden) closeModal(); });

  /* ===================== ENVÍO A WHATSAPP ===================== */
  var requiredFields = [
    document.getElementById("f-name"), branchSelect, serviceSelect, dateInput, document.getElementById("f-time")
  ];
  requiredFields.forEach(function (f) {
    f.addEventListener("input", function () {
      f.closest(".field").classList.remove("invalid");
      f.setAttribute("aria-invalid", "false");
    });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var fields = requiredFields;
    var valid = true;
    fields.forEach(function (f) {
      var wrap = f.closest(".field");
      var bad = !f.value.trim();
      wrap.classList.toggle("invalid", bad);
      f.setAttribute("aria-invalid", bad ? "true" : "false");
      if (bad) valid = false;
    });
    if (!valid) {
      formHint.textContent = t("form.required");
      formHint.style.color = "#ff4d5e";
      var firstBad = fields.filter(function (f) { return !f.value.trim(); })[0];
      if (firstBad) firstBad.focus();
      return;
    }

    var name = document.getElementById("f-name").value.trim();
    var branch = branchSelect.value;
    var service = serviceSelect.value;
    var date = dateInput.value;
    var time = document.getElementById("f-time").value;
    var notes = document.getElementById("f-notes").value.trim();

    /* Mensaje bilingüe: se envía en español e inglés sin importar el idioma activo */
    var serviceData = (cfg.services || []).filter(function (s) { return s.id === service; })[0];
    var serviceText = serviceData
      ? (serviceData.name.es === serviceData.name.en
          ? serviceData.name.es
          : serviceData.name.es + " / " + serviceData.name.en)
      : service;

    var lines = [
      "¡Hola Chacabana Barber Shop! 👋 Deseo agendar una cita:",
      "Hi Chacabana Barber Shop! 👋 I'd like to book an appointment:",
      "",
      "📍 *Sucursal / Location:* " + branch,
      "👤 *Nombre / Name:* " + name,
      "✂️ *Servicio / Service:* " + serviceText
    ];
    if (date) lines.push("📅 *Fecha / Date:* " + date);
    if (time) lines.push("🕐 *Hora / Time:* " + time);
    if (notes) lines.push("📝 *Notas / Notes:* " + notes);
    lines.push("", "¡Gracias! 🙌 / Thanks! 🙌");

    var url = "https://wa.me/" + WA + "?text=" + encodeURIComponent(lines.join("\n"));
    window.open(url, "_blank", "noopener");
    closeModal();
  });

  /* ===================== GALERÍA INTERACTIVA + LIGHTBOX ===================== */
  var galleryItems = [];
  var galleryPage = 0;
  var reviewsData = null;
  var lbIndex = 0;
  var lightbox = null;
  var tsx = 0, tsy = 0;

  function buildLightbox() {
    var lb = document.createElement("div");
    lb.className = "lightbox";
    lb.id = "lightbox";
    lb.hidden = true;
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-modal", "true");
    lb.innerHTML =
      '<button type="button" class="lb-close" aria-label="' + t("lb.close") + '">✕</button>' +
      '<div class="lb-stage">' +
        '<button type="button" class="lb-nav lb-prev" aria-label="' + t("lb.prev") + '">‹</button>' +
        '<div class="lb-media"></div>' +
        '<button type="button" class="lb-nav lb-next" aria-label="' + t("lb.next") + '">›</button>' +
      '</div>' +
      '<span class="lb-counter"></span>';
    document.body.appendChild(lb);

    lb.querySelector(".lb-close").addEventListener("click", closeLightbox);
    lb.querySelector(".lb-next").addEventListener("click", function (e) { e.stopPropagation(); lbNext(); });
    lb.querySelector(".lb-prev").addEventListener("click", function (e) { e.stopPropagation(); lbPrev(); });
    lb.addEventListener("click", function (e) { if (e.target === lb) closeLightbox(); });
    lb.addEventListener("touchstart", function (e) {
      tsx = e.touches[0].clientX; tsy = e.touches[0].clientY;
    }, { passive: true });
    lb.addEventListener("touchend", function (e) {
      var dx = e.changedTouches[0].clientX - tsx;
      var dy = e.changedTouches[0].clientY - tsy;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) { dx < 0 ? lbNext() : lbPrev(); }
    }, { passive: true });
    return lb;
  }

  function preload(i) {
    var it = galleryItems[(i + galleryItems.length) % galleryItems.length];
    if (it && it.type !== "video" && it.full) { var im = new Image(); im.src = it.full; }
  }
  function updateLightbox() {
    var it = galleryItems[lbIndex];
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
      var im = document.createElement("img");
      im.className = "lb-img"; im.alt = it.alt || "";
      im.style.opacity = "0";
      im.onload = function () { im.style.opacity = "1"; };
      im.src = it.full;
      media.appendChild(im);
    }
    lightbox.querySelector(".lb-counter").textContent = (lbIndex + 1) + " / " + galleryItems.length;
    preload(lbIndex + 1); preload(lbIndex - 1);
  }
  var lbLastFocus = null;
  function openLightbox(i) {
    if (!lightbox) lightbox = buildLightbox();
    lbLastFocus = document.activeElement;
    lbIndex = ((i % galleryItems.length) + galleryItems.length) % galleryItems.length;
    updateLightbox();
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    var c = lightbox.querySelector(".lb-close");
    if (c) c.focus();
  }
  function closeLightbox() {
    if (lightbox) lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lbLastFocus && lbLastFocus.focus) lbLastFocus.focus();
  }
  function lbNext() { lbIndex = (lbIndex + 1) % galleryItems.length; updateLightbox(); }
  function lbPrev() { lbIndex = (lbIndex - 1 + galleryItems.length) % galleryItems.length; updateLightbox(); }

  document.addEventListener("keydown", function (e) {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === "Escape") { closeLightbox(); return; }
    if (e.key === "ArrowRight") { lbNext(); return; }
    if (e.key === "ArrowLeft") { lbPrev(); return; }
    if (e.key === "Tab") {                       // trampa de foco (WCAG)
      var items = lightbox.querySelectorAll('button, a[href], video, [tabindex]:not([tabindex="-1"])');
      var list = Array.prototype.filter.call(items, function (el) { return el.offsetParent !== null || el.tagName === "VIDEO"; });
      if (!list.length) return;
      var first = list[0], last = list[list.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  function makeFigure(it, idx) {
    var fig = document.createElement("figure");
    fig.className = "g-item";
    fig.setAttribute("tabindex", "0");
    fig.setAttribute("role", "button");
    fig.setAttribute("aria-label", (it.alt || "Foto") + " " + (idx + 1) + " / " + galleryItems.length);
    var img = document.createElement("img");
    img.src = it.thumb;
    img.alt = it.alt || "";
    img.loading = "lazy";
    img.decoding = "async";
    if (it.width && it.height) { img.width = it.width; img.height = it.height; }
    var tries = 0;
    img.addEventListener("error", function () {
      if (tries++ === 0) {                 // reintenta una vez (evita abortos falsos)
        var s = img.getAttribute("src") || "";
        img.src = s + (s.indexOf("?") < 0 ? "?" : "&") + "r=" + Date.now();
      } else {
        fig.remove();                      // 404 real -> oculta
      }
    });
    fig.appendChild(img);
    if (it.type === "video") {
      fig.classList.add("g-item--video");
      var pl = document.createElement("span");
      pl.className = "g-play"; pl.setAttribute("aria-hidden", "true"); pl.textContent = "▶";
      fig.appendChild(pl);
    }
    fig.addEventListener("click", function () { openLightbox(idx); });
    fig.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLightbox(idx); }
    });
    return fig;
  }

  function galleryPageSize() {
    if (window.matchMedia("(min-width:900px)").matches) return 12;
    if (window.matchMedia("(min-width:640px)").matches) return 9;
    return 6;
  }
  function galleryTotalPages() {
    return Math.max(1, Math.ceil(galleryItems.length / galleryPageSize()));
  }

  function renderGalleryPage(scroll) {
    var grid = document.getElementById("galleryGrid");
    if (!grid) return;
    var size = galleryPageSize();
    var total = galleryTotalPages();
    if (galleryPage > total - 1) galleryPage = total - 1;
    if (galleryPage < 0) galleryPage = 0;
    var start = galleryPage * size;
    var end = Math.min(start + size, galleryItems.length);
    grid.innerHTML = "";
    for (var i = start; i < end; i++) {
      var fig = makeFigure(galleryItems[i], i);
      fig.style.animationDelay = ((i - start) * 45) + "ms";
      grid.appendChild(fig);
    }
    renderPager(total);
    updateGalleryUI(start, end);
    if (scroll) scrollToGallery();
  }

  function pageItems(total, current) {   // current 1-based
    var out = [], i;
    if (total <= 7) { for (i = 1; i <= total; i++) out.push(i); return out; }
    out.push(1);
    var from = Math.max(2, current - 1), to = Math.min(total - 1, current + 1);
    if (from > 2) out.push("…");
    for (i = from; i <= to; i++) out.push(i);
    if (to < total - 1) out.push("…");
    out.push(total);
    return out;
  }

  function pagerButton(label, target, disabled, ariaLabel, current) {
    var b = document.createElement("button");
    b.type = "button";
    b.textContent = label;
    if (ariaLabel) b.setAttribute("aria-label", ariaLabel);
    if (current) b.setAttribute("aria-current", "page");
    if (disabled) b.disabled = true;
    if (!disabled && !current) b.addEventListener("click", function () { galleryPage = target; renderGalleryPage(true); });
    return b;
  }

  function renderPager(total) {
    var pager = document.getElementById("galleryPager");
    if (!pager) return;
    pager.innerHTML = "";
    if (total <= 1) { pager.hidden = true; return; }
    pager.hidden = false;
    pager.setAttribute("aria-label", t("gallery.pager"));
    pager.appendChild(pagerButton("‹", galleryPage - 1, galleryPage === 0, t("gallery.prev")));
    pageItems(total, galleryPage + 1).forEach(function (p) {
      if (p === "…") {
        var s = document.createElement("span");
        s.className = "pager-ellipsis"; s.textContent = "…"; s.setAttribute("aria-hidden", "true");
        pager.appendChild(s);
      } else {
        pager.appendChild(pagerButton(String(p), p - 1, false, t("gallery.page").replace("{n}", p), p - 1 === galleryPage));
      }
    });
    pager.appendChild(pagerButton("›", galleryPage + 1, galleryPage === total - 1, t("gallery.next")));
  }

  function updateGalleryUI(start, end) {
    var count = document.getElementById("galleryCount");
    if (count) {
      count.textContent = t("gallery.showing")
        .replace("{from}", start + 1)
        .replace("{to}", end)
        .replace("{total}", galleryItems.length);
    }
  }

  function scrollToGallery() {
    var section = document.getElementById("galeria");
    if (!section) return;
    var y = section.getBoundingClientRect().top + window.pageYOffset - 76;
    window.scrollTo({ top: y, behavior: "smooth" });
  }

  function renderGallery(items) {
    var grid = document.getElementById("galleryGrid");
    if (!grid || !items || !items.length) return;
    galleryItems = items;
    galleryPage = 0;
    renderGalleryPage(false);
  }

  function loadGallery() {
    if (!window.fetch) return;
    fetch("gallery.json", { cache: "no-cache" })
      .then(function (r) { return r.ok ? r.json() : Promise.reject(); })
      .then(function (items) { if (Array.isArray(items) && items.length) renderGallery(items); })
      .catch(function () { /* se mantiene el fallback estático */ });
  }

  /* ===================== INIT ===================== */
  document.getElementById("year").textContent = new Date().getFullYear();
  applyConfig();

  var savedLang = null;
  try { savedLang = localStorage.getItem(LANG_KEY); } catch (e) {}
  // Preferencia manual del usuario → si no hay, se usa el idioma del navegador
  var initialLang = (savedLang === "es" || savedLang === "en") ? savedLang : detectLang();
  applyLang(initialLang, false);
  loadGallery();
  loadReviews();

  setInterval(renderStatuses, 60000);
})();
