<script setup>
import { Zap, Package, MessageCircle, Target, BarChart3, Wallet, ArrowRight } from "@lucide/vue";
import { POS_FEATURES } from "../../data/content";
import { whatsappLink } from "../../config/contact";
import StatsBar from "./StatsBar.vue";

const icons = { Zap, Package, MessageCircle, Target, BarChart3, Wallet };
const demoLink = whatsappLink("Hola, quiero solicitar una demostración de Zavefy POS");
</script>

<template>
  <section id="pos" class="bg-paper px-5 py-20 md:px-8">
    <div class="mx-auto max-w-6xl">
      <div class="mx-auto mb-10 max-w-xl text-center">
        <p class="mb-2 text-xs font-semibold tracking-[0.06em] text-primary uppercase">
          Nuestro producto
        </p>
        <h2 class="font-display text-3xl font-bold md:text-4xl">Zavefy POS</h2>
        <p class="mt-3 font-display text-lg font-semibold text-ink">
          Gestiona tu negocio de forma simple.
        </p>
        <p class="mt-4 text-base text-muted">
          Una solución de punto de venta pensada para bodegas, minimarkets y pequeños negocios
          que quieren llevar un mejor control de sus operaciones.
        </p>
      </div>
    </div>

    <div class="mb-14">
      <StatsBar />
    </div>

    <div class="mx-auto max-w-6xl">
      <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <div
          v-for="f in POS_FEATURES"
          :key="f.title"
          class="rounded-2xl border border-hairline bg-white p-6 transition-shadow hover:shadow-lg"
        >
          <span
            class="mb-4 flex h-11 w-11 items-center justify-center rounded-xl"
            :style="{ background: f.bg }"
          >
            <component :is="icons[f.icon]" :size="20" :style="{ color: f.color }" />
          </span>
          <p class="mb-1.5 font-display text-base font-semibold">{{ f.title }}</p>
          <p class="text-sm text-muted">{{ f.desc }}</p>
        </div>
      </div>

      <!-- Pago único -->
      <div
        class="mt-10 flex flex-col items-center gap-5 rounded-2xl border border-hairline bg-white p-8 text-center md:p-10"
      >
        <span
          class="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-brand-green"
          style="background: var(--color-green-soft)"
        >
          Pago único · Sin mensualidad obligatoria
        </span>
        <p class="max-w-lg text-sm text-muted md:text-base">
          Obtén Zavefy POS mediante un pago único y empieza a digitalizar la gestión de tu
          negocio sin depender de una suscripción mensual.
        </p>
        <div class="flex flex-col gap-3 sm:flex-row">
          <a
            :href="demoLink"
            target="_blank"
            rel="noopener"
            class="flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3.5 font-display text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
          >
            Solicitar una demostración <ArrowRight :size="16" />
          </a>
          <a
            href="https://app.zavefy.com/demo"
            target="_blank"
            rel="noopener"
            class="flex items-center justify-center gap-2 rounded-lg border-[1.5px] border-hairline bg-white px-6 py-3.5 font-display text-sm font-semibold text-ink transition-colors hover:bg-paper"
          >
            Probar demo <ArrowRight :size="16" />
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
