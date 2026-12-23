# 大田植物三维采集系统 · 产品展示网站

展示「基于 UGV 与 GNSS 的多视角深度相机数据同步定点自动采集」系统的产品主页。

## 站点结构

```
index.html              页面结构
css/
  tokens.css            设计令牌（颜色 / 字阶 / 间距 / 圆角 / 动效）
  styles.css            站点样式与响应式
js/
  main.js               交互（导航 / 演示章节切换 / Toast）
assets/
  favicon.svg           站点图标
  ...                   ← 后续真实素材放这里（见下表）
docs/                   设计规范与内部资料（不参与网站展示）
```

## 本地运行

```bash
python3 -m http.server 8000
# 打开 http://localhost:8000/
```

直接双击 `index.html` 也能打开；用本地服务更规范。

---

## 材料集齐后放哪里

所有真实素材统一放 `assets/` 目录，然后在 `index.html` 对应位置替换占位。

| 材料 | 放到 | 在 `index.html` 替换哪里 |
|---|---|---|
| 演示视频 | `assets/demo.mp4` | 演示区 `<div class="video" id="videoStage">` 内，用 `<video>` 替换占位与播放按钮 |
| 首屏主视觉（真实采集/点云图） | `assets/hero.png` | 首屏 `<div class="visual">` 内，用 `<img>` 替换 `.scene` SVG |
| 彩色图像样例 | `assets/sample-rgb.png` | 数据产物「彩色图像」卡 `<div class="thumb">` 内 |
| 深度图像样例 | `assets/sample-depth.png` | 数据产物「深度图像」卡 `<div class="thumb">` 内 |
| IMU 数据样例图 | `assets/sample-imu.png` | 数据产物「惯性数据」卡 `<div class="thumb">` 内 |
| 点云重建效果图 | `assets/sample-pointcloud.png` | 数据产物「三维点云」卡 `<div class="thumb">` 内 |
| 软件安装包 / 下载页 | 外部链接或 `assets/` 安装包 | 结尾 CTA「下载软件」按钮 `href="#"` |
| 使用文档 | 外部链接或 `docs/使用说明.pdf` | 结尾 CTA「使用文档」按钮 `href="#"` |

> 建议图片用 WebP/压缩 PNG，单张控制在 300KB 内；视频建议 H.264 MP4。

目前页面用纯 SVG 与中性占位，不暴露项目进度。素材到位直接替换即可，无需改样式。

---

## 发布到 GitHub Pages

仓库 **Settings → Pages → Source** 选分支（如 `dev` 或 `main`）/ `/(root)`，保存后等待 1–2 分钟：

- 项目仓库地址：`https://beverlyLee.github.io/ugv_sensorcontrol_product_web/`
- 用户主站地址：`https://beverlyLee.github.io/`（把本站文件放入同名仓库 `beverlyLee.github.io`）

## 关于网址名称

GitHub Pages 提供两类地址，**不是只能叫 `beverlyLee.github.io`**：

1. **用户主站** `用户名.github.io`：一个账号**仅有一个**，仓库名必须严格等于 `beverlyLee.github.io`，所以这个短地址是固定的（改名字需改 GitHub 用户名，不推荐）。
2. **项目站** `用户名.github.io/仓库名`：每个仓库一个，可随意命名仓库改路径，如 `beverlyLee.github.io/ugv_sensorcontrol_product_web/`。
3. **自定义域名**：可绑定自有域名（如 `www.your-lab.com`），在 Pages 设置里填域名并配置 DNS/CNAME，完全替代 github.io 显示。

想换短地址里的 `beverlyLee`，只能改 GitHub 账号名；想换好看的网址，推荐绑自定义域名。
