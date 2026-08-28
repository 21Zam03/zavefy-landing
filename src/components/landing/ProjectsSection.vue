<script setup>
import { PROJECTS } from "../../data/content";
import ProjectCard from "./ProjectCard.vue";

// Con un solo proyecto, un grid de 2 columnas deja un hueco vacío a la
// derecha en tablet/desktop. Mientras haya 1, se centra en una sola
// columna angosta; al agregar un segundo proyecto, vuelve a 2 columnas.
const gridClass = PROJECTS.length > 1 ? "sm:grid-cols-2" : "mx-auto max-w-md";
</script>

<template>
  <section id="proyectos" class="px-5 py-20 md:px-8">
    <div class="mx-auto max-w-6xl">
      <div class="mx-auto mb-14 max-w-xl text-center">
        <p class="mb-2 text-xs font-semibold tracking-[0.06em] text-primary uppercase">
          Casos reales
        </p>
        <h2 class="font-display text-3xl font-bold md:text-4xl">Proyectos que hemos desarrollado</h2>
        <p class="mt-4 text-base text-muted">
          Conoce algunos de los proyectos y soluciones digitales que hemos creado.
        </p>
      </div>

      <div class="grid grid-cols-1 gap-6" :class="gridClass">
        <ProjectCard v-for="p in PROJECTS" :key="p.id" :project="p" />
      </div>
    </div>
  </section>
</template>
