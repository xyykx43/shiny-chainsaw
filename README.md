# 星尘古牌 · 塔罗屋

塔罗交互页面源码：独白 → 森林 → 推门 → 抽牌 → 翻牌 → 按牌意起世界 → 解读。

## 打开
新版从 `index.html` 进入星尘剧场。七张候选牌从 78 张中无放回抽取，点选后揭示正逆位。每张牌有两种选择和结局，票夹仅在本机保存最近 30 场。旧版入口保留在 `classic.html` 和 `book.html`。

新版素材、字体与脚本均在 `nocturne/` 本地加载。剧本按牌序分布于 major、ember、tide 三个 JS 文件，每项依次为牌名、剧名、开场、两项选择、两个结局、正逆位解读、正逆位提示。舞台使用同号 WebP 和 cast 蒙版，愚者单独使用 messenger。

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
