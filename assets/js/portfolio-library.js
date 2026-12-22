(() => {
  const copy = {
    awardsLabel: ["AWARDS AND MILESTONES", "AWARDS AND MILESTONES"],
    awardsTitle: ["Milestones, awards and game jams", "Hitos, premios y game jams"],
    awardsIntro: ["Competitive events, prototypes built against the clock and recognition that show the ability to deliver under pressure.", "Eventos competitivos, prototipos contrarreloj y reconocimientos que muestran capacidad de entrega bajo presión."],
    award1: ["Final degree project", "Trabajo de fin de grado"],
    award1Meta: ["2026 · Academic project", "2026 · Proyecto académico"],
    award1Role: ["Systems design", "Diseño de sistemas"],
    award1Result: ["Completed", "Completado"],
    award1Text: ["Add the event context, your contribution and the outcome of DOKHMA here.", "Añade aquí el contexto, tu aportación y el resultado de DOKHMA."],
    award2: ["Mechanics Prototype Jam", "Jam de prototipos de mecánicas"],
    award2Meta: ["2025 · 48-hour jam", "2025 · Jam de 48 horas"],
    award2Role: ["Gameplay design", "Diseño de gameplay"],
    award2Result: ["Prototype", "Prototipo"],
    award2Text: ["Add the event name, your contribution and the result here.", "Añade aquí el nombre del evento, tu aportación y el resultado."],
    viewGame: ["Go to archive entry", "Ir a la entrada del archivo"],
    gallery: ["Event image gallery", "Galería del evento"],
    enlarge: ["Enlarge image", "Ampliar imagen"],
    previous: ["Previous image", "Imagen anterior"],
    next: ["Next image", "Imagen siguiente"],
    close: ["Close", "Cerrar"],
    archiveLabel: ["PLAYABLE ARCHIVE", "PLAYABLE ARCHIVE"],
    archiveTitle: ["Playable archive", "Archivo jugable"],
    archiveIntro: ["Builds, prototypes and game jam projects.", "Builds, prototipos y proyectos de game jams."],
    jamText: ["A rapid mechanics prototype exploring movement responsiveness and kinetic feedback. Project details pending.", "Prototipo rápido de mecánicas que explora la respuesta del movimiento y la sensación cinética. Detalles pendientes."],
    m30Text: ["A physical kayak navigation prototype exploring alternating paddle input and hydrodynamic drag.", "Prototipo de navegación física en kayak que explora el paleo alterno y la resistencia hidrodinámica."],
    playable: ["Playable", "Jugable"],
    prototype: ["Prototype", "Prototipo"],
    profile: ["Visit itch.io profile", "Visitar perfil de itch.io"],
    details: ["View project", "Ver proyecto"],
    beta: ["Beta", "Beta"],
    jam: ["Jam", "Jam"],
    demo: ["Demo · In development", "Demo · En desarrollo"],
    rolePending: ["Role pending", "Rol pendiente"],
    systemsRole: ["Overall design, documentation, balancing, map assembly and systems (altars and UI)", "Diseño integral, documentación, balanceo, montaje de mapa y sistemas (altares y UI)"],
    erebusRole: ["Systems, enemy, map, crafting and UX design", "Diseño de sistemas, enemigos, mapa, crafteos y UX"],
    hambreRole: ["Level design and art · Measurement systems", "Diseño y arte de escenarios · Sistemas de medición"],
    minutosRole: ["Minigame design · Background and level art", "Diseño de minijuegos · Arte de fondos y escenarios"],
    erebusText: ["A psychological survival horror set on an abandoned planet. Sent by an intergalactic company, the player investigates a distress signal. I mainly worked on enemy, UX, systems, map and crafting design, alongside supporting tasks.", "Survival horror psicológico ambientado en un planeta abandonado, donde el jugador, enviado por una compañía intergaláctica, debe investigar una señal de auxilio. Participé principalmente en el diseño de enemigos, UX, sistemas, mapa, crafteos y tareas complementarias."],
    hambreText: ["A quick decision game inspired by Reigns and Sort the Court. Play as Manuel Godoy in a turbulent Madrid, balancing the economy, population, hygiene, religion and stability. I designed and created the level art and the system for measuring values.", "Juego de decisiones rápidas inspirado en Reigns y Sort the Court en el que encarnas a Manuel Godoy en un Madrid convulso, equilibrando economía, población, higiene, religión y estabilidad. Me encargué del diseño y arte de los escenarios y del sistema de medición de valores."],
    minutosText: ["A game jam prototype focused on quick challenges and a local setting. I designed the minigames and created the background and level art.", "Prototipo de jam centrado en pruebas rápidas y ambientación local, donde asumí el diseño de minijuegos y el arte de fondos y escenarios."],
    dokhmaText: ["A tactical 3D wave-based roguelite. I worked on design, documentation, balancing, map construction using store assets, and programming key systems including altars and UI.", "Roguelite táctico 3D por oleadas en el que participé en el diseño, la documentación, el balanceo, la construcción de mapa con assets de la store y la programación de sistemas clave como altares y UI."],
    play: ["Play on itch.io", "Jugar en itch.io"],
    coverPending: ["Cover pending", "Portada pendiente"],
    playPending: ["Play link pending", "Enlace jugable pendiente"],
    docLabel: ["DOCUMENTATION", "DOCUMENTATION"],
    docTitle: ["Documentation", "Documentación"],
    docIntro: ["Design materials, balancing sheets and research from academic and personal projects.", "Materiales de diseño, hojas de balance e investigación de proyectos académicos y personales."],
    all: ["All", "Todos"],
    gamification: ["Gamification", "Gamificación"],
    gdd: ["GDD / Design", "GDD / Diseño"],
    sheets: ["Spreadsheets (Balance)", "Hojas de cálculo (Balance)"],
    ux: ["UX / QA", "UX / QA"],
    context: ["Context", "Contexto"],
    tool: ["Tool", "Herramienta"],
    course: ["Degree", "Carrera"],
    thesis: ["Final degree project", "TFG"],
    personal: ["Personal", "Personal"],
    doc1: ["Gamification project", "Proyecto de gamificación"],
    doc1Text: ["Add the objectives, audience and mechanics of the course project.", "Añade los objetivos, el público y las mecánicas del trabajo de la carrera."],
    doc2: ["DOKHMA design document", "Documento de diseño de DOKHMA"],
    doc2Text: ["Overview of the systems and progression design for DOKHMA.", "Resumen de los sistemas y la progresión de DOKHMA."],
    doc3: ["Balance and economy sheets", "Hojas de balance y economía"],
    doc3Text: ["Curves, progression and economy calculations for wave balancing.", "Curvas, progresión y cálculos de economía para el balance de oleadas."],
    doc4: ["UX and QA notes", "Notas de UX y QA"],
    doc4Text: ["Usability observations and playtest findings. Add the final document.", "Observaciones de usabilidad y resultados de pruebas. Añade el documento final."],
    preview: ["Preview details", "Ver detalles"],
    pending: ["Document file pending. Add a download link when the file is ready.", "Archivo pendiente. Añade un enlace de descarga cuando esté disponible."]
  };
  const storedLanguage = () => document.documentElement.lang === "es" ? 1 : 0;
  function translate() {
    const index = storedLanguage();
    document.querySelectorAll("[data-library-text]").forEach(el => {
      const pair = copy[el.dataset.libraryText];
      if (pair) el.textContent = pair[index];
    });
    document.querySelectorAll("[data-library-label]").forEach(el => {
      const pair = copy[el.dataset.libraryLabel];
      if (pair) el.setAttribute("aria-label", pair[index]);
    });
  }
  const languageObserver = new MutationObserver(translate);
  languageObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  translate();

  const lightbox = document.querySelector("#gallery-lightbox");
  let activeGallery, imageIndex = 0, trigger;
  function showImage() {
    const images = [...activeGallery.querySelectorAll("img")];
    const image = images[imageIndex];
    lightbox.querySelector("img").src = image.src;
    lightbox.querySelector("img").alt = image.alt;
    lightbox.querySelector("[data-count]").textContent = (imageIndex + 1) + " / " + images.length;
    lightbox.querySelectorAll("[data-step]").forEach(el => el.disabled = images.length < 2);
  }
  function step(direction) {
    const count = activeGallery.querySelectorAll("img").length;
    imageIndex = (imageIndex + direction + count) % count;
    showImage();
  }
  document.querySelectorAll("[data-gallery]").forEach(gallery => {
    gallery.querySelectorAll("[data-open-image]").forEach((button, index) => {
      button.addEventListener("click", () => {
        activeGallery = gallery; imageIndex = index; trigger = button;
        showImage(); lightbox.showModal();
      });
    });
  });
  lightbox.querySelectorAll("[data-step]").forEach(button => button.addEventListener("click", () => step(Number(button.dataset.step))));
  lightbox.querySelector("[data-close]").addEventListener("click", () => lightbox.close());
  lightbox.addEventListener("close", () => trigger?.focus());
  lightbox.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft") { event.preventDefault(); step(-1); }
    if (event.key === "ArrowRight") { event.preventDefault(); step(1); }
  });

  const filters = [...document.querySelectorAll("[data-filter]")];
  filters.forEach(button => button.addEventListener("click", () => {
    filters.forEach(item => item.setAttribute("aria-pressed", String(item === button)));
    document.querySelectorAll("[data-category]").forEach(card => {
      card.hidden = button.dataset.filter !== "all" && card.dataset.category !== button.dataset.filter;
    });
  }));
  const documentDialog = document.querySelector("#document-preview");
  document.querySelectorAll("[data-document-preview]").forEach(button => button.addEventListener("click", () => {
    const card = button.closest("[data-category]");
    documentDialog.querySelector("h2").textContent = card.querySelector("h3").textContent;
    documentDialog.querySelector("[data-preview-summary]").textContent = card.querySelector("[data-summary]").textContent;
    documentDialog.showModal();
  }));
  documentDialog.querySelector("[data-close]").addEventListener("click", () => documentDialog.close());
})();
