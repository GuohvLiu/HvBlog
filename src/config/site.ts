import type { AppLocale } from './locale'
import { APP_LOCALES, DEFAULT_LOCALE } from './locale'

export const siteConfig = {
  name: import.meta.env.VITE_APP_TITLE || 'HvBlog',
  description: import.meta.env.VITE_APP_DESCRIPTION || 'HvBlog —— 个人简介、技术博客和项目介绍。',
  author: 'Guohv Liu',
  url: (import.meta.env.VITE_SITE_URL || 'https://example.com').replace(/\/+$/, ''),
  repository: 'https://github.com/GuohvLiu/hv-blog',
  defaultLocale: DEFAULT_LOCALE as AppLocale,
  locales: APP_LOCALES,
  baseOn: 'https://github.com/bchiang7/v4',
}

export interface NavItem {
  /** 首页区块 id，导航链接落到 /#about 这样的地址 */
  anchor: string
  /** i18n 词条 key */
  labelKey: string
}

export const navItems: NavItem[] = [
  { anchor: 'about', labelKey: 'nav.about' },
  { anchor: 'jobs', labelKey: 'nav.experience' },
  { anchor: 'projects', labelKey: 'nav.work' },
  { anchor: 'code', labelKey: 'nav.code' },
  { anchor: 'contact', labelKey: 'nav.contact' },
]

export type SocialName = 'GitHub' | 'Bilibili' | 'WeChat'
export type IconName = SocialName

export interface SocialLink {
  name: SocialName
  /** 无障碍标签与悬浮提示的词条 key */
  labelKey: string
  /** 主页地址；微信填二维码图片的站内路径，为空时该项不显示 */
  url: string
}

export const socialLinks: SocialLink[] = [
  { name: 'GitHub', labelKey: 'social.github', url: 'https://github.com/GuohvLiu/hv-blog' },
  // 二维码图片放到 public/images/ 下，这里填 /images/wechat-qr.png
  { name: 'WeChat', labelKey: 'social.wechat', url: '' },
]

/** 没有地址的入口不渲染，避免出现点不开的图标 */
export const visibleSocialLinks = socialLinks.filter((link) => link.url !== '')

export type FriendIconName = 'blog' | 'book' | 'bee' | 'pdf' | 'turtle' | 'home'

export interface FriendLink {
  name: string
  url: string
  /** 图标名，对应 FriendIcon 里的画法 */
  icon: FriendIconName
}

/** 页脚友链；名字全小写，四站写法一致，换了站也不用重新认 */
export const friendLinks: FriendLink[] = [
  { name: 'library', url: 'https://library.guohv.com', icon: 'book' },
  { name: 'beehive', url: 'https://beehive.guohv.com', icon: 'bee' },
  { name: 'omni pdf', url: 'https://omni.guohv.com', icon: 'pdf' },
  { name: 'snap turtle', url: 'https://snap.guohv.com', icon: 'turtle' },
  { name: 'home', url: 'https://www.guohv.com', icon: 'home' },
]

export const email = import.meta.env.VITE_CONTACT_EMAIL || 'liu@guohv.com'

/** 简历文件放在 public 下；没有素材时保持为空，导航入口自动隐藏 */
export const resumeUrl = import.meta.env.VITE_RESUME_URL || ''

/** 首页技能列表，展示顺序即数组顺序 */
export const skillList = [
  'JavaScript (ES6+)',
  'TypeScript',
  'Vue 3',
  'Node.js',
  'Express',
  'SQLite',
  'MySQL',
]
