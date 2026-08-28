<script setup>
import { ShieldCheck, Users } from "@lucide/vue";
import { FOOTER_LINKS } from "../../data/content";
</script>

<template>
  <footer class="border-t border-hairline px-5 pt-14 pb-8 md:px-8">
    <div class="mx-auto max-w-6xl">
      <div class="mb-10 grid grid-cols-2 gap-8 md:grid-cols-5">
        <div class="col-span-2">
          <div class="mb-3 flex items-center gap-2">
            <img src="/logo-z.png" alt="Zavefy" class="h-7 w-7 rounded-lg" />
            <span class="font-display font-bold text-primary">Zavefy</span>
          </div>
          <p class="max-w-xs text-sm text-muted">
            El sistema de ventas e inventario para bodegas y minimarkets que quieren crecer.
          </p>
          <p class="mt-4 flex items-center gap-1.5 text-xs text-muted">
            <ShieldCheck :size="13" /> Pago seguro · Datos encriptados
          </p>
        </div>

        <div>
          <p class="mb-3 text-xs font-semibold tracking-[0.04em] text-ink uppercase">Producto</p>
          <div class="flex flex-col gap-2 text-sm text-muted">
            <a
              v-for="link in FOOTER_LINKS.producto"
              :key="link.label"
              :href="link.href"
              class="hover:text-ink"
            >
              {{ link.label }}
            </a>
          </div>
        </div>

        <div>
          <p class="mb-3 text-xs font-semibold tracking-[0.04em] text-ink uppercase">Empresa</p>
          <div class="flex flex-col gap-2 text-sm text-muted">
            <a
              v-for="link in FOOTER_LINKS.empresa"
              :key="link.label"
              :href="link.href"
              class="hover:text-ink"
            >
              {{ link.label }}
            </a>
          </div>
        </div>

        <div>
          <p class="mb-3 text-xs font-semibold tracking-[0.04em] text-ink uppercase">Legal</p>
          <div class="flex flex-col gap-2 text-sm text-muted">
            <a
              v-for="link in FOOTER_LINKS.legal"
              :key="link.label"
              :href="link.href"
              class="hover:text-ink"
            >
              {{ link.label }}
            </a>
          </div>
        </div>
      </div>

      <div
        class="flex flex-col items-center justify-between gap-3 border-t border-hairline pt-6 sm:flex-row"
      >
        <p class="text-xs text-muted">© 2026 Zavefy. Todos los derechos reservados.</p>
        <div class="flex items-center gap-1.5 text-xs text-muted">
          <Users :size="13" /> Hecho para negocios peruanos
        </div>
      </div>
    </div>
  </footer>
</template>
