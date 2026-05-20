<template>
  <div class="editorial-detail-view">
    <!-- Fixed Background -->
    <div class="fixed-background">
      <div class="background-overlay"></div>
    </div>

    <div v-if="project" class="detail-container">
      <!-- Header -->
      <header class="detail-header">
        <button @click="goBack" class="back-button interactive">
          <v-icon icon="mdi-arrow-left" size="20" />
          <span>Voltar</span>
        </button>

        <div class="header-content">
          <div class="project-number">0{{ currentIndex + 1 }}</div>
          <h1 class="project-title">{{ project.name }}</h1>
          <div class="project-date">{{ project.images.length }} Photos</div>
        </div>
      </header>

      <!-- Gallery -->
      <div class="gallery-container">
        <div
          v-for="(image, index) in project.images"
          :key="index"
          class="gallery-item"
          ref="galleryItems"
          @click="openLightbox(index)"
        >
          <img
            :src="image.url"
            :alt="`${project.name} - ${index + 1}`"
            class="gallery-image"
            loading="lazy"
          />
          <div class="image-overlay">
            <v-icon icon="mdi-magnify-plus-outline" size="32" />
          </div>
          <div class="image-number">{{ String(index + 1).padStart(2, '0') }}</div>
        </div>
      </div>
    </div>

    <!-- Loading State -->
    <div v-else class="loading-state">
      <div class="loading-text">Loading...</div>
    </div>

    <!-- Lightbox Modal -->
    <transition name="lightbox">
      <div v-if="lightboxOpen && project" class="lightbox" @click="closeLightbox">
        <button class="lightbox-close" @click="closeLightbox">
          <v-icon icon="mdi-close" size="32" />
        </button>

        <button class="lightbox-nav lightbox-prev" @click.stop="prevImage" v-if="project.images.length > 1">
          <v-icon icon="mdi-chevron-left" size="48" />
        </button>

        <div class="lightbox-content" @click.stop>
          <img :src="currentImage.url" :alt="`${project.name} - ${currentImageIndex + 1}`" />
          <div class="lightbox-counter">{{ String(currentImageIndex + 1).padStart(2, '0') }} / {{ String(project.images.length).padStart(2, '0') }}</div>
        </div>

        <button class="lightbox-nav lightbox-next" @click.stop="nextImage" v-if="project.images.length > 1">
          <v-icon icon="mdi-chevron-right" size="48" />
        </button>
      </div>
    </transition>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, nextTick } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const route = useRoute()
const router = useRouter()

const project = ref<any>(null)
const galleryItems = ref<HTMLElement[]>()
const lightboxOpen = ref(false)
const currentImageIndex = ref(0)

const currentIndex = computed(() => {
  return getProjectIndex(route.params.id as string)
})

const currentImage = computed(() => {
  if (!project.value || !project.value.images) return { url: '' }
  return project.value.images[currentImageIndex.value]
})

const getProjectIndex = (slug: string): number => {
  const projects = ['backseat', 'spiritual-gangstar', 'the-doll']
  return projects.indexOf(slug) + 1
}

const openLightbox = (index: number) => {
  currentImageIndex.value = index
  lightboxOpen.value = true
  document.body.style.overflow = 'hidden'
}

const closeLightbox = () => {
  lightboxOpen.value = false
  document.body.style.overflow = ''
}

const nextImage = () => {
  if (!project.value) return
  currentImageIndex.value = (currentImageIndex.value + 1) % project.value.images.length
}

const prevImage = () => {
  if (!project.value) return
  currentImageIndex.value = currentImageIndex.value === 0
    ? project.value.images.length - 1
    : currentImageIndex.value - 1
}

// Handle keyboard navigation
const handleKeydown = (e: KeyboardEvent) => {
  if (!lightboxOpen.value) return

  switch(e.key) {
    case 'Escape':
      closeLightbox()
      break
    case 'ArrowRight':
      nextImage()
      break
    case 'ArrowLeft':
      prevImage()
      break
  }
}

const goBack = () => {
  router.push('/editoriais')
}

const loadProject = (slug: string) => {
  // Hardcoded projects data
  const projects: Record<string, any> = {
    'backseat': {
      id: 'editoriais-backseat',
      name: 'Backseat',
      slug: 'backseat',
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
    'spiritual-gangstar': {
      id: 'editoriais-spiritual-gangstar',
      name: 'Spiritual Gangstar',
      slug: 'spiritual-gangstar',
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
    'the-doll': {
      id: 'editoriais-the-doll',
      name: 'The Doll',
      slug: 'the-doll',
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
  }

  return projects[slug] || null
}

const animateGallery = () => {
  if (!galleryItems.value || galleryItems.value.length === 0) return

  // Animate header
  gsap.from('.detail-header', {
    opacity: 0,
    y: -30,
    duration: 1,
    ease: 'power2.out'
  })

  // Animate gallery items
  gsap.fromTo(galleryItems.value,
    {
      opacity: 0,
      y: 50,
      scale: 0.98
    },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 1,
      stagger: 0.15,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.gallery-container',
        start: 'top 80%'
      }
    }
  )

  // Parallax effect for images
  galleryItems.value.forEach((item) => {
    const img = item.querySelector('.gallery-image')

    if (img) {
      gsap.to(img, {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: item,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      })
    }
  })
}

onMounted(async () => {
  const slug = route.params.id as string

  // Load project
  project.value = loadProject(slug)

  // Wait for DOM to update
  await nextTick()

  // Run animations
  animateGallery()

  // Add keyboard event listener
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  // Remove keyboard event listener
  window.removeEventListener('keydown', handleKeydown)

  // Restore body scroll if lightbox is open
  if (lightboxOpen.value) {
    document.body.style.overflow = ''
  }
})
</script>

<style scoped lang="scss">
@import '@/assets/styles/variables.scss';

.editorial-detail-view {
  position: relative;
  width: 100%;
  min-height: 100vh;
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
    rgba($gray-dark, 0.2) 0%,
    rgba($black, 0.9) 100%
  );
}

.detail-container {
  position: relative;
  z-index: 1;
}

.detail-header {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  max-height: 40vh;
  padding: $spacing-2xl $spacing-3xl;
  background: linear-gradient(
    to bottom,
    rgba($black, 0.98) 0%,
    rgba($black, 0.95) 40%,
    rgba($black, 0.85) 70%,
    rgba($black, 0.6) 100%
  );
  backdrop-filter: blur(20px);
  z-index: 100;
  display: flex;
  flex-direction: column;
  gap: $spacing-xl;
  pointer-events: none;
  overflow: hidden;

  > * {
    pointer-events: auto;
  }
}

.back-button {
  display: inline-flex;
  align-items: center;
  gap: $spacing-sm;
  padding: $spacing-sm $spacing-lg;
  background: rgba($off-white, 0.05);
  border: 1px solid rgba($off-white, 0.1);
  color: $off-white;
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  cursor: pointer;
  transition: all 0.3s ease;
  align-self: flex-start;
  backdrop-filter: blur(10px);

  &:hover {
    background: rgba($off-white, 0.1);
    border-color: $red-bright;
    color: $red-bright;

    .v-icon {
      transform: translateX(-3px);
    }
  }

  .v-icon {
    transition: transform 0.3s ease;
  }
}

.header-content {
  text-align: center;
}

.project-number {
  font-family: $font-display;
  font-size: 5rem;
  font-weight: 300;
  color: rgba($off-white, 0.1);
  line-height: 1;
  margin-bottom: $spacing-md;
}

.project-title {
  font-family: $font-display;
  font-size: clamp(2.5rem, 6vw, 5rem);
  font-weight: 300;
  color: $off-white;
  line-height: 1.1;
  margin-bottom: $spacing-md;
  text-transform: uppercase;
  letter-spacing: 0.02em;
  word-wrap: break-word;
  overflow-wrap: break-word;
  word-break: break-word;
  hyphens: auto;
}

.project-date {
  font-size: 0.9rem;
  color: $red-bright;
  text-transform: uppercase;
  letter-spacing: 0.2em;
}

.gallery-container {
  padding-top: 400px;
  padding-bottom: $spacing-4xl;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: $spacing-xl;
  width: 100%;
  max-width: 1600px;
  margin: 0 auto;
}

.gallery-item {
  position: relative;
  width: 100%;
  aspect-ratio: 3/4;
  cursor: pointer;
  opacity: 0; // Initial state for animation
  overflow: hidden;
  break-inside: avoid;

  &:hover {
    .gallery-image {
      transform: scale(1.05);
      filter: brightness(1);
    }

    .image-overlay {
      opacity: 1;
    }

    .image-number {
      opacity: 0;
    }
  }
}

.gallery-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
  display: block;
  filter: brightness(0.85);
  will-change: transform;
  transition: all 0.4s ease;
}

.image-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba($black, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
  color: $off-white;
  z-index: 1;
}

.image-number {
  position: absolute;
  bottom: $spacing-lg;
  right: $spacing-lg;
  font-family: $font-display;
  font-size: 2.5rem;
  font-weight: 300;
  color: rgba($off-white, 0.3);
  line-height: 1;
  transition: opacity 0.3s ease;
  z-index: 2;
}

/* Lightbox Styles */
.lightbox {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba($black, 0.95);
  backdrop-filter: blur(10px);
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
}

.lightbox-content {
  position: relative;
  max-width: 90vw;
  max-height: 90vh;
  display: flex;
  align-items: center;
  justify-content: center;

  img {
    max-width: 100%;
    max-height: 85vh;
    object-fit: contain;
    display: block;
  }
}

.lightbox-close {
  position: absolute;
  top: $spacing-xl;
  right: $spacing-xl;
  background: rgba($off-white, 0.1);
  border: 1px solid rgba($off-white, 0.2);
  color: $off-white;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  z-index: 10;

  &:hover {
    background: rgba($off-white, 0.2);
    border-color: $red-bright;
  }
}

.lightbox-nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba($off-white, 0.1);
  border: 1px solid rgba($off-white, 0.2);
  color: $off-white;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  z-index: 10;

  &:hover {
    background: rgba($off-white, 0.2);
    border-color: $red-bright;
  }

  &.lightbox-prev {
    left: $spacing-xl;
  }

  &.lightbox-next {
    right: $spacing-xl;
  }
}

.lightbox-counter {
  position: absolute;
  bottom: -40px;
  left: 50%;
  transform: translateX(-50%);
  font-family: $font-display;
  font-size: 1.2rem;
  color: rgba($off-white, 0.6);
  letter-spacing: 0.2em;
}

/* Lightbox transition */
.lightbox-enter-active,
.lightbox-leave-active {
  transition: opacity 0.3s ease;
}

.lightbox-enter-from,
.lightbox-leave-to {
  opacity: 0;
}

.lightbox-enter-active .lightbox-content,
.lightbox-leave-active .lightbox-content {
  transition: transform 0.3s ease;
}

.lightbox-enter-from .lightbox-content,
.lightbox-leave-to .lightbox-content {
  transform: scale(0.95);
}

.loading-state {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: $black;
  z-index: 10;
}

.loading-text {
  font-family: $font-display;
  font-size: 1.5rem;
  color: $off-white;
  animation: pulse 1.5s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% {
    opacity: 0.5;
  }
  50% {
    opacity: 1;
  }
}

/* Responsive Design */
@media (max-width: $breakpoint-lg) {
  .gallery-container {
    grid-template-columns: repeat(2, 1fr);
    gap: $spacing-lg;
  }
}

@media (max-width: $breakpoint-md) {
  .detail-header {
    padding: $spacing-xl $spacing-lg;
    max-height: 35vh;
  }

  .gallery-container {
    padding-top: 350px;
    grid-template-columns: repeat(2, 1fr);
    gap: $spacing-md;
  }

  .gallery-item {
    aspect-ratio: 3/4;
  }

  .project-number {
    font-size: 3rem;
  }

  .project-title {
    font-size: clamp(2rem, 8vw, 3rem);
    word-wrap: break-word;
    overflow-wrap: break-word;
  }

  .image-number {
    font-size: 1.8rem;
    bottom: $spacing-md;
    right: $spacing-md;
  }

  .lightbox-close {
    width: 40px;
    height: 40px;
    top: $spacing-lg;
    right: $spacing-lg;
  }

  .lightbox-nav {
    width: 50px;
    height: 50px;

    &.lightbox-prev {
      left: $spacing-lg;
    }

    &.lightbox-next {
      right: $spacing-lg;
    }
  }
}

@media (max-width: $breakpoint-sm) {
  .detail-header {
    padding: $spacing-lg $spacing-md;
    max-height: 30vh;
  }

  .gallery-container {
    padding-top: 280px;
    grid-template-columns: 1fr;
    gap: $spacing-md;
  }

  .gallery-item {
    aspect-ratio: 4/5;
  }

  .project-number {
    font-size: 2.5rem;
  }

  .project-title {
    font-size: clamp(1.5rem, 10vw, 2.5rem);
    line-height: 1.2;
    word-wrap: break-word;
    overflow-wrap: break-word;
  }

  .back-button {
    font-size: 0.75rem;
    padding: $spacing-xs $spacing-md;
  }

  .lightbox-content {
    img {
      max-height: 75vh;
    }
  }

  .lightbox-counter {
    font-size: 1rem;
  }
}
</style>
