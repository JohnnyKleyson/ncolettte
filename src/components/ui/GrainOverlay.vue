<template>
  <div class="grain-overlay">
    <img src="/texture.png" alt="" class="texture-image" />
  </div>
</template>

<script setup lang="ts">
// Grain texture overlay using texture.png
</script>

<style scoped lang="scss">
@import '@/assets/styles/variables.scss';

.grain-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: $z-overlay;
  opacity: 0.06;
  overflow: hidden;
}

.texture-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  opacity: 1;
  mix-blend-mode: overlay;
}
</style>
