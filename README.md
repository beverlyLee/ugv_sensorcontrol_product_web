# ugv_sensorcontrol_product_web

「基于 UGV 与 GNSS 的多视角深度相机数据同步定点自动采集」系统产品展示网站。

## 站点结构

```
index.html            语义化页面结构
css/
  tokens.css          设计令牌（颜色 / 字阶 / 间距 / 圆角 / 动效）
  styles.css          站点样式与响应式
js/
  main.js             交互（导航 / 演示章节切换 / Toast）
assets/
  favicon.svg         站点图标
docs/                 设计规范与内部资料（不参与网站展示）
```

## 本地预览

```bash
python3 -m http.server 8000
# 打开 http://localhost:8000/
```

## 部署到 GitHub Pages

仓库 Settings → Pages → Source 选 `main` 分支 / `/(root)`，保存后访问：
`https://beverlyLee.github.io/ugv_sensorcontrol_product_web/`

如需 `https://beverlyLee.github.io/` 短地址，将本站文件放入同名仓库 `beverlyLee.github.io` 并启用 Pages。

## 待接入内容

- 软件下载链接、使用文档链接（当前为占位）
- 演示视频、真实采集样例图、点云效果图
