import { computed, toValue, type MaybeRefOrGetter } from 'vue'
import { useHead } from '@unhead/vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import interRegularUrl from '@/assets/fonts/inter/Inter-Regular.woff2?url'
import { APP_LOCALES, DEFAULT_LOCALE, localeMeta, type AppLocale } from '@/config/locale'
import { siteConfig, visibleSocialLinks } from '@/config/site'
import { THEME_COLOR } from '@/config/theme'
import { useLocalePath } from '@/composables/useAppLocale'
import { absoluteUrl, joinPath } from '@/utils/path'

export interface SeoOptions {
  /** 页面标题对应的 i18n key，缺省时使用 title */
  titleKey?: string
  /** 页面描述对应的 i18n key，缺省时使用 description 或站点描述 */
  descriptionKey?: string
  /** 动态标题，优先于 titleKey */
  title?: MaybeRefOrGetter<string>
  /** 动态描述，优先于 descriptionKey */
  description?: MaybeRefOrGetter<string>
  /** 不参与索引的页面，例如 404 */
  noindex?: boolean
}

/** 统一注入 title / description / canonical / hreflang 与页面图标 */
export function useAppSeo(options: SeoOptions): void {
  const route = useRoute()
  const { t, locale } = useI18n()
  const { pathFor } = useLocalePath()
  const routeParams = computed(
    () =>
      Object.fromEntries(
        Object.entries(route.params).filter(([, value]) => typeof value === 'string'),
      ) as Record<string, string>,
  )

  const titleText = computed(() => {
    if (options.title) return toValue(options.title)
    if (options.titleKey) return t(options.titleKey)
    return siteConfig.name
  })
  const title = computed(() =>
    titleText.value === siteConfig.name
      ? siteConfig.name
      : `${titleText.value} | ${siteConfig.name}`,
  )
  const description = computed(() => {
    if (options.description) return toValue(options.description)
    if (options.descriptionKey) return t(options.descriptionKey)
    return siteConfig.description
  })
  const routeKey = computed(() => route.meta.key ?? 'home')
  const currentLocale = computed(() => locale.value as AppLocale)
  const basePath = import.meta.env.BASE_URL
  const sitePath = (pathname: string): string => joinPath(basePath, pathname)
  // 单语站点没有互指关系，预留的 alternate 由语言清单决定
  const alternateLocales = computed<AppLocale[]>(() =>
    APP_LOCALES.filter((item) => item !== currentLocale.value),
  )
  const structuredData = computed(() => ({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: siteConfig.name,
        description: siteConfig.description,
        inLanguage: localeMeta[currentLocale.value].htmlLang,
      },
      {
        '@type': 'Person',
        '@id': `${siteConfig.url}/#person`,
        name: siteConfig.author,
        url: siteConfig.url,
        sameAs: visibleSocialLinks.map((link) => link.url),
      },
    ],
  }))

  const meta = computed(() => {
    const entries = [
      { name: 'description', content: description.value },
      { name: 'theme-color', content: THEME_COLOR },
      { property: 'og:title', content: title.value },
      { property: 'og:description', content: description.value },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: siteConfig.name },
      { property: 'og:url', content: absoluteUrl(siteConfig.url, sitePath(route.path)) },
      { property: 'og:locale', content: localeMeta[currentLocale.value].ogLocale },
      { name: 'author', content: siteConfig.author },
      { property: 'og:image', content: absoluteUrl(siteConfig.url, sitePath('og-image.png')) },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      {
        property: 'og:image:alt',
        content: `${siteConfig.name} · ${siteConfig.description}`,
      },
      { name: 'twitter:image', content: absoluteUrl(siteConfig.url, sitePath('og-image.png')) },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'apple-mobile-web-app-capable', content: 'yes' },
      { name: 'apple-mobile-web-app-status-bar-style', content: 'black-translucent' },
      {
        name: 'robots',
        content: options.noindex ? 'noindex, nofollow' : 'index, follow',
      },
    ]

    entries.push(
      ...alternateLocales.value.map((item) => ({
        property: 'og:locale:alternate',
        content: localeMeta[item].ogLocale,
      })),
    )

    return entries
  })

  useHead({
    title,
    htmlAttrs: {
      lang: computed(() => localeMeta[locale.value as keyof typeof localeMeta].htmlLang),
    },
    meta,
    script: computed(() => [
      {
        type: 'application/ld+json',
        textContent: JSON.stringify(structuredData.value),
      },
    ]),
    link: computed(() => {
      const canonical = {
        rel: 'canonical',
        href: absoluteUrl(siteConfig.url, sitePath(route.path)),
      }
      const fontPreloads = [
        {
          rel: 'preload',
          href: interRegularUrl,
          as: 'font',
          type: 'font/woff2',
          crossorigin: 'anonymous',
          fetchpriority: 'high',
        },
      ]
      const appleIcon = {
        rel: 'apple-touch-icon',
        sizes: '180x180',
        href: absoluteUrl(siteConfig.url, sitePath('icons/apple-touch-icon.png')),
      }

      // 不参与索引的页面不需要多语言互指
      if (options.noindex) return [...fontPreloads, canonical, appleIcon]

      const hreflangLinks =
        alternateLocales.value.length > 0
          ? [
              ...APP_LOCALES.map((item) => ({
                rel: 'alternate',
                hreflang: localeMeta[item].htmlLang,
                href: absoluteUrl(
                  siteConfig.url,
                  sitePath(pathFor(routeKey.value, item, routeParams.value)),
                ),
              })),
              {
                rel: 'alternate',
                hreflang: 'x-default',
                href: absoluteUrl(
                  siteConfig.url,
                  sitePath(pathFor(routeKey.value, DEFAULT_LOCALE, routeParams.value)),
                ),
              },
            ]
          : []

      return [...fontPreloads, canonical, appleIcon, ...hreflangLinks]
    }),
  })
}
