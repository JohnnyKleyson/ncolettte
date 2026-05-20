<template>
  <div class="sobre-view">
    <section class="sobre-section" ref="sectionRef">
      <div class="container">
        <!-- Header -->
        <header class="page-header" ref="headerRef">
          <h1 class="page-title">Sobre Mim</h1>
          <div class="page-subtitle">About Me</div>
        </header>

        <!-- Content Grid -->
        <div class="sobre-grid">
          <!-- Profile Image -->
          <div class="profile-section" ref="profileRef">
            <div class="profile-image-wrapper">
              <img
                :src="portfolioOwner.profileImage?.url"
                :alt="portfolioOwner.profileImage?.alt"
                class="profile-image"
              />
              <div class="image-frame"></div>
            </div>
          </div>

          <!-- Bio & Info -->
          <div class="info-section" ref="infoRef">
            <div class="role-badge">
              {{ portfolioOwner.role }}
            </div>

            <div class="bio-text">
              <p
                v-for="(paragraph, index) in portfolioOwner.bio"
                :key="index"
                class="bio-paragraph"
              >
                {{ paragraph }}
              </p>
            </div>

            <!-- Location -->
            <div class="location-info">
              <v-icon icon="mdi-map-marker" size="20" />
              <span>{{ portfolioOwner.location }}</span>
            </div>

            <!-- Contact -->
            <div class="contact-section">
              <a
                :href="`mailto:${portfolioOwner.email}`"
                class="contact-link interactive"
              >
                <v-icon icon="mdi-email" size="24" />
                <span>{{ portfolioOwner.email }}</span>
              </a>
            </div>
          </div>
        </div>

        <!-- Skills Section -->
        <div class="skills-section" ref="skillsRef">
          <h2 class="section-title">Especialidades</h2>
          <div class="skills-grid">
            <div
              v-for="skill in portfolioOwner.skills"
              :key="skill.id"
              class="skill-tag"
            >
              <span class="skill-name">{{ skill.name }}</span>
              <span class="skill-category">{{ skill.category }}</span>
            </div>
          </div>
        </div>

        <!-- Social Links -->
        <div class="social-section" ref="socialRef">
          <a
            v-for="social in portfolioOwner.social"
            :key="social.platform"
            :href="social.url"
            target="_blank"
            rel="noopener noreferrer"
            class="social-link interactive"
          >
            <v-icon :icon="social.icon" size="28" />
            <span class="social-platform">{{ social.platform }}</span>
          </a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useGsapAnimation } from '@/composables/useGsapAnimation'
import { portfolioOwner } from '@/data/portfolio'

const { fadeInUp, fadeIn } = useGsapAnimation()

const sectionRef = ref<HTMLElement>()
const headerRef = ref<HTMLElement>()
const profileRef = ref<HTMLElement>()
const infoRef = ref<HTMLElement>()
const skillsRef = ref<HTMLElement>()
const socialRef = ref<HTMLElement>()

onMounted(() => {
  const elements = [
    { ref: headerRef, delay: 0.2 },
    { ref: profileRef, delay: 0.4 },
    { ref: infoRef, delay: 0.6 },
    { ref: skillsRef, delay: 0.8 },
    { ref: socialRef, delay: 1.0 }
  ]

  elements.forEach(({ ref, delay }) => {
    if (ref.value) {
      fadeInUp(ref, { delay })
    }
  })
})
</script>

<style scoped lang="scss">
@import '@/assets/styles/variables.scss';

.sobre-view {
  min-height: 100vh;
  padding: $spacing-4xl $spacing-xl;
}

.sobre-section {
  max-width: 1400px;
  margin: 0 auto;
}

.container {
  width: 100%;
}

.page-header {
  text-align: center;
  margin-bottom: $spacing-4xl;
}

.page-title {
  font-family: $font-display;
  font-size: clamp(3rem, 8vw, 6rem);
  font-weight: 300;
  color: $off-white;
  margin-bottom: $spacing-md;
}

.page-subtitle {
  font-size: 1rem;
  color: $gray-light;
  text-transform: uppercase;
  letter-spacing: 0.2em;
}

.sobre-grid {
  display: grid;
  grid-template-columns: 1fr 1.5fr;
  gap: $spacing-4xl;
  margin-bottom: $spacing-4xl;
}

.profile-section {
  display: flex;
  justify-content: center;
  align-items: flex-start;
}

.profile-image-wrapper {
  position: relative;
  width: 100%;
  max-width: 400px;
  aspect-ratio: 3/4;
}

.profile-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(100%);
  transition: filter 0.5s ease;

  &:hover {
    filter: grayscale(0%);
  }
}

.image-frame {
  position: absolute;
  top: -10px;
  left: -10px;
  right: -10px;
  bottom: -10px;
  border: 1px solid $red-bright;
  z-index: -1;
}

.info-section {
  display: flex;
  flex-direction: column;
  gap: $spacing-2xl;
}

.role-badge {
  display: inline-block;
  padding: $spacing-sm $spacing-lg;
  background-color: rgba($red-bright, 0.1);
  border: 1px solid $red-bright;
  color: $red-bright;
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  align-self: flex-start;
}

.bio-text {
  display: flex;
  flex-direction: column;
  gap: $spacing-lg;
}

.bio-paragraph {
  font-size: 1.1rem;
  line-height: 2;
  color: $gray-light;
  margin: 0;
}

.location-info {
  display: flex;
  align-items: center;
  gap: $spacing-sm;
  color: $gray-medium;
  font-size: 0.95rem;

  .v-icon {
    color: $red-bright;
  }
}

.contact-section {
  padding-top: $spacing-xl;
  border-top: 1px solid rgba($off-white, 0.1);
}

.contact-link {
  display: inline-flex;
  align-items: center;
  gap: $spacing-sm;
  color: $off-white;
  font-size: 1.1rem;
  transition: color 0.3s ease;

  &:hover {
    color: $red-bright;
  }
}

.skills-section {
  margin-bottom: $spacing-4xl;
  padding: $spacing-3xl 0;
  border-top: 1px solid rgba($off-white, 0.1);
  border-bottom: 1px solid rgba($off-white, 0.1);
}

.section-title {
  font-family: $font-display;
  font-size: clamp(2rem, 5vw, 3rem);
  font-weight: 300;
  color: $off-white;
  margin-bottom: $spacing-2xl;
  text-align: center;
}

.skills-grid {
  display: flex;
  flex-wrap: wrap;
  gap: $spacing-md;
  justify-content: center;
}

.skill-tag {
  display: flex;
  flex-direction: column;
  padding: $spacing-md $spacing-xl;
  background-color: rgba($off-white, 0.03);
  border: 1px solid rgba($off-white, 0.1);
  transition: all 0.3s ease;

  &:hover {
    background-color: rgba($red-bright, 0.1);
    border-color: $red-bright;
    transform: translateY(-2px);
  }
}

.skill-name {
  font-size: 1rem;
  color: $off-white;
  margin-bottom: $spacing-xs;
}

.skill-category {
  font-size: 0.75rem;
  color: $gray-medium;
  text-transform: uppercase;
  letter-spacing: 0.1em;
}

.social-section {
  display: flex;
  flex-wrap: wrap;
  gap: $spacing-lg;
  justify-content: center;
}

.social-link {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: $spacing-sm;
  padding: $spacing-lg;
  color: $off-white;
  transition: all 0.3s ease;

  &:hover {
    color: $red-bright;
    transform: translateY(-5px);

    .social-platform {
      color: $red-bright;
    }
  }
}

.social-platform {
  font-size: 0.8rem;
  color: $gray-medium;
  text-transform: uppercase;
  letter-spacing: 0.1em;
}

@media (max-width: $breakpoint-md) {
  .sobre-view {
    padding: $spacing-2xl $spacing-lg;
  }

  .sobre-grid {
    grid-template-columns: 1fr;
    gap: $spacing-2xl;
  }

  .profile-image-wrapper {
    max-width: 300px;
    margin: 0 auto;
  }
}
</style>
