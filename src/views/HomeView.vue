<template>
  <div class="home-view">
    <!-- Hero Section -->
    <section class="hero-section" ref="heroSection">
      <!-- Background Image -->
      <div class="hero-background">
        <img src="/hero.jpg" alt="Hero" class="hero-image" />
        <div class="hero-overlay"></div>
      </div>

      <!-- Animated Logo -->
      <div class="hero-logo-container" ref="logoContainer">
        <img
          src="/ncolette_logo.png"
          alt="NCOLETTTE"
          class="hero-logo"
        />
      </div>

      <!-- Scroll Indicator -->
      
    </section>

    <!-- Editorial Sections -->
    <section class="editorial-sections">
      <!-- Editoriais -->
      <div
        class="editorial-block editoriais-block"
        ref="editoriaisBlock"
        @click="navigateTo('/editoriais')"
      >
        <div class="block-background">
          <img src="/editorial.jpg" alt="Editoriais" class="block-image" />
          <div class="gradient-overlay"></div>
        </div>
        <div class="block-content">
          <h2 class="block-title">Editoriais</h2>
          <div class="block-meta">
            <span>Fashion Photography</span>
            <span>—</span>
            <span>Est. 2018</span>
          </div>
         
        </div>
      </div>

      <!-- Creative -->
      <div
        class="editorial-block creative-block"
        ref="creativeBlock"
        @click="navigateTo('/criativos')"
      >
        <div class="block-background">
          <img src="/creative.png" alt="Creative" class="block-image" />
          <div class="gradient-overlay"></div>
        </div>
        <div class="block-content">
          <h2 class="block-title">Creative Direction</h2>
          <div class="block-meta">
            <span>Art Direction</span>
            <span>—</span>
            <span>Visual Identity</span>
          </div>
         
        </div>
      </div>

      <!-- Branding -->
      <div
        class="editorial-block branding-block"
        ref="brandingBlock"
        @click="navigateTo('/branding')"
      >
        <div class="block-background">
          <img src="/branding.jpeg" alt="Branding" class="block-image" />
          <div class="gradient-overlay"></div>
        </div>
        <div class="block-content">
          <h2 class="block-title">Branding</h2>
          <div class="block-meta">
            <span>Visual Identity</span>
            <span>—</span>
            <span>Brand Strategy</span>
          </div>
          
        </div>
      </div>

      <!-- Sobre Mim -->
      <div
        class="editorial-block sobre-block"
        ref="sobreBlock"
        @click="navigateTo('/sobre')"
      >
        <div class="block-background">
          <div class="gradient-overlay"></div>
        </div>
        <div class="block-content">
          <div class="block-label">About</div>
          <h2 class="block-title">Sobre Mim</h2>
          <p class="block-text">
            Baseada em Natal - Rio Grande do Norte (Brasil). Sou fotógrafa, diretora criativa e estudante de comunicação social audiovisual. Meu universo visual é influenciado pelo mundo fashion, sombras, texturas cruas e contrastes marcantes, variando do frio intenso a cores vibrantes.
          </p>
          
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const router = useRouter()

const heroSection = ref<HTMLElement>()
const logoContainer = ref<HTMLElement>()
const logoGif = ref<HTMLImageElement>()
const scrollIndicator = ref<HTMLElement>()
const sobreBlock = ref<HTMLElement>()
const editoriaisBlock = ref<HTMLElement>()
const creativeBlock = ref<HTMLElement>()
const brandingBlock = ref<HTMLElement>()

const navigateTo = (path: string) => {
  router.push(path)
}

onMounted(() => {
  // Continuous rotation animation - single axis, slow and hypnotic
  if (logoGif.value) {
    gsap.to(logoGif.value, {
      rotation: 360,
      duration: 60, // Slow rotation (60 seconds for full circle)
      repeat: -1,
      ease: 'none',
      transformOrigin: 'center center'
    })
  }

  // Hero section parallax
  if (heroSection.value) {
    const heroBg = heroSection.value.querySelector('.hero-image')

    gsap.to(heroBg, {
      yPercent: 20,
      ease: 'none',
      scrollTrigger: {
        trigger: heroSection.value,
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    })
  }

  // Animate editorial blocks on scroll
  const blocks = [sobreBlock, editoriaisBlock, creativeBlock, brandingBlock]

  blocks.forEach((block, index) => {
    if (!block.value) return

    const content = block.value.querySelector('.block-content')
    const background = block.value.querySelector('.block-image')
    const label = block.value.querySelector('.block-label')

    // Reveal animation
    gsap.fromTo(content,
      {
        y: 100,
        opacity: 0
      },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: block.value,
          start: 'top 80%',
          end: 'top 20%',
          scrub: 1
        }
      }
    )

    // Parallax effect for background images
    if (background) {
      gsap.fromTo(background,
        {
          yPercent: -10
        },
        {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: block.value,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
          }
        }
      )
    }

    // Label slide-in
    if (label) {
      gsap.fromTo(label,
        {
          x: -50,
          opacity: 0
        },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          delay: index * 0.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: block.value,
            start: 'top 70%'
          }
        }
      )
    }
  })

  // Smooth scroll trigger refresh
  ScrollTrigger.addEventListener('refresh', () => {
    window.scrollTo(0, 0)
  })
})
</script>

<style scoped lang="scss">
@import '@/assets/styles/variables.scss';

.home-view {
  width: 100%;
  overflow: hidden;
}

/* Hero Section */
.hero-section {
  position: relative;
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  overflow: hidden;
}

.hero-background {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
}

.hero-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  filter: brightness(0.7);
}

.hero-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    to bottom,
    rgba($black, 0.3) 0%,
    rgba($black, 0.5) 50%,
    rgba($black, 0.8) 100%
  );
}

.hero-logo-container {
  position: relative;
  z-index: 10;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  max-width: 600px;
  padding: $spacing-xl;
}

.hero-logo {
  width: 100%;
  max-width: 400px;
  height: auto;
  object-fit: contain;
  filter: drop-shadow(0 0 20px rgba($red-bright, 0.2));
  will-change: transform, filter;
}

.scroll-indicator {
  position: absolute;
  bottom: $spacing-3xl;
  left: 50%;
  transform: translateX(-50%);
  z-index: 10;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: $spacing-md;
  cursor: pointer;
}

.scroll-line {
  width: 1px;
  height: 60px;
  background: linear-gradient(to bottom, $off-white, transparent);
}

.scroll-text {
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.3em;
  color: $off-white;
}

/* Editorial Sections */
.editorial-sections {
  width: 100%;
  position: relative;
}

.editorial-block {
  position: relative;
  width: 100%;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  overflow: hidden;
  margin-bottom: 0;

  &:hover {
    .block-image {
      transform: scale(1.05);
      filter: grayscale(0%);
    }

    .gradient-overlay {
      background: linear-gradient(
        to bottom,
        rgba($black, 0.5) 0%,
        rgba($black, 0.7) 100%
      );
    }

    .block-cta {
      opacity: 1;
      transform: translateY(0);

      .v-icon {
        transform: translateX(10px);
      }
    }
  }
}

.block-background {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
}

.block-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  filter: grayscale(100%) brightness(0.6);
  transition: all 1s ease;
  will-change: transform;
}

.gradient-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    to bottom,
    rgba($black, 0.4) 0%,
    rgba($black, 0.7) 100%
  );
  transition: background 0.5s ease;
}

.block-content {
  position: relative;
  z-index: 10;
  max-width: 900px;
  padding: $spacing-4xl;
  text-align: left;
}

.block-label {
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.3em;
  color: $red-bright;
  margin-bottom: $spacing-lg;
  opacity: 0.9;
}

.block-title {
  font-family: $font-display;
  font-size: clamp(3rem, 10vw, 8rem);
  font-weight: 300;
  line-height: 0.9;
  color: $off-white;
  margin-bottom: $spacing-2xl;
  text-transform: uppercase;
  letter-spacing: -0.02em;
}

.block-text {
  font-size: clamp(1rem, 2vw, 1.3rem);
  line-height: 2;
  color: $gray-light;
  max-width: 700px;
  margin-bottom: $spacing-2xl;
  text-align: center;
}

.block-meta {
  display: flex;
  align-items: center;
  gap: $spacing-md;
  font-size: 0.9rem;
  color: $gray-light;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  margin-bottom: $spacing-xl;
}

.block-cta {
  display: inline-flex;
  align-items: center;
  gap: $spacing-md;
  padding: $spacing-md $spacing-2xl;
  border: 1px solid rgba($off-white, 0.3);
  color: $off-white;
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 0.2em;
  opacity: 0.7;
  transform: translateY(10px);
  transition: all 0.4s ease;

  .v-icon {
    transition: transform 0.4s ease;
  }
}

/* Special styling for Sobre block (no image) */
.sobre-block {
  background: linear-gradient(
    135deg,
    $black 0%,
    $gray-dark 100%
  );

  .block-content {
    text-align: center;
  }

  .block-text {
    margin-left: auto;
    margin-right: auto;
  }
}

/* Responsive Design */
@media (max-width: $breakpoint-md) {
  .hero-logo {
    max-width: 300px;
  }

  .block-content {
    padding: $spacing-2xl;
  }

  .block-title {
    font-size: clamp(2rem, 12vw, 5rem);
  }

  .block-text {
    font-size: 1rem;
    text-align: left;
  }

  .sobre-block .block-text {
    text-align: left;
  }

  .scroll-indicator {
    bottom: $spacing-2xl;
  }
}

@media (max-width: $breakpoint-sm) {
  .hero-logo {
    max-width: 250px;
  }

  .editorial-block {
    min-height: 80vh;
  }

  .block-content {
    padding: $spacing-xl;
  }
}
</style>
