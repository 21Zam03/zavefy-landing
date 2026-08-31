<script setup>
import { Globe, Smartphone, SlidersHorizontal, Layers } from "@lucide/vue";
import { SOLUTIONS } from "../../data/content";

const icons = { Globe, Smartphone, SlidersHorizontal, Layers };
</script>

<template>
  <section id="soluciones" class="px-5 py-20 md:px-8">
    <div class="mx-auto max-w-6xl">
      <div class="mx-auto mb-14 max-w-xl text-center">
        <p class="mb-2 text-xs font-semibold tracking-[0.06em] text-primary uppercase">
          Zavefy | Software & Technology
        </p>
        <h2 class="font-display text-3xl font-bold md:text-4xl">
          Desarrollamos software para negocios y profesionales
        </h2>
        <p class="mt-4 text-base text-muted">
          Sistemas web, aplicaciones móviles, software a medida y productos digitales propios.
        </p>
      </div>

      <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div
          v-for="s in SOLUTIONS"
          :key="s.title"
          class="rounded-2xl border border-hairline p-6 transition-shadow hover:shadow-lg"
        >
          <span
            class="mb-4 flex h-11 w-11 items-center justify-center rounded-xl"
            :style="{ background: s.bg }"
          >
            <component :is="icons[s.icon]" :size="20" :style="{ color: s.color }" />
          </span>
          <p class="mb-1.5 font-display text-base font-semibold">{{ s.title }}</p>
          <p class="text-sm text-muted">{{ s.desc }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
