<h3 align="center">
	<img src="icon.svg" width="72" alt="Snow Palace"/><br/>
	DeepSeek Harness 的 <a href="https://github.com/deepseek-ai/deepseek-harness">Snow Palace</a> 主题
</h3>

<p align="center">
	<a href="https://github.com/snow-palace/dsh-snowpalacetheme/stargazers"><img src="https://img.shields.io/github/stars/snow-palace/dsh-snowpalacetheme?colorA=363a4f&colorB=89b4fa&style=for-the-badge"></a>
	<a href="https://github.com/snow-palace/dsh-snowpalacetheme/issues"><img src="https://img.shields.io/github/issues/snow-palace/dsh-snowpalacetheme?colorA=363a4f&colorB=f5a97f&style=for-the-badge"></a>
	<a href="https://github.com/snow-palace/dsh-snowpalacetheme/contributors"><img src="https://img.shields.io/github/contributors/snow-palace/dsh-snowpalacetheme?colorA=363a4f&colorB=a6da95&style=for-the-badge"></a>
	<a href="https://github.com/snow-palace/dsh-snowpalacetheme/blob/main/LICENSE"><img src="https://img.shields.io/static/v1.svg?style=for-the-badge&label=License&message=MIT&colorA=363a4f&colorB=b7bdf8"></a>
</p>

<p align="center">
	<a href="README.md">English</a> | 中文
</p>

<p align="center">
	<img src="assets/preview.webp" width="100%" alt="Snow Palace 六套初始配色下的 DeepSeek Harness"/>
</p>

## 目录

- [简介](#简介)
- [特性](#特性)
- [范围](#范围)
- [预览](#预览)
- [安装](#安装)
- [使用](#使用)
- [自定义颜色](#自定义颜色)
- [全局字体](#全局字体)
- [常见问题](#常见问题)
- [工作原理](#工作原理)
- [💝 致谢](#-致谢)

## 简介

❄️ **Snow Palace** 是 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness)
的主题与字体插件——一个包同时适配 **Web GUI**（`dsh web`）、**DSH Desktop**
与 **dsh-TUI**：

- **Web / 桌面端**：六套初始配色——**Latte**、**Frappé**、**Macchiato**、
  **Mocha**、**Dracula**、**Dracula 亮色**——注册进内置主题系统，另有一条
  覆盖全部界面文字的全局字体层。每套预设还可以单独调整**强调色**、
  **背景**和**前景**。
- **dsh-TUI**：六套主题在安装时和每次启动时同步到 `~/.dsh-tui/themes/`。

前四套取自官方 [Catppuccin](https://github.com/catppuccin/catppuccin) 的 26
色粉彩盘；Dracula 两套取自官方
[Dracula 规范](https://draculatheme.com/spec)，其中 **Dracula 亮色**就是
Dracula 官方的 Alucard 浅色盘。插件本身独立命名，后续会在这里继续增加新的
配色方案。主题选择、自定义调色和全局字体统一放在插件自己的**设置**页：
打开 **插件 → Snow Palace 主题 → 设置** 即可调整。全新配置默认选中
**Mocha**，正文颜色提到截图里的 `#F8F8F2`（背景 `#1E1E2E`、强调色
`#CBA6F7` 仍是 Catppuccin 原值）。选择自动保存、重启自动恢复；切回
**默认**即逐像素还原内置外观。

## 特性

- 🎨 **完整的配色覆盖**——每个值都来自当前初始配色（或配色内混色），
  界面不会漏出默认的 DeepSeek 蓝灰。颜色走主题系统自己的 token 通道，
  凡是用 token 上色的元素都会跟着当前方案走。
- 🌿 **默认就是 Mocha**——全新配置自动选中 **Mocha**，正文使用截图里的
  `#F8F8F2`，背景 `#1E1E2E` 与强调色 `#CBA6F7` 保持 Catppuccin 原值。
  已有配置保留自己保存的预设；**默认**是一个会被记住的真实选择，
  不会被“默认预设”再次顶掉。
- 🎛️ **每套预设独立调色**——紧凑的颜色面板可分别修改**强调色**、
  **背景**和**前景**。改动通过主题系统的 override API 叠在预设之上，
  不修改初始预设本身；点**恢复预设**即完整还原。见
  [自定义颜色](#自定义颜色)。
- 💻 **dsh-TUI 终端主题**——一条命令装进终端客户端，启动自动同步六套主题，
  见 [安装 · dsh-TUI](#dsh-tui-终端主题)。
- 🔤 **全局字体**——界面里所有文字（含菜单与代码）统一走一条可编辑的字体栈
  （`JetBrains Maple Mono`，回退 `Maple Mono`），带本机安装检测与实时预览，
  见 [全局字体](#全局字体)。
- 🧠 **记住你的选择**——重启自动恢复，宿主重新断言偏好也不丢；
  关闭时还原你原本的浅色 / 深色偏好，而不是强制“跟随系统”。
- 🗄️ **双层持久化**——DSH Desktop 每次启动换随机端口、localStorage 清空，
  选择依然从 `$DSH_HOME` 恢复。
- ⚙️ **零侵入**——只碰颜色和字体：不注入任何组件级 CSS，不改圆角、阴影、
  透明度、材质，也不给外壳加多余控件。切回**默认**逐像素还原，卸载零残留。

## 范围

这个插件只做两件事：**上色**（六套初始配色注册进内置主题系统，并提供
逐预设的三色微调）和**换字体**（一条全局字体栈）。它不改外壳设计：
没有玻璃拟态层、没有粉彩光效层、没有组件级染色规则、没有更新检查。
浏览器端唯一安装的样式表就是字体表——一张构造 `CSSStyleSheet`，不会往
`<head>` 里插任何东西——里面只有 `font-family` 取值和外壳的五个字体
token。

## 预览

六套初始配色在 DeepSeek Harness 中的实际效果（文首大图为六主题合成）：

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
<details>
<summary>🧛 Dracula（深色）</summary>
<img src="assets/dracula.webp"/>
</details>
<details>
<summary>🧛 Dracula 亮色（浅色）</summary>
<img src="assets/dracula-light.webp"/>
</details>

## 安装

> 📦 本包从 GitHub 仓库分发，未发布到 npm，请使用 `github:` 形式安装。
>
> 🧩 0.4.0 使用 DSH 的插件设置接口，要求 DSH `0.4.0-rc.1` 或兼容的更高
> 0.4.x 版本。

从 GitHub 安装（推荐——始终最新）：

```sh
dsh plugin --profile web add github:snow-palace/dsh-snowpalacetheme
```

> 🔁 从 `dsh-catppuccin` 迁移？先移除旧包，避免两个主题插件同时接管字体层：
> `dsh plugin --profile web remove dsh-catppuccin`。

需要可复现的版本时固定 tag 或 commit：

```sh
dsh plugin --profile web add github:snow-palace/dsh-snowpalacetheme#v0.4.0
```

DSH Desktop 用户装到桌面 profile：

```sh
dsh plugin --profile desktop add github:snow-palace/dsh-snowpalacetheme
```

装完重启 web 服务：

```sh
dsh web
```

### dsh-TUI 终端主题

同一个包也会把六套主题同步进 dsh-TUI。装进 TUI profile，首次启动即生效：

```sh
dsh plugin --profile tui add github:snow-palace/dsh-snowpalacetheme
```

在 TUI 里切换：`/theme snowpalace-mocha`，或
`/theme snowpalace-dracula` / `/theme snowpalace-dracula-light`。

> 💡 如果你同时用 Web / Desktop 和 dsh-TUI，装到 web profile 也会在每次
> 启动时保持 TUI 主题同步，无需二次安装。磁盘上没有 `~/.dsh-tui`？
> 严格 no-op，不会创建任何东西。

## 使用

打开 Web UI，进入 **插件 → Snow Palace 主题 → 设置**，在设置页里选六套初始
配色之一（或选**默认**跟随内置外观）。主题选择、自定义颜色和全局字体都已
迁到这个插件自己的设置页，不再占用 DSH 的全局设置。全新配置自动选中
**Mocha**；选择按浏览器和 `$DSH_HOME` 状态文件双重保存，重启、DSH Desktop
换端口都不丢。升级后已有配置会保留保存的预设、自定义颜色和字体选择，
显式选过的**默认**也不会在下次启动被重新换成 Mocha。

## 自定义颜色

在同一设置页中，预设选择器下方是仿 Codex 主题面板的紧凑颜色编辑器，直接
微调当前预设：

<img src="assets/panel-colors.webp" width="100%" alt="Snow Palace 自定义颜色面板：预设选择器、强调色/背景/前景三行以及 WCAG 对比度读数"/>

| 行 | 控制什么 | 会连带推导什么 |
| --- | --- | --- |
| **强调色** | 高亮、选中控件和主要按钮 | 按钮填充/悬停、选中态、Deep diving 文字与扫光、品牌/DeepSeek 色阶、链接、强调分隔线 |
| **背景** | 应用与面板底色 | 层 1/2/3、遮罩、侧栏/菜单/输入框/选择器表面、Markdown 代码块、Toast/Tooltip、遮罩色与代码块背景 |
| **前景** | 主要文字颜色（Mocha 出厂为 `#F8F8F2`） | 次级/三级/说明/弱化文字、边框、滚动条、悬停着色、代码前景与弱化语法色 |

每行都有颜色块和 `#RRGGBB` 输入框，每次按键即时生效。六套预设本身不会被
修改：颜色以**主题 token override 层**的形式叠在当前预设上（调用
`ThemeRuntime.overrideTokens`），因此切到别的预设时这一层会立刻移除，
原预设仍逐像素保持出厂状态。自定义颜色**按预设分别保存**：改 Mocha 的
强调色不影响 Dracula，切回 Mocha 时那一层会自动恢复。

当前预设存在自定义层时，编辑器标题右侧会出现 **已自定义** 徽标和
**恢复预设** 按钮。恢复预设会移除这一层并删除该预设保存的三色，完整还原
初始配色。**默认**使用内置主题，因此不显示颜色编辑器。

只有你真正改过的角色会被覆盖：只改强调色不会重绘预设原本精挑的侧栏和
文字层级；只改背景会推导表面层，但不会悄悄重写文字色阶。编辑器实时显示
前景/背景的 WCAG 对比度，低于 **4.5:1** 时给出提示但不阻止选择——常用
组合应保持可读，最终决定权仍在你。自定义颜色同时保存在 localStorage 和
`$DSH_HOME` 状态文件中，重启后恢复。

## 全局字体

同一个插件设置页里还有 **全局字体** 区块：它把一条可编辑的字体栈应用到
界面里的所有文字——外壳、菜单、Markdown 和代码——取代原本系统无衬线、
代码字体和品牌字的混合。

| 字段 | 默认值 | 说明 |
| --- | --- | --- |
| 主字体 | `JetBrains Maple Mono` | JetBrains Mono + Maple Mono 合并版，带 CJK，一条栈同时覆盖界面与代码，不需要单独的代码字体。 |
| 回退字体 | `Maple Mono` | 主字体缺失或缺字时使用。 |
| 内置尾部 | `Maple Mono NF`、`Maple Mono Normal NF CN`、`ui-monospace`、`SFMono-Regular`、`Consolas`、`PingFang SC`、`Microsoft YaHei`、`monospace` | Maple Mono 实际注册的名字（Windows 安装包注册的是 `Maple Mono Normal NF CN`，裸 `Maple Mono` 并非每台机器都有），再接平台字体链。 |

两个字体字段都可以编辑，每次按键即时生效；**恢复默认字体** 会还原上表
的两个名字。区块还会显示：

- **本机检测**——逐个字体名的安装状态徽章。浏览器只能告诉你这台机器
  实际解析到什么，所以探针用 canvas 度量把字体名和三个通用基线对比；
  当输入的回退名不是已注册字体、但尾部某个别名命中时，徽章会显示
  “回退链已覆盖”，并给出实际命中的字体族。
- **预览**——用最终字体栈绘制的示例文字。
- **字体栈**——完整生成的 `font-family` 值。

生效方式——字体层通过 CSSOM 安装，而不是插入 `<style>` 元素，整体由
`html[data-dsh-font="on"]` 一个属性控制，所以开关只是一次翻转，不会反复
重建样式表：

1. **内联 token**——把外壳自己的字体变量（`--dsw-font-family`、
   `--dsw-font-family-brand`、`--ds-font-family-code`，以及文档预览用的
   `--dsw-font`、`--dsw-font-mono`）以 `!important` 内联自定义属性写到
   `<html>` 和 `<body>` 上。内联自定义属性会继承进 shadow tree，并压过
   外壳样式表和主题呈现器的内联 token 写入，因此外壳用 `font:` 简写
   构建的一切都会跟随；一个小的 mutation watcher 会在主题重绘改写这些
   属性时把它们拿回来；
2. **强制层**——一张构造样式表（`document.adoptedStyleSheets`）携带同样的
   token 规则，并对每个元素施加 `font-family: … !important`，特异性高于
   任何 class / id 级规则，用来兜住硬编码字体族或内联设置字体的组件。
   它也会被注入文档中已经存在的每个 shadow root。

两条通道都是 CSSOM 写入。与 `<style>` 元素不同，它们不受 `style-src`
限制，所以一个拒绝内联样式的窗口——会让基于元素的方案静默失效、但配色
仍然工作——也无法把字体丢掉。构造样式表不可用时，插件回退到那一个
`<style>` 元素。

SVG、canvas、图片、视频、iframe 和 pdf.js 的文字层保留自己的字体：
它们画的是几何而不是排版，PDF 文字层还必须保持文档自身的度量，才能让
选择框和下面的画布对齐。

字体必须安装在这台机器上——浏览器不会自带字形，插件也不打包或下载字体。
关闭开关会精确还原内置字体栈；字体选择和配色一样持久化（localStorage
加 `$DSH_HOME` 状态文件）。

## 常见问题

**Q：装了插件，但找不到主题设置？**

确认装进了 `dsh web` 实际运行的 profile（上面用的是 `--profile web`），
装完重启 `dsh web`。0.3.x 的控件在 **设置 → 通用**；0.4.0 及以后迁到
**插件 → Snow Palace 主题 → 设置**，并要求 DSH `0.4.0-rc.1` 或兼容的更高
0.4.x 版本。升级后如果插件页仍显示旧的 0.3.x bundle，按 **Ctrl+R** 刷新。

**Q：选择是怎么记住的？**

浏览器 `localStorage` 是即时层；桌面端还有 `$DSH_HOME` 下的一份小状态文件，
所以重启、切换模型、Desktop 每次换端口都不会丢。全新配置第一次启动会选中
**Mocha**；只要保存过选择（包括显式选**默认**），后续就按你的选择恢复，
不会被默认预设覆盖。内置外观行里你显式选的浅色 / 深色 / 跟随系统始终优先。

**Q：怎么升级？**

用新的发行标签覆盖旧版本（插件没有发布到包仓库）：

```sh
dsh plugin --profile web add github:snow-palace/dsh-snowpalacetheme#v0.4.0
```

然后重启 `dsh web`。这条命令会更新 profile 里的依赖和 lockfile；已保存的
预设、自定义颜色和字体选择都会保留。如果你是在 checkout 里运行，改成
`git pull` 后重启即可。这个从 GitHub 分发的插件自身不发起更新请求；更新时
重新执行上面的发行标签命令即可，没有应用内更新按钮。

**Q：配色生效了，但字体没变。**

先看插件设置页里的**本机检测**徽章：如果主字体显示*未检测到*，说明这台
机器没有注册这个字体族——换一个已注册的名字（Windows 的 Maple Mono
安装包注册的是 `Maple Mono Normal NF CN`，裸 `Maple Mono` 往往不存在）。

如果主字体确实装了还是没变化，窗口多半还在跑旧的插件 bundle：bundle 只在
页面加载时拉取，**按一次 Ctrl+R**（会话和历史都会保留）。DSH Desktop 窗口
无法附加调试器，所以每次应用也会把字体层的自身状态写到
`localStorage["dsh-snowpalacetheme:font-diag"]`；`tools/app-check.ps1`
会从 Desktop 窗口的 Local Storage 日志里读回这份报告，用于诊断只在桌面端
出现的问题。

## 工作原理

初始配色来自两份官方数据：前四套用
[catppuccin/palette](https://github.com/catppuccin/palette) 的 `palette.json`，
Dracula 两套用 `palette/dracula.json`（按官方
[Dracula 规范](https://draculatheme.com/spec)整理）；主题 JSON 不手改。
`scripts/gen-themes.mjs` 把每套配色的 26 个颜色映射到 DSH
`@deepseek-ai/dsh-client-ui-theme` 样式表里的 `--dsw-alias-*` token 目录
（包括 `--shiki-*` 语法色板和泄漏出来的 `--dsw-static-*` 静态色），把每套
token 表写到 `themes/`，再嵌进浏览器 bundle `lib/client.js`。生成器同时把
Agent 工作时的 **Deep diving** 文字与流光固定到当前主题的强调色，并补齐
状态点、图表紫色阶等漏掉的 token，因此工作动画、弹窗和决策按钮都会跟着
配色走，不再漏出默认蓝色。dsh-TUI 主题由 `scripts/gen-tui-themes.mjs`
生成。

全局字体层不需要生成步骤：它手写在 `lib/client.tpl.js`
（`buildFontCss` / `buildFontStack` / `applyFontState`），随模板进入 bundle。
它是浏览器端唯一的样式表，通过构造 `CSSStyleSheet` 加内联 `:root` token
安装，而不是注入 `<style>`，因为目标是 Desktop 窗口、没有调试通道——
字体层刻意只用 `style-src` 之外、文档自身样式表顺序之外的通道。
颜色部分只走运行时的 token 表。

验证与回归：

```sh
node tools/verify.mjs      # 离线：在假 DOM 里运行生成的 bundle
node --test tests/          # 主题选择生命周期的回归测试
node tools/verify-gui.mjs  # 真实 GUI：无头 Edge + 实时会话 cookie
```

`tools/verify.mjs` 在假 DOM 和 cordis 上下文里执行生成的客户端 bundle——
启动、每条字体投递通道（构造样式表、内联 token、主题重写 watcher、
shadow root 扫描、拒绝内联样式的外壳）、产物级“最小表面”检查
（只允许字体声明，任何地方不得出现 shadow / gradient / blur）、inject 面、
持久化、宿主状态水合、旧残留清扫、插件设置组件树及其仅对本插件显示的过滤、
宿主路由往返。`tests/client.test.mjs` 覆盖主题选择生命周期：保存的配色在
设置重载后存活、显式外观选择压过保存的配色、第三方主题交接、延迟的持久化
水合。`tools/verify-gui.mjs` 驱动运行中的 GUI，打开 Snow Palace 插件自己的
设置页，读取真实 UI 节点的计算字体，用 canvas 度量检查安装状态，并切换
全局字体开关。两个验证器都不碰 npm，除本地 GUI 外不访问网络。

DSH Desktop 窗口无法附加调试器，所以字体层每次应用也会把自己的状态
（开关、样式表、内联 token、计算出的字体族、安装探针）写到
`localStorage["dsh-snowpalacetheme:font-diag"]`。`tools/app-check.ps1`
从 Desktop 窗口的 Local Storage 日志里读出报告并截图，用于诊断只出现在
桌面端的问题。

## 💝 致谢

- [snow-palace](https://github.com/snow-palace) — 维护者
- [zhijun-dai](https://github.com/zhijun-dai) — 本项目由原
  [dsh-catppuccin](https://github.com/zhijun-dai/Catppuccin-dsh-theme) 发展而来
- [Catppuccin](https://github.com/catppuccin) — 四套粉彩初始配色及其官方颜色数据
- [Dracula](https://draculatheme.com) — Dracula 深色盘与用作 Dracula 亮色的 Alucard 浅色盘
- [KinGao294/dsh-skin](https://github.com/KinGao294/dsh-skin) — 本移植参考的主题插件
- [DeepSeek](https://github.com/deepseek-ai)

<p align="center">
	Copyright &copy; 2026-present <a href="https://github.com/snow-palace" target="_blank">snow-palace</a><br/>
	基于 <a href="https://github.com/zhijun-dai" target="_blank">zhijun-dai</a> 的 dsh-catppuccin，MIT 许可。
</p>
