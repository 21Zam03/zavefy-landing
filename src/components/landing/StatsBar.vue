<script setup>
import { STATS } from "../../data/content";
</script>

<template>
  <section class="border-y border-hairline px-5 py-10 md:px-8">
    <div class="mx-auto grid max-w-6xl grid-cols-2 gap-6 text-center md:grid-cols-4">
      <div v-for="s in STATS" :key="s.label">
        <p class="font-display text-2xl font-bold text-primary md:text-3xl">{{ s.value }}</p>
        <p class="mt-1 text-xs text-muted md:text-sm">{{ s.label }}</p>
      </div>
    </div>
  </section>
</template>
