# 参与贡献

欢迎提 Issue 与 Pull Request。改动前先开一条 Issue 说明背景，避免白做。

## 本地准备

```bash
npm install
npm run dev
```

Node 版本 20.19 起，建议 22。仓库不带 `.env`，需要个性化配置时把 `.env.example` 复制成 `.env` 再改，`.env` 已在忽略列表中。

## 提交之前

```bash
npm run content:build
npm run format:check
npm run check
npm run build
```

四条都通过再提交。`format:check` 由 Prettier 负责，`check` 依次跑 ESLint、Stylelint 与 `vue-tsc`。

## 代码约定

- 组件放 `src/components`，页面放 `src/pages`，跨页面逻辑放 `src/composables`，配置集中在 `src/config`。
- 文案一律进 `src/locales/zh-CN.ts`，不在模板里写死中文。
- 颜色、字号与间距引用 `src/assets/styles/tokens.scss` 的变量，不新增散落的十六进制色值。
- 注释写「为什么这样做」，不写「这里做了什么」。

## 内容改动

`content/` 下是 Markdown 与图片，字段说明见 README 的「内容维护」。改完执行 `npm run content:build`，`src/content/home.json` 会重新生成，不要手工编辑它。

新增内容时图片放 `content/works/featured/<slug>/`、`content/code/featured/<slug>/` 或 `public/files/`，文件名用小写连字符，避免空格与连续标点。

## 分支提交

- 从 `develop` 切分支，合并回 `develop`，`main` 只接发布。合并前保持单一主题。
- 提交信息按 Conventional Commits 写，例如 `fix(archive): 修正窄屏卡片间距`；类型用 `feat`、`fix`、`docs`、`chore` 等，`commit-msg` 钩子会校验。
- PR 描述里写清改了什么、怎么验证，附截图更直观。
