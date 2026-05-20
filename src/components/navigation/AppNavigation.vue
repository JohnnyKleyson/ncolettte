<template>
  <nav class="app-navigation" :class="{ 'scrolled': isScrolled }">
    <div class="nav-container">
      <!-- Logo -->
     

      <!-- Navigation Links -->
      <div class="nav-links">
        <router-link
          v-for="link in navigationLinks"
          :key="link.path"
          :to="link.path"
          class="nav-link interactive"
          :class="{ 'active': isActive(link.path) }"
        >
          <span class="link-text">{{ link.label }}</span>
          <span class="link-text-en">{{ link.labelEn }}</span>
        </router-link>
      </div>

      <!-- Mobile Menu Toggle -->
      <button
        class="mobile-menu-toggle interactive"
        @click="toggleMobileMenu"
        aria-label="Toggle menu"
      >
        <span></span>
        <span></span>
      </button>
    </div>

    <!-- Mobile Menu -->
    <transition name="mobile-menu">
      <div v-if="isMobileMenuOpen" class="mobile-menu">
        <router-link
          v-for="link in navigationLinks"
          :key="link.path"
          :to="link.path"
          class="mobile-menu-link"
          @click="closeMobileMenu"
        >
          {{ link.label }}
        </router-link>
      </div>
    </transition>
  </nav>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import AnimatedLogo from '@/components/ui/AnimatedLogo.vue'

const route = useRoute()

const navigationLinks = [
  { path: '/sobre', label: 'Sobre', labelEn: 'About' },
  { path: '/editoriais', label: 'Editoriais', labelEn: 'Editorials' },
  { path: '/criativos', label: 'Criativos', labelEn: 'Creative' },
  { path: '/branding', label: 'Branding', labelEn: 'Branding' }
]

const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)

const isActive = (path: string) => {
  return route.path === path
}

const handleScroll = () => {
  isScrolled.value = window.scrollY > 100
}

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
}

const handleLogoClick = () => {
  closeMobileMenu()
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

// Close mobile menu on route change
watch(() => route.path, () => {
  closeMobileMenu()
})

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped lang="scss">
@import '@/assets/styles/variables.scss';

.app-navigation {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: $z-navigation;
  padding: $spacing-lg $spacing-xl;
  transition: all $transition-normal;

  &.scrolled {
    background-color: rgba($black, 0.9);
    backdrop-filter: blur(10px);
    padding: $spacing-md $spacing-xl;
  }
}

.nav-container {
  max-width: 1600px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.nav-logo {
  position: relative;
  z-index: 2;
}

.nav-links {
  display: flex;
  gap: $spacing-2xl;
  align-items: center;
}

.nav-link {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: $font-display;
  font-size: 0.9rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: $off-white;
  transition: color $transition-fast;

  &.active,
  &:hover {
    color: $red-bright;

    .link-text-en {
      opacity: 1;
      transform: translateY(0);
    }
  }

  &.active::after {
    content: '';
    position: absolute;
    bottom: -8px;
    left: 50%;
    transform: translateX(-50%);
    width: 20px;
    height: 2px;
    background-color: $red-bright;
  }
}

.link-text-en {
  font-size: 0.65rem;
  opacity: 0;
  transform: translateY(-5px);
  transition: all $transition-fast;
  color: $gray-light;
  margin-top: 2px;
}

.mobile-menu-toggle {
  display: none;
  flex-direction: column;
  justify-content: center;
  gap: 6px;
  width: 30px;
  height: 30px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  position: relative;
  z-index: 1002;

  span {
    display: block;
    width: 100%;
    height: 2px;
    background-color: $off-white;
    transition: all $transition-fast;
    transform-origin: center;

    &:last-child {
      width: 70%;
      align-self: flex-end;
    }
  }

  &.active {
    span {
      &:first-child {
        transform: rotate(45deg) translate(6px, 6px);
      }

      &:last-child {
        width: 100%;
        transform: rotate(-45deg) translate(6px, -6px);
      }
    }
  }
}

.mobile-menu {
  position: fixed;
  top: 0;
  right: 0;
  width: 100%;
  height: 100vh;
  background-color: rgba($black, 0.98);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: $spacing-2xl;
  z-index: 1001;
}

.mobile-menu-link {
  font-family: $font-display;
  font-size: 2rem;
  color: $off-white;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  transition: color $transition-fast;

  &:hover,
  &.router-link-active {
    color: $red-bright;
  }
}

.mobile-menu-enter-active,
.mobile-menu-leave-active {
  transition: all $transition-normal;
}

.mobile-menu-enter-from,
.mobile-menu-leave-to {
  opacity: 0;
  transform: translateX(100%);
}

@media (max-width: $breakpoint-md) {
  .nav-links {
    display: none;
  }

  .mobile-menu-toggle {
    display: flex;
  }
}
</style>
