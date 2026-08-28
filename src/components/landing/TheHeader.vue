<script setup>
import { ref } from "vue";
import { Menu, X } from "@lucide/vue";
import { NAV_LINKS } from "../../data/content";

const navOpen = ref(false);
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-hairline bg-white/95 backdrop-blur">
    <div class="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
      <a href="#" class="flex items-center gap-2">
        <img src="/logo-z.png" alt="Zavefy" class="h-8 w-8 rounded-lg" />
        <span class="font-display text-lg font-bold text-primary">Zavefy</span>
      </a>

      <nav class="hidden items-center gap-8 text-sm font-medium md:flex">
        <a
          v-for="link in NAV_LINKS"
          :key="link.href"
          :href="link.href"
          class="text-muted transition-colors hover:text-ink"
        >
          {{ link.label }}
        </a>
      </nav>

      <div class="hidden items-center gap-3 md:flex">
        <a href="https://app.zavefy.com" target="_blank" class="text-sm font-medium text-ink">Iniciar sesión</a>
        <a
          href="#precios"
          class="rounded-lg bg-primary px-4 py-2.5 font-display text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
        >
          Prueba gratis
        </a>
      </div>

      <button
        class="text-ink md:hidden"
        type="button"
        aria-label="Abrir menú"
        @click="navOpen = !navOpen"
      >
        <X v-if="navOpen" :size="22" />
        <Menu v-else :size="22" />
      </button>
    </div>

    <div v-if="navOpen" class="flex flex-col gap-4 border-t border-hairline px-5 pb-5 md:hidden">
      <a
        v-for="link in NAV_LINKS"
        :key="link.href"
        :href="link.href"
        class="pt-4 text-sm font-medium text-ink"
        @click="navOpen = false"
      >
        {{ link.label }}
      </a>
      <a href="#" class="text-sm font-medium text-ink" @click="navOpen = false">Iniciar sesión</a>
      <a
        href="#precios"
        class="rounded-lg bg-primary px-4 py-2.5 text-center font-display text-sm font-semibold text-white"
        @click="navOpen = false"
      >
        Prueba gratis
      </a>
    </div>
  </header>
</template>
