<template>
  <section class="hero" :class="{ 'is-revealed': isMounted }">
    <div class="hero-line">
      <h1>{{ t('hero.greeting') }}</h1>
    </div>
    <div class="hero-line">
      <h2 class="big-heading">{{ t('hero.name') }}</h2>
    </div>
    <div class="hero-line">
      <h3 class="big-heading">{{ t('hero.tagline') }}</h3>
    </div>
    <div class="hero-line">
      <p class="description">
        {{ t('hero.descriptionBefore') }}<span class="industry-style">{{ t('hero.employer') }}</span
        >{{ t('hero.descriptionAfter') }}
      </p>
    </div>
    <div class="hero-line">
      <a class="email-link" href="#projects">{{ t('hero.projectsCta') }}</a>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const isMounted = ref(false)

let revealTimer: number | undefined

function scheduleReveal(): void {
  if (isMounted.value || revealTimer !== undefined) return
  revealTimer = window.setTimeout(() => {
    isMounted.value = true
    revealTimer = undefined
  }, 150)
}

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    isMounted.value = true
    return
  }
  scheduleReveal()
})

onBeforeUnmount(() => {
  if (revealTimer !== undefined) {
    window.clearTimeout(revealTimer)
  }
})
</script>

<style scoped lang="scss">
@use '@/assets/styles/mixins.scss' as *;

.hero {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  min-height: 100vh;
  height: 100vh;
  padding: 0;

  @media (height <= 700px) and (width >= 700px), (width <= 360px) {
    height: auto;
    padding-top: var(--nav-height);
  }

  .industry-style {
    color: var(--green);
  }

  .description {
    font-size: var(--fz-md);
    line-height: 2rem;
  }

  h1 {
    margin: 0 0 1.875rem 0.25rem;
    color: var(--green);
    font-family: var(--font-mono);
    font-size: clamp(var(--fz-sm), 5vw, var(--fz-md));
    font-weight: 400;

    @media (width <= 480px) {
      margin: 0 0 1.25rem 0.125rem;
    }
  }

  h3 {
    margin-top: 0.3125rem;
    color: var(--slate);
    line-height: 0.9;
  }

  p {
    margin: 1.25rem 0 0;
    max-width: 33.75rem;
  }

  .email-link {
    @include big-button;

    margin-top: 3.125rem;
  }
}

.hero-line {
  transform: translateY(1.25rem);
  transition: transform 300ms var(--easing);

  &:nth-child(1) {
    transition-delay: 80ms;
  }

  &:nth-child(2) {
    transition-delay: 120ms;
  }

  &:nth-child(3) {
    transition-delay: 160ms;
  }

  &:nth-child(4) {
    transition-delay: 200ms;
  }

  &:nth-child(5) {
    transition-delay: 240ms;
  }
}

.hero.is-revealed .hero-line {
  transform: translateY(0);
}

@media (prefers-reduced-motion: reduce) {
  .hero-line {
    transform: none;
    transition: none;
  }
}
</style>
