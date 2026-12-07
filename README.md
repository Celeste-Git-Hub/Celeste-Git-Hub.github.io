# nadph31の算法笔记

Hugo + Even 主题 + GitHub Pages 的算法博客，带二次元皮肤（淡樱色底 + 樱花飘落）。

## 目录结构

```
blog/
├── config.toml               # 站点配置（标题、菜单、数学公式、皮肤开关）
├── content/
│   ├── notes/                # 知识点
│   │   ├── _index.md
│   │   └── binary-search.md
│   ├── solutions/            # 题解
│   │   ├── _index.md
│   │   └── lis-with-scheme.md
│   └── about.md
├── static/
│   ├── css/custom.css        # 二次元皮肤（改这里）
│   └── js/sakura.js          # 樱花飘落（改这里）
├── themes/even/              # Even 主题
└── .github/workflows/deploy.yml   # 推送到 main 自动构建部署
```

## 本地预览

```bash
hugo server -D
```

打开 http://localhost:1313 。

## 写一篇新文章

```bash
# 知识点
hugo new notes/segment-tree.md

# 题解
hugo new solutions/cf-2000a.md
```

新文件会生成在 `content/` 下，写 front matter：

```toml
+++
title = "线段树入门"
date = 2026-12-07
tags = ["线段树", "数据结构"]
categories = ["知识点"]
mathjax = true
+++
```

`mathjax = true` 才能用 `$...$` 和 `$$...$$`。

## 部署到 GitHub Pages

1. 在 GitHub 新建仓库，名字用 `你的用户名.github.io`（这样地址就是 `https://你的用户名.github.io/`）
2. 本地把 `config.toml` 里的 `baseURL` 改成你的地址
3. 推送：

```bash
git init
git add .
git commit -m "init"
git branch -M main
git remote add origin https://github.com/你的用户名/你的用户名.github.io.git
git push -u origin main
```

4. 仓库 **Settings → Pages → Build and deployment → Source** 选 **GitHub Actions**
5. 等 Actions 跑完，访问你的地址

之后每次 `git push` 都会自动重新构建。

> 注意：主题是以 `themes/even` 目录直接放进来的（不是 submodule），推上去不会丢。如果你想用 submodule，改成 `git submodule add` 也可以，但 Actions 里要加 `submodules: recursive`（已经加了）。

## 在线编辑：Pages CMS

不想开终端的时候，用 [Pages CMS](https://app.pagescms.org) 在浏览器里写。配置就是仓库根目录的 `.pages.yml`。

**第一次用**

1. 打开 <https://app.pagescms.org>，用 GitHub 登录
2. 安装 Pages CMS 的 GitHub App，只授权 `Celeste-Git-Hub/Celeste-Git-Hub.github.io` 这个仓库
3. 回到首页，搜仓库名打开 → 左侧出现「知识点 / 题解 / 关于」，再下面有「重新部署」按钮

**日常写文章**

1. 选「知识点」或「题解」→ 右侧 `New entry`
2. 填标题、日期、标签、分类；`启用公式` 默认开着，写 `$...$` / `$$...$$` 就能渲染
3. **文件名那一格**会按标题自动填，建议改成英文短横线，比如 `segment-tree`（不改也能用，只是 URL 里会是中文）
4. 正文直接在可视化编辑器里写，需要写 Hugo shortcode 就切到 `Source`
5. 点 `Save` → 直接 commit 到 `main` → Actions 自动构建，1~2 分钟后线上就更新了

**几个约定**

- 分区首页 `content/notes/_index.md`、`content/solutions/_index.md` 已经在 `.pages.yml` 里用 `exclude` 隐藏了，正常看不到，也别去改
- 图片拖进正文会上传到 `static/images/`，正文自动写成 `/images/xxx.png`
- 「重新部署」= 手动触发 `.github/workflows/deploy.yml`（workflow 已支持 Pages CMS 传的 `payload` 参数），改完配置没提交东西也能手动重发一次

## 改皮肤

- **颜色**：`static/css/custom.css` 顶部的 `--sakura`、`--sakura-deep`
- **背景**：同文件 `body` 的 `background`
- **樱花密度**：`static/js/sakura.js` 里的 `COUNT`
- **关掉樱花**：`config.toml` 里 `customJS = []`
- **关掉皮肤**：`config.toml` 里 `customCSS = []`

## 注意

- 图片放 `static/images/`，文章里写 `![说明](/images/xx.png)`
- 数学公式默认走 MathJax，首屏渲染会慢一点点，正常
- Even 主题自带的搜索是浏览器端搜索，文章多了会有点慢

---

## 本站的两个特殊处理（重要）

**一、主题 CSS 已预编译。**
Even 主题原本用 SCSS 实时编译（	oCSS），新版 Hugo 需要额外装 Dart Sass，容易在别人机器上构建失败。所以我把主题的 main.scss 先编译成了 static/css/main.css，并把 	hemes/even/layouts/partials/head.html 里的样式引用改成直接指向这个文件。

**好处**：GitHub Actions 里不需要装 Sass，构建更快更稳。
**代价**：如果你想改主题的 SCSS（	hemes/even/assets/sass/），改完要重新编译一次：

``bash
sass --no-source-map --style=compressed \
  --load-path=themes/even/assets/sass \
  themes/even/assets/sass/main.scss \
  static/css/main.css
``

**二、主题打了兼容补丁。**
Even 最后一次更新比较早，用新版 Hugo（0.171）会报错。已经修掉的地方：

| 旧写法 | 新写法 |
| --- | --- |
| .Site.Author.name | site.Params.author.name |
| .Site.IsMultiLingual | hugo.IsMultilingual |
| .Site.RSSLink | site.Home.OutputFormats.Get "RSS" |
| .Site.DisqusShortname | site.Config.Services.Disqus.Shortname |
| _internal/google_analytics_async.html | _internal/google_analytics.html |

以后如果主题报 .Site.xxx 相关的错，照这个思路改就行。

## 本地已装好的工具

- Hugo：E:\总工作区\笔记\blog-tools\hugo_ext\hugo.exe（v0.171.1）
- 预览时：

``powershell
cd E:\总工作区\笔记\blog
..\blog-tools\hugo_ext\hugo.exe server
``

然后浏览器打开 http://localhost:1313 。

---

## 公式渲染：KaTeX（已从 MathJax 换过来）

原来用 MathJax，问题是字体和正文不搭、行内公式会把行高撑开。现在换成 **KaTeX**：

- 文件在 static/katex/（katex.min.js、uto-render.min.js、katex.min.css，外加 60 个字体文件）
- **全部本地**，不依赖 CDN，断网也能渲染
- 支持 $...$、$$...、\(...\)、\[...\] 四种写法
- pre、code 里的内容不参与渲染，所以代码块里的 $ 不会被吃掉

开关还是 config.toml 里的 mathjax = true（名字是主题留下的，实际控制的是 KaTeX）。想关掉就改成 alse。

想换成 CDN 版本的话，把 	hemes/even/layouts/partials/scripts.html 里那段 KaTeX 的 src 改回 jsDelivr 地址即可。
