<template>
  <footer class="app-footer">
    <div class="footer-container">
      <!-- Instagram Link -->
      <a
        href="http://instagram.com/ncolettte/"
        target="_blank"
        rel="noopener noreferrer"
        class="instagram-link interactive"
        aria-label="Instagram"
      >
        <v-icon icon="mdi-instagram" size="32" />
      </a>
    </div>
  </footer>
</template>

<script setup lang="ts">
// No data needed anymore - just Instagram icon
</script>

<style scoped lang="scss">
@import '@/assets/styles/variables.scss';

.app-footer {
  background-color: $black;
  border-top: 1px solid rgba($off-white, 0.1);
  padding: $spacing-3xl $spacing-xl;
  margin-top: $spacing-4xl;
}

.footer-container {
  max-width: 1600px;
  margin: 0 auto;
  display: flex;
  justify-content: center;
  align-items: center;
}

.instagram-link {
  color: $off-white;
  transition: all $transition-fast;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    color: $red-bright;
    transform: translateY(-2px);
  }
}

@media (max-width: $breakpoint-sm) {
  .app-footer {
    padding: $spacing-2xl $spacing-lg;
  }
}
</style>
