# 六级写译 · 2026.12

手机优先的六级写作与翻译备考页。纯静态，无构建，无依赖。

## 结构

```
index.html          入口（手机视口、底部三键）
assets/style.css    移动端样式
assets/app.js       路由 + 渲染 + 关键词卡片
data/content.js     全部内容（唯一需要改的文件）
```

## 页面

| 路由 | 内容 |
|---|---|
| `#/w` | 写作列表（机构押题 / 扩展 / 真题参照） |
| `#/w/W1` | 写作详情：题目 → 论点 → 关键词 → 素材 → 范文 → 可复用句式 |
| `#/t` | 翻译列表 |
| `#/t/T1` | 翻译详情：关键词表 → 例句 → 万能模板 |
| `#/cards` | 关键词卡片（跨主题，可打乱） |
| `#/cards/T1` | 只背某个主题的关键词 |

详情页底部有「背这 N 个关键词 →」，直接进该主题的卡片组。卡片页记住上次的筛选范围。

## 加内容

只改 `data/content.js`。

写作主题：

```js
{ id:"W2", title:"独立思考", cat:"青年成长与能力", star:3, kind:"org",
  judged:"为什么押它",
  prompts:[{ en:"题干英文原句", type:"能力型", angle:"独立思考" }],
  points:[{ en:"英文论点一句", zh:"中文释义" }],
  words:[{ en:"critical thinking", zh:"批判性思维" }],
  materials:[{ text:"素材中文", note:"用法" }],
  essay:{ paras:["段一","段二","段三"], skeleton:["骨架句"], reusable:["可复用句式"] } }
```

翻译主题：

```js
{ id:"T2", title:"全民健身", cat:"社会民生与治理", star:2, kind:"org",
  judged:"为什么押它",
  words:[{ cat:"政策与概念", en:"Fitness for all", zh:"全民健身" }],
  sentences:[{ type:"开头句", en:"...", zh:"..." }],
  template:{ open:"...", close:"..." } }
```

`words` 是卡片池的唯一来源，按英文小写去重。翻译每条带 `cat`（背面当副标题），写作不带则退回显示主题名。

## 部署到 GitHub Pages

已部署：<https://htedot.github.io/cet6/>

### 更新内容（本机 git push 不通时用这个）

这台机器直连 github.com 的 git over HTTPS 会被 reset，`git push` 走不通。改内容后运行：

```powershell
cd E:\hahaha\cet6
powershell.exe -NoProfile -ExecutionPolicy Bypass -File deploy.ps1
```

脚本把整个目录通过 GitHub Contents API 逐个文件覆盖上去，等于一次全量同步。改完 `data/content.js` 跑一次，一两分钟后刷新网页即可。

### 首次部署（换机器时参考）

```bash
cd E:\hahaha\cet6
git init
git add .
git commit -m "cet6 writing & translation tool"
git branch -M main
git remote add origin https://github.com/<USER>/<REPO>.git
git push -u origin main
```

然后仓库 Settings → Pages → Source 选 `Deploy from a branch` → `main` / `/ (root)` → Save。

等 1 分钟，访问：

```
https://<USER>.github.io/<REPO>/
```

改动后 `git push` 会自动重新发布。

## 注意

- 全部用相对路径（`assets/...`），所以放在 `/REPO/` 子路径下也能正常加载。
- hash 路由（`#/w/W1`）不需要服务器 rewrite，静态托管直接用。
- `.nojekyll` 已放好，避免 GitHub 的 Jekyll 处理干扰。
- 文件名全小写，避免大小写敏感的文件系统出错。
- 国内直连 `github.io` 可能慢或不通，届时把同一个仓库接到 Cloudflare Pages 或 Vercel 即可，代码不用改。