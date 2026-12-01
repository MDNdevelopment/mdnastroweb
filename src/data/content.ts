export const WHATSAPP_NUMBER = '584246090464';
export const PHONE_DISPLAY = '+58 424-6090464';

export const waLink = (text?: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

export const wallTags = [
  ['Reels', '#2a2d52', 'reels.webp'], ['Carrusel', '#4a2e2a', 'carrusel.webp'], ['Campaña', '#2a4a3a', 'campana.webp'],
  ['Branding', '#52472a', 'branding.webp'], ['Cocktail', '#3a2a4a', 'cocktail.webp'], ['Deportes', '#2a3d52', 'deportes.webp'],
  ['Lanzamiento', '#522a3a', 'lanzamiento.webp'], ['Retail', '#2f3a2a', 'retail.webp'], ['Inmobiliaria', '#2a4a4a', 'inmobiliaria.webp'],
  ['Salud', '#3a3a52', 'salud.webp'], ['Gastronomía', '#4a3a2a', 'gastronomia.webp'], ['Eventos', '#2a2a4a', 'eventos.webp'],
] as [string, string, string | undefined][];

export const helpItems = [
  { title: 'Analizamos', desc: 'Estudiamos tu marca y tu mercado para definir la web y la presencia digital que necesitas.' },
  { title: 'Construimos', desc: 'Desarrollamos tu página web y presencia digital a medida, rápida y lista para vender.' },
  { title: 'Fidelizamos', desc: 'Creamos una identidad gráfica sólida y coherente que hace que tus clientes te reconozcan y vuelvan.' },
  { title: 'Convertimos', desc: 'Optimizamos cada pieza y llamada a la acción para convertir visitas en clientes.' },
];

export const services: { tag: string; title: string; desc: string; image: string; alt: string; href?: string; srText?: string }[] = [
  {
    tag: 'Desarrollo a medida',
    title: 'Plataformas y proyectos web',
    desc: 'Diseño y desarrollo de páginas web a medida: landing pages y sitios corporativos, desde sitios web hasta aplicaciones y herramientas interactivas que facilitan la experiencia del usuario y optimizan la gestión de tu negocio.',
    image: 'web.webp',
    alt: 'Diseño y desarrollo de páginas web — MDN Publicidad',
    href: '/paginas-web/',
    srText: 'Planes de páginas web desde $600: Landing y Web corporativa — con hosting, dominio y soporte incluidos.',
  },
  {
    tag: 'Estrategia & contenido',
    title: 'Gestión de redes sociales',
    desc: 'Analizamos tu marca y el mercado para desarrollar planes personalizados que maximizan el impacto de cada campaña, ya sea en redes sociales o en otras plataformas digitales. Desde la creación de contenido hasta la comprensión de resultados, optimizamos cada paso para maximizar tu impacto digital.',
    image: 'redes-sociales.webp',
    alt: 'Gestión de redes sociales para marcas — MDN Publicidad',
    href: '/gestion-de-redes-sociales/',
    srText: 'Planes de gestión de redes sociales: MDN Lite, MDN Plus y MDN Premium.',
  },
  {
    tag: 'Identidad visual',
    title: 'Branding y diseño gráfico',
    desc: 'Creamos identidades visuales fuertes y coherentes que reflejan la esencia de tu marca, fortaleciendo el reconocimiento y la confianza de tus clientes. Nuestro equipo de diseñadores desarrolla piezas gráficas atractivas para todas tus necesidades online y offline.',
    image: 'branding.webp',
    alt: 'Branding y diseño gráfico de identidad visual — MDN Publicidad',
  },
  {
    tag: 'Video 2D · 3D · Motion',
    title: 'Producciones audiovisuales',
    desc: 'Organizamos contenidos audiovisuales profesionales que conectan emocionalmente con tu audiencia. Videos corporativos 2D y 3D, promocionales y animaciones que potencian tu storytelling y aumentan la visibilidad.',
    image: 'audiovisual.webp',
    alt: 'Producción audiovisual y animación 2D y 3D — MDN Publicidad',
  },
  {
    tag: 'Consultoría continua',
    title: 'Asesoría y acompañamiento',
    desc: 'Proporcionamos asesoría personalizada para brindarte las tácticas más adecuadas que te permitan alcanzar tus objetivos. Nuestro equipo está a tu disposición para orientarte en cada fase del proceso y, si lo deseas, acompañarte en la ejecución.',
    image: 'asesoria.webp',
    alt: 'Asesoría y acompañamiento en estrategia digital — MDN Publicidad',
  },
];

export const paginasWebPlanes = [
  {
    nombre: 'Landing',
    precio: '$600',
    precioNota: 'pago único',
    resumen: 'Una sola página para que te contacten.',
    entrega: '3 días',
    mensualidad: '$50/mes',
    features: [
      'Hosting, dominio y SSL incluidos',
      'Respaldos periódicos',
      '2 cambios menores al mes',
    ],
    idealPara: 'Profesionales, campañas de pauta, un solo servicio',
    destacado: false,
  },
  {
    nombre: 'Web corporativa',
    precio: '$2.500',
    precioNota: 'pago único',
    resumen: 'Inicio + 4 secciones para mostrar tu empresa.',
    entrega: '15 días',
    mensualidad: '$50/mes',
    features: [
      'Todo lo de Landing',
      'Inicio + 4 secciones',
      'Diseño a medida para tu empresa',
    ],
    idealPara: 'Clínicas, restaurantes, inmobiliarias, constructoras',
    destacado: true,
  },
  {
    nombre: 'Sistema',
    precio: 'desde $2.500',
    precioNota: 'a medida',
    resumen: 'Web + panel de control para gestionar contenido, reservas o usuarios.',
    entrega: '30 días',
    mensualidad: '$90/mes',
    features: [
      'Todo lo anterior',
      'Panel de control + base de datos',
      'Soporte del panel (2 h/mes)',
    ],
    idealPara: 'Catálogos, reservas de citas, portales de clientes',
    destacado: false,
    oculto: true, // Plan oculto temporalmente; cambiar a false para volver a mostrarlo
  },
] as const;

export type Red = 'instagram' | 'facebook' | 'tiktok' | 'linkedin' | 'youtube';

export const redesPlanes: {
  nombre: string;
  precio: string;
  precioNota: string;
  resumen: string;
  redes: { red: Red; texto: string }[];
  incluye: string[];
  destacado: boolean;
}[] = [
  {
    nombre: 'MDN Lite',
    precio: '$550',
    precioNota: 'al mes',
    resumen: 'Manejo base de tus redes para empezar a construir comunidad.',
    redes: [
      { red: 'instagram', texto: '4 publicaciones a la semana entre post y reels' },
      { red: 'facebook', texto: 'Creación de fan page (si no tienes) y posteo automático desde Instagram' },
    ],
    incluye: [
      'Seguimiento y gestión de la comunidad',
      'Calendario mensual de contenidos',
      '1 pauta de fotos o videos al mes (no incluye modelo)',
      'Entrega y puesta en marcha de estrategia inicial + acciones',
      'Configuración de cuenta de Facebook Ads y puesta en marcha de publicidad mensual (no incluye presupuesto)',
    ],
    destacado: false,
  },
  {
    nombre: 'MDN Plus',
    precio: '$750',
    precioNota: 'al mes',
    resumen: 'Más frecuencia, TikTok y WhatsApp Business configurado.',
    redes: [
      { red: 'instagram', texto: 'Post y reels diarios o interdiarios, según la estrategia' },
      { red: 'facebook', texto: 'Fan page y posteo automático desde Instagram' },
      { red: 'tiktok', texto: 'Contenidos con personalidad de marca para potenciar tu comunidad, 4 publicaciones al mes' },
    ],
    incluye: [
      'Seguimiento y gestión de la comunidad',
      '2 pautas de fotos o videos al mes: una para Instagram y otra para TikTok (no incluye modelo)',
      'Entrega y puesta en marcha de estrategia inicial + acciones',
      'Configuración, actualización y monitoreo inicial de WhatsApp Business (catálogo, respuestas rápidas, atención al cliente)',
      'Configuración de cuenta de Facebook Ads y puesta en marcha de publicidad mensual (no incluye presupuesto)',
    ],
    destacado: true,
  },
  {
    nombre: 'MDN Premium',
    precio: '$1.000',
    precioNota: 'al mes',
    resumen: 'Presencia completa en cinco plataformas con ads y material POP.',
    redes: [
      { red: 'instagram', texto: 'Post, reels e historias diarios o interdiarios, según la estrategia' },
      { red: 'facebook', texto: 'Fan page y posteo automático desde Instagram' },
      { red: 'tiktok', texto: 'Contenidos con personalidad de marca, 8 publicaciones al mes' },
      { red: 'linkedin', texto: 'Una publicación semanal' },
      { red: 'youtube', texto: 'Creación y optimización del perfil, con contenidos coherentes para la plataforma' },
    ],
    incluye: [
      'Seguimiento y gestión de la comunidad',
      '3 pautas de fotos o videos al mes (no incluye modelo)',
      'Entrega y puesta en marcha de estrategia inicial + acciones',
      'Diseño de hasta 2 piezas de material POP en pequeña escala',
      'Configuración, actualización y monitoreo inicial de WhatsApp Business (catálogo, respuestas rápidas, atención al cliente efectiva)',
      'Desarrollo, creación de piezas y puesta en marcha de Ads en las plataformas, según tus objetivos de mercado y tu presupuesto',
    ],
    destacado: false,
  },
];

export const redesPorQue = [
  'Más de 16 años impulsando y creando marcas nacionales e internacionales.',
  'La agencia de publicidad con la estructura y el equipo más grande del occidente del país.',
  'Liderazgo creativo en gestión de redes, identidades visuales, producciones audiovisuales, proyectos web, asesorías y acompañamientos.',
  'Compromiso con la profesionalización de nuestros clientes (organización y capacitación) y con la optimización constante de nuestro trabajo mediante indicadores de gestión.',
];

export const proyectos = [
  {
    nombre: 'Da Vinci Ristorante',
    categoria: 'RESTAURANTE · GASTRONOMÍA',
    descripcion: 'Restaurante italiano en Maracaibo desde 1996: web con menú, reserva por WhatsApp y presencia de marca a la altura de su cocina.',
    url: 'davinci-nueva.netlify.app',
    imagen: 'https://res.cloudinary.com/mdnclientes/image/upload/v1785513159/clientes/proyectos/davinci-ristorante.png',
    alt: 'Captura de la página web de Da Vinci Ristorante',
  },
  {
    nombre: 'Nuvitt',
    categoria: 'CATÁLOGO · SALUD',
    descripcion: 'Suplementos vitamínicos certificados por la FDA: catálogo por objetivo de salud, ficha de producto y disponibilidad en farmacias.',
    url: 'nuvitt.com',
    imagen: 'https://res.cloudinary.com/mdnclientes/image/upload/v1785513898/clientes/proyectos/nuvitt.png',
    alt: 'Captura de la página web de Nuvitt',
  },
  {
    nombre: 'TurboPre',
    categoria: 'CORPORATIVA · INDUSTRIAL',
    descripcion: 'Mantenimiento y soporte técnico para turbinas y equipos rotativos: presencia corporativa, servicios y captación de clientes industriales.',
    url: 'turbopre.com',
    imagen: 'https://res.cloudinary.com/mdnclientes/image/upload/v1785513897/clientes/proyectos/turbopre.png',
    alt: 'Captura de la página web de TurboPre',
  },
] as const;

export const homeFaqs = [
  {
    q: '¿Cuánto cuesta una página web?',
    a: '$600 una landing page y $2.500 una web corporativa. Todos incluyen hosting, dominio, SSL y soporte.',
  },
  {
    q: '¿Cuánto tardan en entregar?',
    a: 'Una landing se entrega en 3 días y una web corporativa en 15, dependiendo del alcance del proyecto.',
  },
  {
    q: '¿El hosting y el dominio están incluidos?',
    a: 'Sí. Todos los planes incluyen hosting, dominio, certificado SSL y respaldos periódicos, con una mensualidad de soporte y mantenimiento.',
  },
  {
    q: '¿Trabajan con clientes fuera de Venezuela?',
    a: 'Sí. Tenemos sedes en Maracaibo (Venezuela), Santiago (Chile) y Miami (Estados Unidos), y trabajamos con marcas de forma remota.',
  },
  {
    q: '¿Qué incluye la gestión de redes sociales?',
    a: 'Tenemos tres planes: MDN Lite, MDN Plus y MDN Premium. Incluyen estrategia inicial, calendario de contenidos, publicaciones en Instagram, Facebook, TikTok, LinkedIn o YouTube según el plan, gestión de la comunidad y puesta en marcha de publicidad.',
  },
  {
    q: '¿Ofrecen soporte después de la entrega?',
    a: 'Sí. Para páginas web, cada plan incluye una mensualidad de soporte y mantenimiento que cubre actualizaciones, respaldos y acompañamiento.',
  },
];

export const brands: { name: string; logo: string; scale?: number }[] = [
  { name: 'udo', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1784917571/clientes/10_kf689r.webp', scale: 1.06 },
  { name: 'vettal', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1784917571/clientes/11_fi3uin.webp', scale: 1.02 },
  { name: 'vin store', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1784917572/clientes/12_lucuqa.webp', scale: 1.15 },
  { name: 'blu', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1784917572/clientes/13_ousmnz.webp', scale: 1.15 },
  { name: 'comesaña', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1784917572/clientes/14_khveib.webp', scale: 0.84 },
  { name: 'credimara', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1784917573/clientes/15_hjfjl9.webp', scale: 1.15 },
  { name: 'fein kaffee', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1784917573/clientes/16_nahobx.webp', scale: 0.86 },
  { name: 'innocens', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1784917573/clientes/17_qmxcno.webp', scale: 0.97 },
  { name: 'comsalud', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1784917573/clientes/18_egwwre.webp', scale: 1.15 },
  { name: 'dahilmar saez', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1784917571/clientes/1_o8fx09.webp', scale: 0.86 },
  { name: 'one pizza', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1784917573/clientes/20_id27ox.webp', scale: 0.99 },
  { name: 'remax hogar', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1784917571/clientes/2_ja1fis.webp', scale: 1.1 },
  { name: 'andiamo', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1784917572/clientes/3_c5t47s.webp', scale: 1.11 },
  { name: 'alpitech', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1784917571/clientes/4_tik6mc.webp', scale: 1.1 },
  { name: 'regalado', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1784917572/clientes/6_tdcwbg.webp', scale: 1.1 },
  { name: 'superfina', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1784917572/clientes/7_tu8zmf.webp', scale: 1.11 },
  { name: 'alsa import', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1784917580/clientes/Logo-ALSA.png_jr6out.webp', scale: 0.78 },
  { name: 'davinci cafe', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1784917574/clientes/Logo-DA-VINCI-CAFE.png_u54ed7.webp', scale: 1.15 },
  { name: 'davinci', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1784917573/clientes/Logo-DA-VINCI-DAL-1996.png_hiafq0.webp', scale: 1.15 },
  { name: 'mdn academy', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1784917586/clientes/Logo-academy.png_xd5xry.webp', scale: 0.76 },
  { name: 'bestronger', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1784917579/clientes/Logo-be-stronger.png_pkg0fi.webp', scale: 1.12 },
  { name: 'encco', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1784917580/clientes/Logo-encco.png_e7uskz.webp', scale: 1.15 },
  { name: 'flamingo', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1784917579/clientes/Logo-flamingo.png_cusew1.webp', scale: 0.98 },
  { name: 'gelarttesano', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1784917586/clientes/Logo-gelartesano.png_jsoupe.webp', scale: 0.6 },
  { name: 'tu digistore', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1785253763/clientes/01_tu_digistore_mcfre4.webp', scale: 1.15 },
  { name: 'cow rodizio', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1785253763/clientes/02_cow_rodizio_esngzn.webp', scale: 1.03 },
  { name: 'autoteke', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1785253764/clientes/04_autoteke_efdk4r.webp', scale: 1.14 },
  { name: 'cow carnicería', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1785253764/clientes/05_cow_carniceria_skvbje.webp', scale: 0.92 },
  { name: 'capitas', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1785253765/clientes/06_capitas_j84qlq.webp', scale: 0.72 },
  { name: 'san lucas', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1785253765/clientes/07_san_lucas_k44zwg.webp', scale: 1.15 },
  { name: 'maxxis', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1785262393/clientes/01_MAXXIS_gris_khth7g.png', scale: 1.09 },
  { name: 'maderas adidas', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1785262394/clientes/02_MADERAS_ADIDAS_gris_bs7li3.png', scale: 1.15 },
  { name: 'liderwest', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1785262393/clientes/03_LIDERWEST_gris_n91e78.png', scale: 1.15 },
  { name: 'los angeles', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1785262394/clientes/05_LOS_ANGELES_gris_wokngo.png', scale: 0.95 },
  { name: 'inspira', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1785262395/clientes/06_INSPIRA_gris_kixg7p.png', scale: 1.15 },
  { name: 'flexmed', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1785262396/clientes/07_FLEXMED_gris_qykppe.png', scale: 1.15 },
  { name: 'energon', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1785262396/clientes/08_ENERGON_gris_ckfq2f.png', scale: 0.66 },
  { name: 'el complejo', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1785262397/clientes/09_EL_COMPLEJO_gris_rbghz3.png', scale: 1.15 },
  { name: 'dr machado', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1785262397/clientes/10_DR_MACHADO_gris_c2qghj.png', scale: 1.15 },
  { name: 'tienda del pintor', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1785262371/clientes/tienda_del_pintor.png', scale: 0.78 },
  { name: 'punto fit', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1785339688/clientes/01_punto_fit_gris_p2nkya.png', scale: 1.15 },
  { name: 'turbopre', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1785339689/clientes/03_turbopre_gris_hgtien.png', scale: 1.15 },
  { name: 'taller elite', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1785339689/clientes/04_taller_elite_gris_tuegu2.png', scale: 0.76 },
  { name: 'smashack', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1785339691/clientes/06_smashack_gris_cbh6u2.png', scale: 0.77 },
  { name: 'push', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1785339691/clientes/07_push_gris_qalzei.png', scale: 1.11 },
  { name: 'protein', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1785339692/clientes/08_protein_gris_enrq0r.png', scale: 1.15 },
  { name: 'nuvitt', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1785339693/clientes/09_nuvitt_gris_ibi6lm.png', scale: 1.15 },
  { name: 'tiendas montaña', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1785339693/clientes/10_tiendas_montana_gris_oyojqx.png', scale: 0.9 },
  { name: 'cei', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1795462437/clientes/cei_gris.png', scale: 1.1 },
  { name: 'reparveca', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1795462443/clientes/reparveca_gris.png', scale: 1.15 },
  { name: 'udimed', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1795462446/clientes/udimed_gris.png', scale: 0.95 },
  { name: 'queso muu', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1795462442/clientes/queso_muu_gris.png', scale: 0.68 },
  { name: 'ruedas dario', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1795462444/clientes/ruedas_dario_gris.png', scale: 1.15 },
  { name: 'time market', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1795462445/clientes/time_market_gris.png' },
  { name: 'lavoflux', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1795462440/clientes/lavoflux_gris.png', scale: 1.15 },
  { name: 'bellezza', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1795462436/clientes/bellezza_gris.png', scale: 0.86 },
  { name: 'minipets', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1795462440/clientes/minipets_gris.png', scale: 1.09 },
  { name: 'pli', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1795462441/clientes/pli_gris.png', scale: 0.72 },
  { name: 'la chama de los implementos', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1795462439/clientes/la_chama_gris.png', scale: 0.63 },
  { name: 'brio', logo: '/assets/clientes/brio_gris.webp', scale: 0.6 },
  { name: 'ams', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1795543995/clientes/ams_gris.png', scale: 0.86 },
  { name: 'mg', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1795543996/clientes/mg_gris.png', scale: 0.66 },
  { name: '21st century', logo: '/assets/clientes/century21_gris.webp', scale: 0.8 },
  { name: 'ritmitwins', logo: '/assets/clientes/ritmitwins_gris.webp', scale: 0.8 },
  { name: 'dra. daniella negrette', logo: '/assets/clientes/dr_negrette_gris.webp', scale: 0.82 },
  { name: 'agroláctea laureles', logo: '/assets/clientes/laureles_gris.webp', scale: 1.04 },
  { name: 'maxus', logo: '/assets/clientes/maxus_gris.webp', scale: 0.91 },
  { name: 'zurca', logo: '/assets/clientes/zurca_gris.webp', scale: 1.11 },
  { name: 'fernando balza', logo: 'https://res.cloudinary.com/mdnclientes/image/upload/v1795462438/clientes/fernando_balza_gris.png', scale: 0.6 },
];

export const serviceChips = ['Web & apps', 'Gestión de redes', 'Branding & diseño', 'Audiovisual', 'Asesoría'];

export const stats = [
  { value: 100, label: 'Identidades visuales desarrolladas' },
  { value: 500, label: 'Marcas acompañadas en su transformación digital' },
  { value: 15, label: 'Años creando e impulsando marcas' },
];
