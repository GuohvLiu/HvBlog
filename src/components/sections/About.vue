<template>
  <section id="about" ref="revealTarget" class="about reveal">
    <h2 class="numbered-heading">{{ t('about.heading') }}</h2>
    <div class="inner">
      <div class="text">
        <p>{{ t('about.p1') }}</p>
        <i18n-t keypath="about.p2" tag="p" scope="global">
          <template #SIFO>
            <a href="https://www.sifo-ltd.com/" target="_blank" rel="noopener noreferrer"
              >世纪福装备</a
            >
          </template>
          <template #CYG>
            <a href="https://www.cyg.com/" target="_blank" rel="noopener noreferrer">长园集团</a>
          </template>
        </i18n-t>
        <i18n-t keypath="about.p3" tag="p" scope="global">
          <template #LONGi>
            <a href="https://www.longi.com/cn/" target="_blank" rel="noopener noreferrer"
              >隆基绿能</a
            >
          </template>
        </i18n-t>
        <p>{{ t('about.p4') }}</p>
        <p>{{ t('about.p5') }}</p>

        <ul class="skills-list">
          <li v-for="skill in skills" :key="skill">{{ skill }}</li>
        </ul>
      </div>

      <div class="pic">
        <div class="wrapper">
          <picture>
            <source :srcset="meAvif" type="image/avif" />
            <source :srcset="meWebp" type="image/webp" />
            <img
              class="img"
              :src="meImage"
              :alt="t('about.photoAlt')"
              width="300"
              height="300"
              loading="lazy"
              decoding="async"
            />
          </picture>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import meAvif from '@/assets/images/me.avif'
import meImage from '@/assets/images/me.jpg'
import meWebp from '@/assets/images/me.webp'
import { useReveal } from '@/composables/useReveal'
import { skillList as skills } from '@/config/site'

const { t } = useI18n()
const revealTarget = ref<HTMLElement | null>(null)
useReveal(revealTarget)
</script>

<style scoped lang="scss">
@use '@/assets/styles/mixins.scss' as *;

.about {
  max-width: 62.5rem;

  .inner {
    display: grid;
    grid-template-columns: 3fr 2fr;
    gap: 3.125rem;

    @include below(768px) {
      display: block;
    }
  }

  .text {
    ul.skills-list {
      display: grid;
      grid-template-columns: repeat(2, minmax(8.75rem, 12.5rem));
      gap: 0 0.625rem;
      padding: 0;
      margin: 1.25rem 0 0;
      overflow: hidden;
      list-style: none;

      li {
        position: relative;
        margin-bottom: 0.625rem;
        padding-left: 1.25rem;
        font-family: var(--font-mono);
        font-size: var(--fz-xs);

        &::before {
          content: '▹';
          position: absolute;
          left: 0;
          color: var(--green);
          font-size: var(--fz-sm);
          line-height: 1.5;
        }
      }
    }
  }

  .pic {
    position: relative;
    max-width: 18.75rem;

    @include below(768px) {
      margin: 3.125rem auto 0;
      width: 70%;
    }

    .wrapper {
      @include box-shadow;

      display: block;
      position: relative;
      width: 100%;
      border-radius: var(--border-radius);
      background-color: var(--light-navy);

      &:hover,
      &:focus-within {
        outline: 0;
        transform: translate(-0.25rem, -0.25rem);

        &::after {
          transform: translate(0.5rem, 0.5rem);
        }

        .img {
          filter: none;
        }
      }

      .img {
        display: block;
        width: 100%;
        height: auto;
        border-radius: var(--border-radius);
        filter: grayscale(100%) contrast(1.05);
        transition: var(--transition);
      }

      &::after {
        content: '';
        display: block;
        position: absolute;
        width: 100%;
        height: 100%;
        border-radius: var(--border-radius);
        transition: var(--transition);
        border: 0.125rem solid var(--green);
        top: 0.875rem;
        left: 0.875rem;
        z-index: -1;
      }
    }
  }
}
</style>
