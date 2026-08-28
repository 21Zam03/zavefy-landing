<script setup>
import { Globe, Smartphone, Building2, Link2, Workflow, Puzzle, ArrowRight } from "@lucide/vue";
import { DEV_SERVICES } from "../../data/content";
import { whatsappLink } from "../../config/contact";

const icons = { Globe, Smartphone, Building2, Link2, Workflow, Puzzle };
const contactLink = whatsappLink("Hola, quiero contarles sobre mi proyecto");
</script>

<template>
  <section id="desarrollo" class="bg-paper px-5 py-20 md:px-8">
    <div class="mx-auto max-w-6xl">
      <div class="mx-auto mb-14 max-w-xl text-center">
        <p class="mb-2 text-xs font-semibold tracking-[0.06em] text-primary uppercase">
          Desarrollo de software
        </p>
        <h2 class="font-display text-3xl font-bold md:text-4xl">
          ¿Tienes una idea? Hagámosla realidad.
        </h2>
        <p class="mt-4 text-base text-muted">
          Desarrollamos sistemas web, aplicaciones móviles y soluciones de software a medida para
          convertir necesidades reales en productos digitales.
        </p>
      </div>

      <div class="mx-auto grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-3">
        <div
          v-for="s in DEV_SERVICES"
          :key="s.title"
          class="flex flex-col items-center gap-2.5 rounded-xl border border-hairline bg-white p-5 text-center"
        >
          <component :is="icons[s.icon]" :size="18" class="text-primary" />
          <p class="text-sm font-semibold text-ink">{{ s.title }}</p>
        </div>
      </div>

      <div class="mt-10 flex justify-center">
        <a
          :href="contactLink"
          target="_blank"
          rel="noopener"
          class="flex items-center gap-2 rounded-lg bg-primary px-6 py-3.5 font-display text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
        >
          Cuéntanos tu proyecto <ArrowRight :size="16" />
        </a>
      </div>
    </div>
  </section>
</template>
