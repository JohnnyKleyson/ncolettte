<template>
  <article class="branding-card" ref="cardRef">
    <router-link :to="`/branding/${project.id}`" class="branding-link interactive">
      <!-- Image -->
      <div class="branding-image-wrapper">
        <img
          :src="project.images[0]?.url"
          :alt="project.images[0]?.alt"
          class="branding-image"
          loading="lazy"
        />
        <div class="image-overlay"></div>

        <!-- Client Label -->
        <div class="client-label">{{ project.client }}</div>
      </div>

      <!-- Content -->
      <div class="branding-content">
        <!-- Title -->
        <h3 class="branding-title">
          <span class="title-text">{{ project.title }}</span>
          <span class="title-en">{{ project.titleEn }}</span>
        </h3>

        <!-- Description -->
        <p class="branding-description">
          {{ project.description }}
        </p>

        <!-- Services -->
        <div class="services-section">
          <div class="section-label">Services</div>
          <div class="services-list">
            <span
              v-for="(service, index) in project.services"
              :key="index"
              class="service-item"
            >
              {{ service }}
            </span>
          </div>
        </div>

        <!-- Brand Elements -->
        <div v-if="project.brandElements" class="brand-elements">
          <div class="section-label">Brand Elements</div>
          <div class="elements-grid">
            <div
              v-for="(element, index) in project.brandElements"
              :key="index"
              class="element-item"
            >
              {{ element }}
            </div>
          </div>
        </div>

        <!-- Year -->
        <div class="project-year">{{ project.year }}</div>
      </div>
    </router-link>
  </article>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useScrollAnimation } from '@/composables/useScrollAnimation'
import type { BrandingProject } from '@/types'

interface Props {
  project: BrandingProject
  index: number
}

defineProps<Props>()

const cardRef = ref<HTMLElement>()

const { isVisible } = useScrollAnimation({
  threshold: 0.1,
  once: true
})
</script>

<style scoped lang="scss">
@import '@/assets/styles/variables.scss';

.branding-card {
  background-color: rgba($off-white, 0.02);
  border: 1px solid rgba($off-white, 0.05);
  transition: all 0.5s ease;
  opacity: 0;
  transform: translateY(30px);

  &.visible {
    opacity: 1;
    transform: translateY(0);
  }

  &:hover {
    border-color: rgba($red-bright, 0.3);
    box-shadow: 0 10px 40px rgba($red-bright, 0.1);
  }
}

.branding-link {
  display: block;
  text-decoration: none;
  color: inherit;
}

.branding-image-wrapper {
  position: relative;
  width: 100%;
  aspect-ratio: 4/3;
  overflow: hidden;
}

.branding-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(100%);
  transition: all 0.6s ease;
}

.image-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    to bottom,
    transparent 0%,
    rgba($black, 0.5) 100%
  );
  opacity: 0;
  transition: opacity 0.5s ease;
}

.client-label {
  position: absolute;
  top: $spacing-lg;
  left: $spacing-lg;
  padding: $spacing-sm $spacing-md;
  background-color: rgba($black, 0.8);
  backdrop-filter: blur(10px);
  color: $off-white;
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  border-left: 2px solid $red-bright;
  z-index: 2;
}

.branding-content {
  padding: $spacing-xl;
}

.branding-title {
  font-family: $font-display;
  font-size: 1.8rem;
  font-weight: 300;
  line-height: 1.2;
  margin-bottom: $spacing-md;
  color: $off-white;
}

.title-text {
  display: block;
}

.title-en {
  display: block;
  font-size: 0.5em;
  color: $gray-light;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  margin-top: $spacing-xs;
}

.branding-description {
  font-size: 1rem;
  line-height: 1.7;
  color: $gray-light;
  margin-bottom: $spacing-xl;
}

.services-section,
.brand-elements {
  margin-bottom: $spacing-lg;
}

.section-label {
  font-size: 0.75rem;
  color: $red-bright;
  text-transform: uppercase;
  letter-spacing: 0.15em;
  margin-bottom: $spacing-sm;
}

.services-list {
  display: flex;
  flex-wrap: wrap;
  gap: $spacing-xs;
}

.service-item {
  padding: $spacing-xs $spacing-sm;
  background-color: rgba($off-white, 0.05);
  font-size: 0.85rem;
  color: $gray-light;
  transition: all 0.3s ease;

  .branding-card:hover & {
    background-color: rgba($red-bright, 0.1);
    color: $off-white;
  }
}

.elements-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  gap: $spacing-xs;
}

.element-item {
  padding: $spacing-sm;
  background-color: rgba($off-white, 0.03);
  border: 1px solid rgba($off-white, 0.08);
  font-size: 0.8rem;
  color: $gray-light;
  text-align: center;
  transition: all 0.3s ease;

  .branding-card:hover & {
    background-color: rgba($red-bright, 0.1);
    border-color: rgba($red-bright, 0.3);
    color: $off-white;
  }
}

.project-year {
  padding-top: $spacing-md;
  border-top: 1px solid rgba($off-white, 0.1);
  font-size: 0.85rem;
  color: $gray-medium;
  text-transform: uppercase;
  letter-spacing: 0.1em;
}

.branding-link:hover {
  .branding-image {
    filter: grayscale(0%);
    transform: scale(1.05);
  }

  .image-overlay {
    opacity: 1;
  }
}

@media (max-width: $breakpoint-sm) {
  .branding-content {
    padding: $spacing-lg;
  }

  .branding-title {
    font-size: 1.5rem;
  }

  .elements-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
