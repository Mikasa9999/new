# AI/ML知识博客

基于Astro + TailwindCSS + MDX构建的个人AI/ML知识博客网站。

## 环境要求

- Node.js 18.0.0 或更高版本
- npm 或 yarn 包管理器

## 安装依赖

```bash
# 安装项目依赖
npm install

# 或使用 yarn
yarn install
```

## 开发环境

```bash
# 启动开发服务器
npm run dev

# 项目将在 http://localhost:4321 运行
```

## 构建和部署

```bash
# 构建生产版本
npm run build

# 预览生产版本
npm run preview

# 生成搜索索引
npm run pagefind
```

## 项目结构

```
├── src/
│   ├── components/     # React/Vue组件
│   ├── content/        # MDX内容文件
│   ├── layouts/        # 页面布局
│   ├── pages/          # 页面路由
│   └── styles/         # 样式文件
├── public/             # 静态资源
├── astro.config.mjs    # Astro配置
├── tailwind.config.mjs # TailwindCSS配置
├── tsconfig.json       # TypeScript配置
└── package.json        # 项目依赖
```

## 主要依赖

### 核心框架
- **Astro** - 静态站点生成器
- **TypeScript** - 类型安全

### 样式和UI
- **TailwindCSS** - 实用优先的CSS框架
- **@tailwindcss/typography** - 文章内容样式

### 内容管理
- **@astrojs/mdx** - MDX支持
- **@astrojs/sitemap** - 站点地图生成
- **@astrojs/rss** - RSS订阅

### 开发工具
- **PostCSS** - CSS处理
- **Autoprefixer** - CSS前缀自动添加

## 配置说明

### 环境变量
复制 `.env.example` 为 `.env` 并配置：
- `SITE_URL` - 网站域名
- `SITE_TITLE` - 网站标题
- `SITE_DESCRIPTION` - 网站描述

### 主题定制
在 `tailwind.config.mjs` 中修改颜色主题和字体配置。

### 部署
项目已配置为Vercel部署，构建命令为 `npm run build`。