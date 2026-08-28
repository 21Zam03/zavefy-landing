<script setup>
import { Zap, Package, MessageCircle, Target, BarChart3, Building2 } from "@lucide/vue";
import { FEATURES } from "../../data/content";

const icons = { Zap, Package, MessageCircle, Target, BarChart3, Building2 };
</script>

<template>
  <section id="producto" class="px-5 py-20 md:px-8">
    <div class="mx-auto max-w-6xl">
      <div class="mx-auto mb-14 max-w-xl text-center">
        <p class="mb-2 text-xs font-semibold tracking-[0.06em] text-primary uppercase">
          Todo en un solo lugar
        </p>
        <h2 class="font-display text-3xl font-bold md:text-4xl">
          Lo que necesitas para vender, sin complicarte
        </h2>
        <p class="mt-4 text-base text-muted">
          Diseñado para el día a día real de una bodega o minimarket — no para un manual de
          usuario de 50 páginas.
        </p>
      </div>

      <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <div
          v-for="f in FEATURES"
          :key="f.title"
          class="rounded-2xl border border-hairline p-6 transition-shadow hover:shadow-lg"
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
    </div>
  </section>
</template>
