# 更新日志

版本号遵循 [Semantic Versioning](https://semver.org/lang/zh-CN/)。

## 待发布版

### 内容调整

- 移除冥想盆：文章列表、文章详情、标签索引与标签详情四个页面连同 `/pensieve` 路由一并下线。
- 构建不再产出 `posts.json`，`content/posts/` 与 `public/posts/` 清空，订阅源 `rss.xml` 同步移除。
- 代码高亮依赖与 `prism.scss` 删除，`sitemap.xml` 与 `robots.txt` 保留。
- 开源精选补上 Beehive 一项，封面与其余四项同一套版式。

### 开屏动画

- 开屏加载动画与 `IconLoader.vue`、`PageLoader.vue` 一并移除，首屏直接渲染页面；`html` 保留常驻滚动条槽。

### 导航交互

- 导航固定在顶部，随滚动只收窄高度、加深阴影，不再按滚动方向把整条收起；判断滚动方向的组合式随之移除。

### 组件抽取

- 抽取 `FeaturedProjects`、`ProjectGrid` 与 `ArchiveTable`，作品和代码页面保留轻量包装，同一套展示逻辑只维护一份。

### 内容链接

- 项目卡片与归档里的 GitHub 地址改为仓库文件页，点击可查看对应图片，不再返回 404。
- 精选项目改用 `order` 排序，去掉 `date: '1'` 这类占位值。
- 封面文件名里的连续点改为单点。
- 归档页日期在构建时补成 `YYYY-MM-DD`，倒序与年份列都按这个格式取，`2024-3-12` 这类写法不再出现。

### 部署方式

- 部署改为 Cloudflare Workers 静态资源：`wrangler.jsonc` 指定 `dist`，`404.html` 作为未命中回退，`wrangler` 作为开发依赖固定版本。
- 静态资源由 Worker 直接响应，PWA 的 `sw.js` 保持 no-cache。
- 缓存与安全响应头改由仓库内 `public/_headers` 维护，CSP 从报告模式改为强制生效。
- `public/.nojekyll` 移除，部署只走 Workers，不再保留 Pages 相关标记。
- 生产与预览分开构建：`main` 交给部署命令，其他分支交给 `wrangler preview`，并按分支产出预览地址，仓库补上对应的 `previews` 块。

### 工程配置

- 移除 Element Plus 及其样式令牌，依赖减少 21 个包；`.npmrc` 不再强制 `legacy-peer-deps`。
- 删除无人引用的 `format.ts`、`feedback.ts`、`BookmarkIcon.vue` 与若干空词条。
- 新增 `.env.example`，`.env` 与 `*.psd` 加入忽略规则。
- 新增 `.github/` 工作流与 Issue / PR 模板，`CONTRIBUTING.md` 补上提交流程。

### 文档整理

- `docs/品牌字母.md` 合并进 `docs/替换指南.md`，图标与字标的换算集中在「图片图标」一节。
- `NOTICE.md` 补充素材使用范围：图片仅用于展示，不在 MIT 授权内。
- README 与替换指南按当前代码重写，各级标题统一四字，README 大标题为 `Guohv's Blog`。
- 分享图换用 `blog.guohv.com`，尺寸保持 1200×630，体积压到 242KB。

## 首发版本

_1.0.0 · 2026-11-26_

首次公开发布：Vue 3 + Vite 的纯中文静态博客，内容在构建期生成，页面预渲染，带两套主题、订阅与离线访问。

### 页面交互

- 首页介绍、经历、精选项目、项目归档、联系五个区块，桌面与移动导航完整。
- 经历面板按公司切换，项目归档可展开，导航在滚动后收起。
- 文章索引、文章详情、标签索引、六类标签详情与 404 页面全部预渲染。
- 文章标题生成锚点，代码块显示文件标题并提供复制按钮，正文图片接入 Element Plus 查看器。
- 文章与标签页的日期按中文习惯格式化。

### 主题配色

- 两套主题：`turquoise`（松石青 `#5eead4`，默认）与 `amber`（琥珀橙 `#f0b429`），共用同一副深色底，只覆盖三个强调色令牌。
- 导航右侧与移动端抽屉内为两段文字胶囊切换器，带 `aria-pressed`；选择存 localStorage，刷新与跨页保持。
- 切换时挂 260ms 的 `is-theme-switching` 类做 200ms 颜色过渡，静止时不挂，避免全站元素常驻动画。

### 语言支持

- 站点为简体中文，语言清单集中在 `src/config/locales.json`，前缀为空，`htmlLang` 与 `ogLocale` 同源。
- 词条按语言 ID 命名，`src/config/i18n.ts` 用 glob 收集；增加语言只需补一份词条与一项目录，不需要改页面。

### 内容图片

- Markdown 在构建期生成 `home.json` 与 `posts.json`，支持草稿、标签、代码块标题与相对图片。
- 文章图片自动生成 AVIF / WebP，精选封面额外生成 700px 宽度版本。
- 头像生成 300px AVIF / WebP，页面用 `<picture>` 按格式选择。

### 搜索订阅

- 页面级 meta 由 `useAppSeo` 统一注入，含 description、canonical、Open Graph 与 Twitter 卡片；文章页输出 `og:type=article`。
- 构建生成 `sitemap.xml`、`robots.txt` 与 `rss.xml`；语言多于一种时按清单补齐 hreflang 与各语言订阅。

### 离线部署

- Service Worker 使用 `injectManifest`，预缓存页面、字体与图片；离线导航回退到预渲染首页，再由客户端路由还原地址。
- PWA 图标由 `icon.svg` 生成 192、512、maskable 512 与 Apple 180，favicon 与图标不跟随主题。

### 工程质量

- ESLint、Stylelint、`vue-tsc` 与 Prettier 组成质量门，`npm run check` 与 `npm run format:check` 均通过。
- Husky 与 lint-staged 在提交前执行修复与格式化。
- 视觉检查在 1440 / 768 / 390 三档输出 9 张截图，横向溢出为 0；离线检查验证断网重载。
- 字体为 Inter 与 JetBrains Mono，SIL Open Font License 1.1，可随仓库分发；中文由系统字体回退。

### 开源许可

- 代码以 MIT 许可发布，版式来源与署名见 `NOTICE.md`。
