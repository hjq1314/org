# MySite · 多页面静态站点模板

苹果风浅色渐变、毛玻璃卡片、柔和动效；综合首页（展示 + 下载 + 表单），可直接部署到 GitHub Pages。

## 一、目录结构

```
my-website/
├─ index.html            # 首页：Hero / 特性 / 项目展示 / CTA
├─ about.html            # 关于：站点定位、目录与文件类型说明、脉络
├─ download.html         # 下载：Release 文件下载列表（链接占位）
├─ contact.html          # 联系：内嵌第三方智能表单（链接占位）
├─ favicon.svg           # 网站小图标（矢量，替代 favicon.ico）
├─ README.md             # 本说明
├─ css/
│  ├─ main.css           # 变量 / 重置 / 导航 / 按钮 / 排版 / 动效
│  └─ components.css     # Hero / 卡片 / 特性 / 下载 / 表单 / 时间线
├─ js/
│  ├─ main.js            # 导航高亮 / 滚动入场 / 页脚年份
│  └─ projects.js        # 读取 JSON 渲染项目卡片（含兜底数据）
├─ assets/
│  ├─ img/               # 图片与矢量图标（logo.svg / hero.svg）
│  ├─ font/              # 字体文件目录（含接入说明）
│  ├─ media/             # 音视频目录（含引用说明）
│  └─ data/
│     ├─ projects.json   # 项目列表数据
│     └─ sample.csv     # CSV 数据示例
└─ downloads/            # 少量随仓库分发的小文件（含说明）
```

## 二、涉及的文件类型

| 类型 | 用途 | 位置 |
| --- | --- | --- |
| HTML | 页面骨架 | 根目录 4 个页面 |
| CSS | 外观、布局、响应式 | `css/` |
| JavaScript | 交互与数据渲染 | `js/` |
| SVG | 矢量图标 / 配图 | `assets/img/` |
| PNG / JPG / WebP | 位图图片（按需放入 `assets/img/`） | — |
| WOFF2 / TTF / OTF | 网页字体 | `assets/font/` |
| JSON / CSV | 前端可读数据 | `assets/data/` |
| MP3 / MP4 | 音视频 | `assets/media/` |
| PDF / TXT / ZIP | 下载产物（大文件走 Release） | `downloads/` / Release |

## 三、部署到 GitHub Pages

1. 新建仓库（公开 Public，免费账号 Pages 要求公开）。
2. 把整套 `my-website` 内的文件上传到仓库根目录，保持相对路径不变。
3. 仓库 → `Settings` → 左侧 `Pages`：
   - Source：`Deploy from a branch`
   - Branch：`main`，文件夹：`/(root)`
   - 保存，等待数分钟发布。
4. 发布完成后，页面顶部会给出站点地址。

## 四、需要你自己替换的占位

### 1. Release 下载链接（download.html）
当前为占位格式，发布 Release 后替换 `<a>` 的 `href`：

```
最新版固定直链：
https://github.com/你的用户名/仓库名/releases/latest/download/文件名

指定版本：
https://github.com/你的用户名/仓库名/releases/download/v1.0.0/文件名
```

限制：单文件 ≤ 2 GB；单个 Release 附件 ≤ 1000 个。

### 2. 表单嵌入地址（contact.html）
把 `<iframe id="form-frame">` 的 `src` 换成你自己表单的嵌入地址
（WPS 智能表单 / 问卷星 / 金数据等）。
跨域 iframe 内部样式无法用本站 CSS 修改；高度需在表单侧开启自适应，
否则只能预留固定高度（当前在 `components.css` 中为 `min-height: 720px`）。

## 五、关键限制（务必知晓）

- 纯静态页面**不能**直接把用户提交的数据写进仓库，也**不能**自动上传到 Release；
  表单提交的数据保存在第三方表单后台，需登录对应平台查看 / 导出。
- 免费账号私有仓库无法开启 Pages；Pro 私有仓库可开 Pages，但站点默认仍对外公开。
- 删除 Release 附件后，CDN 缓存的链接短时间内可能仍可访问，等待缓存过期即可。

## 六、本地预览

在 `my-website` 目录启动一个静态服务器即可，例如：

```
python3 -m http.server 8000
```

浏览器打开 `http://localhost:8000`。
（直接双击 HTML 打开时，`fetch` 读取 JSON 可能被浏览器拦截，此时项目卡片会使用脚本内置兜底数据。）
