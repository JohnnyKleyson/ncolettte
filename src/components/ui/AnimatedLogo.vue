<template>
  <div class="animated-logo" :style="{ width: `${size}px`, height: `${size}px` }">
    <svg
      :width="size"
      :height="size"
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      class="logo-svg"
    >
      <!-- N Letter -->
      <g class="logo-letter">
        <!-- Left vertical line -->
        <line x1="20" y1="20" x2="20" y2="80" :stroke="strokeColor" stroke-width="2" fill="none" />

        <!-- Diagonal line -->
        <line x1="20" y1="20" x2="80" y2="80" :stroke="strokeColor" stroke-width="2" fill="none" />

        <!-- Right vertical line -->
        <line x1="80" y1="20" x2="80" y2="80" :stroke="strokeColor" stroke-width="2" fill="none" />
      </g>

      <!-- Decorative elements -->
      <circle cx="10" cy="10" r="2" :fill="accentColor" class="logo-dot" />
      <circle cx="90" cy="90" r="2" :fill="accentColor" class="logo-dot" />

      <!-- Animated accent line -->
      <line
        x1="15"
        y1="85"
        x2="85"
        y2="85"
        :stroke="accentColor"
        stroke-width="1"
        class="logo-accent"
      />
    </svg>

    <!-- Glitch overlay -->
    <div class="glitch-overlay" ref="glitchOverlay"></div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

interface Props {
  size?: number
  strokeColor?: string
  accentColor?: string
}

const props = withDefaults(defineProps<Props>(), {
  size: 50,
  strokeColor: '#f0ede6',
  accentColor: '#c0392b'
})

const glitchOverlay = ref<HTMLDivElement>()

const triggerGlitch = () => {
  if (!glitchOverlay.value) return

  const glitches = ['glitch-1', 'glitch-2', 'glitch-3']
  const randomGlitch = glitches[Math.floor(Math.random() * glitches.length)]

  glitchOverlay.value.classList.add(randomGlitch)

  setTimeout(() => {
    glitchOverlay.value?.classList.remove(randomGlitch)
  }, 200)
}

// Expose method for parent components
defineExpose({
  triggerGlitch
})
</script>

<style scoped lang="scss">
@import '@/assets/styles/variables.scss';

.animated-logo {
  position: relative;
  display: inline-block;
}

.logo-svg {
  width: 100%;
  height: 100%;
  overflow: visible;
}

.logo-letter {
  opacity: 0;
  animation: fadeIn 1s ease forwards;
}

.logo-dot {
  opacity: 0;
  animation: dotFadeIn 0.5s ease forwards 0.5s;
}

.logo-accent {
  stroke-dasharray: 70;
  stroke-dashoffset: 70;
  animation: drawLine 0.8s ease forwards 0.8s;
}

@keyframes fadeIn {
  to {
    opacity: 1;
  }
}

@keyframes dotFadeIn {
  to {
    opacity: 1;
  }
}

@keyframes drawLine {
  to {
    stroke-dashoffset: 0;
  }
}

// Glitch effects
.glitch-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  opacity: 0;

  &::before,
  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: repeating-linear-gradient(
      0deg,
      transparent,
      transparent 2px,
      rgba($red-bright, 0.1) 2px,
      rgba($red-bright, 0.1) 4px
    );
  }
}

.glitch-1 {
  animation: glitch-anim-1 0.2s infinite linear alternate-reverse;
}

.glitch-2 {
  animation: glitch-anim-2 0.3s infinite linear alternate-reverse;
}

.glitch-3 {
  animation: glitch-anim-3 0.25s infinite linear alternate-reverse;
}

@keyframes glitch-anim-1 {
  0% {
    clip-path: inset(20% 0 80% 0);
    transform: translate(-2px, 0);
    opacity: 0.8;
  }
  20% {
    clip-path: inset(60% 0 10% 0);
    transform: translate(2px, 0);
  }
  40% {
    clip-path: inset(40% 0 50% 0);
    transform: translate(-2px, 0);
  }
  60% {
    clip-path: inset(80% 0 5% 0);
    transform: translate(2px, 0);
  }
  80% {
    clip-path: inset(10% 0 70% 0);
    transform: translate(-2px, 0);
  }
  100% {
    clip-path: inset(30% 0 50% 0);
    transform: translate(2px, 0);
    opacity: 0;
  }
}

@keyframes glitch-anim-2 {
  0% {
    clip-path: inset(10% 0 60% 0);
    transform: translate(2px, 0);
    opacity: 0.8;
  }
  20% {
    clip-path: inset(80% 0 5% 0);
    transform: translate(-2px, 0);
  }
  40% {
    clip-path: inset(30% 0 20% 0);
    transform: translate(2px, 0);
  }
  60% {
    clip-path: inset(10% 0 80% 0);
    transform: translate(-2px, 0);
  }
  80% {
    clip-path: inset(50% 0 30% 0);
    transform: translate(2px, 0);
  }
  100% {
    clip-path: inset(70% 0 10% 0);
    transform: translate(-2px, 0);
    opacity: 0;
  }
}

@keyframes glitch-anim-3 {
  0% {
    clip-path: inset(50% 0 30% 0);
    transform: translate(0, 2px);
    opacity: 0.8;
  }
  20% {
    clip-path: inset(20% 0 60% 0);
    transform: translate(0, -2px);
  }
  40% {
    clip-path: inset(70% 0 20% 0);
    transform: translate(0, 2px);
  }
  60% {
    clip-path: inset(10% 0 40% 0);
    transform: translate(0, -2px);
  }
  80% {
    clip-path: inset(60% 0 10% 0);
    transform: translate(0, 2px);
  }
  100% {
    clip-path: inset(40% 0 50% 0);
    transform: translate(0, -2px);
    opacity: 0;
  }
}

// Hover effect
.animated-logo:hover .logo-accent {
  animation: drawLine-pulse 1s ease infinite;
}

@keyframes drawLine-pulse {
  0%, 100% {
    stroke-width: 1;
  }
  50% {
    stroke-width: 2;
  }
}
</style>
