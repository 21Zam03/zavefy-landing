<script setup>
import { ref, computed, onMounted, onUnmounted, reactive } from "vue";
import { CheckCircle2, ExternalLink, ImageOff } from "@lucide/vue";

const props = defineProps({
  project: { type: Object, required: true },
});

const images = computed(() =>
  props.project.images?.length ? props.project.images : [props.project.image]
);
const hasCarousel = computed(() => images.value.length > 1);

const activeIndex = ref(0);
const brokenImages = reactive(new Set());
const allBroken = computed(() => brokenImages.size >= images.value.length);

function onImageError(i) {
  brokenImages.add(i);
}

let timer = null;
onMounted(() => {
  if (hasCarousel.value) {
    timer = setInterval(() => {
      activeIndex.value = (activeIndex.value + 1) % images.value.length;
    }, 2000);
  }
});
onUnmounted(() => clearInterval(timer));
</script>

<template>
  <div
    class="group overflow-hidden rounded-2xl border border-hairline bg-white transition-shadow duration-200 hover:shadow-lg"
  >
    <div class="relative aspect-video bg-paper">
      <template v-if="!allBroken">
        <img
          v-for="(src, i) in images"
          :key="src"
          v-show="!brokenImages.has(i)"
          :src="src"
          :alt="`${project.name} — captura ${i + 1}`"
          class="absolute inset-0 h-full w-full object-cover transition-opacity duration-700"
          :class="i === activeIndex ? 'opacity-100' : 'opacity-0'"
          @error="onImageError(i)"
        />
      </template>
      <div v-else class="flex h-full flex-col items-center justify-center gap-2 text-muted">
        <ImageOff :size="22" />
        <span class="text-xs">Captura pendiente</span>
      </div>

      <span
        class="absolute top-3 left-3 flex items-center gap-1.5 rounded-full border border-hairline bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-brand-green backdrop-blur"
      >
        <CheckCircle2 :size="12" /> Proyecto realizado
      </span>

      <div
        v-if="hasCarousel && !allBroken"
        class="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5"
      >
        <span
          v-for="(src, i) in images"
          :key="src"
          class="h-1.5 rounded-full bg-white shadow transition-all duration-300"
          :class="i === activeIndex ? 'w-4 opacity-100' : 'w-1.5 opacity-60'"
        />
      </div>
    </div>

    <div class="p-6">
      <span
        class="mb-3 inline-block rounded-full bg-primary-soft px-2.5 py-1 text-[11px] font-semibold text-primary"
      >
        {{ project.category }}
      </span>
      <h3 class="mb-2 font-display text-lg font-semibold">{{ project.name }}</h3>
      <p class="mb-4 text-sm text-muted">{{ project.description }}</p>
      <p class="mb-5 text-xs text-muted">
        Proyecto para {{ project.client }} · Desarrollado por {{ project.developedBy }}
      </p>

      <a
        v-if="project.link"
        :href="project.link"
        target="_blank"
        rel="noopener"
        class="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 font-display text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
      >
        Ver proyecto <ExternalLink :size="14" />
      </a>
      <span
        v-else
        class="inline-flex cursor-not-allowed items-center gap-2 rounded-lg border-[1.5px] border-hairline px-5 py-2.5 font-display text-sm font-semibold text-muted"
      >
        Enlace próximamente
      </span>
    </div>
  </div>
</template>
