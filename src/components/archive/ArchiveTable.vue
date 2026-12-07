<template>
  <section ref="revealTarget" class="archive reveal">
    <header class="archive-header">
      <h1 class="big-heading">{{ copy.heading }}</h1>
      <p class="subtitle">{{ copy.subtitle }}</p>
    </header>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>{{ copy.year }}</th>
            <th>{{ copy.title }}</th>
            <th class="hide-on-mobile">{{ copy.madeAt }}</th>
            <th class="hide-on-mobile">{{ copy.builtWith }}</th>
            <th>{{ copy.link }}</th>
          </tr>
        </thead>

        <tbody>
          <tr v-for="project in projects" :key="project.title">
            <td class="overline year">{{ yearOf(project.date) }}</td>

            <td class="title">{{ project.title }}</td>

            <td class="company hide-on-mobile">
              {{ project.company || '—' }}
            </td>

            <td class="tech hide-on-mobile">
              <span v-for="(item, index) in project.tech" :key="item">
                {{ item }}
                <span v-if="index < project.tech.length - 1" class="separator">·</span>
              </span>
            </td>

            <td class="links">
              <div>
                <a
                  v-if="project.external"
                  :href="project.external"
                  :aria-label="copy.externalLabel"
                  target="_blank"
                  rel="noreferrer"
                >
                  <ExternalIcon />
                </a>

                <a
                  v-if="project.github"
                  :href="project.github"
                  :aria-label="copy.githubLabel"
                  target="_blank"
                  rel="noreferrer"
                >
                  <SocialIcon name="GitHub" />
                </a>

                <a
                  v-if="project.ios"
                  :href="project.ios"
                  :aria-label="copy.iosLabel"
                  target="_blank"
                  rel="noreferrer"
                >
                  <AppStoreIcon />
                </a>

                <a
                  v-if="project.android"
                  :href="project.android"
                  :aria-label="copy.androidLabel"
                  target="_blank"
                  rel="noreferrer"
                >
                  <PlayStoreIcon />
                </a>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import AppStoreIcon from '@/components/icons/AppStoreIcon.vue'
import ExternalIcon from '@/components/icons/ExternalIcon.vue'
import PlayStoreIcon from '@/components/icons/PlayStoreIcon.vue'
import SocialIcon from '@/components/icons/SocialIcon.vue'
import { useReveal } from '@/composables/useReveal'
import type { HomeArchiveProject } from '@/content/home'

interface ArchiveCopy {
  heading: string
  subtitle: string
  year: string
  title: string
  madeAt: string
  builtWith: string
  link: string
  externalLabel: string
  githubLabel: string
  iosLabel: string
  androidLabel: string
}

defineProps<{
  copy: ArchiveCopy
  projects: HomeArchiveProject[]
}>()

const revealTarget = ref<HTMLElement | null>(null)

useReveal(revealTarget)

function yearOf(date: string): number {
  return Number(date.slice(0, 4))
}
</script>

<style scoped lang="scss">
@use '@/assets/styles/mixins.scss' as *;

.archive {
  max-width: 62.5rem;

  .archive-header {
    margin-bottom: 0;

    .subtitle {
      color: var(--slate);
      font-family: var(--font-mono);
      font-size: var(--fz-md);
      margin-top: 0.9375rem;
    }
  }

  .table-wrap {
    margin: 6.25rem -1.25rem;

    @include below(768px) {
      margin: 3.125rem -0.625rem;
    }
  }

  table {
    width: 100%;
    border-collapse: collapse;

    .hide-on-mobile {
      @include below(768px) {
        display: none;
      }
    }

    tbody tr {
      cursor: default;

      &:hover {
        background-color: var(--light-navy);
      }
    }

    tr {
      td:first-child {
        border-top-left-radius: var(--border-radius);
        border-bottom-left-radius: var(--border-radius);
      }

      td:last-child {
        border-top-right-radius: var(--border-radius);
        border-bottom-right-radius: var(--border-radius);
      }
    }

    th,
    td {
      padding: 0.625rem;
      text-align: left;

      &:first-child {
        padding-left: 1.25rem;

        @include below(768px) {
          padding-left: 0.625rem;
        }
      }

      &:last-child {
        padding-right: 1.25rem;

        @include below(768px) {
          padding-right: 0.625rem;
        }
      }

      svg {
        width: 1.25rem;
        height: 1.25rem;
      }
    }

    th {
      color: var(--slate);
      font-family: var(--font-mono);
      font-size: var(--fz-xs);
      font-weight: 400;
      text-transform: uppercase;
    }

    td {
      &.year {
        padding-right: 1.25rem;
        font-size: var(--fz-sm);
        white-space: nowrap;
      }

      &.title {
        padding-top: 0.9375rem;
        padding-right: 1.25rem;
        color: var(--lightest-slate);
        font-size: var(--fz-md);
        font-weight: 600;
        line-height: 1.25;
      }

      &.company {
        font-size: var(--fz-lg);
        white-space: nowrap;
      }

      &.tech {
        font-family: var(--font-mono);
        font-size: var(--fz-xxs);
        line-height: 1.5;

        .separator {
          margin: 0 0.3125rem;
        }
      }

      &.links {
        min-width: 6.25rem;

        div {
          display: flex;
          align-items: center;

          a {
            @include flex-center;

            flex-shrink: 0;

            & + a {
              margin-left: 0.625rem;
            }
          }
        }
      }
    }
  }
}
</style>
