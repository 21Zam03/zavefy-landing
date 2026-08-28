// Contenido de la landing page de Zavefy.
// Separado de los componentes para poder editar copy/datos sin tocar markup.

export const NAV_LINKS = [
  { href: "#producto", label: "Producto" },
  { href: "#precios", label: "Precios" },
  { href: "#testimonios", label: "Testimonios" },
  { href: "#faq", label: "Preguntas frecuentes" },
];

export const STATS = [
  { value: "500+", label: "Negocios activos" },
  { value: "S/ 2M+", label: "Gestionados al mes" },
  { value: "99.9%", label: "Disponibilidad" },
  { value: "24/7", label: "Soporte en planes Pro" },
];

export const FEATURES = [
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
    desc: "Alertas automáticas de stock bajo y un historial completo de cada movimiento.",
    color: "var(--color-green)",
    bg: "var(--color-green-soft)",
  },
  {
    icon: "MessageCircle",
    title: "Catálogo público",
    desc: "Comparte tu catálogo online y recibe pedidos directo por WhatsApp.",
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
    icon: "Building2",
    title: "Multi-sucursal",
    desc: "Crece de una bodega a una cadena de tiendas, sin tener que cambiar de sistema.",
    color: "var(--color-primary)",
    bg: "var(--color-primary-soft)",
  },
];

export const STEPS = [
  {
    n: "1",
    title: "Registra tus productos",
    desc: "Escanea o ingresa tu catálogo, con categorías, precios y stock inicial.",
  },
  {
    n: "2",
    title: "Vende en segundos",
    desc: "Busca, agrega al carrito y cobra — en efectivo, tarjeta o Yape/Plin.",
  },
  {
    n: "3",
    title: "Analiza tu crecimiento",
    desc: "Revisa tu dashboard, detecta tus productos top y ajusta tu inventario a tiempo.",
  },
];

export const TESTIMONIALS = [
  {
    name: "Rosa Quispe",
    business: "Minimarket La Estancia",
    quote:
      "Antes anotaba las ventas en un cuaderno. Ahora sé exactamente qué se vende más y nunca me quedo sin stock de lo importante.",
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
    business: "Cadena Dulce Hogar (3 tiendas)",
    quote:
      "Empezamos con una tienda en Zavefy y hoy administramos tres sucursales desde el mismo panel, sin dolores de cabeza.",
    rating: 5,
  },
];

export const FAQS = [
  {
    q: "¿Necesito internet todo el tiempo para usar Zavefy?",
    a: "Necesitas conexión para sincronizar tus ventas e inventario, pero el punto de venta sigue funcionando con conexiones intermitentes típicas de una bodega.",
  },
  {
    q: "¿Puedo cambiar de plan cuando quiera?",
    a: "Sí. Puedes subir o bajar de plan en cualquier momento desde tu panel. Si subes, se cobra la diferencia prorrateada; si bajas, el cambio aplica en tu próximo ciclo.",
  },
  {
    q: "¿Zavefy emite boletas y facturas electrónicas?",
    a: "Sí, puedes generar boletas, facturas y tickets directamente desde el punto de venta, con series y numeración configurables.",
  },
  {
    q: "¿Hay permanencia mínima o penalidad por cancelar?",
    a: "No. Puedes cancelar cuando quieras y seguir usando tu plan hasta el final del periodo que ya pagaste.",
  },
  {
    q: "¿Funciona si tengo más de una tienda?",
    a: "Sí, los planes Pro y Premium incluyen soporte multi-sucursal: gestionas todo tu inventario y ventas desde un solo panel.",
  },
];

export const FOOTER_LINKS = {
  producto: [
    { href: "#producto", label: "Funciones" },
    { href: "#precios", label: "Precios" },
    { href: "#", label: "Catálogo público" },
  ],
  empresa: [
    { href: "#", label: "Sobre nosotros" },
    { href: "#testimonios", label: "Testimonios" },
    { href: "#", label: "Contacto" },
  ],
  legal: [
    { href: "#", label: "Términos de servicio" },
    { href: "#", label: "Privacidad" },
  ],
};
