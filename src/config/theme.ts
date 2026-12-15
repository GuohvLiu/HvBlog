/** 浏览器地址栏与 PWA 启动底色，与 tokens.scss 的 --navy 保持一致 */
export const THEME_COLOR = '#0a192f'

/**
 * 主题清单。两套主题共用同一副深色底，只覆盖强调色相关的令牌，
 * 加第三套的步骤：themes.scss 里补 --accent-<id> 与一个 data-theme 块，
 * 这里补一行，再到 src/locales 里补对应词条。
 */
export const APP_THEMES = [
  { id: 'turquoise', labelKey: 'theme.turquoise' },
  { id: 'amber', labelKey: 'theme.amber' },
] as const

export type AppThemeId = (typeof APP_THEMES)[number]['id']

export const DEFAULT_THEME: AppThemeId = 'turquoise'

/** 记住用户选择的主题，浏览器侧持久化 */
export const THEME_STORAGE_KEY = 'hv-blog.theme'

/** 改名前存下的值，读到就落到对应的新主题，不让老访客被重置 */
export const LEGACY_THEME_IDS: Record<string, AppThemeId> = {
  seafoam: 'turquoise',
  classic: 'turquoise',
}

export function isAppTheme(value: unknown): value is AppThemeId {
  return APP_THEMES.some((item) => item.id === value)
}

export function resolveTheme(value: unknown): AppThemeId {
  if (isAppTheme(value)) return value
  if (typeof value === 'string' && Object.hasOwn(LEGACY_THEME_IDS, value)) {
    return LEGACY_THEME_IDS[value]
  }
  return DEFAULT_THEME
}
