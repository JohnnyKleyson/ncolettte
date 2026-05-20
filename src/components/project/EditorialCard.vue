<template>
  <article class="editorial-card" ref="cardRef">
    <router-link :to="`/editoriais/${project.id}`" class="editorial-link interactive">
      <!-- Image -->
      <div class="editorial-image-wrapper">
        <img
          :src="project.images[0]?.url"
          :alt="project.images[0]?.alt"
          class="editorial-image"
          loading="lazy"
        />
        <div class="image-overlay"></div>

        <!-- Featured Badge -->
        <div v-if="project.featured" class="featured-badge">
          <v-icon icon="mdi-star" size="16" />
          <span>Featured</span>
        </div>
      </div>

      <!-- Content -->
      <div class="editorial-content">
        <div class="editorial-meta">
          <span class="editorial-year">{{ project.year }}</span>
          <span class="editorial-magazine">{{ project.magazine }}</span>
        </div>

        <h3 class="editorial-title">
          <span class="title-text">{{ project.title }}</span>
          <span class="title-en">{{ project.titleEn }}</span>
        </h3>

        <div class="editorial-team">
          <div v-if="project.model" class="team-member">
            <span class="label">Model:</span>
            <span>{{ project.model }}</span>
          </div>
          <div v-if="project.styling" class="team-member">
            <span class="label">Styling:</span>
            <span>{{ project.styling }}</span>
          </div>
        </div>

        <!-- Tags -->
        <div class="editorial-tags">
          <span
            v-for="tag in project.tags"
            :key="tag"
            class="tag"
          >
            {{ tag }}
          </span>
        </div>

        <!-- View Button -->
        <div class="view-button">
          <span>View Editorial</span>
          <v-icon icon="mdi-arrow-right" size="18" />
        </div>
      </div>
    </router-link>
  </article>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useScrollAnimation } from '@/composables/useScrollAnimation'
import type { EditorialProject } from '@/types'

interface Props {
  project: EditorialProject
  index: number
}

const props = defineProps<Props>()

const cardRef = ref<HTMLElement>()

const { isVisible } = useScrollAnimation({
  threshold: 0.1,
  once: true
})
</script>

<style scoped lang="scss">
@import '@/assets/styles/variables.scss';

.editorial-card {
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
    transform: translateY(-5px);
  }
}

.editorial-link {
  display: block;
  text-decoration: none;
  color: inherit;
}

.editorial-image-wrapper {
  position: relative;
  width: 100%;
  aspect-ratio: 3/4;
  overflow: hidden;
  margin-bottom: $spacing-xl;
}

.editorial-image {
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
    transparent 50%,
    rgba($black, 0.8) 100%
  );
  opacity: 0;
  transition: opacity 0.5s ease;
}

.featured-badge {
  position: absolute;
  top: $spacing-md;
  right: $spacing-md;
  display: flex;
  align-items: center;
  gap: $spacing-xs;
  padding: $spacing-sm $spacing-md;
  background-color: rgba($red-bright, 0.9);
  color: $off-white;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  z-index: 2;
}

.editorial-content {
  padding: 0 $spacing-xl $spacing-xl;
}

.editorial-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: $spacing-md;
  font-size: 0.85rem;
  color: $gray-medium;
}

.editorial-year {
  text-transform: uppercase;
  letter-spacing: 0.1em;
}

.editorial-magazine {
  font-style: italic;
}

.editorial-title {
  font-family: $font-display;
  font-size: 2rem;
  font-weight: 300;
  line-height: 1.2;
  margin-bottom: $spacing-lg;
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

.editorial-team {
  display: flex;
  flex-direction: column;
  gap: $spacing-xs;
  margin-bottom: $spacing-lg;
  font-size: 0.9rem;
  color: $gray-light;
}

.team-member {
  display: flex;
  gap: $spacing-sm;

  .label {
    color: $gray-medium;
  }
}

.editorial-tags {
  display: flex;
  flex-wrap: wrap;
  gap: $spacing-sm;
  margin-bottom: $spacing-xl;
}

.tag {
  padding: $spacing-xs $spacing-sm;
  background-color: rgba($off-white, 0.05);
  border: 1px solid rgba($off-white, 0.1);
  font-size: 0.75rem;
  color: $gray-light;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  transition: all 0.3s ease;

  .editorial-card:hover & {
    background-color: rgba($red-bright, 0.1);
    border-color: rgba($red-bright, 0.3);
  }
}

.view-button {
  display: inline-flex;
  align-items: center;
  gap: $spacing-sm;
  padding: $spacing-md $spacing-lg;
  border: 1px solid rgba($off-white, 0.2);
  color: $off-white;
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  transition: all 0.3s ease;

  .v-icon {
    transition: transform 0.3s ease;
  }
}

.editorial-link:hover {
  .editorial-image {
    filter: grayscale(0%);
    transform: scale(1.05);
  }

  .image-overlay {
    opacity: 1;
  }

  .view-button {
    background-color: $off-white;
    color: $black;
    border-color: $off-white;

    .v-icon {
      transform: translateX(5px);
    }
  }
}

@media (max-width: $breakpoint-sm) {
  .editorial-content {
    padding: 0 $spacing-lg $spacing-lg;
  }

  .editorial-title {
    font-size: 1.5rem;
  }
}
</style>
