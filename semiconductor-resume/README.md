# 🔩 半导体存储芯片工程师简历

> 一款基于 Vue 3 + Vite 构建的科技风个人简历网页，专为半导体存储芯片行业工程师设计。

![Vue 3](https://img.shields.io/badge/Vue-3.x-4FC08D?logo=vue.js)
![Vite](https://img.shields.io/badge/Vite-8.x-646CFF?logo=vite)
![License](https://img.shields.io/badge/License-MIT-blue)

---

## 📸 设计预览

- **深色科技主题**：深蓝黑背景 + 青色霓虹光效
- **芯片元素**：芯片引脚图标、十六进制编号、电路板网格背景
- **动态交互**：技能进度条动画、悬停发光效果、侧边导航滚动追踪
- **全响应式**：桌面端 / 平板 / 手机自动适配

---

## 🚀 快速启动

### 环境要求

- **Node.js** >= 16.x
- **npm** >= 7.x（随 Node.js 一起安装）

### 安装依赖

```bash
cd semiconductor-resume
npm install
```

### 启动开发服务器

```bash
npm run dev
```

启动后浏览器访问 **http://localhost:5173/** 即可预览，修改代码后页面会自动热更新。

### 构建生产版本

```bash
npm run build
```

构建产物输出到 `dist/` 目录，可直接部署到任何静态服务器。

### 预览生产构建

```bash
npm run preview
```

在本地启动一个服务器预览生产构建的效果。

---

## 📂 项目结构

```
semiconductor-resume/
│
├── index.html                  # HTML 入口文件
├── package.json                # 项目依赖与脚本配置
├── vite.config.js              # Vite 构建配置
│
├── public/
│   └── favicon.svg             # 芯片引脚风格网站图标
│
└── src/
    ├── main.js                 # Vue 应用入口，挂载根组件
    ├── style.css               # 全局样式（CSS变量、主题色、滚动条、背景等）
    ├── App.vue                 # 根组件（侧边导航 + 各区块组合 + 页脚）
    │
    ├── data/
    │   └── resumeData.js       # ★ 简历数据配置文件（唯一需要编辑的文件）
    │
    └── components/
        ├── SectionTitle.vue        # 通用章节标题组件（带图标 + 装饰线）
        ├── HeroHeader.vue          # 顶部英雄区（姓名、职位、座右铭、联系方式）
        ├── AboutSection.vue        # 个人简介区块
        ├── SkillsSection.vue       # 技能展示区块（分类 + 进度条）
        ├── ExperienceSection.vue   # 工作经历区块（时间线布局）
        ├── EducationSection.vue    # 教育背景区块
        ├── ProjectsSection.vue     # 项目经历区块（卡片布局）
        └── CertificationsSection.vue # 证书荣誉与语言能力区块
```

---

## 📝 各文件详细说明

### 根目录文件

| 文件 | 说明 |
|------|------|
| `index.html` | 网页 HTML 入口，定义了页面标题、meta 信息，并引入 Vue 应用 |
| `package.json` | npm 项目配置，包含依赖列表和 `dev`/`build`/`preview` 脚本命令 |
| `vite.config.js` | Vite 构建工具配置，定义开发服务器和打包行为 |

### `public/` 目录

| 文件 | 说明 |
|------|------|
| `favicon.svg` | 自定义 SVG 网站图标，设计为芯片引脚造型，与科技主题一致 |

### `src/` 核心文件

| 文件 | 说明 |
|------|------|
| `main.js` | Vue 应用入口文件，创建 Vue 实例并挂载到 `#app`，引入全局样式 |
| `style.css` | 全局样式表，定义了 CSS 变量（主题色、字体色等）、背景渐变、滚动条样式、选中高亮、响应式字体缩放等 |
| `App.vue` | 根组件，组合所有区块组件，实现侧边导航栏（滚动追踪高亮）和页脚 |

### `src/data/` 数据目录

| 文件 | 说明 |
|------|------|
| `resumeData.js` | **★ 核心配置文件** — 所有简历内容集中在此，前端自动读取并渲染。详见下方 [填写指南](#-填写指南) |

### `src/components/` 组件目录

| 组件 | 说明 |
|------|------|
| `SectionTitle.vue` | 通用章节标题，接收 `title` 和 `icon` 属性，渲染带图标和装饰线的标题 |
| `HeroHeader.vue` | 顶部英雄区，展示姓名、职位、座右铭、当前状态，以及联系方式（邮箱/电话/GitHub/LinkedIn等） |
| `AboutSection.vue` | 个人简介，接收字符串数组自动分段展示，空数组时自动隐藏 |
| `SkillsSection.vue` | 技能展示，按分类分组，每个技能有名称和等级(0-100)，自动渲染动画进度条 |
| `ExperienceSection.vue` | 工作经历，时间线布局，每段经历包含职位、公司、时间、描述、技术标签 |
| `EducationSection.vue` | 教育背景，展示学位、学校、时间、描述，支持多条记录 |
| `ProjectsSection.vue` | 项目经历，卡片式布局，展示项目名、角色、描述、技术标签 |
| `CertificationsSection.vue` | 证书荣誉与语言能力，证书以十六进制编号列表展示，语言以标签形式展示 |

---

## ✏️ 填写指南

**你只需要编辑一个文件**：`src/data/resumeData.js`

该文件导出一个 JavaScript 对象，各字段说明如下：

### 1. `basic` — 基本信息

```js
basic: {
  name: '你的姓名',           // 显示在顶部英雄区
  title: '你的职位',          // 如：高级存储芯片设计工程师
  motto: '你的座右铭',        // 一句话介绍
  status: '当前状态',         // 如：在职 / 开放机会
}
```

### 2. `contact` — 联系方式

```js
contact: {
  email: 'your@email.com',    // 邮箱
  phone: '+86 138-xxxx-xxxx', // 电话
  location: '城市',           // 所在地
  github: 'https://github.com/xxx',  // GitHub（留空则不显示）
  linkedin: '',                       // LinkedIn（留空则不显示）
  website: '',                        // 个人网站（留空则不显示）
}
```

> 💡 任何字段留空字符串 `''`，前端自动隐藏对应图标和链接。

### 3. `about` — 个人简介

```js
about: [
  '第一段介绍...',
  '第二段介绍...',
  // 数组中每个元素渲染为一个段落，空数组则隐藏整个区块
]
```

### 4. `skills` — 技能展示

```js
skills: [
  {
    category: '分类名称',      // 如：芯片设计
    items: [
      { name: '技能名', level: 90 },   // level 为 0-100 的整数
      { name: '另一技能', level: 75 },
    ]
  },
  // 可添加更多分类...
]
```

> 💡 `level` 会自动渲染为带动画的进度条。

### 5. `experience` — 工作经历

```js
experience: [
  {
    position: '职位名称',
    company: '公司名称',
    period: '2020.06 - 至今',
    description: '工作描述...',
    tags: ['DDR5', 'NAND Flash'],   // 技术标签
  },
  // 可添加更多经历...
]
```

### 6. `education` — 教育背景

```js
education: [
  {
    degree: '学位',            // 如：硕士 / 电子科学与技术
    school: '学校名称',
    period: '2016.09 - 2020.06',
    description: '描述...',
  },
]
```

### 7. `projects` — 项目经历

```js
projects: [
  {
    name: '项目名称',
    role: '你的角色',
    description: '项目描述...',
    tags: ['技术标签1', '技术标签2'],
  },
]
```

### 8. `certifications` — 证书荣誉

```js
certifications: [
  '证书名称1',
  '证书名称2',
  // 字符串数组，留空 [] 则隐藏整个区块
]
```

### 9. `languages` — 语言能力

```js
languages: [
  { name: '中文', level: '母语' },
  { name: '英语', level: '流利 (CET-6)' },
  // 留空 [] 则隐藏语言区块
]
```

---

## 🎨 自定义主题

如需修改主题配色，编辑 `src/style.css` 中的 CSS 变量：

```css
:root {
  --bg-primary: #0a0e17;       /* 主背景色 */
  --bg-secondary: #0d1925;     /* 次背景色 */
  --accent: #00d4ff;           /* 主题强调色（青色） */
  --accent-dim: #006688;       /* 强调色暗色版 */
  --text-primary: #e8f0f8;     /* 主文字色 */
  --text-secondary: #a8b8c8;   /* 次文字色 */
  --text-muted: #5a6a7a;       /* 弱化文字色 */
  --card-bg: rgba(13, 25, 42, 0.7);  /* 卡片背景 */
  --border-color: rgba(0, 212, 255, 0.12);  /* 边框色 */
}
```

---

## 📦 部署

### 静态服务器部署

```bash
npm run build
# 将 dist/ 目录上传到你的服务器即可
```

### GitHub Pages 部署

1. 在 `vite.config.js` 中设置 `base` 为你的仓库名：
   ```js
   export default defineConfig({
     base: '/your-repo-name/',
   })
   ```
2. 构建并推送到 GitHub，启用 Pages 即可

### Vercel / Netlify 部署

直接连接 GitHub 仓库，框架选择 Vue.js，自动构建部署。

---

## 🛠️ 技术栈

| 技术 | 用途 |
|------|------|
| [Vue 3](https://vuejs.org/) | 前端框架（Composition API + `<script setup>`） |
| [Vite](https://vitejs.dev/) | 构建工具（极速开发体验） |
| CSS3 | 自定义样式（CSS变量、渐变、动画、Grid/Flex布局） |

---

## 📄 License

MIT License — 自由使用、修改和分发。