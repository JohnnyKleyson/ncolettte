<template>
  <div class="gateway-card" ref="cardRef">
    <router-link :to="gateway.route" class="gateway-link interactive">
      <div class="gateway-background" :style="backgroundStyle">
        <div class="gateway-overlay"></div>
      </div>

      <div class="gateway-content">
        <div class="gateway-header">
          <h2 class="gateway-title">
            <span class="title-text">{{ gateway.title }}</span>
            <span class="title-en">{{ gateway.titleEn }}</span>
          </h2>
          <div class="gateway-subtitle">{{ gateway.subtitle }}</div>
        </div>

        <div class="gateway-description">
          <p>{{ gateway.description }}</p>
        </div>

        <div class="gateway-cta">
          <span class="cta-text">Explorar</span>
          <v-icon icon="mdi-arrow-right" size="20" />
        </div>
      </div>
    </router-link>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useScrollAnimation } from '@/composables/useScrollAnimation'
import type { Gateway } from '@/types'

interface Props {
  gateway: Gateway
}

const props = defineProps<Props>()

const cardRef = ref<HTMLElement>()

const { isVisible } = useScrollAnimation({
  threshold: 0.2,
  once: true
})

const backgroundStyle = computed(() => {
  if (!props.gateway.image) return {}

  return {
    backgroundImage: `url(${props.gateway.image.url})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center'
  }
})
</script>

<style scoped lang="scss">
@import '@/assets/styles/variables.scss';

.gateway-card {
  position: relative;
  width: 100%;
  min-height: 80vh;
  margin-bottom: $spacing-3xl;
  overflow: hidden;

  &:last-child {
    margin-bottom: 0;
  }
}

.gateway-link {
  display: block;
  width: 100%;
  height: 100%;
  text-decoration: none;
  color: inherit;
  position: relative;
}

.gateway-background {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  transition: transform 0.8s ease;
}

.gateway-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    to bottom,
    rgba($black, 0.3) 0%,
    rgba($black, 0.6) 50%,
    rgba($black, 0.9) 100%
  );
  transition: background 0.5s ease;
}

.gateway-content {
  position: relative;
  z-index: 2;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: $spacing-3xl;
  opacity: 0;
  transform: translateY(30px);
  transition: all 0.8s ease;

  .gateway-card:hover & {
    opacity: 1;
    transform: translateY(0);
  }

  &.visible {
    opacity: 1;
    transform: translateY(0);
  }
}

.gateway-header {
  margin-bottom: $spacing-xl;
}

.gateway-title {
  font-family: $font-display;
  font-size: clamp(2.5rem, 6vw, 5rem);
  font-weight: 300;
  line-height: 1;
  margin-bottom: $spacing-md;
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

.gateway-subtitle {
  font-size: 0.9rem;
  color: $red-bright;
  text-transform: uppercase;
  letter-spacing: 0.2em;
}

.gateway-description {
  max-width: 600px;
  margin-bottom: $spacing-xl;

  p {
    font-size: 1.1rem;
    line-height: 1.8;
    color: $gray-light;
    margin: 0;
  }
}

.gateway-cta {
  display: inline-flex;
  align-items: center;
  gap: $spacing-sm;
  padding: $spacing-md $spacing-xl;
  border: 1px solid $off-white;
  transition: all 0.3s ease;

  .cta-text {
    font-size: 0.9rem;
    text-transform: uppercase;
    letter-spacing: 0.1em;
  }

  .v-icon {
    transition: transform 0.3s ease;
  }
}

.gateway-link:hover {
  .gateway-background {
    transform: scale(1.05);
  }

  .gateway-overlay {
    background: linear-gradient(
      to bottom,
      rgba($black, 0.4) 0%,
      rgba($black, 0.7) 50%,
      rgba($black, 0.95) 100%
    );
  }

  .gateway-cta {
    background-color: $off-white;
    color: $black;
    border-color: $off-white;

    .v-icon {
      transform: translateX(5px);
    }
  }
}

@media (max-width: $breakpoint-sm) {
  .gateway-card {
    min-height: 60vh;
    margin-bottom: $spacing-2xl;
  }

  .gateway-content {
    padding: $spacing-xl;
  }

  .gateway-title {
    font-size: clamp(2rem, 8vw, 3rem);
  }

  .gateway-description {
    display: none;
  }
}
</style>
