<template>
  <div class="editoriais-view">
    <!-- Fixed Background -->
    <div class="fixed-background">
      <div class="background-overlay"></div>
    </div>

    <!-- Grid Container -->
    <div class="grid-container">
      <!-- Header -->
      <header class="grid-header">
        <div class="header-label">Collection</div>
        <h1 class="header-title">Editoriais</h1>
        <div class="header-count">{{ projects.length }} Projects</div>
      </header>

      <!-- Editorial Grid -->
      <div class="editorial-grid">
        <div
          v-for="project in projects"
          :key="project.id"
          class="grid-item"
          @click="navigateToProject(project.slug)"
          ref="gridItems"
        >
          <div class="item-wrapper">
            <!-- Project Image -->
            <div class="item-image-container">
              <img
                :src="project.coverImage.url"
                :alt="project.name"
                class="item-image"
                loading="lazy"
              />
              <div class="image-overlay"></div>
            </div>

            <!-- Project Info -->
            <div class="item-info">
              <div class="item-number">{{ String(projects.indexOf(project) + 1).padStart(2, '0') }}</div>
              <div class="item-details">
                <h3 class="item-title">{{ project.name }}</h3>
                <div class="item-date">{{ project.images.length }} Photos</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import { gsap } from 'gsap'

const router = useRouter()

// Hardcoded editorial projects data
const projects = ref([
  {
    id: 'editoriais-backseat',
    name: 'Backseat',
    slug: 'backseat',
    coverImage: {
      filename: '16-ARS00805',
      extension: 'jpg',
      url: '/projects/editoriais/backseat/16-ARS00805.jpg'
    },
    images: [
      {
        filename: '16-ARS00805',
        extension: 'jpg',
        url: '/projects/editoriais/backseat/16-ARS00805.jpg'
      },
      {
        filename: '17-ARS00819',
        extension: 'jpg',
        url: '/projects/editoriais/backseat/17-ARS00819.jpg'
      },
      {
        filename: '18-ARS00826',
        extension: 'jpg',
        url: '/projects/editoriais/backseat/18-ARS00826.jpg'
      }
    ]
  },
  {
    id: 'editoriais-spiritual-gangstar',
    name: 'Spiritual Gangstar',
    slug: 'spiritual-gangstar',
    coverImage: {
      filename: '34-ARS01767',
      extension: 'jpg',
      url: '/projects/editoriais/gangstar/34-ARS01767.jpg'
    },
    images: [
      {
        filename: '28-ARS01091',
        extension: 'jpg',
        url: '/projects/editoriais/gangstar/28-ARS01091.jpg'
      },
      {
        filename: '29-ARS01126',
        extension: 'jpg',
        url: '/projects/editoriais/gangstar/29-ARS01126.jpg'
      },
      {
        filename: '32-ARS01597',
        extension: 'jpg',
        url: '/projects/editoriais/gangstar/32-ARS01597.jpg'
      },
      {
        filename: '35-ARS01792',
        extension: 'jpg',
        url: '/projects/editoriais/gangstar/35-ARS01792.jpg'
      }
    ]
  },
  {
    id: 'editoriais-the-doll',
    name: 'The Doll',
    slug: 'the-doll',
    coverImage: {
      filename: '7-IMG_9883',
      extension: 'jpg',
      url: '/projects/editoriais/the doll/7-IMG_9883.jpg'
    },
    images: [
      {
        filename: '8-IMG_9960',
        extension: 'jpg',
        url: '/projects/editoriais/the doll/8-IMG_9960.jpg'
      },
      {
        filename: '10-IMG_0064',
        extension: 'jpg',
        url: '/projects/editoriais/the doll/10-IMG_0064.jpg'
      },
      {
        filename: '9-IMG_0038',
        extension: 'jpg',
        url: '/projects/editoriais/the doll/9-IMG_0038.jpg'
      },
      {
        filename: '6-IMG_9625',
        extension: 'jpg',
        url: '/projects/editoriais/the doll/6-IMG_9625.jpg'
      }
    ]
  }
])

const gridItems = ref<HTMLElement[]>()

const animateGrid = () => {
  if (gridItems.value && gridItems.value.length > 0) {
    gsap.fromTo(gridItems.value,
      {
        opacity: 0,
        scale: 0.95,
        y: 30
      },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out',
        delay: 0.3
      }
    )
  }
}

onMounted(async () => {
  // Wait for DOM to update
  await nextTick()

  // Animate grid items in
  animateGrid()
})

const navigateToProject = (slug: string) => {
  router.push(`/editoriais/${slug}`)
}
</script>

<style scoped lang="scss">
@import '@/assets/styles/variables.scss';

.editoriais-view {
  position: relative;
  width: 100%;
  min-height: 100vh;
  overflow-x: hidden;
}

.fixed-background {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: $black;
  z-index: 0;
}

.background-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: radial-gradient(
    ellipse at center,
    rgba($gray-dark, 0.3) 0%,
    rgba($black, 0.8) 100%
  );
}

.grid-container {
  position: relative;
  z-index: 1;
  width: 100%;
  min-height: 100vh;
  padding: $spacing-4xl $spacing-2xl;
}

.grid-header {
  text-align: center;
  margin-bottom: $spacing-4xl;
  padding-bottom: $spacing-2xl;
  border-bottom: 1px solid rgba($off-white, 0.1);
}

.header-label {
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.3em;
  color: $red-bright;
  margin-bottom: $spacing-md;
}

.header-title {
  font-family: $font-display;
  font-size: clamp(3rem, 8vw, 6rem);
  font-weight: 300;
  color: $off-white;
  line-height: 1;
  margin-bottom: $spacing-lg;
}

.header-count {
  font-size: 0.85rem;
  color: $gray-medium;
  text-transform: uppercase;
  letter-spacing: 0.15em;
}

.editorial-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: $spacing-2xl;
  width: 100%;
  max-width: 1600px;
  margin: 0 auto;
  min-height: calc(100vh - 300px);
}

.grid-item {
  position: relative;
  min-height: 500px;
  height: 100%;
  cursor: pointer;
  opacity: 0; // Initial state for animation

  &:hover {
    .item-image {
      transform: scale(1.05);
      filter: grayscale(0%) brightness(1);
    }

    .image-overlay {
      background: rgba($black, 0.3);
    }

    .item-info {
      opacity: 1;
      transform: translateY(0);
    }
  }
}

.item-wrapper {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.item-image-container {
  position: relative;
  width: 100%;
  height: 100%;
}

.item-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  filter: grayscale(100%) brightness(0.6);
  transition: all 0.6s ease;
  will-change: transform, filter;
}

.image-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba($black, 0.5);
  transition: background 0.4s ease;
}

.item-info {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  padding: $spacing-xl;
  background: linear-gradient(
    to top,
    rgba($black, 0.95) 0%,
    rgba($black, 0.7) 50%,
    transparent 100%
  );
  opacity: 0.8;
  transform: translateY(10px);
  transition: all 0.4s ease;
}

.item-number {
  font-family: $font-display;
  font-size: 3rem;
  font-weight: 300;
  color: rgba($off-white, 0.2);
  line-height: 1;
  margin-bottom: $spacing-sm;
}

.item-details {
  display: flex;
  flex-direction: column;
  gap: $spacing-xs;
}

.item-title {
  font-family: $font-display;
  font-size: 1.5rem;
  font-weight: 400;
  color: $off-white;
  line-height: 1.2;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.item-date {
  font-size: 0.8rem;
  color: $red-bright;
  text-transform: uppercase;
  letter-spacing: 0.15em;
}

/* Responsive Design */
@media (max-width: $breakpoint-lg) {
  .editorial-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: $spacing-xl;
  }

  .grid-item {
    min-height: 400px;
  }

  .grid-container {
    padding: $spacing-3xl $spacing-xl;
  }
}

@media (max-width: $breakpoint-md) {
  .editorial-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: $spacing-lg;
  }

  .grid-item {
    min-height: 350px;
  }

  .grid-container {
    padding: $spacing-2xl $spacing-lg;
  }

  .header-title {
    font-size: clamp(2.5rem, 10vw, 4rem);
  }

  .item-info {
    padding: $spacing-md;
  }

  .item-number {
    font-size: 2rem;
  }

  .item-title {
    font-size: 1.1rem;
  }
}

@media (max-width: $breakpoint-sm) {
  .editorial-grid {
    grid-template-columns: 1fr;
    gap: $spacing-lg;
  }

  .grid-item {
    min-height: 300px;
    aspect-ratio: 16/10;
  }

  .grid-container {
    padding: $spacing-xl $spacing-md;
  }
}
</style>
