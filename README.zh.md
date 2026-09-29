<h3 align="center">
	<img src="https://raw.githubusercontent.com/catppuccin/catppuccin/main/assets/logos/exports/1544x1544_circle.png" width="100" alt="Logo"/><br/>
	<img src="https://raw.githubusercontent.com/catppuccin/catppuccin/main/assets/misc/transparent.png" height="30" width="0px"/>
	DeepSeek Harness 的 <a href="https://github.com/deepseek-ai/deepseek-harness">Catppuccin</a> 主题
	<img src="https://raw.githubusercontent.com/catppuccin/catppuccin/main/assets/misc/transparent.png" height="30" width="0px"/>
</h3>

<p align="center">
	<a href="https://github.com/zhijun-dai/Catppuccin-dsh-theme/stargazers"><img src="https://img.shields.io/github/stars/zhijun-dai/Catppuccin-dsh-theme?colorA=363a4f&colorB=b7bdf8&style=for-the-badge"></a>
	<a href="https://github.com/zhijun-dai/Catppuccin-dsh-theme/issues"><img src="https://img.shields.io/github/issues/zhijun-dai/Catppuccin-dsh-theme?colorA=363a4f&colorB=f5a97f&style=for-the-badge"></a>
	<a href="https://github.com/zhijun-dai/Catppuccin-dsh-theme/contributors"><img src="https://img.shields.io/github/contributors/zhijun-dai/Catppuccin-dsh-theme?colorA=363a4f&colorB=a6da95&style=for-the-badge"></a>
	<a href="https://www.npmjs.com/package/dsh-catppuccin"><img src="https://img.shields.io/npm/v/dsh-catppuccin?colorA=363a4f&colorB=a6da95&style=for-the-badge"></a>
	<a href="https://www.npmjs.com/package/dsh-catppuccin"><img src="https://img.shields.io/npm/dt/dsh-catppuccin?colorA=363a4f&colorB=f5a97f&style=for-the-badge"></a>
</p>

<p align="center">
	<a href="README.md">English</a> | 中文
</p>

<p align="center">
	<img src="assets/preview.webp" width="100%" alt="Catppuccin 四主题下的 DeepSeek Harness"/>
</p>

## 目录

- [简介](#简介)
- [特性](#特性)
- [预览](#预览)
- [安装](#安装)
- [使用](#使用)
- [全局字体](#全局字体)
- [常见问题](#常见问题)
- [工作原理](#工作原理)
- [💝 致谢](#-致谢)

## 简介

🐱 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness)
的 [Catppuccin](https://github.com/catppuccin/catppuccin) 主题插件——一个包同时适配
**Web GUI**（`dsh web`）、**DSH Desktop** 与 **dsh-TUI** 终端：

- **Web / 桌面端**：整个界面用官方 26 色粉彩盘的 token 重新上色。
- **dsh-TUI**：四套官方主题色板安装时自动同步到 `~/.dsh-tui/themes/`。

内置 Catppuccin 四个风味——**Latte**、**Frappé**、**Macchiato**、**Mocha**——
接入官方主题系统，与内置浅色 / 深色 / 跟随系统平级，在 **设置 → 常规 → 外观**
下方提供一行 **Catppuccin** 一键切换。选择自动保存、重启自动恢复；
切回**默认**即逐像素还原内置外观，卸载零残留。

## 特性

- 🎨 **完整的 Catppuccin 颜色**——每个值都是官方色盘颜色（或色盘内混色），
  界面没有默认的 DeepSeek 蓝灰。颜色走主题系统自己的 token 通道，
  凡是用 token 上色的元素都会跟着风味走。
- 💻 **dsh-TUI 终端主题**——一条命令装进终端客户端，启动自动同步四套主题，
  见 [安装 · dsh-TUI](#dsh-tui-终端主题)。
- 🔤 **全局字体**——界面里所有文字（含菜单与代码）统一走一条可编辑的字体栈
  （`JetBrains Maple Mono`，回退 `Maple Mono`），带本机安装检测与实时预览，
  见 [全局字体](#全局字体)。
- 🧠 **记住你的选择**——重启自动恢复，宿主重新断言偏好也不丢；
  关闭时还原你原本的浅色 / 深色偏好，而不是强制"跟随系统"。
- 🗄️ **双层持久化**——DSH Desktop 每次启动换随机端口、localStorage 清空，
  选择依然从 `$DSH_HOME` 恢复。
- ⚙️ **零侵入**——只碰颜色和字体：不注入任何组件级 CSS，不改圆角、阴影、
  透明度、材质，也不给外壳加多余控件。切回**默认**逐像素还原，卸载零残留。

## 范围

这个插件只做两件事：**上色**（四套色板注册进内置主题系统）和**换字体**
（一条全局字体栈）。它不改外壳设计：早期版本还带玻璃拟态层、粉彩光效层、
组件级染色规则和 npm 更新检查，这四项已全部删除，DSH 原本的设计
（圆角、阴影、半透明、间距、布局）原样保留。浏览器端唯一安装的样式表就是
字体表——一张构造 `CSSStyleSheet`，不会往 `<head>` 里插任何东西——
里面只有 `font-family` 取值和外壳的五个字体 token。

## 预览

四个风味在 DeepSeek Harness 中的实际效果（文首大图为四主题合成）：

<details>
<summary>🌻 Latte（浅色）</summary>
<img src="assets/latte.webp"/>
</details>
<details>
<summary>🪴 Frappé（深色）</summary>
<img src="assets/frappe.webp"/>
</details>
<details>
<summary>🌺 Macchiato（深色）</summary>
<img src="assets/macchiato.webp"/>
</details>
<details>
<summary>🌿 Mocha（深色）</summary>
<img src="assets/mocha.webp"/>
</details>

## 安装

从 GitHub 安装（推荐——始终最新）：

```sh
dsh plugin --profile web add github:zhijun-dai/Catppuccin-dsh-theme
```

从 npm 安装：

```sh
dsh plugin --profile web add dsh-catppuccin
```

> 💡 npm 版本可能比 GitHub 滞后一点。想要最新版用上面的 GitHub 安装
> （可用 `#分支名` 锁定分支）。

DSH Desktop 用户装到桌面 profile：

```sh
dsh plugin --profile desktop add dsh-catppuccin
```

### dsh-TUI 终端主题

同一个包也会把四套 Catppuccin 主题同步进 dsh-TUI。装进 TUI profile，
首次启动即生效：

```sh
dsh plugin --profile dsh-tui add dsh-catppuccin
```

在 TUI 里切换：`/theme catppuccin-mocha`。

> 💡 如果你同时用 Web / Desktop 和 dsh-TUI，装到 web profile 也会在每次
> 启动时保持 TUI 主题同步，无需二次安装。磁盘上没有 `~/.dsh-tui`？
> 严格 no-op，不会创建任何东西。

装完重启 web 服务：

```sh
dsh web
```

## 使用

打开 Web UI，进入 **设置 → 常规**，选择四个 Catppuccin 风味之一
（选「默认」恢复内置外观）。选择按浏览器保存，启动时自动恢复。

## 全局字体

同一行里还有一块 **全局字体**：把界面上所有文字——外壳、菜单、Markdown，
以及代码——统一到一条可编辑的字体栈，替换掉 DSH 原本混用的系统无衬线、
代码字体和品牌字体。

| 字段 | 默认值 | 说明 |
| --- | --- | --- |
| 主字体 | `JetBrains Maple Mono` | JetBrains Mono 与 Maple Mono 的合并版，自带中文，所以界面和代码共用一个字体栈，不需要单独的代码字体。 |
| 回退字体 | `Maple Mono` | 主字体缺失或缺字形时使用。 |
| 内置回退链 | `Maple Mono NF`、`Maple Mono Normal NF CN`、`ui-monospace`、`SFMono-Regular`、`Consolas`、`PingFang SC`、`Microsoft YaHei`、`monospace` | Maple Mono 安装包实际注册的族名（Windows 包注册的是 `Maple Mono Normal NF CN`，所以裸名 `Maple Mono` 不是每台机器都有），之后是平台等宽链。 |

两个字体名都可编辑，输入即时生效；**恢复默认字体** 把上面两个名字写回去。
这一块还给出：

- **本机检测**——按名字给出安装徽标。浏览器只能告诉你这台机器真正解析到了什么，
  所以检测用 canvas 度量与三个通用基线对比；当手填的回退名在本机未注册、
  但回退链里的别名命中时，徽标会写「未安装（回退链已覆盖）」而不是当成缺失，
  并在下面写出真正命中的族名。
- **字体预览**——用生成的字体栈渲染的示例文字。
- **字体栈**——最终生成的完整 `font-family` 值。

生效方式走 CSSOM，而不是注入 `<style>` 元素；两层都由同一个
`html[data-dsh-font="on"]` 属性开关控制，所以开关只是一次属性翻转，不重写样式表：

1. **内联 token 层**——把外壳自己的字体变量（`--dsw-font-family`、
   `--dsw-font-family-brand`、`--ds-font-family-code`，以及文档预览用的
   `--dsw-font`、`--dsw-font-mono`）以 `<html>` 和 `<body>` 上的内联
   `!important` 自定义属性写入。内联自定义属性会继承进 shadow tree，
   并且优先于外壳样式表和主题呈现器自己写的内联 token，所以外壳用 `font:`
   简写拼出来的一切都会跟随；如果主题重绘时把它改写回去，
   一个小型 mutation 监听会把它抢回来；
2. **强制层**——一张构造样式表（`document.adoptedStyleSheets`）带上同样的
   token 规则，并对每个元素加 `font-family: … !important`，特异性高于任何
   class/id 级规则，兜住那些写死字体族或内联设置字体的组件；
   它同时会被适配进文档里出现的每个 shadow root。

这两条通道都是 CSSOM 写入：与 `<style>` 元素不同，它们不受 `style-src` 管辖，
所以即使窗口拒绝内联样式——那会让基于元素的实现在配色照常生效的情况下字体静默失效——
字体也不会掉。只有在不支持构造样式表的环境里才回退到那一个 `<style>` 元素。

SVG、canvas、图片、视频、iframe 和 pdf.js 的文字层保持自己的字体：
它们画的是图形而不是文字，而 PDF 文字层必须保留文档自身的度量，
否则选择框会和下面的画布错位。

字体必须装在电脑上——浏览器不会自带字形，插件也不打包、不下载任何字体文件。
关掉开关会逐像素还原内置字体栈；字体选择与主题一样双层持久化
（localStorage + `$DSH_HOME` 状态文件）。

## 常见问题

**Q：装完在设置里看不到 Catppuccin 行？**

确认装进了 `dsh web` 实际使用的 profile（上面的 `--profile web`），
装完重启 `dsh web`。

**Q：选择是怎么记住的？**

存两层：浏览器 `localStorage`（即时）+ Desktop 场景下 `$DSH_HOME`
下的小文件（耐久）——所以重启、切模型、Desktop 换端口都不丢。
你在内置外观行显式选的浅色 / 深色永远优先。

**Q：怎么升级？**

重跑一次安装命令（会拉到最新版），从仓库检出运行的直接 `git pull`，
然后重启 `dsh web`。插件自身不发起任何网络请求，所以没有应用内升级按钮。

**Q：配色生效了，但字体没变？**

先看设置行里的 **本机检测**：如果主字体那枚徽标是「未检测到」，
说明这台机器没有注册这个族名，换一个实际装了的名字即可（Windows 上 Maple Mono
安装包注册的是 `Maple Mono Normal NF CN`，裸名 `Maple Mono` 常常不存在）。

如果主字体明明装了却没生效，多半是窗口还在跑旧版插件包：插件包只在页面加载时抓取，
**按一次 Ctrl+R 刷新窗口**（会话记录不会丢）。DSH Desktop 窗口无法附加调试器，
所以插件每次生效都会把自己的状态写进 `localStorage["dsh-catppuccin:font-diag"]`，
用 `tools/app-check.ps1` 可以把这份报告读出来定位。

## 工作原理

主题定义由官方 [catppuccin/palette](https://github.com/catppuccin/palette)
的 `palette.json` 生成（不手改色值）。`scripts/gen-themes.mjs` 把每个风味的
26 个 Catppuccin 颜色映射到 dsh `@deepseek-ai/dsh-client-ui-theme` 样式表的
`--dsw-alias-*` token 目录（含 `--shiki-*` 语法高亮色和泄漏的
`--dsw-static-deepseek-*` 静态色），写出 `themes/` 下的逐风味 token 表，
并内嵌进浏览器端 bundle `lib/client.js`。dsh-TUI 主题由
`scripts/gen-tui-themes.mjs` 生成。

全局字体这一层不需要生成步骤：它手写在 `lib/client.tpl.js` 里
（`buildFontCss` / `buildFontStack` / `applyFontState`），随模板一起进入
bundle。它是浏览器端唯一的样式表，而且是以构造 `CSSStyleSheet` 加 `:root`
内联 token 安装的，不是注入 `<style>` 元素——因为目标是 DSH Desktop 窗口，
而那个窗口没有可附加的调试通道，所以这一层刻意只使用不受 `style-src` 管辖、
也不受文档样式表顺序影响的通道。上色那一半完全走主题系统自己的 token 表。
早期版本还带玻璃样式表、光效样式表、组件染色规则和更新检查路由，现在全部删除；
客户端会做一次残留清扫（html 属性、接缝标记、localStorage 键），
所以旧版本跑过的会话也能回到干净状态。两个校验脚本守着结果：

```sh
node tools/verify.mjs      # 离线：在假 DOM 里真实执行生成的 bundle
node tools/verify-gui.mjs  # 真机：无头 Edge + 本机会话 cookie
```

`tools/verify.mjs` 在假 DOM 与假 cordis 上下文里跑生成的客户端 bundle——
启动、每条字体投递通道（构造样式表、内联 token、主题改写监听、
shadow root 适配、拒绝内联样式的外壳）、产物级「最小面」检查
（只声明字体、全产物无阴影 / 渐变 / 模糊）、注入面、持久化、宿主状态水合、
旧残留清扫、设置行的组件树、宿主路由往返；`tools/verify-gui.mjs`
驱动正在运行的 GUI，读取真实 UI 节点的计算字体、用 canvas 度量确认真装了字形，
确认线上 DOM 里没有玻璃 / 光效开关和效果样式表，并点掉再点开设置行里的开关。
两者都不访问外网（只连本机 GUI）。

DSH Desktop 窗口无法附加调试器，所以这一层每次生效都会把自己的状态
（开关、样式表、内联 token、各节点的计算字体、安装探测）写进
`localStorage["dsh-catppuccin:font-diag"]`。`tools/app-check.ps1`
从 Desktop 窗口的 Local Storage 日志里读出这份报告并抓取窗口截图，
Desktop 专有的回归就是这样定位的。

## 💝 致谢

- [zhijun-dai](https://github.com/zhijun-dai)
- [Catppuccin](https://github.com/catppuccin)
- [KinGao294/dsh-skin](https://github.com/KinGao294/dsh-skin) — 本插件的参考实现
- [DeepSeek](https://github.com/deepseek-ai)

<p align="center">
	🏆 已收录于 <a href="https://github.com/awesome-dsh-plugin/awesome-dsh-plugin">Awesome DSH Plugin</a>
</p>

&nbsp;

<p align="center">
	<img src="https://raw.githubusercontent.com/catppuccin/catppuccin/main/assets/footers/gray0_ctp_on_line.svg?sanitize=true" />
</p>

<p align="center">
	Copyright &copy; 2026-present <a href="https://github.com/zhijun-dai" target="_blank">zhijun-dai</a>
</p>

<p align="center">
	<a href="https://github.com/zhijun-dai/Catppuccin-dsh-theme/blob/main/LICENSE"><img src="https://img.shields.io/static/v1.svg?style=for-the-badge&label=License&message=MIT&logoColor=d9e0ee&colorA=363a4f&colorB=b7bdf8"/></a>
</p>
