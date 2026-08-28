<script setup>
import { Star } from "@lucide/vue";
import { TESTIMONIALS } from "../../data/content";

function initials(name) {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);
}
</script>

<template>
  <section id="testimonios" class="bg-paper px-5 py-20 md:px-8">
    <div class="mx-auto max-w-6xl">
      <div class="mx-auto mb-14 max-w-xl text-center">
        <p class="mb-2 text-xs font-semibold tracking-[0.06em] text-primary uppercase">
          Negocios reales
        </p>
        <h2 class="font-display text-3xl font-bold md:text-4xl">
          Dueños de negocio que ya crecieron con Zavefy
        </h2>
      </div>

      <div class="grid gap-5 md:grid-cols-3">
        <div
          v-for="t in TESTIMONIALS"
          :key="t.name"
          class="flex h-full flex-col rounded-2xl border border-hairline bg-white p-6"
        >
          <div class="mb-4 flex h-3.5 gap-0.5">
            <Star
              v-for="i in t.rating || 0"
              :key="i"
              :size="14"
              fill="var(--color-gold)"
              class="text-gold"
            />
          </div>
          <p class="mb-5 flex-1 text-sm text-ink">&ldquo;{{ t.quote }}&rdquo;</p>
          <div class="flex items-center gap-3">
            <span
              class="flex h-9 w-9 items-center justify-center rounded-full bg-primary-soft font-display text-xs font-semibold text-primary"
            >
              {{ initials(t.name) }}
            </span>
            <div>
              <p class="text-sm font-semibold text-ink">{{ t.name }}</p>
              <p class="text-xs text-muted">{{ t.business }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
