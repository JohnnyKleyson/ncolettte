<template>
  <div class="criativos-view">
    <section class="criativos-section">
      <!-- Header -->
      <header class="page-header" ref="headerRef">
        <h1 class="page-title">Creative Direction</h1>
        <div class="page-subtitle">{{ projects.length }} Project</div>
      </header>

      <!-- Creative Projects Grid -->
      <div class="creative-grid">
        <div
          v-for="(project, index) in projects"
          :key="project.id"
          class="grid-item"
          @click="navigateToProject(project.slug)"
          ref="gridItems"
        >
          <div class="item-wrapper">
            <div class="item-image-container">
              <img
                :src="project.coverImage.url"
                :alt="project.name"
                class="item-image"
                loading="lazy"
              />
              <div class="image-overlay"></div>
            </div>

            <div class="item-info">
              <h3 class="item-title">{{ project.name }}</h3>
              <div class="item-meta">{{ project.images.length }} Photos</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import { gsap } from 'gsap'

// Hardcoded creative projects data
const projects = ref([
  {
    id: 'creative-arsed',
    name: 'Arsed',
    slug: 'arsed',
    coverImage: {
      filename: '20-BTO09963',
      extension: 'jpg',
      url: '/projects/creative/arsed/20-BTO09963.jpg'
    },
    images: [
      {
        filename: '19-BTO09910',
        extension: 'jpg',
        url: '/projects/creative/arsed/19-BTO09910.jpg'
      },
      {
        filename: '20-BTO09963',
        extension: 'jpg',
        url: '/projects/creative/arsed/20-BTO09963.jpg'
      },
      {
        filename: '21-BTO00101',
        extension: 'jpg',
        url: '/projects/creative/arsed/21-BTO00101.jpg'
      },
      {
        filename: '22-BTO00252',
        extension: 'jpg',
        url: '/projects/creative/arsed/22-BTO00252.jpg'
      },
      {
        filename: '23-BTO00305',
        extension: 'jpg',
        url: '/projects/creative/arsed/23-BTO00305.jpg'
      },
      {
        filename: '24-BTO00450',
        extension: 'jpg',
        url: '/projects/creative/arsed/24-BTO00450.jpg'
      },
      {
        filename: '26-BTO00611',
        extension: 'jpg',
        url: '/projects/creative/arsed/26-BTO00611.jpg'
      }
    ]
  }
])

const router = useRouter()
const gridItems = ref<HTMLElement[]>()
const headerRef = ref<HTMLElement>()

const animateGrid = () => {
  // Animate header
  if (headerRef.value) {
    gsap.from(headerRef.value, {
      opacity: 0,
      y: -30,
      duration: 1,
      ease: 'power2.out',
      delay: 0.2
    })
  }

  // Animate grid items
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
        delay: 0.4
      }
    )
  }
}

onMounted(async () => {
  // Wait for DOM to update
  await nextTick()

  // Run animations
  animateGrid()
})

const navigateToProject = (slug: string) => {
  router.push(`/criativos/${slug}`)
}
</script>

<style scoped lang="scss">
@import '@/assets/styles/variables.scss';

.criativos-view {
  min-height: 100vh;
  padding: $spacing-4xl $spacing-xl;
  background-color: $black;
}

.criativos-section {
  max-width: 1600px;
  margin: 0 auto;
}

.page-header {
  text-align: center;
  margin-bottom: $spacing-4xl;
  padding-bottom: $spacing-2xl;
  border-bottom: 1px solid rgba($off-white, 0.1);
}

.page-title {
  font-family: $font-display;
  font-size: clamp(3rem, 8vw, 6rem);
  font-weight: 300;
  color: $off-white;
  margin-bottom: $spacing-md;
}

.page-subtitle {
  font-size: 0.85rem;
  color: $red-bright;
  text-transform: uppercase;
  letter-spacing: 0.2em;
}

.creative-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: $spacing-2xl;
}

.grid-item {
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
  overflow: hidden;
  aspect-ratio: 4/5;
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

.item-title {
  font-family: $font-display;
  font-size: 1.5rem;
  font-weight: 400;
  color: $off-white;
  margin-bottom: $spacing-xs;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.item-meta {
  font-size: 0.8rem;
  color: $red-bright;
  text-transform: uppercase;
  letter-spacing: 0.15em;
}

@media (max-width: $breakpoint-lg) {
  .creative-grid {
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: $spacing-xl;
  }
}

@media (max-width: $breakpoint-md) {
  .criativos-view {
    padding: $spacing-2xl $spacing-lg;
  }

  .creative-grid {
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: $spacing-lg;
  }

  .page-title {
    font-size: clamp(2.5rem, 10vw, 4rem);
  }
}

@media (max-width: $breakpoint-sm) {
  .creative-grid {
    grid-template-columns: 1fr;
  }

  .item-wrapper {
    aspect-ratio: 16/10;
  }
}
</style>
