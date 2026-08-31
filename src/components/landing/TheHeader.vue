<script setup>
import { ref } from "vue";
import { Menu, X } from "@lucide/vue";
import { NAV_LINKS } from "../../data/content";
import { whatsappLink } from "../../config/contact";

const navOpen = ref(false);
const ctaLink = whatsappLink("Hola, quiero conocer más sobre Zavefy");
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-hairline bg-white/95 backdrop-blur">
    <div class="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
      <a href="#" class="flex items-center gap-2">
        <img src="/logo-z.png" alt="Zavefy" class="h-8 w-8 rounded-lg" />
        <span class="font-display text-lg font-bold text-primary">Zavefy</span>
      </a>

      <nav class="hidden items-center gap-6 text-sm font-medium lg:flex">
        <a
          v-for="link in NAV_LINKS"
          :key="link.href"
          :href="link.href"
          class="text-muted transition-colors hover:text-ink"
        >
          {{ link.label }}
        </a>
      </nav>

      <div class="hidden items-center gap-3 lg:flex">
        <a href="https://app.zavefy.com" target="_blank" class="text-sm font-medium text-ink">Ingresar a Zavefy POS</a>
        <a
          :href="ctaLink"
          target="_blank"
          rel="noopener"
          class="rounded-lg bg-whatsapp px-4 py-2.5 font-display text-sm font-semibold text-white transition-colors hover:brightness-90"
        >
          Hablar por WhatsApp
        </a>
      </div>

      <button
        class="text-ink lg:hidden"
        type="button"
        aria-label="Abrir menú"
        @click="navOpen = !navOpen"
      >
        <X v-if="navOpen" :size="22" />
        <Menu v-else :size="22" />
      </button>
    </div>

    <div v-if="navOpen" class="flex flex-col gap-4 border-t border-hairline px-5 pb-5 lg:hidden">
      <a
        v-for="link in NAV_LINKS"
        :key="link.href"
        :href="link.href"
        class="pt-4 text-sm font-medium text-ink"
        @click="navOpen = false"
      >
        {{ link.label }}
      </a>
      <a href="https://app.zavefy.com" target="_blank" class="text-sm font-medium text-ink" @click="navOpen = false">
        Ingresar a Zavefy POS
      </a>
      <a
        :href="ctaLink"
        target="_blank"
        rel="noopener"
        class="rounded-lg bg-whatsapp px-4 py-2.5 text-center font-display text-sm font-semibold text-white"
        @click="navOpen = false"
      >
        Hablar por WhatsApp
      </a>
    </div>
  </header>
</template>
