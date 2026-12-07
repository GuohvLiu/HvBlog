/// <reference types="vite-ssg" />
import { readFileSync } from 'node:fs'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import { VitePWA } from 'vite-plugin-pwa'
import Components from 'unplugin-vue-components/vite'
import { THEME_COLOR } from './src/config/theme.ts'

interface LocaleConfigData {
  defaultLocale: string
  locales: Array<{ id: string; prefix: string }>
}

function readLocaleConfig(): LocaleConfigData {
  try {
    const file = fileURLToPath(new URL('./src/config/locales.json', import.meta.url))

    return JSON.parse(readFileSync(file, 'utf8')) as LocaleConfigData
  } catch {
    return { defaultLocale: 'zh-CN', locales: [{ id: 'zh-CN', prefix: '' }] }
  }
}

export default defineConfig(({ mode }) => {
  // 部署在子路径时，前缀由 VITE_BASE_PATH 提供
  const env = loadEnv(mode, process.cwd(), '')
  const base = env.VITE_BASE_PATH || '/'
  const baseWithSlash = base.endsWith('/') ? base : `${base}/`
  const siteName = env.VITE_APP_TITLE || 'HvBlog'
  const siteDescription = env.VITE_APP_DESCRIPTION || 'HvBlog —— 个人简介、技术博客和项目介绍。'
  const icon = (name: string) => `${baseWithSlash}icons/${name}`
  const localeConfig = readLocaleConfig()

  return {
    base,

    plugins: [
      vue(),
      VitePWA({
        registerType: 'autoUpdate',
        // 首屏稳定后再注册，避免预缓存下载抢占首屏带宽
        injectRegister: null,
        strategies: 'injectManifest',
        srcDir: 'src',
        filename: 'sw.ts',
        includeAssets: ['favicon.svg', 'icons/icon.svg', 'icons/apple-touch-icon.png'],
        manifest: {
          id: baseWithSlash,
          name: siteName,
          short_name: siteName,
          description: siteDescription,
          lang: localeConfig.defaultLocale,
          dir: 'ltr',
          start_url: baseWithSlash,
          scope: baseWithSlash,
          display: 'standalone',
          orientation: 'portrait-primary',
          theme_color: THEME_COLOR,
          background_color: THEME_COLOR,
          categories: ['technology', 'blog'],
          icons: [
            {
              src: icon('pwa-192.png'),
              sizes: '192x192',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: icon('pwa-512.png'),
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: icon('pwa-maskable-512.png'),
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable',
            },
          ],
        },
        injectManifest: {
          globPatterns: [
            '**/*.{js,css,html,ico,woff,woff2}',
            '*.svg',
            'assets/**/*.{avif,webp,png}',
            'images/**/*.{avif,webp}',
            'icons/**/*.{svg,png}',
          ],
          maximumFileSizeToCacheInBytes: 2 * 1024 * 1024,
        },

        devOptions: {
          enabled: false,
        },
      }),
      Components({
        dirs: ['src/components'],
        extensions: ['vue'],
        deep: true,
        dts: 'src/types/components.d.ts',
      }),
    ],

    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },

    ssgOptions: {
      // 预渲染时使用异步脚本，避免阻塞首屏解析
      script: 'async',
      formatting: 'minify',
      // 目录式输出，静态托管可以直接按 /archive 这样的地址访问，不必依赖扩展名重写
      dirStyle: 'nested',
      // 静态路由交给 vite-ssg，动态参数的全部先行剔除
      includedRoutes: (paths) => paths.filter((path) => !path.includes(':')),
    },

    build: {
      target: 'es2022',
      cssTarget: 'chrome100',
      chunkSizeWarningLimit: 700,
    },

    server: {
      port: 5173,
      host: true,
    },

    preview: {
      port: 4173,
    },
  }
})
