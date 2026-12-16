# 星尘剧场 · 云上来信

从 `index.html` 进入。二牌抉择、三牌时间线、五牌深入均支持标准翻牌、二十选牌和解锁后的编号开牌。翻完后自动放映，跳过或散场都会回到完整解读。单牌互动剧保留七选一与分支票夹。

## 新版结构

- `js/` 沿用原 78 张牌序、正逆位、抽牌、牌意、历史和收藏存储格式。旧记录保存在同一站点的浏览器内。
- `ciel/house.js` 管理页面、回看、单牌选择与本地分享图片。历史读取保存的方向和文本，不重新抽牌。
- `ciel/fable.js` 中的 verses 按 1 至 78 顺序对应布景、正位和逆位台词。多牌按位置串联，单牌另读 nocturne 目录中的互动剧本。
- `ciel/paint/` 存放原创牌面 p1 至 p78、12 处舞台布景、透明拱桥和前景道具。人物关节与运镜见 `ciel/play.css`。本地字体为 Noto Serif CJK 子集，许可见 `nocturne/font-license.txt`。
- `python3 ciel/offline.py /path/to/cloud-letter.html` 生成单文件版。核心玩法离线可用，旧站、在线留言仍需网络。文件版和线上版使用不同存储空间。
- `classic.html`、`book.html`、`nocturne.html` 保留原站和前两版演出入口。

## 旧版结构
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
