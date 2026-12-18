# Guohv's Blog

[![检查与构建](https://github.com/GuohvLiu/hv-blog/actions/workflows/ci.yml/badge.svg)](https://github.com/GuohvLiu/hv-blog/actions/workflows/ci.yml)[![License](https://img.shields.io/badge/license-MIT-5eead4?style=flat-square)](./LICENSE)[![Vue](https://img.shields.io/badge/Vue-3-5eead4?style=flat-square&logo=vue.js&logoColor=white)](https://vuejs.org/)[![Vite](https://img.shields.io/badge/Vite-8-5eead4?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)[![TypeScript](https://img.shields.io/badge/TypeScript-6-5eead4?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

个人简介与技术项目展示站，仓库标识 `hv-blog`。内容写 `Markdown`，构建期生成索引并预渲染成静态页面，简体中文，支持两套强调色与离线访问。

![首页](docs/images/home.jpg)

版式与交互参考 [`Brittany Chiang v4`](https://github.com/bchiang7/v4)，用 `Vue` 重写为中文内容站点，署名与授权见 [`NOTICE.md`](./NOTICE.md)。

## 功能概览

- 首页按简介、工作经历、作品精选、作品列表、开源精选、开源列表、联系方式排列。
- `/archive` 与 `/code-archive` 两张归档表，列出全部条目并带公司、技术栈与链接。
- `content/` 下的 Markdown 是唯一内容源，标题、封面、技术栈都在 frontmatter 里，改内容不用碰组件。
- 松石青与琥珀橙两套强调色，选择记在 `localStorage`，刷新与跨页保持。
- 语言清单集中在 `src/config/locales.json`，加语言只补词条与一项配置，不改页面。
- 每页输出 title、description、canonical、Open Graph 与 JSON-LD，构建期生成 `sitemap.xml`、`robots.txt`。
- PWA 预缓存页面、字体与图片，访问过的页面断网仍能打开。
- 缓存、CSP 与安全响应头写在 `public/_headers`，随仓库维护。

## 技术选型

`Vue 3` · `Vite 8` · `TypeScript 6` · `vue-router` · `vue-i18n` · `vite-ssg` · `vite-plugin-pwa`（injectManifest）· 手写 SCSS 令牌，不依赖 UI 组件库。

## 环境要求

- `Node.js` ≥ `20.19`，建议 `22`。
- `npm` ≥ `10`。
- `Windows`、`macOS` 与 `Linux` 均可。

## 快速开始

```bash
npm install
cp .env.example .env    # Windows 用 copy .env.example .env
npm run dev
```

开发地址 `http://localhost:5173/`。`npm run dev` 会先同步内容索引再启动 Vite，改完 `content/` 下的 Markdown 刷新即可看到结果。

生产构建与本地预览：

```bash
npm run build
npm run preview
```

## 目录结构

```text
content/                 Markdown 源内容
  jobs/                  工作经历，一项一个目录
  works/featured/        作品精选，一项一个目录
  works/projects/        作品列表与作品归档条目
  code/featured/         开源精选，一项一个目录
  code/projects/         开源列表与开源归档条目
scripts/                 内容、SEO、图标、截图与检查脚本
src/
  assets/                样式令牌、字体与头像
  components/            导航、页脚、首页区块、归档表格与图标
  composables/           语言、主题、SEO、滚动显现
  config/                站点、语言、主题、i18n 配置
  content/               构建生成的内容索引，不手工修改
  layouts/               页面外壳
  locales/               词条，按语言 ID 命名
  pages/                 首页、归档与 404
  router/                路由表
  sw.ts                  Service Worker 入口
public/                  图标、favicon 与构建生成的图片
docs/                    替换指南与 README 截图
dist/                    构建产物
```

## 内容维护

- `content/jobs/<slug>/index.md`：`date`、`title`、`company`、`range`、`url` 必填。
- `content/works/featured/<slug>/index.md`：`title`、`cover` 必填，`order` 控制首页顺序，可选 `date`、`tech`、`github`、`external`、`cta`。
- `content/works/projects/*.md`：`date`、`title` 必填，`showInProjects: false` 的条目只进归档页。
- `content/code/` 下两个目录的字段与作品区一致，代码区为空时首页区块与导航入口自动隐藏。

`date` 统一写 `YYYY-MM-DD`，构建脚本会补齐缺省的月日。`src/content/home.json` 与 `public/images/` 由脚本生成，不要直接编辑；字段细节与替换步骤见 [`docs/替换指南.md`](./docs/替换指南.md)。

![归档页](docs/images/archive.jpg)

## 主题语言

主题清单在 `src/config/theme.ts`，色值在 `src/assets/styles/themes.scss`。两套主题共用 `tokens.scss` 的底色与字号，只覆盖 `--green` 与 `--green-tint`。

语言清单只有一份 `src/config/locales.json`，当前为 `zh-CN`。词条在 `src/locales/zh-CN.ts`，路由、SEO 与 PWA 清单读同一份配置。

## 构建检查

```bash
npm run format:check   # Prettier
npm run check          # ESLint、Stylelint、vue-tsc
npm run build          # 内容生成、预渲染、404 与 SEO
npm run visual:check   # 需先启动 preview，输出三档视口截图
npm run pwa:offline    # 需先启动 preview，断网重载归档页
npm run smoke:check    # 需先启动 preview，检查关键路由
```

`visual:check` 默认读取 `http://localhost:4173` 与本机 Chrome，其他环境可以传入：

```bash
PREVIEW_URL=http://localhost:4173 CHROME_PATH=/path/to/chrome-or-edge npm run visual:check
```

截图与 `report.json` 写在 `docs/visual/`，该目录被忽略。README 里的截图取自这里。

## 项目部署

站点是纯静态资源，托管在 Cloudflare Workers，由 Workers Builds 读仓库构建，本地不用打包上传。

推送即发布，分两条路：

- 推 `main`：Workers Builds 拉代码、跑构建命令，再用部署命令发布到生产，线上就是 `main` 的产物。
- 推其他分支（如 `develop`）：走预览构建，用 `wrangler preview` 按分支生成预览地址，PR 上能看到这次构建的结果。

面板里 Worker 的构建设置（设置 → 构建 → 构建配置）：

- 生产分支 `main`，根目录 `/`
- 构建命令 `npm run build`
- 部署命令 `npx wrangler deploy`
- 构建变量 `NODE_VERSION`、`VITE_SITE_URL`、`VITE_CONTACT_EMAIL`、`VITE_BASE_PATH`，其中 `VITE_SITE_URL` 填正式域名，部署在子路径时改 `VITE_BASE_PATH`

`wrangler.jsonc` 把 `dist` 指定为资源目录，未命中的地址回退 `404.html`；`previews` 块供预览构建使用，删掉后分支构建会在部署阶段报配置错误。`canonical`、Open Graph 与 `sitemap` 都读 `VITE_SITE_URL`，构建变量里必须先配好，其余变量见 `.env.example`。

需要手动发一次的场合是改面板配置想立刻生效、或者构建卡住要绕过去：

```bash
npm run build
npx wrangler deploy
```

首次使用先 `npx wrangler login`，也可以在环境里设 `CLOUDFLARE_API_TOKEN` 免交互。只想校验配置不真的发出去，跑 `npx wrangler deploy --dry-run`，CI 里也是这一步。

### 仓库侧

- `main` 是线上，挂了规则集 `protect-main`：不能直推、不能强推、不能删，改动先推 `develop` 再开 PR 合并，合并那一刻 Workers Builds 才会构建生产版本。
- `develop` 与 PR 都只走预览构建，线上不动。预览块在 `wrangler.jsonc` 的 `previews` 里，删了分支构建会在部署阶段报配置错误。
- `.github/workflows/ci.yml` 只做检查，所以 Actions 的 Workflow permissions 保持默认的只读就够，仓库里不需要放任何 Secret 或变量——构建是 Cloudflare 那边拉的代码，不经过 Actions。
- 构建变量改在控制台：Workers & Pages → 这个 Worker → 设置 → 构建 → 变量与密钥。改完想立刻生效就手动发一次。

自定义域名在 Worker 的「域」页绑定，`blog.guohv.com` 与 `hvblog.<子域>.workers.dev` 指向同一份资源。HSTS 在 Cloudflare 面板开启，其余响应头以 `public/_headers` 为准。

## 字体说明

西文用 `Inter`，等宽用 `JetBrains Mono`，自托管在 `src/assets/fonts/`，只取 `latin` 子集的 `400/500/600` 与斜体。两者以 `SIL Open Font License 1.1` 发布，可随仓库分发与商用，授权原文在同目录的 `OFL.txt`。中文回退到苹方或微软雅黑，字号与行高由 `tokens.scss` 控制。

## 参与贡献

提 Issue 或 PR 前先看 [`CONTRIBUTING.md`](./CONTRIBUTING.md)。提交前跑一遍 `format:check`、`check` 与 `build`，CI 会重复这三步。

## 开源许可

代码与构建脚本以 `MIT` 发布，版权行见 [`LICENSE`](./LICENSE)。

`content/`、`public/files/` 与 `src/assets/images/` 里的设备照片、渲染图与头像只用于展示本人经历，**不构成授权**，不在 MIT 条款覆盖范围内，复用前请自行联系权利人。完整说明见 [`NOTICE.md`](./NOTICE.md)。
