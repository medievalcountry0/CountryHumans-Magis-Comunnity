export type SeedChild = {
  title: string;
  slug: string;
  category?: string;
  summary?: string;
  body: string;
};

export type SeedEntry = {
  module: "inicio" | "lore" | "castas" | "fichas" | "biblioteca";
  title: string;
  slug: string;
  category?: string;
  summary?: string;
  body: string;
  children?: SeedChild[];
};

export const DEFAULT_SITE_SETTINGS = {
  site_title: "Grimorio Central",
  site_subtitle: "Country Humans Magic Community",
  ficha_title: "Estructura Oficial de Ficha de Personaje",
  ficha_instructions:
    "Copia exactamente la plantilla que aparece a continuación, rellena cada campo respetando las normas de tu Reino y Casta, y envíala al canal correspondiente para su revisión. Recuerda que toda habilidad debe incluir sus limitaciones, Turnos de Duración (TD) y Turnos de Carga (CD).",
  ficha_template: `╭┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈╮
⌗┆𝐓𝐡𝐞 𝐌𝐚𝐠𝐢𝐬 𝐂𝐨𝐦𝐦𝐮𝐧𝐢𝐭𝐲 𝐏𝐫𝐞𝐬𝐞𝐧𝐭𝐬:
╰┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈╯
┊ ┊ ┊ ┊ ∨
⋆ ˚｡⋆୨୧˚𝑵𝒆𝒘 𝑴𝒆𝒎𝒃𝒆𝒓 𝑭𝒐𝒓𝒎˚୨୧⋆｡˚ ⋆
————————————————————
°｡⋆ •𝑃𝑎í𝑠 •|• 𝑁𝑜𝑚𝑏𝑟𝑒 𝐻𝑢𝑚𝑎𝑛𝑜 • ⋆｡°
͜͡➸ . . . . . . . . . . . . . . . . . . . . . . . . .
°｡⋆ • •|• • ⋆｡°
͜͡➸ . . . . . . . . . . . . . . . . . . . . . . . . .
°｡⋆ •𝐺𝑒́𝑛𝑒𝑟𝑜 •|• 𝑂𝑟𝑖𝑒𝑛𝑡𝑎𝑐𝑖𝑜́𝑛 𝑆𝑒𝑥𝑢𝑎𝑙• ⋆｡°
͜͡➸ . . . . . . . . . . . . . . . . . . . . . . . . .
°｡⋆ • •|• • ⋆｡°
͜͡➸ . . . . . . . . . . . . . . . . . . . . . . . . .
————————————————————
┊ ┊ ┊ ┊
⋆୨୧˚𝑫𝒊𝒔𝒕𝒊𝒏𝒄𝒊𝒐́𝒏 𝒅𝒆 𝑪𝒍𝒂𝒔𝒆˚୨୧⋆
┊ ┊ ∨
————————————————————
°｡⋆ •𝐹𝑎𝑚𝑖𝑙𝑖𝑎 •|• 𝑇𝑖𝑡𝑢𝑙𝑜 𝑢 𝑂𝑐𝑢𝑝𝑎𝑐𝑖𝑜́𝑛• ⋆｡°
(Completar con la lista brindada a continuación, consultar cargo de ser necesario)
͜͡➸ . . . . . . . . . . . . . . . . . . . . . . . . .
°｡⋆ • • ⋆｡°
͜͡➸ . . . . . . . . . . . . . . . . . . . . . . . . .
————————————————————
┊ ┊ ┊ ┊
⋆୨୧˚𝑯𝒂𝒃𝒊𝒍𝒊𝒅𝒂𝒅𝒆𝒔 𝑴𝒂́𝒈𝒊𝒄𝒂𝒔 𝒐 𝑭𝒊́𝒔𝒊𝒄𝒂𝒔˚୨୧⋆
┊ ┊ ∨
————————————————————
(Cada hab debe tener limitaciones, y turnos de uso y carga, usualmente vistos como TD y CD. Consultar en caso de duda)
͜͡➸ . . . . . . . . . . . . . . . . . . . . . . . . .
͜͡➸ . . . . . . . . . . . . . . . . . . . . . . . . .
͜͡➸ . . . . . . . . . . . . . . . . . . . . . . . . .
————————————————————
┊ ┊ ┊ ┊
⋆୨୧˚𝑫𝒂𝒕𝒐𝒔 𝑶𝒎𝒆𝒈𝒂𝒗𝒆𝒓𝒔𝒆˚୨୧⋆
┊ ┊ ∨
————————————————————
°｡⋆ •𝐶𝑎𝑠𝑡𝑎 •|• 𝐽𝑒𝑟𝑎𝑟𝑞𝑢𝑖́𝑎• ⋆｡°
͜͡➸ . . . . . . . . . . . . . . . . . . . . . . . . .
°｡⋆ • •|• • ⋆｡°
͜͡➸ . . . . . . . . . . . . . . . . . . . . . . . . .
-ˋˏ✄——————————————————
┊ ┊ ┊ ┊ ┊ ┊ ┊ ┊ ┊ ┊ ┊ ˚♡ ⋆｡˚ ❀ ┊
┊ ┊ ✫ ┊ ┊ ☆ ┊ °⋆ ╰► 𝐓𝐡𝐚𝐧𝐤 𝐲𝐨𝐮 𝐬𝐨 𝐦𝐮𝐜𝐡 𝐟𝐨𝐫 𝐛𝐞𝐢𝐧𝐠 𝐡𝐞𝐫𝐞!`,
};

export const SEED_ENTRIES: SeedEntry[] = [
  // ========================
  // MÓDULO: INICIO
  // ========================
  {
    module: "inicio",
    title: "Bienvenida Oficial a The Magis Community",
    slug: "bienvenida-oficial",
    category: "Portal Oficial",
    summary:
      "Archivo central y enciclopedia viva de nuestra comunidad de rol.",
    body: `<p>Bienvenido/a al archivo central y portal oficial de nuestra comunidad de rol. Esta plataforma ha sido diseñada como una enciclopedia viva en tiempo real donde cada integrante puede consultar el trasfondo histórico de los Diez Reinos, la biología detallada de las Trece Castas Omegaverse, las normativas de convivencia y la estructura oficial para registrar personajes.</p>`,
  },
  {
    module: "inicio",
    title: "Guía de Navegación y Uso de la Página",
    slug: "guia-de-navegacion",
    category: "Manual de Navegación",
    summary: "Recorrido por las secciones principales del Grimorio Central.",
    body: `<p>Explora los subapartados de esta guía para conocer cómo se organiza la enciclopedia, el sistema de turnos (TD/CD), los Diez Reinos, las Trece Castas y el registro oficial de fichas.</p>`,
    children: [
      {
        title: "01. Inicio y Reglas",
        slug: "guia-01-inicio-y-reglas",
        category: "Guía",
        body: `<p>Aquí encontrarás la bienvenida institucional, el manual de uso de la web y las reglas fundamentales de comportamiento, combate (turnos TD/CD) y convivencia dentro del grupo.</p>`,
      },
      {
        title: "02. Los 10 Reinos",
        slug: "guia-02-los-10-reinos",
        category: "Guía",
        body: `<p>Compendio geopolítico ordenado del 01 al 10. Cada reino detalla su geología, arquitectura, sistema político, economía, estrategia militar, religión, dieta, fauna y linajes.</p>`,
      },
      {
        title: "03. Las 13 Castas",
        slug: "guia-03-las-13-castas",
        category: "Guía",
        body: `<p>Tratado biológico completo dividido por ramas evolutivas (Alfa, Beta, Omega y Zeta). Incluye anatomía, capacidades físicas, feromonas, ciclos de Rut/Celo, marcaje, compatibilidad reproductiva y frecuencia poblacional.</p>`,
      },
      {
        title: "04. Estructura de Ficha",
        slug: "guia-04-estructura-de-ficha",
        category: "Guía",
        body: `<p>Plantilla oficial lista para copiar con un solo clic ('New Member Form'), junto con las instrucciones detalladas para redactar el lore, la distinción de clase y las habilidades con turnos de duración (TD) y enfriamiento (CD).</p>`,
      },
      {
        title: "05. Modo Administrador (Edición Total)",
        slug: "guia-05-modo-administrador",
        category: "Guía",
        body: `<p>Los editores y administradores pueden crear, editar, reordenar o eliminar apartados, subir imágenes de portada o cuerpo e inspeccionar el historial de versiones directamente desde el archivo.</p>`,
      },
    ],
  },
  {
    module: "inicio",
    title: "Reglas Básicas de la Comunidad y del Rol",
    slug: "reglas-basicas",
    category: "Normativa de Convivencia y Rol",
    summary: "Disposiciones obligatorias de convivencia, lore, combate TD/CD y marcajes.",
    body: `<p>Todo integrante debe respetar las cinco normativas fundamentales detalladas en los subapartados antes de comenzar a rolear.</p>`,
    children: [
      {
        title: "Regla 01: Respeto y Convivencia Off-Rol",
        slug: "regla-01-respeto",
        category: "Normativa",
        body: `<p>Queda estrictamente prohibido el acoso, la discriminación o los ataques personales fuera de personaje. Toda diferencia debe resolverse mediante diálogo civilizado o consultando a la administración.</p>`,
      },
      {
        title: "Regla 02: Coherencia Biológica y de Lore",
        slug: "regla-02-coherencia-biologica",
        category: "Normativa",
        body: `<p>Todo personaje debe respetar las limitaciones anatómicas, feromonales y de compatibilidad reproductiva establecidas en el archivo de las 13 Castas, así como la geografía y cultura de su Reino de origen.</p>`,
      },
      {
        title: "Regla 03: Equilibrio en Combate y Habilidades (TD / CD)",
        slug: "regla-03-equilibrio-combate",
        category: "Normativa",
        body: `<p>Ningún personaje es invencible (prohibido el metarol y el mano negra/godmodding). Toda habilidad mágica o física registrada en la ficha debe especificar sus limitaciones claras, Turnos de Duración (TD) y Turnos de Carga/Enfriamiento (CD).</p>`,
      },
      {
        title: "Regla 04: Aprobación de Fichas",
        slug: "regla-04-aprobacion-fichas",
        category: "Normativa",
        body: `<p>Para comenzar a rolear oficialmente es obligatorio completar la plantilla 'New Member Form' respetando todos los apartados y aguardar la revisión y validación de un miembro del staff.</p>`,
      },
      {
        title: "Regla 05: Uso de Voz de Mando y Marcajes",
        slug: "regla-05-voz-de-mando",
        category: "Normativa",
        body: `<p>Los efectos de la Voz de Mando y los vínculos de marcaje (permanentes, temporales, miméticos o polimarcaje) se rigen estrictamente por las resistencias y compatibilidades descritas en la ficha biológica de cada casta.</p>`,
      },
    ],
  },

  // ========================
  // MÓDULO: LORE (10 REINOS)
  // ========================
  {
    module: "lore",
    title: "01. Dunas de Azania",
    slug: "reino-01-dunas-de-azania",
    category: "Reino 01",
    summary: "Confederación de las Nueve Grandes Casas y el Pacto de las Nueve Coronas",
    body: `<h2>Las Hijas de la Gran Madre: Origen, Linajes y las Nueve Grandes Casas</h2>
<p>Mucho antes de que existieran las fronteras modernas, el continente era conocido como Azania. Las leyendas hablan de la Gran Madre, el espíritu que entregó fragmentos de su esencia a los pueblos capaces de perdurar, dando origen a las Nueve Grandes Casas gobernadas por los Nueve Duques: 1) Casa de Kemet (Antiguo Egipto; herederos: Egipto, Sudán, Sudán del Sur). 2) Casa del Magreb (Cartago; herederos: Marruecos, Argelia, Túnez, Libia, Mauritania). 3) Casa Mandé (Imperio de Malí; herederos: Malí, Senegal, Gambia, Guinea, Guinea-Bisáu). 4) Casa Hausa (Kanem-Bornu; herederos: Níger, Chad, Camerún). 5) Casa de Benín (Reino de Benín y Nri; herederos: Nigeria, Benín, Togo). 6) Casa Bantú (Reino del Congo; herederos: Congo, Angola, Gabón). 7) Casa Shona (Gran Zimbabue; descendientes del sur). 8) Casa Swahili (Sultanato de Kilwa; herederos: Tanzania, Kenia, Comoras). 9) Casa del Cuerno (Aksum; herederos: Etiopía, Eritrea, Somalia, Yibuti).</p>
<h2>Cultura, Nobles Retirados y Territorios Neutrales</h2>
<p>Para los azanianos la memoria es tan sagrada como la sangre; romper un juramento es una vergüenza peor que la derrota militar. Los antiguos reinos sucedidos (como Kush, Meroe, Songhai, Nri, Mutapa, Luba o Mombasa) permanecen como Nobles Retirados, consejeros de gran prestigio. En el centro simbólico se halla el Santuario de la Gran Madre, territorio estrictamente neutral donde ningún ejército puede entrar armado, junto a la Asamblea de las Nueve Coronas.</p>
<h2>El Pacto de las Nueve Coronas y Ceremonias</h2>
<p>Tras siglos de disputas por la supremacía, los Nueve Duques firmaron el Pacto de las Nueve Coronas: Azania no posee rey ni emperador, sino una confederación donde todos los duques son iguales ante la Gran Madre. Sus ceremonias principales son la Vigilia de los Ancestros (anual en el Santuario) y el Juramento de Herencia al alcanzar la mayoría de edad.</p>`,
    children: [
      {
        title: "Las Hijas de la Gran Madre: Origen, Linajes y las Nueve Grandes Casas",
        slug: "reino-01-hijas-gran-madre",
        category: "Historia y Linajes",
        body: `<p>Mucho antes de que existieran las fronteras modernas, el continente era conocido como Azania. Las leyendas hablan de la Gran Madre, el espíritu que entregó fragmentos de su esencia a los pueblos capaces de perdurar, dando origen a las Nueve Grandes Casas gobernadas por los Nueve Duques: 1) Casa de Kemet (Antiguo Egipto; herederos: Egipto, Sudán, Sudán del Sur). 2) Casa del Magreb (Cartago; herederos: Marruecos, Argelia, Túnez, Libia, Mauritania). 3) Casa Mandé (Imperio de Malí; herederos: Malí, Senegal, Gambia, Guinea, Guinea-Bisáu). 4) Casa Hausa (Kanem-Bornu; herederos: Níger, Chad, Camerún). 5) Casa de Benín (Reino de Benín y Nri; herederos: Nigeria, Benín, Togo). 6) Casa Bantú (Reino del Congo; herederos: Congo, Angola, Gabón). 7) Casa Shona (Gran Zimbabue; descendientes del sur). 8) Casa Swahili (Sultanato de Kilwa; herederos: Tanzania, Kenia, Comoras). 9) Casa del Cuerno (Aksum; herederos: Etiopía, Eritrea, Somalia, Yibuti).</p>`,
      },
      {
        title: "Cultura, Nobles Retirados y Territorios Neutrales",
        slug: "reino-01-cultura-nobles",
        category: "Cultura y Política",
        body: `<p>Para los azanianos la memoria es tan sagrada como la sangre; romper un juramento es una vergüenza peor que la derrota militar. Los antiguos reinos sucedidos (como Kush, Meroe, Songhai, Nri, Mutapa, Luba o Mombasa) permanecen como Nobles Retirados, consejeros de gran prestigio. En el centro simbólico se halla el Santuario de la Gran Madre, territorio estrictamente neutral donde ningún ejército puede entrar armado, junto a la Asamblea de las Nueve Coronas.</p>`,
      },
      {
        title: "El Pacto de las Nueve Coronas y Ceremonias",
        slug: "reino-01-pacto-ceremonias",
        category: "Política y Ceremonias",
        body: `<p>Tras siglos de disputas por la supremacía, los Nueve Duques firmaron el Pacto de las Nueve Coronas: Azania no posee rey ni emperador, sino una confederación donde todos los duques son iguales ante la Gran Madre. Sus ceremonias principales son la Vigilia de los Ancestros (anual en el Santuario) y el Juramento de Herencia al alcanzar la mayoría de edad.</p>`,
      },
    ],
  },
  {
    module: "lore",
    title: "02. Reino de los Fiordos Helados",
    slug: "reino-02-fiordos-helados",
    category: "Reino 02",
    summary: "Confederación Nórdica del Granito, los Muelles de Escarcha y el Sínodo de los Jarls",
    body: `<h2>Geología, Clima e Ingeniería Civil</h2>
<p>Asentado sobre un macizo de granito gris y gneis esculpido por glaciares, soporta un invierno crudo de más de seis meses que congela los fiordos. Sus asentamientos se dividen en tres sectores: Los Muelles de Escarcha (almacenes y astilleros sobre pilotes de alerce), Los Grandes Salones de Turba (viviendas de troncos de abeto encajados sin clavos de hierro y techos inclinados cubiertos de turba viva) y Las Casas de Humo (forjas, curtiembres y secaderos aislados en la periferia para evitar incendios).</p>
<h2>Economía, Estrategia Militar y Sistema Político</h2>
<p>Exportan madera de alta calidad, resinas, pieles de zorro ártico y mineral de hierro puro a cambio de grano, cebada y paños del sur. Militarmente dominan el mar mediante la Flota de los Fiordos (naves simétricas de poco calado y cadenas submarinas) y la Infantería de Cohesión (muros de escudos, cotas ligeras sobre cuero hervido con grasa de foca y hachas de mango largo). Políticamente es una confederación de Jarls regida por la asamblea del Thing, aplicando la reparación económica (Weregild) o el destierro como proscrito.</p>
<h2>Espiritualidad, Dieta y Fauna</h2>
<p>Veneran a los espíritus de la escarcha y guardianes naturales como lobos de los glaciares y ballenas de lomo de granito en claros megalíticos, celebrando el Festival del Regreso Solar en el solsticio de invierno. Su dieta se basa en bacalao secado al viento polar, carne ahumada con enebro y pan de centeno con corteza de pino. Utilizan tiros de doce perros de trineo árticos para logística y extraen aceite del hígado del tiburón de Groenlandia.</p>`,
    children: [
      {
        title: "Geología, Clima e Ingeniería Civil",
        slug: "reino-02-geologia-clima",
        category: "Geografía e Ingeniería",
        body: `<p>Asentado sobre un macizo de granito gris y gneis esculpido por glaciares, soporta un invierno crudo de más de seis meses que congela los fiordos. Sus asentamientos se dividen en tres sectores: Los Muelles de Escarcha (almacenes y astilleros sobre pilotes de alerce), Los Grandes Salones de Turba (viviendas de troncos de abeto encajados sin clavos de hierro y techos inclinados cubiertos de turba viva) y Las Casas de Humo (forjas, curtiembres y secaderos aislados en la periferia para evitar incendios).</p>`,
      },
      {
        title: "Economía, Estrategia Militar y Sistema Político",
        slug: "reino-02-economia-militar",
        category: "Economía y Política",
        body: `<p>Exportan madera de alta calidad, resinas, pieles de zorro ártico y mineral de hierro puro a cambio de grano, cebada y paños del sur. Militarmente dominan el mar mediante la Flota de los Fiordos (naves simétricas de poco calado y cadenas submarinas) y la Infantería de Cohesión (muros de escudos, cotas ligeras sobre cuero hervido con grasa de foca y hachas de mango largo). Políticamente es una confederación de Jarls regida por la asamblea del Thing, aplicando la reparación económica (Weregild) o el destierro como proscrito.</p>`,
      },
      {
        title: "Espiritualidad, Dieta y Fauna",
        slug: "reino-02-espiritualidad-dieta",
        category: "Cultura y Fauna",
        body: `<p>Veneran a los espíritus de la escarcha y guardianes naturales como lobos de los glaciares y ballenas de lomo de granito en claros megalíticos, celebrando el Festival del Regreso Solar en el solsticio de invierno. Su dieta se basa en bacalao secado al viento polar, carne ahumada con enebro y pan de centeno con corteza de pino. Utilizan tiros de doce perros de trineo árticos para logística y extraen aceite del hígado del tiburón de Groenlandia.</p>`,
      },
    ],
  },
  {
    module: "lore",
    title: "03. Dominio de las Agujas de Alabastro (Gran Santuario de Lioren)",
    slug: "reino-03-agujas-de-alabastro",
    category: "Reino 03",
    summary: "Potencia Óptica y Marítima de los Cristales de Éter y el Parlamento del Silicio",
    body: `<h2>Geología Prismática, Arquitectura y el Corazón de San Jorge</h2>
<p>Isla fortalecida de yeso, tiza y macizos vivos de cristal de éter nacidos tras el impacto meteórico del Corazón de San Jorge. Durante el destello estival los cristales refractan el sol con intensidad cegadora, imponiendo una vida crepuscular. Sus ciudades se estructuran en anillos concéntricos: El Alcázar del Prisma (muros revestidos de cristal facetado que desvían proyectiles), Los Barrios de la Linterna (vidrieras emplomadas que retienen calor) y Las Factorías de la Molienda (talleres hidráulicos costeros de acceso restringido). Dominan las Gemas de Centello (calor) y las Gemas de Resonancia (levitación armónica).</p>
<h2>Comercio Óptico, Estrategia Militar y Gobierno</h2>
<p>Monopolizan las patentes ópticas exportando lentes, espejos de azogue y cristales perpetuos a cambio de hierro y grano. Su defensa consta de la Escuadra del Alba (fragatas de quilla flotante equipadas con los Espejos de San Jorge que proyectan haces térmicos) y los Casacas de Hierro (armaduras de escamas de cristal y mosquetes de chispa de silicio). Gobierna una Monarquía Parlamentaria oligárquica dividida en Cámara de los Nobles y Cámara de los Catedráticos, bajo el severo Estatuto del Cristal.</p>
<h2>Culto a la Gran Lente, Dieta y Fauna</h2>
<p>Religión racionalista centrada en la observación astronómica y la geometría, prohibiendo licores fuertes. Celebran el Festival del Sol Naciente en el solsticio de verano. Su dieta gira en torno al arenque en vinagre de sílice y pan de avena, empleando drenajes secos en suelos calcáreos y antorchas de resonancia contra la bruma. Crían halcones del acantilado para vigilancia aérea y gatos de angora de los faros para combatir a la rata de la caliza.</p>`,
    children: [
      {
        title: "Geología Prismática, Arquitectura y el Corazón de San Jorge",
        slug: "reino-03-geologia-prismatica",
        category: "Geografía y Arquitectura",
        body: `<p>Isla fortalecida de yeso, tiza y macizos vivos de cristal de éter nacidos tras el impacto meteórico del Corazón de San Jorge. Durante el destello estival los cristales refractan el sol con intensidad cegadora, imponiendo una vida crepuscular. Sus ciudades se estructuran en anillos concéntricos: El Alcázar del Prisma (muros revestidos de cristal facetado que desvían proyectiles), Los Barrios de la Linterna (vidrieras emplomadas que retienen calor) y Las Factorías de la Molienda (talleres hidráulicos costeros de acceso restringido). Dominan las Gemas de Centello (calor) y las Gemas de Resonancia (levitación armónica).</p>`,
      },
      {
        title: "Comercio Óptico, Estrategia Militar y Gobierno",
        slug: "reino-03-comercio-militar",
        category: "Economía y Política",
        body: `<p>Monopolizan las patentes ópticas exportando lentes, espejos de azogue y cristales perpetuos a cambio de hierro y grano. Su defensa consta de la Escuadra del Alba (fragatas de quilla flotante equipadas con los Espejos de San Jorge que proyectan haces térmicos) y los Casacas de Hierro (armaduras de escamas de cristal y mosquetes de chispa de silicio). Gobierna una Monarquía Parlamentaria oligárquica dividida en Cámara de los Nobles y Cámara de los Catedráticos, bajo el severo Estatuto del Cristal.</p>`,
      },
      {
        title: "Culto a la Gran Lente, Dieta y Fauna",
        slug: "reino-03-culto-dieta",
        category: "Cultura y Fauna",
        body: `<p>Religión racionalista centrada en la observación astronómica y la geometría, prohibiendo licores fuertes. Celebran el Festival del Sol Naciente en el solsticio de verano. Su dieta gira en torno al arenque en vinagre de sílice y pan de avena, empleando drenajes secos en suelos calcáreos y antorchas de resonancia contra la bruma. Crían halcones del acantilado para vigilancia aérea y gatos de angora de los faros para combatir a la rata de la caliza.</p>`,
      },
    ],
  },
  {
    module: "lore",
    title: "04. Reino 04 — [Editable desde Panel Admin]",
    slug: "reino-04",
    category: "Reino 04",
    summary: "Apartado listo para completar o editar directamente desde la interfaz web",
    body: `<p>Espacio preparado para añadir la descripción completa de este reino usando el botón de edición.</p>`,
    children: [
      {
        title: "Geología, Clima y Arquitectura",
        slug: "reino-04-geologia",
        category: "Geografía",
        body: `<p>Espacio preparado para añadir la descripción completa de este reino usando el botón de edición.</p>`,
      },
      {
        title: "Política, Economía y Estrategia Militar",
        slug: "reino-04-politica",
        category: "Política",
        body: `<p>Puedes editar este bloque o añadir tantos apartados nuevos como desees.</p>`,
      },
    ],
  },
  {
    module: "lore",
    title: "05. Reino 05 — [Editable desde Panel Admin]",
    slug: "reino-05",
    category: "Reino 05",
    summary: "Apartado listo para completar o editar directamente desde la interfaz web",
    body: `<p>Espacio preparado para añadir la descripción completa de este reino usando el botón de edición.</p>`,
    children: [
      {
        title: "Historia y Organización Civil",
        slug: "reino-05-historia",
        category: "Historia",
        body: `<p>Espacio preparado para añadir la descripción completa de este reino usando el botón de edición.</p>`,
      },
    ],
  },
  {
    module: "lore",
    title: "06. Reino 06 — [Editable desde Panel Admin]",
    slug: "reino-06",
    category: "Reino 06",
    summary: "Apartado listo para completar o editar directamente desde la interfaz web",
    body: `<p>Espacio preparado para añadir la descripción completa de este reino usando el botón de edición.</p>`,
    children: [
      {
        title: "Historia y Organización Civil",
        slug: "reino-06-historia",
        category: "Historia",
        body: `<p>Espacio preparado para añadir la descripción completa de este reino usando el botón de edición.</p>`,
      },
    ],
  },
  {
    module: "lore",
    title: "07. Reino 07 — [Editable desde Panel Admin]",
    slug: "reino-07",
    category: "Reino 07",
    summary: "Apartado listo para completar o editar directamente desde la interfaz web",
    body: `<p>Espacio preparado para añadir la descripción completa de este reino usando el botón de edición.</p>`,
    children: [
      {
        title: "Historia y Organización Civil",
        slug: "reino-07-historia",
        category: "Historia",
        body: `<p>Espacio preparado para añadir la descripción completa de este reino usando el botón de edición.</p>`,
      },
    ],
  },
  {
    module: "lore",
    title: "08. Reino 08 — [Editable desde Panel Admin]",
    slug: "reino-08",
    category: "Reino 08",
    summary: "Apartado listo para completar o editar directamente desde la interfaz web",
    body: `<p>Espacio preparado para añadir la descripción completa de este reino usando el botón de edición.</p>`,
    children: [
      {
        title: "Historia y Organización Civil",
        slug: "reino-08-historia",
        category: "Historia",
        body: `<p>Espacio preparado para añadir la descripción completa de este reino usando el botón de edición.</p>`,
      },
    ],
  },
  {
    module: "lore",
    title: "09. Reino 09 — [Editable desde Panel Admin]",
    slug: "reino-09",
    category: "Reino 09",
    summary: "Apartado listo para completar o editar directamente desde la interfaz web",
    body: `<p>Espacio preparado para añadir la descripción completa de este reino usando el botón de edición.</p>`,
    children: [
      {
        title: "Historia y Organización Civil",
        slug: "reino-09-historia",
        category: "Historia",
        body: `<p>Espacio preparado para añadir la descripción completa de este reino usando el botón de edición.</p>`,
      },
    ],
  },
  {
    module: "lore",
    title: "10. Reino 10 — [Editable desde Panel Admin]",
    slug: "reino-10",
    category: "Reino 10",
    summary: "Apartado listo para completar o editar directamente desde la interfaz web",
    body: `<p>Espacio preparado para añadir la descripción completa de este reino usando el botón de edición.</p>`,
    children: [
      {
        title: "Historia y Organización Civil",
        slug: "reino-10-historia",
        category: "Historia",
        body: `<p>Espacio preparado para añadir la descripción completa de este reino usando el botón de edición.</p>`,
      },
    ],
  },

  // ========================
  // MÓDULO: CASTAS (13 CASTAS)
  // ========================
  {
    module: "castas",
    title: "01. Enigma (Ψ)",
    slug: "casta-01-enigma",
    category: "Rama Alfa (Dominantes)",
    summary:
      "Casta Suprema / Dominante Absoluto (< 0,05 % población). Cúspide evolutiva con frecuencias vocales subsónicas, compatibilidad universal y Sobremarcaje.",
    body: `<p><strong>Clasificación:</strong> Casta Suprema / Dominante Absoluto &nbsp;|&nbsp; <strong>Frecuencia poblacional:</strong> &lt; 0,05 % de la población mundial</p>
<p>Cúspide evolutiva fuera de las restricciones binarias convencionales. Poseen frecuencias vocales subsónicas capaces de someter incluso a Alfas puros, compatibilidad reproductiva universal con todas las castas y la facultad exclusiva del Sobremarcaje.</p>
<h3>Biología y Anatomía</h3>
<p>Sistema endocrino de altísima potencia enzimática. Capaces de fecundar a cualquier casta (incluyendo Alfas, Betas, Omegas y variantes) y de anular o sobrescribir vínculos hormonales preexistentes.</p>
<h3>Voz de Mando</h3>
<p>Frecuencia subsónica de impacto neuroquímico profundo que afecta a todas las jerarquías, generando obediencia o parálisis incluso en individuos con alta resistencia.</p>
<h3>Marcaje (Sobremarcaje)</h3>
<p>Capacidad exclusiva de intervenir sobre glándulas ya marcadas por un Alfa, disolviendo la impronta anterior y fijando un vínculo permanente propio.</p>
<h3>Compatibilidad Reproductiva</h3>
<p>Universal (compatible con las 13 castas del sistema).</p>`,
  },
  {
    module: "castas",
    title: "02. Alfa (α)",
    slug: "casta-02-alfa",
    category: "Rama Alfa (Dominantes)",
    summary:
      "Alfa Estándar (~ 15 % población). Pilar dominante tradicional con constitución física superior, nudo funcional y marcajes permanentes.",
    body: `<p><strong>Clasificación:</strong> Alfa Estándar &nbsp;|&nbsp; <strong>Frecuencia poblacional:</strong> ~ 15 % de la población mundial</p>
<p>Pilar dominante tradicional del sistema A/B/O. Caracterizados por una constitución física superior, glándulas odoríferas de alta proyección territorial, tejido eréctil con formación de nudo y capacidad de establecer marcajes permanentes.</p>
<h3>Biología y Capacidades</h3>
<p>Musculatura densa, reflejos rápidos y glándulas cervicales/salivales especializadas en el marcaje permanente. Poseen tejido eréctil con nudo funcional.</p>
<h3>Feromonas y Rut</h3>
<p>Aromas intensos y territoriales. Experimentan ciclos de Rut periódicos con aumento de agresividad protectora y búsqueda reproductiva.</p>
<h3>Voz de Mando</h3>
<p>Proyección vocal dominante capaz de inmovilizar o someter instintivamente a Omegas estándar y Gamma.</p>
<h3>Compatibilidad Reproductiva</h3>
<p>Compatibles con Enigma, Omega, Sigma, Zeta, Lambda y Kappa. Incompatibles con Alfa, Delta, Gamma, Iota y la rama Beta.</p>`,
  },
  {
    module: "castas",
    title: "03. Delta (Δ)",
    slug: "casta-03-delta",
    category: "Rama Alfa (Dominantes)",
    summary:
      "Alfa Recesivo / Variante Dominante Atenuada (~ 3 % población). Marcajes temporales (6-12 meses) y compatibilidad con Gamma e Iota.",
    body: `<p><strong>Clasificación:</strong> Alfa Recesivo / Variante Dominante Atenuada &nbsp;|&nbsp; <strong>Frecuencia poblacional:</strong> ~ 3 % de la población mundial</p>
<p>Variante dentro de la rama Alfa con menor expresión territorial y hormonal. Pueden establecer marcajes temporales (6 a 12 meses) y poseen compatibilidad reproductiva con variantes como Gamma e Iota.</p>
<h3>Biología y Marcaje</h3>
<p>Conservan anatomía emisora con nudo funcional, pero sus enzimas salivales generan improntas temporales que se desvanecen entre 6 y 12 meses si no se renuevan.</p>
<h3>Voz de Mando</h3>
<p>Presente pero de menor alcance e intensidad que la de un Alfa estándar; ineficaz frente a Sigma, Beta y variantes resistentes.</p>
<h3>Compatibilidad Reproductiva</h3>
<p>Compatibles con Enigma, Omega, Gamma, Iota, Zeta, Lambda y Kappa. Incompatibles con Alfa, Delta, Sigma y rama Beta.</p>`,
  },
  {
    module: "castas",
    title: "04. Beta (β)",
    slug: "casta-04-beta",
    category: "Rama Beta (Neutrales)",
    summary:
      "Beta Estándar (~ 45 % población). Base demográfica sin glándulas feromonales activas ni Rut/Celo, inmunes a la Voz de Mando.",
    body: `<p><strong>Clasificación:</strong> Beta Estándar &nbsp;|&nbsp; <strong>Frecuencia poblacional:</strong> ~ 45 % de la población mundial</p>
<p>Base demográfica y estructural de la sociedad. Fisiología humana convencional sin glándulas feromonales activas ni ciclos secundarios de Rut o Celo, lo que les otorga plena autonomía frente a impulsos jerárquicos.</p>
<h3>Biología y Anatomía</h3>
<p>Anatomía reproductiva convencional según sexo biológico. Carecen de nudo, lubricación autónoma y glándulas odoríferas secundarias.</p>
<h3>Voz de Mando y Marcaje</h3>
<p>No sufren sometimiento biológico por Voz de Mando. No pueden marcar; únicamente pueden recibir un marcaje Enigma.</p>
<h3>Compatibilidad Reproductiva</h3>
<p>Compatibles con Enigma (Ψ), Beta (β), Epsilon (Ε) y Theta (Θ).</p>`,
  },
  {
    module: "castas",
    title: "05. Epsilon (Ε)",
    slug: "casta-05-epsilon",
    category: "Rama Beta (Neutrales)",
    summary:
      "Beta 'Cuasi-Alfa' (Minoría dentro de la rama Beta). Estabilidad metabólica, resistencia física y vínculo suave por mordida.",
    body: `<p><strong>Clasificación:</strong> Beta 'Cuasi-Alfa' &nbsp;|&nbsp; <strong>Frecuencia poblacional:</strong> Minoría dentro de la rama Beta</p>
<p>Variante Beta con expresión alfaide atenuada. Destacan por su extraordinaria estabilidad metabólica, alta resistencia física sostenida, feromonas tenues relajantes y capacidad de generar un vínculo suave por mordida.</p>
<h3>Biología y Ciclos</h3>
<p>Metabolismo de alta eficiencia. Carecen de Rut/Celo; experimentan fases de alineación endocrina cada 1 o 2 años sin pérdida de lucidez.</p>
<h3>Feromonas y Marcaje</h3>
<p>Emiten feromonas muy tenues y reconfortantes. Su mordida genera una ligera sincronización endocrina recíproca sin dominancia ni jerarquía.</p>
<h3>Compatibilidad Reproductiva</h3>
<p>Compatibles con Enigma (Ψ), Beta (β), Epsilon (Ε) y Theta (Θ) (y adaptación extrema casi nula con Zeta/Kappa).</p>`,
  },
  {
    module: "castas",
    title: "06. Theta (Θ)",
    slug: "casta-06-theta",
    category: "Rama Beta (Neutrales)",
    summary:
      "Beta 'Cuasi-Omega' (La expresión menos frecuente de la rama Beta). Especialización sensorial superior y vínculo sensorial por mordida.",
    body: `<p><strong>Clasificación:</strong> Beta 'Cuasi-Omega' &nbsp;|&nbsp; <strong>Frecuencia poblacional:</strong> La expresión menos frecuente de la rama Beta</p>
<p>Especialización sensorial y perceptiva de la rama Beta. Poseen agudeza visual, auditiva y olfativa superior, lectura precisa de microexpresiones y períodos trimestrales de introspección endocrina.</p>
<h3>Biología y Cognición</h3>
<p>Anatomía convencional con sistema nervioso hiperreceptivo y gran memoria asociativa. Sus fases trimestrales de introspección aumentan su sensibilidad sin nublar su juicio.</p>
<h3>Feromonas y Marcaje</h3>
<p>Producción feromonal condicional discreta. Su mordida genera un vínculo exclusivamente sensorial (ritmo cardíaco, temperatura y calma).</p>
<h3>Compatibilidad Reproductiva</h3>
<p>Compatibles con Enigma (Ψ), Beta (β), Epsilon (Ε) y Theta (Θ).</p>`,
  },
  {
    module: "castas",
    title: "07. Omega (Ω)",
    slug: "casta-07-omega",
    category: "Rama Omega (Receptivos)",
    summary:
      "Omega Estándar (~ 12 % población). Núcleo afectivo y reproductivo tradicional con ciclos de Celo, anidación y fijación de marcaje permanente.",
    body: `<p><strong>Clasificación:</strong> Omega Estándar &nbsp;|&nbsp; <strong>Frecuencia poblacional:</strong> ~ 12 % de la población mundial</p>
<p>Núcleo afectivo y reproductivo tradicional. Ambos sexos poseen útero y ovarios funcionales, glándulas lubricantes y glándulas cervicales diseñadas para fijar marcajes permanentes e impulsar instintos de anidación.</p>
<h3>Biología y Celo</h3>
<p>Maduración entre los 14-16 años. Ciclos de Celo mensuales o bimestrales de 3 a 5 días acompañados de neblina de Celo, alta fertilidad y fuerte instinto de anidación.</p>
<h3>Feromonas y Marcaje</h3>
<p>Aromas dulces y envolventes (jazmín, miel, durazno, vainilla). Fijan marcajes permanentes de Alfa/Enigma que estabilizan sus embarazos de 9 meses.</p>
<h3>Compatibilidad Reproductiva</h3>
<p>Compatibles con Enigma (Ψ), Alfa (α), Delta (Δ), Zeta (Ζ), Lambda (Λ) y Kappa (Κ).</p>`,
  },
  {
    module: "castas",
    title: "08. Sigma (Σ)",
    slug: "casta-08-sigma",
    category: "Rama Omega (Receptivos)",
    summary:
      "Omega Dominante (< 0,5 % población). Doble regulación glandular, inmunidad a la Voz de Mando de Alfas/Deltas y feromonas ofensivas.",
    body: `<p><strong>Clasificación:</strong> Omega Dominante &nbsp;|&nbsp; <strong>Frecuencia poblacional:</strong> &lt; 0,5 % de la población mundial</p>
<p>Omegas autónomos de doble regulación glandular. Pueden sellar completamente sus feromonas, controlar voluntariamente su esfínter cervical, proyectar feromonas ofensivas que inducen Rut prematuro y resistir la Voz de Mando.</p>
<h3>Biología y Resistencia</h3>
<p>Útero de paredes reforzadas y esfínter cervical voluntario. Resisten la Voz de Mando de Alfas y Deltas, y rechazan mordidas forzadas mediante inflamación glandular aguda.</p>
<h3>Feromonas Ofensivas y Celo</h3>
<p>Notas densas (mirra, cereza negra, ámbar, humo dulce). Pueden saturar receptores ajenos provocando Rut prematuro en Alfas/Deltas. Celo cada 6 meses (3 días) con 100% de lucidez.</p>
<h3>Compatibilidad Reproductiva</h3>
<p>Compatibles con Enigma (Ψ), Alfa (α), Zeta (Ζ), Lambda (Λ) y Kappa (Κ). Fertilidad selectiva vinculada a aceptación inmunológica.</p>`,
  },
  {
    module: "castas",
    title: "09. Gamma (Γ)",
    slug: "casta-09-gamma",
    category: "Rama Omega (Receptivos)",
    summary:
      "Omega Recesivo (~ 2 % población). Alta sensibilidad neuroendocrina, emisión continua de feromonas suaves y Celos irregulares.",
    body: `<p><strong>Clasificación:</strong> Omega Recesivo &nbsp;|&nbsp; <strong>Frecuencia poblacional:</strong> ~ 2 % de la población mundial</p>
<p>Variante recesiva de elevada sensibilidad neuroendocrina y constitución delicada. Sus glándulas cervicales carecen de cierre eficiente, emitiendo feromonas suaves de forma continua y experimentando Celos irregulares de 5 a 7 días.</p>
<h3>Biología y Vulnerabilidad</h3>
<p>Paredes uterinas delgadas (embarazos de alto riesgo) y secreción continua. Muy sensibles a la Voz de Mando, pudiendo sufrir bloqueos nerviosos ante proyecciones intensas.</p>
<h3>Feromonas y Marcaje</h3>
<p>Aromas suaves (azahar, algodón de azúcar, pera dulce, lluvia) con efecto sedante leve. El marcaje permanente de un Alfa o Enigma estabiliza su sistema endocrino.</p>
<h3>Compatibilidad Reproductiva</h3>
<p>Compatibles con Delta (Δ), Zeta (Ζ), Lambda (Λ) y Kappa (Κ). Incompatibles reproductivamente con Alfa y Enigma.</p>`,
  },
  {
    module: "castas",
    title: "10. Iota (Ι)",
    slug: "casta-10-iota",
    category: "Rama Omega (Receptivos)",
    summary:
      "Variante Gamma / Neutralizador Biológico (< 0,1 % población). Absorben y metabolizan feromonas ambientales y son inmunes a la Voz de Mando.",
    body: `<p><strong>Clasificación:</strong> Variante Gamma / Neutralizador Biológico &nbsp;|&nbsp; <strong>Frecuencia poblacional:</strong> &lt; 0,1 % de la población mundial</p>
<p>Mutación derivada de linajes Gamma con flujo glandular invertido: en lugar de emitir feromonas, sus glándulas absorben y metabolizan las feromonas del ambiente, volviéndolos inmunes a la Voz de Mando.</p>
<h3>Mecanismo de Absorción y Purga</h3>
<p>Captan moléculas feromonales suspendidas en el aire y las procesan hepáticamente. Carecen de Rut/Celo; ante sobrecarga química atraviesan una 'fase de purga' de 12 a 24 horas.</p>
<h3>Inmunidad y Marcaje</h3>
<p>Inmunidad neurológica total a la Voz de Mando. Neutralizan las enzimas de marcaje de Alfas convencionales; solo Enigma o Kappa logran consolidar vínculos estables.</p>
<h3>Compatibilidad Reproductiva</h3>
<p>Compatibles con Enigma (Ψ), Delta (Δ), Kappa (Κ) y la rama Beta (β, Ε, Θ), aunque con fertilidad extremadamente baja.</p>`,
  },
  {
    module: "castas",
    title: "11. Zeta (Ζ)",
    slug: "casta-11-zeta",
    category: "Rama Zeta (Duales / Camaleónicos)",
    summary:
      "Zeta / Camaleónica (~ 0,3 % población). Plasticidad endocrina dual: alternan entre fase emisora y receptiva, con marcaje mimético.",
    body: `<p><strong>Clasificación:</strong> Zeta / Camaleónica &nbsp;|&nbsp; <strong>Frecuencia poblacional:</strong> ~ 0,3 % de la población mundial</p>
<p>Rama evolutiva independiente con plasticidad endocrina dual. Poseen tejido eréctil con nudo y útero latente activable, permitiéndoles reorganizar temporalmente su fisiología para adaptarse a casi cualquier casta.</p>
<h3>Sistema Dual y Ciclos</h3>
<p>Alternan entre fase emisora (Rut) y receptiva (Celo) cada 4-5 meses (3 días), conservando ~75% de lucidez. Su útero latente puede activarse incluso fuera de Celo según las necesidades reproductivas.</p>
<h3>Marcaje Mimético</h3>
<p>Generan vínculos empáticos recíprocos sin dominancia que duran aproximadamente 6 meses y requieren renovación periódica.</p>
<h3>Compatibilidad Reproductiva</h3>
<p>Compatibles con Enigma, Alfa, Delta, Sigma, Omega, Gamma, Iota (y Beta/Epsilon/Theta bajo adaptación). Incompatibles con Zeta, Lambda y Kappa.</p>`,
  },
  {
    module: "castas",
    title: "12. Lambda (Λ)",
    slug: "casta-12-lambda",
    category: "Rama Zeta (Duales / Camaleónicos)",
    summary:
      "Cuasi-Zeta / Control Químico Refinado (< 0,08 % población). Control feromonal absoluto hasta volverse indetectables y voz armónica.",
    body: `<p><strong>Clasificación:</strong> Cuasi-Zeta / Control Químico Refinado &nbsp;|&nbsp; <strong>Frecuencia poblacional:</strong> &lt; 0,08 % de la población mundial</p>
<p>Especialización de la línea Zeta que sacrifica velocidad de adaptación física a cambio de un control feromonal absoluto: pueden suprimir su aroma hasta volverse indetectables sin desgaste físico.</p>
<h3>Control Feromonal y Voz</h3>
<p>Modulan o anulan voluntariamente sus notas aromáticas (pino blanco, eucalipto, pimienta rosa, lluvia sobre piedra). Emiten una vibración vocal grave y armónica que relaja sin someter.</p>
<h3>Ciclos y Marcaje</h3>
<p>Ciclos alternantes cada 5 meses (48-72 horas) con plena lucidez. Establecen vínculos de resonancia endocrina duraderos sin anular la autonomía de la pareja.</p>
<h3>Compatibilidad Reproductiva</h3>
<p>Compatibles con Enigma, Alfa, Delta, Sigma, Omega y Gamma. Incompatibles con rama Zeta, Iota y rama Beta.</p>`,
  },
  {
    module: "castas",
    title: "13. Kappa (Κ)",
    slug: "casta-13-kappa",
    category: "Rama Zeta (Duales / Camaleónicos)",
    summary:
      "Zeta de Polimarcaje (< 0,08 % población). Glándulas cervicales multicámara capaces de sostener múltiples improntas simultáneas.",
    body: `<p><strong>Clasificación:</strong> Zeta de Polimarcaje &nbsp;|&nbsp; <strong>Frecuencia poblacional:</strong> &lt; 0,08 % de la población mundial</p>
<p>Variante única con glándulas cervicales multicámara capaces de recibir, almacenar y sostener múltiples improntas simultáneas sin rechazo hormonal, además de armonizar feromonalmente a los miembros de su red.</p>
<h3>Glándulas Multicámara y Polimarcaje</h3>
<p>Cada cámara glandular fija una marca independiente de forma casi permanente sin desplazar las anteriores, permitiendo vínculos recíprocos individuales con varios compañeros.</p>
<h3>Armonización Feromonal y Ciclos</h3>
<p>Aromas cálidos (higo, leche de almendras, musgo blanco, manzanilla) que amortiguan choques territoriales entre Alfas vinculados. Ciclos cada 4 meses (~80% lucidez) y gestación de 8 meses y medio.</p>
<h3>Compatibilidad Reproductiva</h3>
<p>Compatibles con Enigma, Alfa, Delta, Sigma, Omega, Gamma, Iota (única Zeta compatible con Iota) y rama Beta bajo adaptación. Incompatibles con Zeta, Lambda y Kappa.</p>`,
  },
];
