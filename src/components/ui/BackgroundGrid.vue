<template>
  <div class="background-grid">
    <div class="grid-lines">
      <div v-for="i in 12" :key="`vertical-${i}`" class="vertical-line"></div>
      <div v-for="i in 8" :key="`horizontal-${i}`" class="horizontal-line"></div>
    </div>
    <div class="accent-lines">
      <div class="accent-line-top"></div>
      <div class="accent-line-bottom"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Background grid with decorative accent lines
</script>

<style scoped lang="scss">
@import '@/assets/styles/variables.scss';

.background-grid {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: $z-background;
}

.grid-lines {
  position: relative;
  width: 100%;
  height: 100%;
}

.vertical-line {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 1px;
  background: linear-gradient(
    to bottom,
    transparent 0%,
    rgba($off-white, 0.03) 10%,
    rgba($off-white, 0.03) 90%,
    transparent 100%
  );

  @for $i from 1 through 12 {
    &:nth-child(#{$i}) {
      left: percentage($i / 13);
    }
  }
}

.horizontal-line {
  position: absolute;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(
    to right,
    transparent 0%,
    rgba($off-white, 0.03) 10%,
    rgba($off-white, 0.03) 90%,
    transparent 100%
  );

  @for $i from 1 through 8 {
    &:nth-child(#{$i + 12}) {
      top: percentage($i / 9);
    }
  }
}

.accent-lines {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.accent-line-top,
.accent-line-bottom {
  position: absolute;
  left: 0;
  width: 100%;
  height: 2px;
  background: linear-gradient(
    90deg,
    transparent 0%,
    $red 10%,
    $red-bright 50%,
    $red 90%,
    transparent 100%
  );
  opacity: 0.8;
}

.accent-line-top {
  top: 100px;
}

.accent-line-bottom {
  bottom: 100px;
}

@media (max-width: $breakpoint-sm) {
  .vertical-line {
    &:nth-child(n+7) {
      display: none;
    }
  }

  .horizontal-line {
    &:nth-child(n+5) {
      display: none;
    }
  }

  .accent-line-top {
    top: 60px;
  }

  .accent-line-bottom {
    bottom: 60px;
  }
}
</style>
