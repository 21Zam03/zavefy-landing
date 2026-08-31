<script setup>
import { ArrowRight, Check, Sparkles, TrendingUp, DollarSign } from "@lucide/vue";
</script>

<template>
  <section
    class="px-5 pt-14 pb-16 md:px-8 md:pt-20 md:pb-24"
    style="background: linear-gradient(180deg, var(--color-primary-soft) 0%, #fff 55%)"
  >
    <div class="mx-auto max-w-3xl text-center">
      <span
        class="mb-5 inline-flex items-center gap-1.5 rounded-full border border-hairline bg-white px-3 py-1.5 text-xs font-semibold text-primary"
      >
        <Sparkles :size="12" /> Zavefy · Software & Technology
      </span>
      <h1 class="font-display text-4xl font-bold leading-tight md:text-5xl">
        Software que transforma ideas en soluciones.
      </h1>
      <p class="mx-auto mt-5 max-w-xl text-base text-muted md:text-lg">
        Desarrollamos software para negocios y profesionales independientes, y productos
        digitales que simplifican procesos y ayudan a crecer.
      </p>
      <div class="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <a
          href="#pos"
          class="flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3.5 font-display text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
        >
          Conocer Zavefy POS <ArrowRight :size="16" />
        </a>
        <a
          href="#desarrollo"
          class="flex items-center justify-center gap-2 rounded-lg border-[1.5px] border-hairline bg-white px-6 py-3.5 font-display text-sm font-semibold text-ink transition-colors hover:bg-paper"
        >
          Desarrollar mi proyecto
        </a>
      </div>
      <p class="mt-4 flex items-center justify-center gap-1.5 text-xs text-muted">
        <Check :size="13" class="text-brand-green" /> Sin compromisos · Respuesta rápida por WhatsApp
      </p>
    </div>

    <!-- Product screenshot -->
    <div class="relative mx-auto mt-16 max-w-5xl">
      <p class="mb-4 text-center text-xs font-semibold tracking-[0.06em] text-muted uppercase">
        Uno de nuestros productos: Zavefy POS
      </p>
      <div
        class="absolute inset-x-6 -top-6 -bottom-6 -z-10 rounded-[2rem] opacity-70 blur-3xl md:-inset-x-10"
        style="background: radial-gradient(60% 60% at 50% 40%, var(--color-primary-soft) 0%, transparent 100%)"
        aria-hidden="true"
      />

      <div class="overflow-hidden rounded-2xl border border-hairline bg-white shadow-2xl">
        <div class="flex items-center gap-1.5 bg-ink px-4 py-3">
          <span class="h-2.5 w-2.5 rounded-full" style="background: #f87171" />
          <span class="h-2.5 w-2.5 rounded-full" style="background: #fbbf24" />
          <span class="h-2.5 w-2.5 rounded-full" style="background: #4ade80" />
          <span class="ml-3 hidden font-mono text-[10px] text-white/50 sm:inline">app.zavefy.pe/dashboard</span>
        </div>
        <img
          src="/dashboard.png"
          alt="Panel de Zavefy mostrando ingresos, ventas del día, productos con stock bajo y el gráfico de ventas por día"
          width="1919"
          height="967"
          fetchpriority="high"
          class="block h-auto w-full"
        />
      </div>

      <!-- Floating accent badges layered over the screenshot -->
      <div
        class="absolute -top-5 -left-4 hidden items-center gap-2.5 rounded-xl border border-hairline bg-white px-3.5 py-2.5 shadow-lg md:flex"
      >
        <span class="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-green-soft">
          <TrendingUp :size="15" class="text-brand-green" />
        </span>
        <div class="text-left">
          <p class="font-display text-sm leading-none font-bold text-ink">+12.4%</p>
          <p class="mt-0.5 text-[10px] text-muted">vs. mes anterior</p>
        </div>
      </div>

      <div
        class="absolute -right-4 -bottom-6 hidden items-center gap-3 rounded-xl border border-hairline bg-white px-4 py-3 shadow-lg md:flex"
      >
        <span class="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-green-soft">
          <DollarSign :size="14" class="text-brand-green" />
        </span>
        <div class="text-left">
          <p class="text-xs font-semibold text-ink">Venta registrada</p>
          <p class="text-[10px] text-muted">Boleta B001-113 · hace instantes</p>
        </div>
        <span class="font-mono text-xs font-bold text-brand-green">+S/26.69</span>
      </div>

      <div class="mt-8 flex justify-center">
        <a
          href="https://app.zavefy.com/demo"
          target="_blank"
          rel="noopener"
          class="flex items-center gap-2 rounded-lg bg-primary px-7 py-3.5 font-display text-sm font-semibold text-white shadow-lg transition-transform hover:scale-[1.03] hover:bg-primary-dark"
        >
          Probar demo <ArrowRight :size="16" />
        </a>
      </div>
    </div>
  </section>
</template>
