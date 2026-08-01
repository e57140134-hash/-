# EAT GitHub Pages 部署包

这是可直接用于 GitHub Pages 的最新版本。

## 文件结构

```text
index.html                 GitHub Pages 默认首页
frame-14.html              初始页面备用入口
frame-17.html              推荐结果与交互页面
css/frame-14.css           初始页面样式
css/frame-17.css           结果页面样式
js/frame-17.js             结果页交互逻辑
assets/images/             JPG、PNG 图片资源
assets/svg/                SVG 资源
README.md                  本说明
```

## 部署方法

1. 解压完整部署包。
2. 把文件夹内的全部内容上传到 GitHub 仓库根目录，不要只上传 ZIP 文件。
3. 在仓库的 `Settings > Pages` 中选择发布分支和根目录 `/ (root)`。
4. 等待部署完成后打开 GitHub Pages 提供的站点链接。

根链接会自动打开 `index.html`，不会再因为缺少默认首页而显示 404。

## 注意事项

- 不要改变 `assets`、`css`、`js` 文件夹之间的相对位置。
- GitHub Pages 区分文件名大小写。
- 本项目不需要构建工具或服务器，可作为静态站点直接发布。
