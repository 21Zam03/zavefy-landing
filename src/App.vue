<script setup>
import TheHeader from "./components/landing/TheHeader.vue";
import HeroSection from "./components/landing/HeroSection.vue";
import SolutionsSection from "./components/landing/SolutionsSection.vue";
import ZavefyPosSection from "./components/landing/ZavefyPosSection.vue";
import BusinessesSection from "./components/landing/BusinessesSection.vue";
import DevelopmentSection from "./components/landing/DevelopmentSection.vue";
import ProjectsSection from "./components/landing/ProjectsSection.vue";
import HowItWorksSection from "./components/landing/HowItWorksSection.vue";
import TestimonialsSection from "./components/landing/TestimonialsSection.vue";
import FaqSection from "./components/landing/FaqSection.vue";
import FinalCta from "./components/landing/FinalCta.vue";
import TheFooter from "./components/landing/TheFooter.vue";
import WhatsAppFloatButton from "./components/landing/WhatsAppFloatButton.vue";
</script>

<template>
  <div class="bg-white font-body text-ink">
    <WhatsAppFloatButton />
    <TheHeader />
    <HeroSection />
    <SolutionsSection />
    <ZavefyPosSection />
    <BusinessesSection />
    <DevelopmentSection />
    <ProjectsSection />
    <HowItWorksSection />
    <TestimonialsSection />
    <FaqSection />
    <FinalCta />
    <TheFooter />
  </div>
</template>
