# 星尘古牌 · 塔罗屋

塔罗交互页面源码：独白 → 森林 → 推门 → 抽牌 → 翻牌 → 按牌意起世界 → 解读。

## 打开
浏览器打开 `book.html`（成品入口）。`index.html` 为落地页。

## 结构
| 路径 | 作用 |
| --- | --- |
| `book.html` / `book.js` | 主流程与逻辑 |
| `js/` | 卡牌数据（cards）、牌意（meanings）、抽牌（draw）、状态（state）、存档（store） |
| `css/style.css` | 全部样式 |
| `assets/` | 场景图、牌面、字体 |
| `sw.js` / `manifest.json` | PWA 安装 |
| `demo-*.html`、`ui-v2/v3.html`、`v4/v5/v8.html`、`legacy.html`、`preview.html` | 迭代版本，保留作参考 |

## 说明
单文件打包版见 `m1-two-frames.html`、`m2-blackout.html`。
