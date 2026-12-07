<template>
  <footer class="site-footer">
    <div class="footer-social">
      <ul>
        <li v-for="link in visibleSocialLinks" :key="link.name">
          <a :href="link.url" :aria-label="t(link.labelKey)" target="_blank" rel="noreferrer">
            <SocialIcon :name="link.name" />
          </a>
        </li>
      </ul>
    </div>

    <div class="footer-credit" tabindex="-1">
      <a
        class="footer-repo"
        :href="siteConfig.repository"
        target="_blank"
        rel="noopener noreferrer"
      >
        <div>{{ t('footer.credit') }}</div>
      </a>
      <span>· </span>
      <a class="footer-origin" :href="siteConfig.baseOn" target="_blank" rel="noopener noreferrer">
        <div>{{ t('footer.basedOn') }}</div>
      </a>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import SocialIcon from '@/components/icons/SocialIcon.vue'
import { siteConfig, visibleSocialLinks } from '@/config/site'

const { t } = useI18n()
</script>

<style scoped lang="scss">
@use '@/assets/styles/mixins.scss' as *;

.site-footer {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  height: auto;
  min-height: 4.375rem;
  padding: 0.9375rem;
  text-align: center;
}

.footer-social {
  display: none;

  @include below(768px) {
    display: block;
    width: 100%;
    max-width: 16.875rem;
    margin: 0 auto 0.625rem;
    color: var(--light-slate);
  }

  ul {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0;
    margin: 0;
    list-style: none;

    a {
      padding: 0.625rem;

      svg {
        width: 1.25rem;
        height: 1.25rem;
      }
    }
  }
}

.footer-credit {
  color: var(--light-slate);
  font-family: var(--font-mono);
  font-size: var(--fz-xxs);
  line-height: 1.6;

  .footer-repo {
    padding: 0.625rem;
  }

  .footer-origin {
    display: block;
    padding: 0 0.625rem 0.625rem;
    color: var(--light-slate);
    text-decoration: underline;
    text-decoration-color: var(--dark-slate);
    text-underline-offset: 0.1875rem;

    &:hover,
    &:focus {
      color: var(--green);
      text-decoration-color: var(--green);
    }
  }
}
</style>
