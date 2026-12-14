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
        {{ t('footer.credit') }}
      </a>
      <span> · </span>
      <a class="footer-origin" :href="siteConfig.baseOn" target="_blank" rel="noopener noreferrer">
        {{ t('footer.basedOn') }}
      </a>

      <nav class="footer-friends">
        <a
          v-for="link in friendLinks"
          :key="link.url"
          :href="link.url"
          target="_blank"
          rel="noreferrer"
          :aria-label="link.name"
          :data-tip="link.name"
        >
          <FriendIcon :name="link.icon" />
        </a>
      </nav>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import SocialIcon from '@/components/icons/SocialIcon.vue'
import FriendIcon from '@/components/icons/FriendIcon.vue'
import { friendLinks, siteConfig, visibleSocialLinks } from '@/config/site'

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

.footer-friends {
  display: inline-flex;
  align-items: center;
  gap: 0.1rem;
  margin-left: 0.4rem;
  vertical-align: middle;

  a {
    position: relative;
    display: inline-grid;
    place-items: center;
    width: 1.5rem;
    height: 1.5rem;
    border-radius: 0.25rem;
    color: var(--slate);
    transition:
      color 0.18s,
      background-color 0.18s;

    svg {
      width: 1rem;
      height: 1rem;
    }

    &:hover,
    &:focus {
      color: var(--green);
      background-color: rgb(100 255 218 / 8%);
    }

    /* 深色页脚上反过来用浅底深字，指上去才浮出来 */
    &::after {
      content: attr(data-tip);
      position: absolute;
      bottom: calc(100% + 0.45rem);
      left: 50%;
      padding: 0.15rem 0.45rem;
      border-radius: 0.25rem;
      background-color: var(--light-slate);
      color: #0a192f;
      font-size: 0.6875rem;
      white-space: nowrap;
      opacity: 0;
      pointer-events: none;
      transform: translate(-50%, 2px);
      transition:
        opacity 0.18s,
        transform 0.18s;
    }

    &:hover::after,
    &:focus::after {
      opacity: 1;
      transform: translate(-50%, 0);
    }

    &:last-child::after {
      left: auto;
      right: 0;
      transform: translate(0, 2px);
    }

    &:last-child:hover::after,
    &:last-child:focus::after {
      transform: translate(0, 0);
    }
  }
}

.footer-credit {
  color: var(--light-slate);
  font-family: var(--font-mono);
  font-size: var(--fz-xxs);
  line-height: 1.6;

  .footer-repo {
    padding: 0.625rem 0.25rem;
  }

  .footer-origin {
    display: inline;
    padding: 0.625rem 0.25rem;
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
