(() => {
  // Each pair contains the English and Spanish versions of a visible phrase.
  const phrases = [
    ["TECHNICAL & SYSTEMS GAME DESIGN", "DISEÑO TÉCNICO Y DE SISTEMAS"],
    ["PROJECT_ID: M30_FLOODED", "ID_PROYECTO: M30_FLOODED"], ["PROJECT_ID: DOKHMA", "ID_PROYECTO: DOKHMA"],
    ["01.About", "01.Perfil"], ["02.Work", "02.Proyectos"],
    ["03.Milestones", "03.Hitos"], ["04.Archive", "04.Archivo"],
    ["DESIGNING GAMES WITH A LITTLE ATTITUDE", "DISEÑANDO JUEGOS CON ACTITUD"],
    ["Designing game systems, numerical curves, and tactile mechanics.", "Diseño sistemas de juego, curvas numéricas y mecánicas táctiles."],
    ["I connect mathematical economy balancing with physical game feel in <span class=\"text-[#f4ebe3] font-semibold underline decoration-neutral-600 underline-offset-4\">Unity 6 (C#)</span>.", "Conecto el balance matemático de economías con las sensaciones físicas de juego en <span class=\"text-[#f4ebe3] font-semibold underline decoration-neutral-600 underline-offset-4\">Unity 6 (C#)</span>."],
    ["FEATURED:", "DESTACADOS:"], ["01.DOKHMA", "01.DOKHMA"], ["02.M30_CANOE", "02.M30_CANOA"], ["03.SYSTEMS", "03.SISTEMAS"],
    ["ABOUT ME & PHILOSOPHY", "SOBRE MÍ Y MI FILOSOFÍA"],
    ["Bridging design rules and playable feel.", "Conectando reglas de diseño y sensaciones de juego."],
    ["Graduado en Diseño y Desarrollo de Videojuegos por <strong class=\"text-[#f4ebe3]\">UDIT</strong>. Mi trabajo se sitúa entre la concepción de reglas lógicas y su implementación en motor: valido cada decisión mediante prototipos rápidos en <strong class=\"text-[#f4ebe3]\">Unity (C#)</strong>.", "Graduate in Game Design and Development at <strong class=\"text-[#f4ebe3]\">UDIT</strong>. My work bridges the design of logical rules and their implementation in an engine. I validate decisions through rapid prototypes in <strong class=\"text-[#f4ebe3]\">Unity (C#)</strong>."],
    ["En mi TFG (<strong class=\"text-neutral-200\">DOKHMA</strong>) lideré el balanceo de sistemas de combate asimétrico, diseñando economías de oleadas e iterando con telemetría. Actualmente desarrollo el prototipo de navegación física de <strong class=\"text-neutral-200\">M-30 Flooded</strong>, explorando inercias de paleo alterno y la conversión de entornos reales en mallas de colisión jugables.", "For my final degree project (<strong class=\"text-neutral-200\">DOKHMA</strong>) I led the balancing of asymmetric combat systems, designing wave economies and iterating with telemetry. I am currently developing the physical navigation prototype <strong class=\"text-neutral-200\">M-30 Flooded</strong>, exploring alternating paddle inertia and converting real environments into playable collision meshes."],
    ["Core focus", "Especialidad"], ["Systems & Prototyping", "Sistemas y prototipado"], ["Engine", "Motor"], ["Target roles", "Puestos objetivo"], ["Tech Design / QA", "Diseño técnico / QA"],
    ["SELECTED WORKS", "TRABAJOS SELECCIONADOS"], ["Featured Case Studies", "Estudios de caso destacados"],
    ["STATUS: PROTOTYPE // ACTIVE", "ESTADO: PROTOTIPO // ACTIVO"], ["STATUS: COMPLETED // TFG 2026", "ESTADO: COMPLETADO // TFG 2026"],
    ["Rigidbody Torques", "Torsión de cuerpos rígidos"], ["Blender GIS Pipeline", "Flujo SIG en Blender"], ["Systems Design", "Diseño de sistemas"], ["Wave Balancing", "Balance de oleadas"], ["Roguelite Economy", "Economía roguelite"],
    ["Physics navigation prototype exploring urban kayak torque, alternating paddle input, hydrodynamic drag and a real-world GIS-to-collider workflow.", "Prototipo de navegación física que explora el giro de un kayak urbano, el paleo alterno, la resistencia hidrodinámica y la conversión de datos SIG en colisiones."],
    ["Systems architecture and economy balancing for a tactical 3D wave roguelite. Formulated mathematical curves for sacrificial altars, asymmetric 4-archetype tuning and strict dual-weapon loadouts across 12 escalating waves.", "Arquitectura de sistemas y balance de economía para un roguelite táctico 3D por oleadas. Diseñé curvas matemáticas para altares de sacrificio y ajusté cuatro arquetipos asimétricos con dos armas a lo largo de 12 oleadas."],
    ["ROLE: TECH & GAMEPLAY DESIGNER", "ROL: DISEÑADOR TÉCNICO Y DE GAMEPLAY"], ["ROLE: LEAD SYSTEMS DESIGNER", "ROL: RESPONSABLE DE SISTEMAS"], ["Open breakdown", "Ver estudio de caso"],
    ["RECORD ARCHIVE", "ARCHIVO DE HITOS"], ["Milestones & Jams", "Hitos y jams"], ["Academic evaluation", "Evaluación académica"], ["Degree Final Project (TFG)", "Trabajo de fin de grado (TFG)"],
    ["Authored systems documentation, balance spreadsheets and weapon telemetry for DOKHMA. Managed internal playtest iterations across a 12-wave progression structure.", "Redacté documentación de sistemas, hojas de balance y telemetría de armas para DOKHMA. Gestioné las iteraciones de pruebas internas en una progresión de 12 oleadas."],
    ["Game jam sprint", "Sprint de game jam"], ["48-hour sprint · 2025", "Sprint de 48 horas · 2025"], ["Mechanics Prototype Jam", "Jam de prototipos de mecánicas"],
    ["Designed player movement feedback, screen-shake curves and physical kinetic responses within a strict 48-hour development constraint.", "Diseñé la respuesta del movimiento, curvas de vibración de cámara y respuestas físicas durante un desarrollo de 48 horas."],
    ["BUILD REPOSITORY", "REPOSITORIO DE BUILDS"], ["Playable Archive", "Archivo jugable"], ["Playable", "Jugable"], ["Prototype", "Prototipo"], ["Sprint", "Sprint"],
    ["3D wave-survival roguelite with 4 asymmetric archetypes and sacrificial altar progression.", "Roguelite 3D de supervivencia por oleadas con cuatro arquetipos asimétricos y progresión mediante altares de sacrificio."],
    ["Physics navigation prototype exploring urban kayak torque and hydrodynamic drag models.", "Prototipo de navegación física que explora el giro de un kayak urbano y modelos de resistencia hidrodinámica."],
    ["Rapid Experiment", "Experimento rápido"], ["Fast gameplay mechanic experiment testing player responsiveness and kinetic inertia curves.", "Experimento de mecánicas que evalúa la respuesta del jugador y las curvas de inercia cinética."],
    ["LEAD SYSTEMS", "SISTEMAS"], ["TECH DESIGN", "DISEÑO TÉCNICO"], ["MECHANICS", "MECÁNICAS"], ["Devlog →", "Diario de desarrollo →"], ["Play →", "Jugar →"],
    ["COMMS CHANNELS", "CONTACTO"], ["Open to Technical & Systems Roles.", "Disponible para puestos de diseño técnico y de sistemas."],
    ["Available for Junior / Technical Game Designer and QA Tester positions. Reach out for design specs, balancing sheets or playable builds.", "Busco puestos de diseño de videojuegos júnior, diseño técnico y QA. Escríbeme para consultar documentos de diseño, hojas de balance o versiones jugables."],
    ["TECHNICAL & SYSTEMS GAME DESIGN", "DISEÑO TÉCNICO Y DE SISTEMAS"],
    ["← All projects", "← Todos los proyectos"], ["PROJECT BREAKDOWN", "ESTUDIO DE CASO"], ["Physics navigation", "Navegación física"], ["GIS → collider pipeline", "Flujo SIG → colisiones"],
    ["A physical navigation prototype exploring how alternating paddle input, kayak torque and hydrodynamic drag shape movement through an urban environment.", "Un prototipo de navegación física que explora cómo el paleo alterno, el giro del kayak y la resistencia hidrodinámica determinan el movimiento en un entorno urbano."],
    ["01 // THE PROJECT", "01 // EL PROYECTO"], ["Making water navigation feel physical.", "Una navegación acuática con sensación física."],
    ["M-30 Flooded is an active prototype focused on the relationship between player input and a kayak’s movement. The design work centres on alternating paddle strokes, rotational response and drag, so steering is expressed through momentum and timing.", "M-30 Flooded es un prototipo centrado en la relación entre las acciones del jugador y el movimiento del kayak. El diseño explora el paleo alterno, la rotación y la resistencia para que el control dependa del impulso y del ritmo."],
    ["The project also explores turning real-world surroundings into a playable space through a GIS-to-Blender workflow and collider setup in Unity.", "El proyecto también explora cómo convertir entornos reales en espacios jugables mediante un flujo de SIG a Blender y la configuración de colisiones en Unity."],
    ["PROJECT DATA", "DATOS DEL PROYECTO"], ["Role", "Rol"], ["Technical & Gameplay Designer", "Diseñador técnico y de gameplay"], ["Status", "Estado"], ["Prototype in development", "Prototipo en desarrollo"], ["Focus", "Enfoque"], ["Movement physics · environment pipeline", "Física del movimiento · flujo de entornos"],
    ["02 // DESIGN FOCUS", "02 // DISEÑO"], ["Three connected systems.", "Tres sistemas conectados."], ["A / INPUT", "A / ENTRADA"], ["B / RESPONSE", "B / RESPUESTA"], ["C / SPACE", "C / ESPACIO"],
    ["Alternating paddle strokes", "Paladas alternas"], ["The prototype investigates how left and right paddle inputs can communicate rhythm, direction and forward movement.", "El prototipo estudia cómo las entradas de paleo izquierdo y derecho comunican ritmo, dirección y avance."],
    ["Torque and drag", "Giro y resistencia"], ["Rigidbody torques and hydrodynamic drag form the core handling questions, connecting input to rotation and momentum.", "Los momentos de torsión y la resistencia hidrodinámica conectan las entradas con la rotación y el impulso."],
    ["Real-world environment", "Entorno real"], ["A GIS-to-Blender workflow is used to explore how real surroundings can become navigable geometry and colliders.", "Un flujo de SIG a Blender explora cómo convertir entornos reales en geometría navegable y colisiones."],
    ["KEEP EXPLORING", "SIGUE EXPLORANDO"], ["See the systems case study.", "Consulta el estudio de sistemas."], ["DOKHMA focuses on wave progression, archetype balance and roguelite economy.", "DOKHMA se centra en la progresión de oleadas, el balance de arquetipos y la economía roguelite."], ["Open DOKHMA", "Ver DOKHMA"],
    ["Systems design", "Diseño de sistemas"], ["Wave balancing", "Balance de oleadas"], ["Roguelite economy", "Economía roguelite"],
    ["Systems architecture and economy balancing for a tactical 3D wave-survival roguelite built around asymmetric archetypes and altar progression.", "Arquitectura de sistemas y balance económico para un roguelite táctico 3D de supervivencia por oleadas, con arquetipos asimétricos y progresión mediante altares."],
    ["A wave-survival game shaped by trade-offs.", "Un juego de supervivencia por oleadas basado en decisiones."],
    ["DOKHMA is a tactical 3D roguelite structured around 12 escalating waves. Its progression combines four asymmetric archetypes, dual-weapon loadouts and sacrificial altar systems.", "DOKHMA es un roguelite táctico 3D de 12 oleadas de dificultad creciente. Su progresión combina cuatro arquetipos asimétricos, dos armas y altares de sacrificio."],
    ["My work centred on the system relationships that shape a run: balancing archetypes and weapon combinations, and formulating mathematical curves for the altar economy and wave progression.", "Mi trabajo se centró en las relaciones entre sistemas durante una partida, equilibrando arquetipos y combinaciones de armas y formulando curvas matemáticas para la economía de altares y la progresión."],
    ["Lead Systems Designer", "Responsable de diseño de sistemas"], ["Context", "Contexto"], ["Degree Final Project · UDIT", "Trabajo de fin de grado · UDIT"], ["Completed · 2026", "Completado · 2026"], ["Scope", "Alcance"], ["12 waves · 4 archetypes · dual weapons", "12 oleadas · 4 arquetipos · dos armas"],
    ["02 // SYSTEMS BREAKDOWN", "02 // ANÁLISIS DE SISTEMAS"], ["Balancing progression and player choice.", "Equilibrando la progresión y las decisiones."], ["A / PROGRESSION", "A / PROGRESIÓN"], ["B / ROSTER", "B / ARQUETIPOS"], ["C / ECONOMY", "C / ECONOMÍA"],
    ["12 escalating waves", "12 oleadas de dificultad creciente"], ["Progression curves and wave economies were designed and iterated to support a readable increase in challenge over a complete run.", "Diseñé e iteré curvas de progresión y economías de oleadas para conseguir un aumento claro del reto durante una partida."],
    ["Four asymmetric archetypes", "Cuatro arquetipos asimétricos"], ["Archetype tuning addressed the different strengths of each character while accounting for strict dual-weapon loadouts.", "El ajuste de arquetipos tuvo en cuenta las fortalezas de cada personaje y sus combinaciones de dos armas."],
    ["Sacrificial altar curves", "Curvas de altares de sacrificio"], ["Mathematical curves framed the altar economy and its place within the wave-by-wave progression structure.", "Las curvas matemáticas definieron la economía de altares y su papel en la progresión por oleadas."],
    ["03 // ITERATION", "03 // ITERACIÓN"], ["Playtest, measure, adjust.", "Probar, medir y ajustar."],
    ["Balance work was supported by design documentation, spreadsheets and weapon telemetry. Internal playtests informed successive iterations across the 12-wave structure.", "El balance se apoyó en documentación, hojas de cálculo y telemetría de armas. Las pruebas internas guiaron las iteraciones de las 12 oleadas."],
    ["DESIGN DELIVERABLES", "ENTREGABLES DE DISEÑO"], ["Balance spreadsheets and mathematical curves", "Hojas de balance y curvas matemáticas"], ["Weapon telemetry and playtest iteration", "Telemetría de armas e iteración de pruebas"], ["Systems documentation for wave progression", "Documentación de sistemas de progresión"],
    ["See the movement prototype.", "Consulta el prototipo de movimiento."], ["M-30 Flooded explores physical kayak navigation and a GIS-to-collider workflow.", "M-30 Flooded explora la navegación física en kayak y un flujo de SIG a colisiones."], ["Open M-30 Flooded", "Ver M-30 Flooded"],
    ["← Back to Ignacio’s portfolio", "← Volver al portfolio de Ignacio"], ["M-30 FLOODED // CASE STUDY", "M-30 FLOODED // ESTUDIO DE CASO"], ["DOKHMA // CASE STUDY", "DOKHMA // ESTUDIO DE CASO"],
    ["PLACEHOLDER ART", "ARTE PROVISIONAL"], ["PLACEHOLDER IMAGE", "IMAGEN PROVISIONAL"], ["PLACEHOLDER", "PROVISIONAL"],
    ["Playable", "Jugable"], ["PROTOTYPE", "PROTOTIPO"], ["SYSTEMS", "SISTEMAS"],
    ["Sacrifice · survive · ascend", "Sacrifica · sobrevive · asciende"],
    ["Urban water · physical navigation", "Agua urbana · navegación física"],
    ["Kinetic response · rapid prototype", "Respuesta cinética · prototipo rápido"]
  ];

  const normalize = value => value.replace(/\s+/g, " ").trim();
  const lookup = new Map();
  for (const [en, es] of phrases) {
    // HTML phrases are handled separately to preserve their formatting.
    if (!en.includes("<")) {
      lookup.set(normalize(en), { en, es });
      lookup.set(normalize(es), { en, es });
    }
  }
  const rich = phrases.filter(([en]) => en.includes("<")).map(([first, second]) =>
    first.startsWith("I connect") ? [first, second] : [second, first]
  );
  const richElements = new Map();
  document.querySelectorAll("main p").forEach(element => {
    const text = normalize(element.textContent);
    const pair = rich.find(([en, es]) => {
      const start = value => normalize(value.replace(/<[^>]*>/g, "")).slice(0, 24);
      return text.startsWith(start(en)) || text.startsWith(start(es));
    });
    if (pair) richElements.set(element, pair);
  });
  const nodes = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (node.parentElement.closest("script, style, [data-language-toggle]") || richElements.has(node.parentElement.closest("p"))) continue;
    const pair = lookup.get(normalize(node.nodeValue));
    if (pair) nodes.push({ node, pair, before: node.nodeValue.match(/^\s*/)[0], after: node.nodeValue.match(/\s*$/)[0] });
  }
  const attributes = [
    ["Main navigation", "Navegación principal"],
    ["Hero image controls", "Controles de imágenes destacadas"],
    ["Show DOKHMA image", "Mostrar imagen de DOKHMA"],
    ["Show M-30 Canoe image", "Mostrar imagen de M-30 Canoa"],
    ["Show systems image", "Mostrar imagen de sistemas"],
    ["Ignacio Lucena, inicio", "Ignacio Lucena, home"],
    ["Ignacio Lucena — portfolio home", "Ignacio Lucena — inicio del portfolio"],
    ["Placeholder screenshot for the M-30 Flooded project; final gameplay capture will replace it", "Captura provisional de M-30 Flooded; se sustituirá por una captura final"],
    ["Placeholder screenshot for DOKHMA; final game capture will replace it", "Captura provisional de DOKHMA; se sustituirá por una captura final"],
    ["Imagen placeholder de gameplay para M-30 Flooded", "Placeholder gameplay image for M-30 Flooded"],
    ["Imagen placeholder de gameplay para DOKHMA", "Placeholder gameplay image for DOKHMA"],
    ["Imagen placeholder de portada para DOKHMA", "Placeholder cover image for DOKHMA"],
    ["Imagen placeholder de portada para M-30 Flooded", "Placeholder cover image for M-30 Flooded"],
    ["Imagen placeholder de portada para Rapid Experiment", "Placeholder cover image for Rapid Experiment"],
    ["Imagen placeholder de un videojuego; no es la foto de Ignacio", "Placeholder game image; this is not a photo of Ignacio"]
  ];
  const translatedAttributes = [];
  for (const element of document.querySelectorAll("[aria-label], [alt]")) {
    for (const attr of ["aria-label", "alt"]) {
      const pair = attributes.find(values => values.includes(element.getAttribute(attr)));
      if (pair) {
        // The home link is Spanish in the source markup.
        const values = pair[0] === "Ignacio Lucena, inicio" ? [pair[1], pair[0]] :
          pair[0].startsWith("Imagen placeholder") ? [pair[1], pair[0]] : pair;
        translatedAttributes.push({ element, attr, values });
      }
    }
  }
  const button = document.querySelector("[data-language-toggle]");
  const originalTitle = document.title;
  const readLanguage = () => {
    try { return localStorage.getItem("portfolio-language") === "es" ? "es" : "en"; }
    catch { return "en"; }
  };
  let language = readLanguage();
  function render() {
    const index = language === "es" ? 1 : 0;
    document.documentElement.lang = language;
    document.title = language === "en" ? originalTitle : originalTitle
      .replace("Technical & Systems Game Designer", "Diseñador técnico y de sistemas")
      .replace("Project Breakdown", "Estudio de caso")
      .replace("Systems Design Breakdown", "Estudio de sistemas");
    nodes.forEach(({ node, pair, before, after }) => { node.nodeValue = before + pair[language] + after; });
    richElements.forEach((pair, element) => { element.innerHTML = pair[index]; });
    translatedAttributes.forEach(({ element, attr, values }) => element.setAttribute(attr, values[index]));
    if (button) {
      button.dataset.language = language;
      button.setAttribute("aria-label", language === "en" ? "Cambiar a español" : "Switch to English");
      button.title = language === "en" ? "Español" : "English";
    }
  }
  button?.addEventListener("click", () => {
    language = language === "en" ? "es" : "en";
    try { localStorage.setItem("portfolio-language", language); } catch {}
    render();
  });
  window.addEventListener("storage", event => {
    if (event.key === "portfolio-language") { language = readLanguage(); render(); }
  });
  render();
})();
