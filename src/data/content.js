// Contenido de la landing page de Zavefy.
// Separado de los componentes para poder editar copy/datos sin tocar markup.

export const NAV_LINKS = [
  { href: "#soluciones", label: "Soluciones" },
  { href: "#pos", label: "Zavefy POS" },
  { href: "#desarrollo", label: "Desarrollo" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#faq", label: "Preguntas frecuentes" },
];

// Sección "Soluciones" — las áreas en las que trabaja Zavefy como empresa
// de tecnología, no solo el producto POS.
export const SOLUTIONS = [
  {
    icon: "Globe",
    title: "Sistemas Web",
    desc: "Soluciones web modernas adaptadas a las necesidades de cada negocio o profesional.",
    color: "var(--color-primary)",
    bg: "var(--color-primary-soft)",
  },
  {
    icon: "Smartphone",
    title: "Aplicaciones Móviles",
    desc: "Aplicaciones móviles diseñadas para resolver necesidades reales.",
    color: "var(--color-purple)",
    bg: "var(--color-purple-soft)",
  },
  {
    icon: "SlidersHorizontal",
    title: "Software a Medida",
    desc: "Desarrollamos soluciones personalizadas para procesos específicos.",
    color: "var(--color-gold)",
    bg: "var(--color-gold-soft)",
  },
  {
    icon: "Layers",
    title: "Productos Digitales",
    desc: "Creamos nuestros propios productos tecnológicos para resolver problemas reales.",
    color: "var(--color-green)",
    bg: "var(--color-green-soft)",
  },
];

// Funcionalidades reales de Zavefy POS (verificadas contra los controladores
// del backend: SaleController, ProductController, InventoryController,
// CatalogController, OpportunityController, DashboardController,
// ConfigurationController).
export const STATS = [
  { value: "10+", label: "Negocios activos" },
  { value: "S/ 10K+", label: "Gestionados al mes" },
  { value: "99.9%", label: "Disponibilidad" },
  { value: "24/7", label: "Soporte" },
];

export const POS_FEATURES = [
  {
    icon: "Zap",
    title: "Punto de venta rápido",
    desc: "Registra ventas en segundos con boleta, factura o ticket, desde el celular o la compu.",
    color: "var(--color-primary)",
    bg: "var(--color-primary-soft)",
  },
  {
    icon: "Package",
    title: "Control de inventario",
    desc: "Ajusta y da seguimiento a tu stock, con historial completo de cada movimiento.",
    color: "var(--color-green)",
    bg: "var(--color-green-soft)",
  },
  {
    icon: "MessageCircle",
    title: "Catálogo con pedidos",
    desc: "Comparte tu catálogo online, tus clientes arman su carrito y el pedido llega por WhatsApp.",
    color: "var(--color-whatsapp)",
    bg: "var(--color-whatsapp-soft)",
  },
  {
    icon: "Target",
    title: "Oportunidades de venta",
    desc: "Da seguimiento a tus clientes potenciales antes de que se enfríen, con tablero visual.",
    color: "var(--color-purple)",
    bg: "var(--color-purple-soft)",
  },
  {
    icon: "BarChart3",
    title: "Reportes en tiempo real",
    desc: "Ve tus ingresos, productos top y tendencias del negocio sin hacer un solo cálculo.",
    color: "var(--color-gold)",
    bg: "var(--color-gold-soft)",
  },
  {
    icon: "Wallet",
    title: "Pagos con Yape",
    desc: "Configura tu cuenta Yape y acepta pagos digitales directo desde el punto de venta.",
    color: "var(--color-primary)",
    bg: "var(--color-primary-soft)",
  },
];

export const BUSINESS_TYPES = [
  {
    icon: "Store",
    emoji: "🏪",
    title: "Bodegas",
    desc: "Lleva el control de tu venta diaria y tu stock sin depender del cuaderno.",
  },
  {
    icon: "ShoppingCart",
    emoji: "🛒",
    title: "Minimarkets",
    desc: "Gestiona más productos, más movimiento y más de un punto de venta con orden.",
  },
  {
    icon: "Briefcase",
    emoji: "🏬",
    title: "Pequeños negocios",
    desc: "Digitaliza tus ventas y tu inventario, sin importar el rubro en el que operes.",
  },
  {
    icon: "Laptop",
    emoji: "💻",
    title: "Profesionales independientes",
    desc: "Impulsa tu trabajo con una solución digital hecha a tu medida: web, catálogo o sistema propio.",
  },
];

export const DEV_SERVICES = [
  { icon: "Globe", title: "Desarrollo web" },
  { icon: "Smartphone", title: "Aplicaciones móviles" },
  { icon: "Building2", title: "Software empresarial" },
  { icon: "Link2", title: "APIs y backend" },
  { icon: "Workflow", title: "Automatización de procesos" },
  { icon: "Puzzle", title: "Integraciones" },
];

// Sección "Proyectos" — casos reales desarrollados por Zavefy para clientes.
// Para agregar un nuevo proyecto, añade un objeto más a este array; la
// sección y la grilla de tarjetas se adaptan automáticamente.
//
// Cada proyecto usa `images` (un array) para mostrar un carrusel automático
// en la tarjeta. Si solo tienes una captura, deja el array con un solo
// elemento y la tarjeta mostrará esa única imagen sin carrusel.
//
// Pendiente de completar con datos reales:
//   - technologies: reemplaza los placeholders por el stack real usado.
export const PROJECTS = [
  {
    id: "imprenta-branding-landing",
    name: "Landing Page para negocio de impresión y branding",
    category: "Desarrollo web",
    description:
      "Diseño y desarrollo de una landing page para un negocio especializado en impresión y creación de productos personalizados para marcas. El objetivo fue presentar sus servicios de forma clara y profesional y facilitar el contacto con potenciales clientes.",
    type: "Landing Page",
    client: "Creativision RV S.A.C",
    developedBy: "Zavefy",
    // TODO: reemplazar por las tecnologías reales utilizadas en este proyecto.
    technologies: ["Tecnología 1", "Tecnología 2"],
    images: [
      "/projects/project-01/project-image-1.png",
      "/projects/project-01/project-image-2.png",
      "/projects/project-01/project-image-3.png",
      "/projects/project-01/project-image-4.png",
      "/projects/project-01/project-image-5.png",
      "/projects/project-01/project-image-6.png",
      "/projects/project-01/project-image-7.png",
    ],
    link: "https://creativisionrv.com.pe/",
    completed: true,
  },
];

export const STEPS = [
  {
    n: "1",
    title: "Entendemos",
    desc: "Conocemos tu problema y tus necesidades.",
  },
  {
    n: "2",
    title: "Diseñamos",
    desc: "Definimos una solución adecuada para tu proyecto.",
  },
  {
    n: "3",
    title: "Desarrollamos",
    desc: "Construimos la solución utilizando tecnologías modernas.",
  },
  {
    n: "4",
    title: "Lanzamos",
    desc: "Ponemos el producto en funcionamiento y continuamos mejorándolo.",
  },
];

export const TESTIMONIALS = [
  {
    name: "Rivaldo",
    business: "Gerente de Creativision",
    quote:
      "Antes no tenía una página que ayudara a generar confianza en mis clientes, y tampoco podían acceder fácilmente a los productos que ofrecía como empresa. La página resolvió esta problemática, ya que ahora muestra la variedad de productos que ofrecemos y permite a los clientes descubrir más opciones de las que buscaban inicialmente. Sí recomendaría el trabajo realizado por Zavefy.",
    rating: 5,
  },
  {
    name: "Carlos Injante",
    business: "Bodega San Martín",
    quote:
      "El catálogo con WhatsApp cambió mi negocio. Los clientes piden directo desde el celular y yo solo confirmo el pedido.",
    rating: 5,
  },
  {
    name: "Andrea Fernández",
    business: "Cadena Dulce Hogar",
    quote:
      "Empezamos a usar Zavefy POS en una tienda y hoy administramos nuestras ventas e inventario sin dolores de cabeza.",
    rating: 5,
  },
];

export const FAQS = [
  {
    q: "¿Qué es Zavefy?",
    a: "Zavefy es una marca de software enfocada en crear soluciones digitales para negocios y profesionales independientes. Contamos con productos propios como Zavefy POS y también desarrollamos sistemas web, aplicaciones móviles y software a medida.",
  },
  {
    q: "¿Necesito internet todo el tiempo para usar Zavefy POS?",
    a: "Zavefy POS está diseñado para funcionar con las condiciones habituales de conexión de un negocio. Algunas funciones requieren conexión para sincronizar información y mantener los datos actualizados.",
  },
  {
    q: "¿Cómo funciona el pago único de Zavefy POS?",
    a: "Pagas una sola vez por la licencia del sistema y puedes comenzar a utilizarlo sin una mensualidad obligatoria. Las condiciones de soporte, actualizaciones o servicios adicionales pueden variar según el plan o la solución contratada.",
  },
  {
    q: "¿Zavefy POS sirve para una bodega o pequeño negocio?",
    a: "Sí. Zavefy POS está pensado para pequeños negocios que necesitan una forma sencilla de gestionar sus ventas, productos y operaciones diarias.",
  },
  {
    q: "¿Zavefy solo desarrolla el POS o también hace proyectos a medida?",
    a: "Zavefy POS es uno de nuestros productos. También desarrollamos sistemas web, aplicaciones móviles y software a medida para negocios y profesionales independientes con necesidades propias, sin importar el rubro.",
  },
  {
    q: "¿Puedo solicitar una demostración?",
    a: "Sí. Puedes escribirnos por WhatsApp para conocer Zavefy POS, resolver tus dudas y coordinar una demostración.",
  },
  {
    q: "¿Cómo empiezo un proyecto con Zavefy?",
    a: "Escríbenos por WhatsApp y cuéntanos qué necesitas. Evaluaremos tu idea o necesidad, conversaremos sobre el alcance del proyecto y te orientaremos sobre la solución más adecuada.",
  },
];

export const FOOTER_LINKS = {
  producto: [
    { href: "#soluciones", label: "Soluciones" },
    { href: "#pos", label: "Zavefy POS" },
    { href: "#desarrollo", label: "Desarrollo de software" },
    { href: "#proyectos", label: "Proyectos" },
  ],
  empresa: [
    { href: "#testimonios", label: "Testimonios" },
    { href: "#faq", label: "Preguntas frecuentes" },
  ],
  legal: [
    { href: "#", label: "Términos de servicio" },
    { href: "#", label: "Privacidad" },
  ],
};
