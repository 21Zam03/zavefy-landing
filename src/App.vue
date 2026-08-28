<script setup>
import TheHeader from "./components/landing/TheHeader.vue";
import HeroSection from "./components/landing/HeroSection.vue";
import StatsBar from "./components/landing/StatsBar.vue";
import FeaturesSection from "./components/landing/FeaturesSection.vue";
import HowItWorksSection from "./components/landing/HowItWorksSection.vue";
import PricingSection from "./components/landing/PricingSection.vue";
import TestimonialsSection from "./components/landing/TestimonialsSection.vue";
import FaqSection from "./components/landing/FaqSection.vue";
import FinalCta from "./components/landing/FinalCta.vue";
import TheFooter from "./components/landing/TheFooter.vue";
</script>

<template>
  <div class="bg-white font-body text-ink">
    <TheHeader />
    <HeroSection />
    <StatsBar />
    <FeaturesSection />
    <HowItWorksSection />
    <PricingSection />
    <TestimonialsSection />
    <FaqSection />
    <FinalCta />
    <TheFooter />
  </div>
</template>
