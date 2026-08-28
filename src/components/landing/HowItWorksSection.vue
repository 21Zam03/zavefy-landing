<script setup>
import { STEPS } from "../../data/content";
</script>

<template>
  <section class="bg-paper px-5 py-20 md:px-8">
    <div class="mx-auto max-w-6xl">
      <div class="mx-auto mb-14 max-w-xl text-center">
        <p class="mb-2 text-xs font-semibold tracking-[0.06em] text-primary uppercase">
          Así de simple
        </p>
        <h2 class="font-display text-3xl font-bold md:text-4xl">
          Empieza a vender en menos de 10 minutos
        </h2>
      </div>

      <div class="grid grid-cols-1 gap-8 md:grid-cols-3">
        <div v-for="s in STEPS" :key="s.n" class="text-center md:text-left">
          <div
            class="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-primary font-display font-bold text-white md:mx-0"
          >
            {{ s.n }}
          </div>
          <p class="mb-1.5 font-display text-base font-semibold">{{ s.title }}</p>
          <p class="text-sm text-muted">{{ s.desc }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
