<template>
  <article class="creative-card" ref="cardRef">
    <!-- Full-width Image -->
    <div class="creative-image-wrapper">
      <router-link :to="`/criativos/${project.id}`" class="creative-link interactive">
        <img
          :src="project.images[0]?.url"
          :alt="project.images[0]?.alt"
          class="creative-image"
          loading="lazy"
        />
        <div class="image-overlay"></div>

        <!-- Content Overlay -->
        <div class="content-overlay">
          <div class="content-wrapper">
            <!-- Client -->
            <div class="creative-client">{{ project.client }}</div>

            <!-- Title -->
            <h2 class="creative-title">
              <span class="title-text">{{ project.title }}</span>
              <span class="title-en">{{ project.titleEn }}</span>
            </h2>

            <!-- Roles -->
            <div class="creative-roles">
              <span
                v-for="(role, index) in project.role"
                :key="index"
                class="role-badge"
              >
                {{ role }}
              </span>
            </div>

            <!-- Description -->
            <p class="creative-description">
              {{ project.description }}
            </p>

            <!-- Deliverables -->
            <div v-if="project.deliverables" class="deliverables">
              <div class="deliverables-label">Deliverables:</div>
              <div class="deliverables-list">
                <span
                  v-for="(item, index) in project.deliverables"
                  :key="index"
                  class="deliverable-item"
                >
                  {{ item }}
                </span>
              </div>
            </div>

            <!-- View Project Button -->
            <div class="view-button">
              <span>View Project</span>
              <v-icon icon="mdi-arrow-right" size="20" />
            </div>
          </div>
        </div>
      </router-link>
    </div>

    <!-- Secondary Images Gallery -->
    <div v-if="project.images.length > 1" class="secondary-images">
      <div
        v-for="(image, index) in project.images.slice(1)"
        :key="index"
        class="secondary-image"
      >
        <img
          :src="image.url"
          :alt="image.alt"
          loading="lazy"
        />
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useScrollAnimation } from '@/composables/useScrollAnimation'
import type { CreativeProject } from '@/types'

interface Props {
  project: CreativeProject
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

.creative-card {
  width: 100%;
  margin-bottom: $spacing-2xl;
  opacity: 0;
  transform: translateY(50px);

  &.visible {
    opacity: 1;
    transform: translateY(0);
    transition: all 0.8s ease;
  }
}

.creative-image-wrapper {
  position: relative;
  width: 100%;
  aspect-ratio: 16/9;
  overflow: hidden;
}

.creative-link {
  display: block;
  width: 100%;
  height: 100%;
  text-decoration: none;
  color: inherit;
}

.creative-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(100%);
  transition: all 0.8s ease;
}

.image-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    135deg,
    rgba($black, 0.7) 0%,
    rgba($black, 0.4) 50%,
    rgba($black, 0.7) 100%
  );
  opacity: 0.6;
  transition: opacity 0.5s ease;
}

.content-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: $spacing-2xl;
  opacity: 0;
  transition: opacity 0.5s ease;
}

.content-wrapper {
  max-width: 700px;
  text-align: center;
}

.creative-client {
  font-size: 0.9rem;
  color: $red-bright;
  text-transform: uppercase;
  letter-spacing: 0.2em;
  margin-bottom: $spacing-md;
}

.creative-title {
  font-family: $font-display;
  font-size: clamp(2.5rem, 5vw, 4rem);
  font-weight: 300;
  line-height: 1.1;
  margin-bottom: $spacing-xl;
  color: $off-white;
}

.title-text {
  display: block;
}

.title-en {
  display: block;
  font-size: 0.4em;
  color: $gray-light;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  margin-top: $spacing-xs;
}

.creative-roles {
  display: flex;
  flex-wrap: wrap;
  gap: $spacing-sm;
  justify-content: center;
  margin-bottom: $spacing-xl;
}

.role-badge {
  padding: $spacing-xs $spacing-md;
  background-color: rgba($off-white, 0.1);
  border: 1px solid rgba($off-white, 0.2);
  font-size: 0.8rem;
  color: $off-white;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.creative-description {
  font-size: 1.1rem;
  line-height: 1.8;
  color: $gray-light;
  margin-bottom: $spacing-xl;
}

.deliverables {
  margin-bottom: $spacing-xl;
  padding: $spacing-lg;
  background-color: rgba($black, 0.5);
  border: 1px solid rgba($off-white, 0.1);
}

.deliverables-label {
  font-size: 0.85rem;
  color: $gray-medium;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  margin-bottom: $spacing-sm;
}

.deliverables-list {
  display: flex;
  flex-wrap: wrap;
  gap: $spacing-sm;
  justify-content: center;
}

.deliverable-item {
  font-size: 0.9rem;
  color: $off-white;
  padding: $spacing-xs $spacing-sm;
  background-color: rgba($off-white, 0.05);
}

.view-button {
  display: inline-flex;
  align-items: center;
  gap: $spacing-sm;
  padding: $spacing-md $spacing-xl;
  border: 2px solid $off-white;
  color: $off-white;
  font-size: 0.9rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  transition: all 0.3s ease;

  .v-icon {
    transition: transform 0.3s ease;
  }
}

.creative-link:hover {
  .creative-image {
    filter: grayscale(0%);
    transform: scale(1.05);
  }

  .image-overlay {
    opacity: 0.8;
  }

  .content-overlay {
    opacity: 1;
  }

  .view-button {
    background-color: $off-white;
    color: $black;

    .v-icon {
      transform: translateX(5px);
    }
  }
}

.secondary-images {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: $spacing-lg;
  margin-top: $spacing-xl;
}

.secondary-image {
  aspect-ratio: 4/3;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    filter: grayscale(100%);
    transition: all 0.5s ease;

    &:hover {
      filter: grayscale(0%);
      transform: scale(1.05);
    }
  }
}

@media (max-width: $breakpoint-md) {
  .content-overlay {
    opacity: 1;
    background-color: rgba($black, 0.6);
  }

  .creative-title {
    font-size: clamp(2rem, 6vw, 3rem);
  }

  .creative-description {
    font-size: 1rem;
  }

  .secondary-images {
    grid-template-columns: 1fr;
  }
}
</style>
