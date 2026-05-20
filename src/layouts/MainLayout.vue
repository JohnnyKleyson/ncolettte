<template>
  <v-app>
    <!-- Background Grid Lines -->
    <BackgroundGrid />

    <!-- Navigation -->
    <!--<AppNavigation /> -->

    <!-- Main Content -->
    <v-main>
      <router-view v-slot="{ Component }">
        <transition name="page" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </v-main>

    <!-- Footer -->
    <AppFooter />
  </v-app>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import BackgroundGrid from '@/components/ui/BackgroundGrid.vue'
import AppNavigation from '@/components/navigation/AppNavigation.vue'
import AppFooter from '@/components/navigation/AppFooter.vue'

const handleScroll = () => {
  const scrollY = window.scrollY
  document.documentElement.style.setProperty('--scroll-y', `${scrollY}px`)
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
.page-enter-active,
.page-leave-active {
  transition: opacity 0.6s ease, transform 0.6s ease;
}

.page-enter-from {
  opacity: 0;
  transform: translateY(20px);
}

.page-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}
</style>
