<template>
  <div class="custom-cursor">
    <div ref="cursorDot" class="cursor-dot"></div>
    <div ref="cursorRing" class="cursor-ring"></div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const cursorDot = ref<HTMLDivElement>()
const cursorRing = ref<HTMLDivElement>()

let mouseX = 0
let mouseY = 0
let ringX = 0
let ringY = 0
let animationFrameId: number

const updateCursorPosition = (e: MouseEvent) => {
  mouseX = e.clientX
  mouseY = e.clientY

  if (cursorDot.value) {
    cursorDot.value.style.transform = `translate(${mouseX}px, ${mouseY}px)`
  }
}

const animateRing = () => {
  // Smooth interpolation for the ring
  ringX += (mouseX - ringX) * 0.15
  ringY += (mouseY - ringY) * 0.15

  if (cursorRing.value) {
    cursorRing.value.style.transform = `translate(${ringX}px, ${ringY}px)`
  }

  animationFrameId = requestAnimationFrame(animateRing)
}

const handleMouseOver = (e: MouseEvent) => {
  const target = e.target as HTMLElement
  if (target.matches('a, button, .interactive, [data-hover]')) {
    cursorRing.value?.classList.add('hover')
  }
}

const handleMouseOut = () => {
  cursorRing.value?.classList.remove('hover')
}

onMounted(() => {
  document.addEventListener('mousemove', updateCursorPosition)
  document.addEventListener('mouseover', handleMouseOver)
  document.addEventListener('mouseout', handleMouseOut)

  // Start ring animation loop
  animateRing()
})

onUnmounted(() => {
  document.removeEventListener('mousemove', updateCursorPosition)
  document.removeEventListener('mouseover', handleMouseOver)
  document.removeEventListener('mouseout', handleMouseOut)

  if (animationFrameId) {
    cancelAnimationFrame(animationFrameId)
  }
})
</script>

<style scoped lang="scss">
@import '@/assets/styles/variables.scss';

.custom-cursor {
  pointer-events: none;
  position: fixed;
  top: 0;
  left: 0;
  z-index: $z-cursor;
  mix-blend-mode: difference;
}

.cursor-dot {
  position: fixed;
  top: 0;
  left: 0;
  width: 8px;
  height: 8px;
  background-color: $off-white;
  border-radius: 50%;
  transform: translate(-50%, -50%);
  will-change: transform;
}

.cursor-ring {
  position: fixed;
  top: 0;
  left: 0;
  width: 40px;
  height: 40px;
  border: 1px solid $off-white;
  border-radius: 50%;
  transform: translate(-50%, -50%);
  transition: width 0.3s ease, height 0.3s ease, background-color 0.3s ease;
  will-change: transform;

  &.hover {
    width: 60px;
    height: 60px;
    background-color: rgba($off-white, 0.1);
    border-color: $red-bright;
  }
}

// Hide on touch devices
@media (hover: none) {
  .custom-cursor {
    display: none;
  }
}
</style>
