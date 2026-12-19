/* ==========================================================================
   Clínica Veterinaria Toscal Longuera · Main JS
   - Mobile navigation drawer
   - Bilingual ES / DE switcher (persisted in localStorage)
   - Today's schedule highlight
   - Appointment request form validation + mailto summary
   ========================================================================== */

(function () {
  "use strict";

  const TRANSLATIONS = {
    es: {
      // Topbar & Nav
      "topbar.address": "C. el Monturrio, 21, Bajo 2 · Longuera, Los Realejos",
      "topbar.hours": "L–V 09:30–19:30 · Sáb 09:30–13:00 (Cita previa)",
      "nav.home": "Inicio",
      "nav.services": "Servicios",
      "nav.about": "La Clínica",
      "nav.contact": "Contacto",
      "nav.cta": "Pedir cita",
      "brand.sub": "VETERINARIO · TIERKLINIK · LOS REALEJOS",

      // Home Hero
      "home.badge": "4,4 ★ · 159 reseñas en Google · +15 años en Longuera",
      "home.h1": "Tu mascota es un miembro más de la familia <em>y lo sabemos.</em>",
      "home.sub": "Atención veterinaria cercana y de confianza en Toscal-Longuera (Los Realejos). Más de 15 años cuidando a perros y gatos en español y alemán, siempre con cita previa.",
      "home.cta.call": "Llamar · 922 36 32 15",
      "home.cta.services": "Ver servicios",
      "home.fact.appt": "Atención con cita previa",
      "home.fact.access": "Accesible en silla de ruedas",
      "home.fact.visa": "Pago con Visa",
      "home.caption.facade": "Nuestra clínica en C. el Monturrio, 21 · Longuera",
      "home.caption.bilingual": "Veterinario · Tierklinik",
      "home.caption.puppy": "Un pequeño paciente descansando en la clínica.",
      "home.rating.title": "Google Maps",
      "home.rating.sub": "159 reseñas verificadas",

      // Info Strip
      "strip.hours.label": "Horario (cita previa)",
      "strip.hours.value": "L–V 09:30–19:30 · Sáb 09:30–13:00",
      "strip.hours.note": "Domingo cerrado · Se requiere cita",
      "strip.addr.label": "Ubicación",
      "strip.addr.value": "C. el Monturrio, 21, Bajo 2",
      "strip.addr.note": "38418 Longuera, Los Realejos · 9CXC+2J",
      "strip.contact.label": "Teléfono y correo",
      "strip.contact.note": "cvlonguera@gmail.com · Atención ES / DE",

      // Home Services Preview
      "home.services.eyebrow": "Cuidado verificado",
      "home.services.title": "Criamos, alojamos y cuidamos",
      "home.services.lead": "Todo lo que podáis necesitar para el bienestar diario de tu mascota, con tiempo y atención personalizada en cada visita.",
      "home.services.all": "Ver todos los servicios",

      // 4 Verified Services
      "srv.consulta.tag": "Cita previa",
      "srv.consulta.title": "Consulta veterinaria",
      "srv.consulta.desc": "Valoración veterinaria cercana y sin prisas con cita previa, pensada para escuchar tus dudas, revisar a tu compañero y acompañarte con claridad y tranquilidad.",
      "srv.cirugia.tag": "Experiencia",
      "srv.cirugia.title": "Cirugía y operaciones",
      "srv.cirugia.desc": "Intervenciones quirúrgicas veterinarias con el rigor y el cariño que avalan las familias que llevan más de 15 años confiándonos a sus animales.",
      "srv.residencia.tag": "Alojamiento",
      "srv.residencia.title": "Residencia canina",
      "srv.residencia.desc": "Servicio de residencia canina para que tu perro esté atendido, seguro y acompañado en manos de un equipo veterinario cuando necesites ausentarte.",
      "srv.cria.tag": "Bienestar",
      "srv.cria.title": "Cría y cuidado de mascotas",
      "srv.cria.desc": "«Criamos, alojamos y cuidamos.» Acompañamiento cercano y cuidado dedicado en cada etapa de la vida de tu mascota.",

      // Home About Teaser
      "home.about.eyebrow": "Más de 15 años en Toscal-Longuera",
      "home.about.title": "Un veterinario de toda la vida para las familias del norte de Tenerife",
      "home.about.p1": "En Clínica Veterinaria Toscal Longuera creemos que la buena medicina veterinaria combina rigor profesional con una cercanía real. Las familias destacan el trato cálido de Isaías y del equipo, y la tranquilidad que transmiten incluso en momentos delicados.",
      "home.about.quote": "«Tu mascota es un miembro más de la familia y lo sabemos.»",
      "home.about.cite": "Clínica Veterinaria Toscal Longuera · Veterinario / Tierklinik",
      "home.about.pillar1.t": "Trato bilingüe ES / DE",
      "home.about.pillar1.d": "Atendemos a familias locales y germanoparlantes en Los Realejos.",
      "home.about.pillar2.t": "Totalmente accesible",
      "home.about.pillar2.d": "Entrada, aparcamiento y aseos adaptados para silla de ruedas.",
      "home.about.cta": "Conocer la clínica",

      // Reviews
      "reviews.eyebrow": "Reseñas verificadas en Google",
      "reviews.title": "Lo que dicen las familias que confían en nosotros",
      "reviews.lead": "4,4 estrellas de media basadas en 159 opiniones reales en Google Maps.",
      "reviews.ownerReply": "Respuesta de la clínica",
      "reviews.googleNote": "Reseñas reales publicadas por clientes en Google Maps.",

      // CTA Band
      "cta.title": "¿Necesitas pedir cita para tu compañero?",
      "cta.sub": "Llámanos al 922 36 32 15 o escríbenos a cvlonguera@gmail.com. Te atenderemos con cita previa de lunes a sábado.",
      "cta.call": "Llamar · 922 36 32 15",
      "cta.contact": "Horarios y contacto",

      // Services Page
      "services.crumb": "Servicios",
      "services.h1": "Servicios veterinarios y cuidado de mascotas",
      "services.lead": "«Criamos, alojamos y cuidamos. Todo lo que podáis necesitar.» Trabajamos con cita previa para dedicar a cada animal el tiempo y la calma que merece.",
      "services.notice.title": "Disponibilidad y tarifas personalizadas",
      "services.notice.text": "No publicamos una lista cerrada de precios online porque cada mascota y cada consulta tiene necesidades concretas. Llámanos al 922 36 32 15 o escríbenos a cvlonguera@gmail.com y te informaremos con total transparencia.",
      "services.practical.eyebrow": "Antes de tu visita",
      "services.practical.title": "Información práctica de la clínica",
      "services.practical.appt.t": "Se requiere cita previa",
      "services.practical.appt.d": "Atendemos de lunes a viernes de 09:30 a 19:30 y sábados de 09:30 a 13:00. Llámanos antes de acudir para reservar tu hora.",
      "services.practical.visa.t": "Pago con tarjeta Visa",
      "services.practical.visa.d": "Facilitamos el pago en clínica con tarjeta Visa para mayor comodidad en tu visita.",
      "services.practical.access.t": "Accesibilidad en silla de ruedas",
      "services.practical.access.d": "Disponemos de entrada accesible, aparcamiento adaptado y aseos accesibles para silla de ruedas.",
      "services.practical.lang.t": "Español y Alemán (Tierklinik)",
      "services.practical.lang.d": "Damos la bienvenida tanto a familias hispanohablantes como germanoparlantes de la zona.",

      // About Page
      "about.crumb": "La Clínica",
      "about.h1": "Más de 15 años cuidando a las mascotas de Longuera",
      "about.lead": "Una clínica veterinaria de barrio con vocación de servicio, trato cercano y raíces profundas en Toscal-Longuera, Los Realejos.",
      "about.story.eyebrow": "Nuestra filosofía",
      "about.story.title": "Cercanía, tranquilidad y confianza en cada visita",
      "about.story.p1": "Durante más de 15 años, generaciones de familias de Toscal-Longuera y Los Realejos han traído a sus animales a nuestra consulta en la calle el Monturrio. Sabemos que detrás de cada visita hay preocupación, cariño y un vínculo único.",
      "about.story.p2": "Por eso nos esforzamos en ofrecer un trato humano, claro y atento, tanto en revisiones cotidianas como en cirugías o momentos difíciles — cuidando siempre de cada paciente como si fuera parte de nuestra propia familia.",
      "about.team.eyebrow": "Atención personalizada",
      "about.team.title": "Isaías y el cuidado cercano que valoran las familias",
      "about.team.p": "En las reseñas de Google Maps, numerosas familias mencionan expresamente a Isaías por su profesionalidad, su sensibilidad con los animales y la tranquilidad que transmite en consulta. Además, nuestra fachada «Veterinario · Tierklinik» refleja años de acogida tanto a vecinos locales como a la comunidad germanoparlante del norte de Tenerife.",
      "about.gallery.eyebrow": "Nuestras imágenes reales",
      "about.gallery.title": "La clínica y nuestros pacientes",
      "about.gallery.cap1": "Fachada en esquina en C. el Monturrio, 21, Bajo 2 (Longuera, Los Realejos), con rótulos Veterinario / Tierklinik y acceso a pie de calle.",
      "about.gallery.cap2": "Un pequeño paciente esperando tranquilo en la clínica.",

      // Contact Page
      "contact.crumb": "Contacto y Horarios",
      "contact.h1": "Contacto, horarios y cómo llegar",
      "contact.lead": "Estamos en Longuera, Los Realejos. Recuerda que atendemos con cita previa: llámanos o envíanos tu solicitud para confirmar tu visita.",
      "contact.direct.title": "Datos de contacto",
      "contact.phone.label": "Teléfono (citas e información)",
      "contact.email.label": "Correo electrónico",
      "contact.addr.label": "Dirección",
      "contact.fb.label": "Facebook oficial",
      "contact.hours.title": "Horario de apertura",
      "contact.hours.note": "Atención con cita previa. Llama al 922 36 32 15 para reservar tu hora antes de acudir.",
      "contact.form.title": "Solicitar cita o información",
      "contact.form.lead": "Déjanos tus datos y el motivo de tu consulta. Te prepararemos el resumen listo para enviarlo por correo o confirmar directamente por teléfono.",
      "contact.form.name": "Tu nombre *",
      "contact.form.contact": "Teléfono o correo electrónico *",
      "contact.form.pet": "Nombre y tipo de mascota (ej. perro, gato)",
      "contact.form.service": "Servicio de interés",
      "contact.form.service.opt1": "Consulta veterinaria (con cita previa)",
      "contact.form.service.opt2": "Cirugía / operaciones",
      "contact.form.service.opt3": "Residencia canina",
      "contact.form.service.opt4": "Cría y cuidado de mascotas",
      "contact.form.service.opt5": "Información general",
      "contact.form.slot": "Franja horaria preferida",
      "contact.form.slot.opt1": "Mañana (L–V 09:30–13:30)",
      "contact.form.slot.opt2": "Tarde (L–V 13:30–19:30)",
      "contact.form.slot.opt3": "Sábado mañana (09:30–13:00)",
      "contact.form.msg": "Cuéntanos brevemente qué necesita tu mascota *",
      "contact.form.submit": "Preparar solicitud de cita",
      "contact.map.eyebrow": "Cómo encontrarnos",
      "contact.map.title": "En el corazón de Longuera, Los Realejos",
      "contact.map.btn": "Abrir en Google Maps",
      "contact.map.cap": "Así nos reconocerás en C. el Monturrio, 21 (esquina, Bajo 2).",

      // Days
      "day.1": "Lunes",
      "day.2": "Martes",
      "day.3": "Miércoles",
      "day.4": "Jueves",
      "day.5": "Viernes",
      "day.6": "Sábado",
      "day.0": "Domingo",
      "day.closed": "Cerrado",
      "day.today": "Hoy",

      // Footer
      "footer.desc": "Más de 15 años cuidando a las mascotas de Toscal-Longuera y Los Realejos con profesionalidad, cariño y cita previa.",
      "footer.nav": "Navegación",
      "footer.hours": "Horario",
      "footer.contact": "Contacto",
      "footer.lv": "Lunes a Viernes: 09:30 – 19:30",
      "footer.sat": "Sábado: 09:30 – 13:00",
      "footer.sun": "Domingo: Cerrado",
      "footer.appt": "Atención con cita previa",
      "footer.copy": "© Clínica Veterinaria Toscal Longuera · Los Realejos, Tenerife",
      "footer.access": "Entrada, aparcamiento y aseos accesibles · Pago con Visa"
    },

    de: {
      // Topbar & Nav
      "topbar.address": "C. el Monturrio, 21, Bajo 2 · Longuera, Los Realejos",
      "topbar.hours": "Mo–Fr 09:30–19:30 · Sa 09:30–13:00 (Nach Termin)",
      "nav.home": "Startseite",
      "nav.services": "Leistungen",
      "nav.about": "Die Klinik",
      "nav.contact": "Kontakt",
      "nav.cta": "Termin vereinbaren",
      "brand.sub": "TIERKLINIK · VETERINARIO · LOS REALEJOS",

      // Home Hero
      "home.badge": "4,4 ★ · 159 Google-Bewertungen · +15 Jahre in Longuera",
      "home.h1": "Ihr Haustier ist ein vollwertiges Familienmitglied <em>— und das wissen wir.</em>",
      "home.sub": "Persönliche, vertrauensvolle tierärztliche Betreuung in Toscal-Longuera (Los Realejos). Seit über 15 Jahren für Hunde und Katzen da — auf Spanisch und Deutsch, nach Terminvereinbarung.",
      "home.cta.call": "Anrufen · 922 36 32 15",
      "home.cta.services": "Leistungen ansehen",
      "home.fact.appt": "Termine nach Vereinbarung",
      "home.fact.access": "Rollstuhlgerecht",
      "home.fact.visa": "Zahlung mit Visa",
      "home.caption.facade": "Unsere Tierklinik in der C. el Monturrio, 21 · Longuera",
      "home.caption.bilingual": "Tierklinik · Veterinario",
      "home.caption.puppy": "Ein kleiner Patient entspannt in unserer Klinik.",
      "home.rating.title": "Google Maps",
      "home.rating.sub": "159 verifizierte Bewertungen",

      // Info Strip
      "strip.hours.label": "Öffnungszeiten (nach Termin)",
      "strip.hours.value": "Mo–Fr 09:30–19:30 · Sa 09:30–13:00",
      "strip.hours.note": "Sonntag geschlossen · Termin erforderlich",
      "strip.addr.label": "Standort",
      "strip.addr.value": "C. el Monturrio, 21, Bajo 2",
      "strip.addr.note": "38418 Longuera, Los Realejos · 9CXC+2J",
      "strip.contact.label": "Telefon & E-Mail",
      "strip.contact.note": "cvlonguera@gmail.com · Spanisch & Deutsch",

      // Home Services Preview
      "home.services.eyebrow": "Verifizierte Leistungen",
      "home.services.title": "Wir züchten, beherbergen und pflegen",
      "home.services.lead": "Alles, was Ihr Tier im Alltag braucht — mit Ruhe, Sorgfalt und individueller Betreuung bei jedem Besuch.",
      "home.services.all": "Alle Leistungen ansehen",

      // 4 Verified Services
      "srv.consulta.tag": "Nach Termin",
      "srv.consulta.title": "Tierärztliche Sprechstunde",
      "srv.consulta.desc": "Ruhige, persönliche tierärztliche Untersuchung nach Terminvereinbarung — mit Zeit für alle Fragen und eine klare, vertrauensvolle Beratung.",
      "srv.cirugia.tag": "Erfahrung",
      "srv.cirugia.title": "Chirurgie & Operationen",
      "srv.cirugia.desc": "Tierärztliche Operationen mit fachlicher Sorgfalt und Einfühlungsvermögen, denen Familien aus der Region seit über 15 Jahren vertrauen.",
      "srv.residencia.tag": "Unterbringung",
      "srv.residencia.title": "Hundepension",
      "srv.residencia.desc": "Verlässliche Hundepension, damit Ihr Vierbeiner während Ihrer Abwesenheit sicher, geborgen und in tierärztlicher Obhut betreut wird.",
      "srv.cria.tag": "Fürsorge",
      "srv.cria.title": "Zucht & Haustierpflege",
      "srv.cria.desc": "„Wir züchten, beherbergen und pflegen.“ Herzliche Begleitung und aufmerksame Pflege in jeder Lebensphase Ihres Begleiters.",

      // Home About Teaser
      "home.about.eyebrow": "Über 15 Jahre in Toscal-Longuera",
      "home.about.title": "Eine vertraute Tierklinik für Familien im Norden Teneriffas",
      "home.about.p1": "In der Clínica Veterinaria Toscal Longuera verbinden wir fundierte tierärztliche Arbeit mit echter Herzlichkeit. Tierhalter schätzen besonders die ruhige, einfühlsame Art von Isaías und dem gesamten Team.",
      "home.about.quote": "„Ihr Haustier ist ein vollwertiges Familienmitglied — und das wissen wir.“",
      "home.about.cite": "Clínica Veterinaria Toscal Longuera · Tierklinik / Veterinario",
      "home.about.pillar1.t": "Zweisprachig ES / DE",
      "home.about.pillar1.d": "Wir betreuen spanisch- und deutschsprachige Familien in Los Realejos.",
      "home.about.pillar2.t": "Barrierefrei zugänglich",
      "home.about.pillar2.d": "Rollstuhlgerechter Eingang, Parkplatz und barrierefreies WC.",
      "home.about.cta": "Die Klinik kennenlernen",

      // Reviews
      "reviews.eyebrow": "Verifizierte Google-Bewertungen",
      "reviews.title": "Was Familien über unsere Klinik sagen",
      "reviews.lead": "4,4 Sterne im Durchschnitt aus 159 echten Bewertungen auf Google Maps.",
      "reviews.ownerReply": "Antwort der Klinik",
      "reviews.googleNote": "Originalbewertungen von Kunden auf Google Maps.",

      // CTA Band
      "cta.title": "Möchten Sie einen Termin für Ihr Tier vereinbaren?",
      "cta.sub": "Rufen Sie uns an unter 922 36 32 15 oder schreiben Sie an cvlonguera@gmail.com. Wir sind Montag bis Samstag nach Termin für Sie da.",
      "cta.call": "Anrufen · 922 36 32 15",
      "cta.contact": "Öffnungszeiten & Kontakt",

      // Services Page
      "services.crumb": "Leistungen",
      "services.h1": "Tierärztliche Leistungen & Haustierbetreuung",
      "services.lead": "„Wir züchten, beherbergen und pflegen.“ Wir arbeiten nach Terminvereinbarung, damit jedes Tier die nötige Ruhe und Aufmerksamkeit erhält.",
      "services.notice.title": "Verfügbarkeit & individuelle Preisauskunft",
      "services.notice.text": "Wir veröffentlichen keine pauschale Preisliste online, da jedes Tier unterschiedliche Bedürfnisse hat. Rufen Sie uns unter 922 36 32 15 an oder schreiben Sie an cvlonguera@gmail.com für eine transparente Auskunft.",
      "services.practical.eyebrow": "Vor Ihrem Besuch",
      "services.practical.title": "Praktische Informationen zur Klinik",
      "services.practical.appt.t": "Terminvereinbarung erforderlich",
      "services.practical.appt.d": "Montag bis Freitag 09:30–19:30 Uhr und Samstag 09:30–13:00 Uhr. Bitte rufen Sie vorab an, um Ihren Termin zu vereinbaren.",
      "services.practical.visa.t": "Zahlung mit Visa",
      "services.practical.visa.d": "In der Klinik können Sie bequem mit Ihrer Visa-Karte bezahlen.",
      "services.practical.access.t": "Rollstuhlgerechte Ausstattung",
      "services.practical.access.d": "Barrierefreier Eingang, rollstuhlgerechter Parkplatz und barrierefreie Toiletten stehen zur Verfügung.",
      "services.practical.lang.t": "Spanisch & Deutsch (Tierklinik)",
      "services.practical.lang.d": "Herzlicher Empfang für spanisch- und deutschsprachige Tierhalter in Los Realejos.",

      // About Page
      "about.crumb": "Die Klinik",
      "about.h1": "Seit über 15 Jahren für die Tiere in Longuera da",
      "about.lead": "Eine persönliche, bodenständige Tierklinik mit tiefer Verwurzelung in Toscal-Longuera, Los Realejos.",
      "about.story.eyebrow": "Unsere Philosophie",
      "about.story.title": "Nähe, Ruhe und Vertrauen bei jedem Besuch",
      "about.story.p1": "Seit mehr als 15 Jahren begleiten wir Familien aus Toscal-Longuera und Los Realejos in unserer Praxis in der Calle el Monturrio. Wir wissen, wie viel Vertrauen ein Tierarztbesuch bedeutet.",
      "about.story.p2": "Deshalb legen wir größten Wert auf eine ruhige, klare und liebevolle Betreuung — ob bei einer regulären Sprechstunde, einer Operation oder in schwierigen Momenten.",
      "about.team.eyebrow": "Persönliche Betreuung",
      "about.team.title": "Isaías und der herzliche Umgang, den Familien schätzen",
      "about.team.p": "In den Google-Bewertungen heben viele Familien besonders Tierarzt Isaías für seine Fachkompetenz, sein Einfühlungsvermögen und die Ruhe hervor, die er ausstrahlt. Unsere Fassade „Veterinario · Tierklinik“ steht seit Jahren für den zweisprachigen Empfang im Norden Teneriffas.",
      "about.gallery.eyebrow": "Echte Einblicke",
      "about.gallery.title": "Unsere Klinik und unsere Patienten",
      "about.gallery.cap1": "Eckfassade in der C. el Monturrio, 21, Bajo 2 (Longuera, Los Realejos) mit Schriftzug Veterinario / Tierklinik und ebenerdigem Zugang.",
      "about.gallery.cap2": "Ein kleiner Patient wartet entspannt in der Klinik.",

      // Contact Page
      "contact.crumb": "Kontakt & Öffnungszeiten",
      "contact.h1": "Kontakt, Öffnungszeiten & Anfahrt",
      "contact.lead": "Sie finden uns in Longuera, Los Realejos. Bitte beachten Sie, dass wir nach Terminvereinbarung arbeiten.",
      "contact.direct.title": "Kontaktdaten",
      "contact.phone.label": "Telefon (Termine & Auskunft)",
      "contact.email.label": "E-Mail",
      "contact.addr.label": "Adresse",
      "contact.fb.label": "Offizielle Facebook-Seite",
      "contact.hours.title": "Öffnungszeiten",
      "contact.hours.note": "Behandlung nach Terminvereinbarung. Bitte rufen Sie vor Ihrem Besuch unter 922 36 32 15 an.",
      "contact.form.title": "Termin oder Auskunft anfragen",
      "contact.form.lead": "Hinterlassen Sie Ihre Angaben und Ihr Anliegen. Wir erstellen eine fertige Zusammenfassung für Ihre E-Mail oder Ihren Anruf.",
      "contact.form.name": "Ihr Name *",
      "contact.form.contact": "Telefon oder E-Mail *",
      "contact.form.pet": "Name & Tierart (z. B. Hund, Katze)",
      "contact.form.service": "Gewünschte Leistung",
      "contact.form.service.opt1": "Tierärztliche Sprechstunde (nach Termin)",
      "contact.form.service.opt2": "Chirurgie / Operationen",
      "contact.form.service.opt3": "Hundepension",
      "contact.form.service.opt4": "Zucht & Haustierpflege",
      "contact.form.service.opt5": "Allgemeine Anfrage",
      "contact.form.slot": "Bevorzugte Tageszeit",
      "contact.form.slot.opt1": "Vormittags (Mo–Fr 09:30–13:30)",
      "contact.form.slot.opt2": "Nachmittags (Mo–Fr 13:30–19:30)",
      "contact.form.slot.opt3": "Samstagvormittag (09:30–13:00)",
      "contact.form.msg": "Beschreiben Sie kurz Ihr Anliegen *",
      "contact.form.submit": "Terminanfrage vorbereiten",
      "contact.map.eyebrow": "So finden Sie uns",
      "contact.map.title": "Im Herzen von Longuera, Los Realejos",
      "contact.map.btn": "In Google Maps öffnen",
      "contact.map.cap": "So erkennen Sie uns von der Straße: C. el Monturrio, 21, Bajo 2.",

      // Days
      "day.1": "Montag",
      "day.2": "Dienstag",
      "day.3": "Mittwoch",
      "day.4": "Donnerstag",
      "day.5": "Freitag",
      "day.6": "Samstag",
      "day.0": "Sonntag",
      "day.closed": "Geschlossen",
      "day.today": "Heute",

      // Footer
      "footer.desc": "Seit über 15 Jahren für Haustiere in Toscal-Longuera und Los Realejos da — kompetent, herzlich und nach Terminvereinbarung.",
      "footer.nav": "Navigation",
      "footer.hours": "Öffnungszeiten",
      "footer.contact": "Kontakt",
      "footer.lv": "Montag bis Freitag: 09:30 – 19:30",
      "footer.sat": "Samstag: 09:30 – 13:00",
      "footer.sun": "Sonntag: Geschlossen",
      "footer.appt": "Termine nach Vereinbarung",
      "footer.copy": "© Clínica Veterinaria Toscal Longuera · Los Realejos, Teneriffa",
      "footer.access": "Rollstuhlgerechter Zugang, Parkplatz & WC · Zahlung mit Visa"
    }
  };

  function getSavedLang() {
    try {
      const saved = localStorage.getItem("cvtl_lang");
      return saved === "de" ? "de" : "es";
    } catch (_) {
      return "es";
    }
  }

  function applyLanguage(lang) {
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.es;
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const isMatch = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("active", isMatch);
      btn.setAttribute("aria-pressed", String(isMatch));
    });

    try {
      localStorage.setItem("cvtl_lang", lang);
    } catch (_) {
      // ignore storage errors
    }
  }

  function initLanguageSwitcher() {
    const currentLang = getSavedLang();
    applyLanguage(currentLang);

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextLang = btn.getAttribute("data-lang");
        if (nextLang === "es" || nextLang === "de") {
          applyLanguage(nextLang);
        }
      });
    });
  }

  function initHeaderScroll() {
    const header = document.querySelector(".site-header");
    if (!header) return;
    const onScroll = () => {
      header.classList.toggle("scrolled", window.scrollY > 12);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function initMobileDrawer() {
    const toggle = document.querySelector(".menu-toggle");
    const drawer = document.querySelector(".mobile-drawer");
    const backdrop = document.querySelector(".mobile-drawer-backdrop");
    const closeBtn = document.querySelector(".drawer-close");

    if (!toggle || !drawer || !backdrop) return;

    function openDrawer() {
      drawer.classList.add("open");
      backdrop.classList.add("open");
      toggle.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
    }

    function closeDrawer() {
      drawer.classList.remove("open");
      backdrop.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    }

    toggle.addEventListener("click", openDrawer);
    if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
    backdrop.addEventListener("click", closeDrawer);

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeDrawer);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("open")) {
        closeDrawer();
      }
    });
  }

  function initScheduleHighlight() {
    const rows = document.querySelectorAll(".schedule-row[data-day]");
    if (!rows.length) return;
    const today = new Date().getDay();
    rows.forEach((row) => {
      if (Number(row.getAttribute("data-day")) === today) {
        row.classList.add("today");
        const dayWrap = row.querySelector(".schedule-day");
        if (dayWrap && !dayWrap.querySelector(".today-pill")) {
          const pill = document.createElement("span");
          pill.className = "today-pill";
          pill.setAttribute("data-i18n", "day.today");
          pill.textContent = getSavedLang() === "de" ? "Heute" : "Hoy";
          dayWrap.appendChild(pill);
        }
      }
    });
  }

  function initContactForm() {
    const form = document.getElementById("appointment-form");
    if (!form) return;

    const statusBox = document.getElementById("form-status");
    const statusTitle = document.getElementById("form-status-title");
    const statusText = document.getElementById("form-status-text");
    const mailtoBtn = document.getElementById("form-mailto-link");

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const lang = getSavedLang();

      const name = form.querySelector("#f-name").value.trim();
      const contact = form.querySelector("#f-contact").value.trim();
      const pet = form.querySelector("#f-pet").value.trim();
      const service = form.querySelector("#f-service").value;
      const slot = form.querySelector("#f-slot").value;
      const message = form.querySelector("#f-message").value.trim();

      let valid = true;
      const setErr = (id, msg) => {
        const el = document.getElementById(id);
        if (el) el.textContent = msg;
      };

      setErr("err-name", "");
      setErr("err-contact", "");
      setErr("err-message", "");

      if (name.length < 2) {
        setErr("err-name", lang === "de" ? "Bitte geben Sie Ihren Namen ein." : "Por favor, indica tu nombre.");
        valid = false;
      }
      if (contact.length < 5) {
        setErr("err-contact", lang === "de" ? "Bitte geben Sie Telefonnummer oder E-Mail an." : "Por favor, indica un teléfono o correo de contacto.");
        valid = false;
      }
      if (message.length < 6) {
        setErr("err-message", lang === "de" ? "Bitte beschreiben Sie kurz Ihr Anliegen." : "Cuéntanos brevemente el motivo de tu consulta.");
        valid = false;
      }

      if (!valid) return;

      const subject = encodeURIComponent(
        (lang === "de" ? "Terminanfrage – " : "Solicitud de cita – ") + name
      );
      const bodyLines = [
        (lang === "de" ? "Name: " : "Nombre: ") + name,
        (lang === "de" ? "Kontakt: " : "Contacto: ") + contact,
        pet ? (lang === "de" ? "Haustier: " : "Mascota: ") + pet : null,
        (lang === "de" ? "Leistung: " : "Servicio: ") + service,
        (lang === "de" ? "Bevorzugte Zeit: " : "Franja preferida: ") + slot,
        "",
        (lang === "de" ? "Nachricht:" : "Mensaje:"),
        message
      ].filter(Boolean);

      const mailtoHref = "mailto:cvlonguera@gmail.com?subject=" + subject + "&body=" + encodeURIComponent(bodyLines.join("\n"));

      if (statusTitle && statusText && mailtoBtn && statusBox) {
        statusTitle.textContent = lang === "de"
          ? "Anfrage vorbereitet — vielen Dank, " + name + "."
          : "Solicitud preparada — muchas gracias, " + name + ".";
        statusText.textContent = lang === "de"
          ? "Termine werden direkt von der Klinik bestätigt. Senden Sie diese Zusammenfassung per E-Mail an cvlonguera@gmail.com oder rufen Sie uns direkt unter 922 36 32 15 an."
          : "Las citas se confirman directamente con la clínica. Puedes enviar ahora este resumen por correo a cvlonguera@gmail.com o llamarnos directamente al 922 36 32 15.";
        mailtoBtn.href = mailtoHref;
        mailtoBtn.textContent = lang === "de" ? "Per E-Mail senden" : "Enviar por correo";
        statusBox.classList.add("visible");
        statusBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initScheduleHighlight();
    initLanguageSwitcher();
    initHeaderScroll();
    initMobileDrawer();
    initContactForm();
  });
})();
