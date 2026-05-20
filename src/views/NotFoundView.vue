<template>
  <div class="not-found-view">
    <section class="error-section">
      <div class="error-content">
        <h1 class="error-code">404</h1>
        <h2 class="error-title">Page Not Found</h2>
        <p class="error-message">
          Sorry, the page you are looking for doesn't exist.
        </p>
        <router-link to="/" class="home-link interactive">
          <v-icon icon="mdi-home" size="20" />
          <span>Voltar</span>
        </router-link>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
// 404 Not Found page
</script>

<style scoped lang="scss">
@import '@/assets/styles/variables.scss';

.not-found-view {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: $spacing-xl;
}

.error-section {
  max-width: 600px;
  text-align: center;
}

.error-code {
  font-family: $font-display;
  font-size: clamp(6rem, 20vw, 12rem);
  font-weight: 300;
  color: $red-bright;
  line-height: 1;
  margin-bottom: $spacing-xl;
}

.error-title {
  font-family: $font-display;
  font-size: clamp(2rem, 5vw, 3rem);
  font-weight: 300;
  color: $off-white;
  margin-bottom: $spacing-md;
}

.error-message {
  font-size: 1.1rem;
  color: $gray-light;
  margin-bottom: $spacing-2xl;
}

.home-link {
  display: inline-flex;
  align-items: center;
  gap: $spacing-sm;
  padding: $spacing-md $spacing-xl;
  border: 1px solid $off-white;
  color: $off-white;
  text-decoration: none;
  transition: all 0.3s ease;

  &:hover {
    background-color: $off-white;
    color: $black;
  }
}
</style>
