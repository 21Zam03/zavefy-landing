<script setup>
import { ref } from "vue";
import { ChevronDown } from "@lucide/vue";
import { FAQS } from "../../data/content";

const openFaq = ref(0);

function toggle(i) {
  openFaq.value = openFaq.value === i ? -1 : i;
}
</script>

<template>
  <section id="faq" class="px-5 py-20 md:px-8">
    <div class="mx-auto max-w-3xl">
      <div class="mb-12 text-center">
        <p class="mb-2 text-xs font-semibold tracking-[0.06em] text-primary uppercase">
          Dudas frecuentes
        </p>
        <h2 class="font-display text-3xl font-bold md:text-4xl">Preguntas frecuentes</h2>
      </div>

      <div class="flex flex-col gap-3">
        <div
          v-for="(f, i) in FAQS"
          :key="f.q"
          class="overflow-hidden rounded-xl border border-hairline bg-white"
        >
          <button
            type="button"
            class="flex w-full items-center justify-between px-5 py-4 text-left"
            :aria-expanded="openFaq === i"
            @click="toggle(i)"
          >
            <span class="text-sm font-medium text-ink">{{ f.q }}</span>
            <ChevronDown
              :size="16"
              class="shrink-0 text-muted transition-transform duration-150"
              :style="{ transform: openFaq === i ? 'rotate(180deg)' : 'none' }"
            />
          </button>
          <p v-if="openFaq === i" class="px-5 pb-4 text-sm text-muted">{{ f.a }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
