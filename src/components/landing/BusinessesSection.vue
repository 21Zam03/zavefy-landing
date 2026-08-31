<script setup>
import { Store, ShoppingCart, Briefcase, Laptop } from "@lucide/vue";
import { BUSINESS_TYPES } from "../../data/content";

const icons = { Store, ShoppingCart, Briefcase, Laptop };
</script>

<template>
  <section class="px-5 py-20 md:px-8">
    <div class="mx-auto max-w-6xl">
      <div class="mx-auto mb-14 max-w-xl text-center">
        <p class="mb-2 text-xs font-semibold tracking-[0.06em] text-primary uppercase">
          Para quién es
        </p>
        <h2 class="font-display text-3xl font-bold md:text-4xl">
          Pensado para negocios y profesionales que quieren crecer
        </h2>
      </div>

      <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div
          v-for="b in BUSINESS_TYPES"
          :key="b.title"
          class="rounded-2xl border border-hairline p-6 text-center transition-shadow hover:shadow-lg"
        >
          <span
            class="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-primary-soft"
          >
            <component :is="icons[b.icon]" :size="20" class="text-primary" />
          </span>
          <p class="mb-1.5 font-display text-base font-semibold">{{ b.emoji }} {{ b.title }}</p>
          <p class="text-sm text-muted">{{ b.desc }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
