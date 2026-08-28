<script setup>
import { Check, Sparkles, AlertTriangle, RefreshCw } from "@lucide/vue";
import { usePlans, money } from "../../composables/usePlans";

const { plans, billing, hasAnnualOption, annualDiscountPercent, loading, error, reload } = usePlans();
</script>

<template>
  <section id="precios" class="px-5 py-20 md:px-8">
    <div class="mx-auto max-w-6xl">
      <div class="mx-auto mb-8 max-w-xl text-center">
        <p class="mb-2 text-xs font-semibold tracking-[0.06em] text-primary uppercase">Precios</p>
        <h2 class="font-display text-3xl font-bold md:text-4xl">
          Un plan para cada etapa de tu negocio
        </h2>
        <p class="mt-4 text-base text-muted">Empieza gratis. Sube de plan solo cuando lo necesites.</p>
      </div>

      <div v-if="hasAnnualOption && !loading && !error" class="mb-10 flex justify-center">
        <div class="flex items-center gap-2 rounded-lg border border-hairline bg-white p-1">
          <button
            type="button"
            class="rounded-md px-4 py-2 text-sm font-semibold transition-colors"
            :class="billing === 'monthly' ? 'bg-ink text-white' : 'text-muted'"
            @click="billing = 'monthly'"
          >
            Mensual
          </button>
          <button
            type="button"
            class="flex items-center gap-1.5 rounded-md px-4 py-2 text-sm font-semibold transition-colors"
            :class="billing === 'annual' ? 'bg-ink text-white' : 'text-muted'"
            @click="billing = 'annual'"
          >
            Anual
            <span
              v-if="annualDiscountPercent"
              class="rounded-full px-1.5 py-0.5 text-[10px] font-bold"
              :class="billing === 'annual' ? 'bg-brand-green text-white' : 'bg-brand-green-soft text-brand-green'"
            >
              −{{ annualDiscountPercent }}%
            </span>
          </button>
        </div>
      </div>

      <!-- Loading skeleton -->
      <div v-if="loading" class="mx-auto grid max-w-5xl gap-5 md:grid-cols-3">
        <div
          v-for="i in 3"
          :key="i"
          class="flex animate-pulse flex-col rounded-2xl border border-hairline bg-white p-6"
        >
          <div class="h-5 w-20 rounded bg-paper" />
          <div class="mt-3 h-3 w-32 rounded bg-paper" />
          <div class="mt-6 h-8 w-24 rounded bg-paper" />
          <div class="mt-8 flex flex-col gap-3">
            <div v-for="j in 4" :key="j" class="h-3 w-full rounded bg-paper" />
          </div>
          <div class="mt-8 h-10 w-full rounded-lg bg-paper" />
        </div>
      </div>

      <!-- Error state -->
      <div
        v-else-if="error"
        class="mx-auto flex max-w-md flex-col items-center gap-3 rounded-2xl border border-hairline bg-paper p-10 text-center"
      >
        <span class="flex h-11 w-11 items-center justify-center rounded-full bg-gold-soft">
          <AlertTriangle :size="20" class="text-gold" />
        </span>
        <p class="text-sm font-semibold text-ink">No pudimos cargar los planes</p>
        <p class="text-sm text-muted">{{ error }}</p>
        <button
          type="button"
          class="mt-2 flex items-center gap-2 rounded-lg border-[1.5px] border-hairline px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-white"
          @click="reload"
        >
          <RefreshCw :size="14" /> Reintentar
        </button>
      </div>

      <!-- Empty state -->
      <div
        v-else-if="plans.length === 0"
        class="mx-auto max-w-md rounded-2xl border border-dashed border-hairline p-10 text-center text-sm text-muted"
      >
        Todavía no hay planes publicados.
      </div>

      <!-- Plans -->
      <div v-else class="mx-auto grid max-w-5xl gap-5 md:grid-cols-3">
        <div
          v-for="plan in plans"
          :key="plan.name"
          class="relative flex flex-col rounded-2xl border-[1.5px] bg-white p-6"
          :class="plan.popular ? 'border-primary shadow-xl' : 'border-hairline'"
        >
          <span
            v-if="plan.popular"
            class="absolute -top-3 left-6 flex items-center gap-1 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white"
          >
            <Sparkles :size="11" /> Más popular
          </span>

          <p class="mt-1 font-display text-lg font-bold">{{ plan.name }}</p>
          <p class="mb-4 text-xs text-muted">{{ plan.tagline }}</p>

          <div class="mb-1">
            <span class="font-display text-3xl font-bold">{{ money(plan.price, plan.currency) }}</span>
            <span v-if="plan.price > 0" class="text-sm text-muted">/mes</span>
          </div>
          <p v-if="plan.billedAnnually" class="mb-4 text-xs text-muted">
            Facturado {{ money(plan.annualTotal, plan.currency) }} al año
            <span v-if="plan.savingsPercent" class="font-semibold text-brand-green">
              · Ahorras {{ plan.savingsPercent }}%
            </span>
          </p>
          <div v-else class="mb-4" />

          <div class="mb-6 flex flex-1 flex-col gap-2.5">
            <div v-for="f in plan.features" :key="f.id" class="flex items-start gap-2 text-sm">
              <Check :size="15" class="mt-0.5 shrink-0 text-primary" />
              <span>{{ f.label }}</span>
            </div>
          </div>

          <a
            href="#"
            class="w-full rounded-lg py-2.5 text-center font-display text-sm font-semibold transition-colors"
            :class="
              plan.popular
                ? 'bg-primary text-white hover:bg-primary-dark'
                : 'border-[1.5px] border-hairline text-ink hover:bg-paper'
            "
          >
            {{ plan.isFree ? "Empezar gratis" : "Elegir plan" }}
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
