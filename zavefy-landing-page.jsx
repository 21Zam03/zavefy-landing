import React, { useState } from "react";
import {
  Store, Menu, X, ArrowRight, Check, Zap, Package, MessageCircle,
  Target, BarChart3, Building2, ChevronDown, Star, ShieldCheck,
  Sparkles, ScanLine, TrendingUp, DollarSign, Users
} from "lucide-react";

const INK = "#14171C";
const PAPER = "#F7F7F5";
const BORDER = "#E1E1DC";
const MUTED = "#6B6F76";
const PRIMARY = "#2554E0";
const PRIMARY_DARK = "#1B3FB0";
const PRIMARY_SOFT = "#E7EDFC";
const GREEN = "#2E6B4F";
const GREEN_SOFT = "#E7F1EB";
const WHATSAPP = "#25D366";
const GOLD = "#946200";
const GOLD_SOFT = "#FBF0DA";
const PURPLE = "#7C4FB0";
const PURPLE_SOFT = "#F2EAFB";

const FEATURES = [
  { icon: Zap, title: "Punto de venta rápido", desc: "Registra ventas en segundos con boleta, factura o ticket, desde el celular o la compu.", color: PRIMARY, bg: PRIMARY_SOFT },
  { icon: Package, title: "Control de inventario", desc: "Alertas automáticas de stock bajo y un historial completo de cada movimiento.", color: GREEN, bg: GREEN_SOFT },
  { icon: MessageCircle, title: "Catálogo público", desc: "Comparte tu catálogo online y recibe pedidos directo por WhatsApp.", color: WHATSAPP, bg: "#E8FBF0" },
  { icon: Target, title: "Oportunidades de venta", desc: "Da seguimiento a tus clientes potenciales antes de que se enfríen, con tablero visual.", color: PURPLE, bg: PURPLE_SOFT },
  { icon: BarChart3, title: "Reportes en tiempo real", desc: "Ve tus ingresos, productos top y tendencias del negocio sin hacer un solo cálculo.", color: GOLD, bg: GOLD_SOFT },
  { icon: Building2, title: "Multi-sucursal", desc: "Crece de una bodega a una cadena de tiendas, sin tener que cambiar de sistema.", color: PRIMARY, bg: PRIMARY_SOFT },
];

const PLANS = [
  { id: "basico", name: "Básico", tagline: "Para empezar", monthly: 0, annual: 0, features: ["Hasta 50 productos", "1 usuario", "Catálogo público básico", "Soporte por correo"] },
  { id: "pro", name: "Pro", tagline: "Para negocios en crecimiento", monthly: 49.9, annual: 479, popular: true, features: ["Hasta 500 productos", "Hasta 5 usuarios", "Hasta 3 sucursales", "Reportes y dashboard avanzado", "Soporte prioritario"] },
  { id: "premium", name: "Premium", tagline: "Para cadenas multi-sucursal", monthly: 99.9, annual: 959, features: ["Productos ilimitados", "Usuarios ilimitados", "Sucursales ilimitadas", "API e integraciones", "Soporte dedicado 24/7"] },
];

const TESTIMONIALS = [
  { name: "Rosa Quispe", business: "Minimarket La Estancia", quote: "Antes anotaba las ventas en un cuaderno. Ahora sé exactamente qué se vende más y nunca me quedo sin stock de lo importante.", rating: 5 },
  { name: "Carlos Injante", business: "Bodega San Martín", quote: "El catálogo con WhatsApp cambió mi negocio. Los clientes piden directo desde el celular y yo solo confirmo el pedido.", rating: 5 },
  { name: "Andrea Fernández", business: "Cadena Dulce Hogar (3 tiendas)", quote: "Empezamos con una tienda en Zavefy y hoy administramos tres sucursales desde el mismo panel, sin dolores de cabeza.", rating: 5 },
];

const FAQS = [
  { q: "¿Necesito internet todo el tiempo para usar Zavefy?", a: "Necesitas conexión para sincronizar tus ventas e inventario, pero el punto de venta sigue funcionando con conexiones intermitentes típicas de una bodega." },
  { q: "¿Puedo cambiar de plan cuando quiera?", a: "Sí. Puedes subir o bajar de plan en cualquier momento desde tu panel. Si subes, se cobra la diferencia prorrateada; si bajas, el cambio aplica en tu próximo ciclo." },
  { q: "¿Zavefy emite boletas y facturas electrónicas?", a: "Sí, puedes generar boletas, facturas y tickets directamente desde el punto de venta, con series y numeración configurables." },
  { q: "¿Hay permanencia mínima o penalidad por cancelar?", a: "No. Puedes cancelar cuando quieras y seguir usando tu plan hasta el final del periodo que ya pagaste." },
  { q: "¿Funciona si tengo más de una tienda?", a: "Sí, los planes Pro y Premium incluyen soporte multi-sucursal: gestionas todo tu inventario y ventas desde un solo panel." },
];

function money(n) {
  return n === 0 ? "Gratis" : "S/ " + n.toLocaleString("es-PE", { minimumFractionDigits: 2 });
}

export default function LandingPage() {
  const [navOpen, setNavOpen] = useState(false);
  const [billing, setBilling] = useState("monthly");
  const [openFaq, setOpenFaq] = useState(0);

  const priceFor = (plan) => (billing === "monthly" ? plan.monthly : plan.annual / 12);

  return (
    <div style={{ background: "#fff", fontFamily: "'Inter', sans-serif", color: INK }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700;800&family=Inter:wght@400;500;600;700&family=IBM+Plex+Mono:wght@500;600&display=swap');`}</style>

      {/* ============ NAV ============ */}
      <header className="sticky top-0 z-40 bg-white" style={{ borderBottom: `1px solid ${BORDER}` }}>
        <div className="max-w-6xl mx-auto px-5 md:px-8 flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: PRIMARY }}>
              <ScanLine size={16} color="#fff" strokeWidth={2.4} />
            </div>
            <span className="font-bold text-lg" style={{ fontFamily: "'Space Grotesk', sans-serif", color: PRIMARY }}>Zavefy</span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#producto" style={{ color: MUTED }}>Producto</a>
            <a href="#precios" style={{ color: MUTED }}>Precios</a>
            <a href="#testimonios" style={{ color: MUTED }}>Testimonios</a>
            <a href="#faq" style={{ color: MUTED }}>Preguntas frecuentes</a>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a href="#" className="text-sm font-medium" style={{ color: INK }}>Iniciar sesión</a>
            <a href="#precios" className="px-4 py-2.5 rounded-lg text-sm font-semibold text-white" style={{ background: PRIMARY, fontFamily: "'Space Grotesk', sans-serif" }}>
              Prueba gratis
            </a>
          </div>

          <button className="md:hidden" onClick={() => setNavOpen((v) => !v)}>
            {navOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {navOpen && (
          <div className="md:hidden px-5 pb-5 flex flex-col gap-4" style={{ borderTop: `1px solid ${BORDER}` }}>
            <a href="#producto" className="text-sm font-medium pt-4" style={{ color: INK }}>Producto</a>
            <a href="#precios" className="text-sm font-medium" style={{ color: INK }}>Precios</a>
            <a href="#testimonios" className="text-sm font-medium" style={{ color: INK }}>Testimonios</a>
            <a href="#faq" className="text-sm font-medium" style={{ color: INK }}>Preguntas frecuentes</a>
            <a href="#" className="text-sm font-medium" style={{ color: INK }}>Iniciar sesión</a>
            <a href="#precios" className="px-4 py-2.5 rounded-lg text-sm font-semibold text-white text-center" style={{ background: PRIMARY, fontFamily: "'Space Grotesk', sans-serif" }}>Prueba gratis</a>
          </div>
        )}
      </header>

      {/* ============ HERO ============ */}
      <section className="px-5 md:px-8 pt-14 md:pt-20 pb-16" style={{ background: `linear-gradient(180deg, ${PRIMARY_SOFT} 0%, #fff 60%)` }}>
        <div className="max-w-6xl mx-auto md:grid md:grid-cols-2 md:gap-12 md:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold mb-5" style={{ background: "#fff", color: PRIMARY, border: `1px solid ${BORDER}` }}>
              <Sparkles size={12} /> Hecho para bodegas y minimarkets del Perú
            </span>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              El sistema de ventas que hace crecer tu negocio, no solo lo registra.
            </h1>
            <p className="text-base md:text-lg mt-5" style={{ color: MUTED }}>
              Punto de venta, inventario, catálogo con WhatsApp y reportes — todo en un solo lugar, pensado para que una bodega pueda convertirse en una cadena.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 mt-8">
              <a href="#precios" className="px-6 py-3.5 rounded-lg text-sm font-semibold text-white flex items-center justify-center gap-2" style={{ background: PRIMARY, fontFamily: "'Space Grotesk', sans-serif" }}>
                Empieza gratis hoy <ArrowRight size={16} />
              </a>
              <a href="#producto" className="px-6 py-3.5 rounded-lg text-sm font-semibold flex items-center justify-center gap-2" style={{ border: `1.5px solid ${BORDER}`, color: INK, fontFamily: "'Space Grotesk', sans-serif" }}>
                Ver cómo funciona
              </a>
            </div>
            <p className="text-xs mt-4 flex items-center gap-1.5" style={{ color: MUTED }}>
              <Check size={13} style={{ color: GREEN }} /> Sin tarjeta de crédito · Cancela cuando quieras
            </p>
          </div>

          {/* Hero product mockup */}
          <div className="mt-12 md:mt-0">
            <div className="rounded-2xl overflow-hidden shadow-2xl" style={{ border: `1px solid ${BORDER}` }}>
              <div className="flex items-center gap-1.5 px-4 py-3" style={{ background: INK }}>
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#F87171" }} />
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#FBBF24" }} />
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#4ADE80" }} />
              </div>
              <div className="p-5" style={{ background: PAPER }}>
                <div className="grid grid-cols-3 gap-2.5 mb-3">
                  <div className="bg-white rounded-lg p-3" style={{ border: `1px solid ${BORDER}` }}>
                    <p className="text-[10px]" style={{ color: MUTED }}>Ingresos</p>
                    <p className="text-sm font-bold mt-0.5" style={{ color: PRIMARY, fontFamily: "'Space Grotesk', sans-serif" }}>S/ 11,003</p>
                    <p className="text-[10px] mt-0.5 flex items-center gap-0.5" style={{ color: GREEN }}><TrendingUp size={9} /> +12.4%</p>
                  </div>
                  <div className="bg-white rounded-lg p-3" style={{ border: `1px solid ${BORDER}` }}>
                    <p className="text-[10px]" style={{ color: MUTED }}>Ventas</p>
                    <p className="text-sm font-bold mt-0.5" style={{ color: INK, fontFamily: "'Space Grotesk', sans-serif" }}>39</p>
                    <p className="text-[10px] mt-0.5" style={{ color: MUTED }}>este mes</p>
                  </div>
                  <div className="bg-white rounded-lg p-3" style={{ border: `1px solid ${BORDER}` }}>
                    <p className="text-[10px]" style={{ color: MUTED }}>Stock bajo</p>
                    <p className="text-sm font-bold mt-0.5" style={{ color: GOLD, fontFamily: "'Space Grotesk', sans-serif" }}>5</p>
                    <p className="text-[10px] mt-0.5" style={{ color: MUTED }}>productos</p>
                  </div>
                </div>
                <div className="bg-white rounded-lg p-3 mb-3" style={{ border: `1px solid ${BORDER}` }}>
                  <div className="flex items-end gap-1 h-14">
                    {[40, 55, 35, 70, 50, 90, 60, 75, 45, 65].map((h, i) => (
                      <div key={i} className="flex-1 rounded-sm" style={{ height: `${h}%`, background: i === 5 ? PRIMARY : PRIMARY_SOFT }} />
                    ))}
                  </div>
                </div>
                <div className="bg-white rounded-lg p-3 flex items-center gap-3" style={{ border: `1px dashed ${BORDER}` }}>
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: GREEN_SOFT }}>
                    <DollarSign size={14} style={{ color: GREEN }} />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-semibold" style={{ color: INK }}>Venta registrada</p>
                    <p className="text-[10px]" style={{ color: MUTED }}>Boleta B001-113 · hace instantes</p>
                  </div>
                  <span className="text-xs font-bold font-mono" style={{ color: GREEN, fontFamily: "'IBM Plex Mono', monospace" }}>+S/26.69</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ STATS BAR ============ */}
      <section className="px-5 md:px-8 py-10" style={{ borderTop: `1px solid ${BORDER}`, borderBottom: `1px solid ${BORDER}` }}>
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { value: "500+", label: "Negocios activos" },
            { value: "S/ 2M+", label: "Gestionados al mes" },
            { value: "99.9%", label: "Disponibilidad" },
            { value: "24/7", label: "Soporte en planes Pro" },
          ].map((s) => (
            <div key={s.label}>
              <p className="text-2xl md:text-3xl font-bold" style={{ color: PRIMARY, fontFamily: "'Space Grotesk', sans-serif" }}>{s.value}</p>
              <p className="text-xs md:text-sm mt-1" style={{ color: MUTED }}>{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ============ FEATURES ============ */}
      <section id="producto" className="px-5 md:px-8 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-14">
            <p className="text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: PRIMARY, letterSpacing: "0.06em" }}>Todo en un solo lugar</p>
            <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Lo que necesitas para vender, sin complicarte</h2>
            <p className="text-base mt-4" style={{ color: MUTED }}>Diseñado para el día a día real de una bodega o minimarket — no para un manual de usuario de 50 páginas.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map((f) => (
              <div key={f.title} className="p-6 rounded-2xl" style={{ border: `1px solid ${BORDER}` }}>
                <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4" style={{ background: f.bg }}>
                  <f.icon size={20} style={{ color: f.color }} />
                </div>
                <p className="font-semibold text-base mb-1.5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{f.title}</p>
                <p className="text-sm" style={{ color: MUTED }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ HOW IT WORKS ============ */}
      <section className="px-5 md:px-8 py-20" style={{ background: PAPER }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-14">
            <p className="text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: PRIMARY, letterSpacing: "0.06em" }}>Así de simple</p>
            <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Empieza a vender en menos de 10 minutos</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { n: "1", title: "Registra tus productos", desc: "Escanea o ingresa tu catálogo, con categorías, precios y stock inicial." },
              { n: "2", title: "Vende en segundos", desc: "Busca, agrega al carrito y cobra — en efectivo, tarjeta o Yape/Plin." },
              { n: "3", title: "Analiza tu crecimiento", desc: "Revisa tu dashboard, detecta tus productos top y ajusta tu inventario a tiempo." },
            ].map((s) => (
              <div key={s.n} className="text-center md:text-left">
                <div className="w-11 h-11 rounded-full flex items-center justify-center mb-4 mx-auto md:mx-0 font-bold" style={{ background: PRIMARY, color: "#fff", fontFamily: "'Space Grotesk', sans-serif" }}>{s.n}</div>
                <p className="font-semibold text-base mb-1.5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{s.title}</p>
                <p className="text-sm" style={{ color: MUTED }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ PRICING ============ */}
      <section id="precios" className="px-5 md:px-8 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-8">
            <p className="text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: PRIMARY, letterSpacing: "0.06em" }}>Precios</p>
            <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Un plan para cada etapa de tu negocio</h2>
            <p className="text-base mt-4" style={{ color: MUTED }}>Empieza gratis. Sube de plan solo cuando lo necesites.</p>
          </div>

          <div className="flex justify-center mb-10">
            <div className="flex items-center gap-2 bg-white rounded-lg p-1" style={{ border: `1px solid ${BORDER}` }}>
              <button onClick={() => setBilling("monthly")} className="px-4 py-2 rounded-md text-sm font-semibold" style={{ background: billing === "monthly" ? INK : "transparent", color: billing === "monthly" ? "#fff" : MUTED }}>Mensual</button>
              <button onClick={() => setBilling("annual")} className="px-4 py-2 rounded-md text-sm font-semibold flex items-center gap-1.5" style={{ background: billing === "annual" ? INK : "transparent", color: billing === "annual" ? "#fff" : MUTED }}>
                Anual <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold" style={{ background: billing === "annual" ? GREEN : GREEN_SOFT, color: billing === "annual" ? "#fff" : GREEN }}>−20%</span>
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {PLANS.map((plan) => (
              <div key={plan.id} className="rounded-2xl p-6 flex flex-col relative bg-white" style={{ border: `1.5px solid ${plan.popular ? PRIMARY : BORDER}` }}>
                {plan.popular && (
                  <span className="absolute -top-3 left-6 px-3 py-1 rounded-full text-xs font-semibold text-white flex items-center gap-1" style={{ background: PRIMARY }}>
                    <Sparkles size={11} /> Más popular
                  </span>
                )}
                <p className="font-bold text-lg mt-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{plan.name}</p>
                <p className="text-xs mb-4" style={{ color: MUTED }}>{plan.tagline}</p>
                <div className="mb-5">
                  <span className="text-3xl font-bold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{money(priceFor(plan))}</span>
                  {priceFor(plan) > 0 && <span className="text-sm" style={{ color: MUTED }}>/mes</span>}
                </div>
                <div className="flex flex-col gap-2.5 mb-6 flex-1">
                  {plan.features.map((f) => (
                    <div key={f} className="flex items-start gap-2 text-sm">
                      <Check size={15} style={{ color: PRIMARY }} className="mt-0.5 shrink-0" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
                <a href="#" className="w-full py-2.5 rounded-lg text-sm font-semibold text-center" style={{ background: plan.popular ? PRIMARY : "#fff", color: plan.popular ? "#fff" : INK, border: plan.popular ? "none" : `1.5px solid ${BORDER}`, fontFamily: "'Space Grotesk', sans-serif" }}>
                  {plan.monthly === 0 ? "Empezar gratis" : "Elegir plan"}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ TESTIMONIALS ============ */}
      <section id="testimonios" className="px-5 md:px-8 py-20" style={{ background: PAPER }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-14">
            <p className="text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: PRIMARY, letterSpacing: "0.06em" }}>Negocios reales</p>
            <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Dueños de negocio que ya crecieron con Zavefy</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="bg-white rounded-2xl p-6" style={{ border: `1px solid ${BORDER}` }}>
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => <Star key={i} size={14} fill={GOLD} style={{ color: GOLD }} />)}
                </div>
                <p className="text-sm mb-5" style={{ color: INK }}>"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full flex items-center justify-center font-semibold text-xs" style={{ background: PRIMARY_SOFT, color: PRIMARY, fontFamily: "'Space Grotesk', sans-serif" }}>
                    {t.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold" style={{ color: INK }}>{t.name}</p>
                    <p className="text-xs" style={{ color: MUTED }}>{t.business}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section id="faq" className="px-5 md:px-8 py-20">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: PRIMARY, letterSpacing: "0.06em" }}>Dudas frecuentes</p>
            <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Preguntas frecuentes</h2>
          </div>

          <div className="flex flex-col gap-3">
            {FAQS.map((f, i) => (
              <div key={f.q} className="rounded-xl overflow-hidden bg-white" style={{ border: `1px solid ${BORDER}` }}>
                <button onClick={() => setOpenFaq(openFaq === i ? -1 : i)} className="w-full flex items-center justify-between px-5 py-4 text-left">
                  <span className="font-medium text-sm" style={{ color: INK }}>{f.q}</span>
                  <ChevronDown size={16} style={{ color: MUTED, transform: openFaq === i ? "rotate(180deg)" : "none", transition: "transform .15s" }} />
                </button>
                {openFaq === i && <p className="px-5 pb-4 text-sm" style={{ color: MUTED }}>{f.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FINAL CTA ============ */}
      <section className="px-5 md:px-8 py-16">
        <div className="max-w-5xl mx-auto rounded-3xl p-10 md:p-14 text-center" style={{ background: `linear-gradient(135deg, ${PRIMARY} 0%, ${PRIMARY_DARK} 100%)` }}>
          <h2 className="text-3xl md:text-4xl font-bold text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Tu negocio merece más que un cuaderno de ventas</h2>
          <p className="text-base mt-4 max-w-lg mx-auto" style={{ color: "#C9D6FA" }}>Únete a los negocios que ya gestionan sus ventas, inventario y clientes desde un solo lugar.</p>
          <a href="#" className="inline-flex items-center gap-2 mt-7 px-7 py-3.5 rounded-lg text-sm font-semibold" style={{ background: "#fff", color: PRIMARY, fontFamily: "'Space Grotesk', sans-serif" }}>
            Empieza gratis hoy <ArrowRight size={16} />
          </a>
        </div>
      </section>

      {/* ============ FOOTER ============ */}
      <footer className="px-5 md:px-8 pt-14 pb-8" style={{ borderTop: `1px solid ${BORDER}` }}>
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-10">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: PRIMARY }}>
                  <ScanLine size={14} color="#fff" />
                </div>
                <span className="font-bold" style={{ fontFamily: "'Space Grotesk', sans-serif", color: PRIMARY }}>Zavefy</span>
              </div>
              <p className="text-sm max-w-xs" style={{ color: MUTED }}>El sistema de ventas e inventario para bodegas y minimarkets que quieren crecer.</p>
              <p className="text-xs mt-4 flex items-center gap-1.5" style={{ color: MUTED }}><ShieldCheck size={13} /> Pago seguro · Datos encriptados</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide mb-3" style={{ color: INK, letterSpacing: "0.04em" }}>Producto</p>
              <div className="flex flex-col gap-2 text-sm" style={{ color: MUTED }}>
                <a href="#producto">Funciones</a>
                <a href="#precios">Precios</a>
                <a href="#">Catálogo público</a>
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide mb-3" style={{ color: INK, letterSpacing: "0.04em" }}>Empresa</p>
              <div className="flex flex-col gap-2 text-sm" style={{ color: MUTED }}>
                <a href="#">Sobre nosotros</a>
                <a href="#testimonios">Testimonios</a>
                <a href="#">Contacto</a>
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide mb-3" style={{ color: INK, letterSpacing: "0.04em" }}>Legal</p>
              <div className="flex flex-col gap-2 text-sm" style={{ color: MUTED }}>
                <a href="#">Términos de servicio</a>
                <a href="#">Privacidad</a>
              </div>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6" style={{ borderTop: `1px solid ${BORDER}` }}>
            <p className="text-xs" style={{ color: MUTED }}>© 2026 Zavefy. Todos los derechos reservados.</p>
            <div className="flex items-center gap-1.5 text-xs" style={{ color: MUTED }}>
              <Users size={13} /> Hecho para negocios peruanos
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
