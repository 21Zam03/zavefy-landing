<script setup>
import { ArrowRight } from "@lucide/vue";
</script>

<template>
  <section class="px-5 py-16 md:px-8">
    <div
      class="mx-auto max-w-5xl rounded-3xl p-10 text-center md:p-14"
      style="background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%)"
    >
      <h2 class="font-display text-3xl font-bold text-white md:text-4xl">
        Tu negocio merece más que un cuaderno de ventas
      </h2>
      <p class="mx-auto mt-4 max-w-lg text-base" style="color: #c9d6fa">
        Únete a los negocios que ya gestionan sus ventas, inventario y clientes desde un solo
        lugar.
      </p>
      <a
        href="#"
        class="mt-7 inline-flex items-center gap-2 rounded-lg bg-white px-7 py-3.5 font-display text-sm font-semibold text-primary transition-transform hover:scale-[1.03]"
      >
        Empieza gratis hoy <ArrowRight :size="16" />
      </a>
    </div>
  </section>
</template>
