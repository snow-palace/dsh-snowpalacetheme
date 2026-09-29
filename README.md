<h3 align="center">
	<img src="https://raw.githubusercontent.com/catppuccin/catppuccin/main/assets/logos/exports/1544x1544_circle.png" width="100" alt="Logo"/><br/>
	<img src="https://raw.githubusercontent.com/catppuccin/catppuccin/main/assets/misc/transparent.png" height="30" width="0px"/>
	Catppuccin for <a href="https://github.com/deepseek-ai/deepseek-harness">DeepSeek Harness</a>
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
	<a href="README.zh.md">中文</a>
</p>

<p align="center">
	<img src="assets/preview.webp" width="100%" alt="The four Catppuccin flavors in DeepSeek Harness"/>
</p>

## Table of Contents

- [Intro](#intro)
- [Features](#features)
- [Previews](#previews)
- [Install](#install)
- [Usage](#usage)
- [Global font](#global-font)
- [FAQ](#faq)
- [How it works](#how-it-works)
- [💝 Thanks to](#-thanks-to)

## Intro

🐱 A [Catppuccin](https://github.com/catppuccin/catppuccin) theme plugin for
[DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) — one
package that covers **Web GUI** (`dsh web`), **DSH Desktop** and
**dsh-TUI**:

- **Web / Desktop**: the whole UI recolored from the official 26-color
  pastel palette through the built-in theme tokens.
- **dsh-TUI**: four official theme palettes auto-synced to
  `~/.dsh-tui/themes/` on install.

The four flavors — **Latte**, **Frappé**, **Macchiato**, **Mocha** — plug
into the built-in theme system on a level with the light/dark/system
choices, with a one-click switch row in **Settings → General**. Your choice
is saved automatically and restored on restart, and switching back to
**Default** restores the built-in appearance pixel-perfectly — no leftovers.

## Features

- 🎨 **Full palette coverage** — every value is a Catppuccin palette color
  (or a mix of palette colors); the default DeepSeek blue-gray never shows
  through. The palette travels through the theme runtime's own token surface,
  so each element DSH colors from a token follows the flavor.
- 💻 **dsh-TUI themes** — one install command drops the four themes into
  your terminal client; they auto-sync on every start. See
  [Install · dsh-TUI](#dsh-tui-terminal-themes).
- 🔤 **Global font** — one editable family stack for every piece of text in
  the UI, chrome and code alike (`JetBrains Maple Mono`, falling back to
  `Maple Mono`), with a local-installation probe and a live preview. See
  [Global font](#global-font).
- 🧠 **Choice remembered** — persisted across restarts and re-applied even
  when the host re-asserts its own preference; turning it off restores the
  built-in light/dark choice you had before, not a forced "system".
- 🗄️ **Durable state** — flavor choice survives DSH Desktop's random
  per-launch port where browser localStorage starts empty.
- ⚙️ **Zero intrusion** — colors and fonts are the only things this plugin
  touches: no injected component CSS, no radius, shadow, blur or material
  changes, no extra chrome in the shell. Switching to **Default** restores the
  built-in appearance pixel-identical, and uninstall leaves nothing behind.

## Scope

The plugin deliberately ships exactly two features. It **recolors** (four
palettes registered into the built-in theme runtime) and it **retypes** (one
global font stack). It does not restyle the shell: an earlier build also
carried a glassmorphism layer, a pastel-glow layer, component-level accent
rules and an npm update checker — all four were removed so DSH's shipped
design (radii, shadows, translucency, spacing, layout) stays exactly as it
is. The only stylesheet the browser half installs is the font sheet — a
constructed `CSSStyleSheet`, so nothing is injected into `<head>` — whose sole
declarations are `font-family` values and the five shell font tokens.

## Previews

The four flavors in DeepSeek Harness (headline image above is the
catwalk composite; each flavor below in full):

<details>
<summary>🌻 Latte</summary>
<img src="assets/latte.webp"/>
</details>
<details>
<summary>🪴 Frappé</summary>
<img src="assets/frappe.webp"/>
</details>
<details>
<summary>🌺 Macchiato</summary>
<img src="assets/macchiato.webp"/>
</details>
<details>
<summary>🌿 Mocha</summary>
<img src="assets/mocha.webp"/>
</details>

## Install

From GitHub (recommended — always the latest):

```sh
dsh plugin --profile web add github:zhijun-dai/Catppuccin-dsh-theme
```

From npm:

```sh
dsh plugin --profile web add dsh-catppuccin
```

> 💡 The npm release may lag slightly behind GitHub. For the very latest,
> use the GitHub install above (pin a branch with `#branch-name`).

For DSH Desktop, target the desktop profile:

```sh
dsh plugin --profile desktop add dsh-catppuccin
```

### dsh-TUI (terminal themes)

The same package also syncs the four Catppuccin themes into your dsh-TUI.
Install into the TUI profile and they land on the first start:

```sh
dsh plugin --profile dsh-tui add dsh-catppuccin
```

Then pick a theme inside the TUI: `/theme catppuccin-mocha`.

> 💡 Installed into a web/desktop profile of a user who also runs dsh-TUI,
> the themes stay in sync on every web start — no second install needed.
> No `~/.dsh-tui` on disk? Strict no-op, nothing is created.

Restart the web server afterwards:

```sh
dsh web
```

## Usage

Open the web UI, go to **Settings → General**, and pick one of the four
Catppuccin flavors (or **Default** to follow the built-in appearance).
Choice is saved per browser and restored at boot.

## Global font

The same Settings → General row carries a **Global font** block: it puts one
editable family stack on every piece of text in the UI — chrome, menus,
markdown and code as well — instead of the shipped mix of system sans, the
code stack and the brand face.

| Field | Default | Notes |
| --- | --- | --- |
| Primary | `JetBrains Maple Mono` | The merged JetBrains Mono + Maple Mono build. It carries CJK, so a single stack serves both UI text and code — no separate code font. |
| Fallback | `Maple Mono` | Used when the primary is missing or lacks a glyph. |
| Built-in tail | `Maple Mono NF`, `Maple Mono Normal NF CN`, `ui-monospace`, `SFMono-Regular`, `Consolas`, `PingFang SC`, `Microsoft YaHei`, `monospace` | The names a Maple Mono install actually registers (the Windows package family is `Maple Mono Normal NF CN`, so the bare `Maple Mono` is not registered everywhere), then the platform chain. |

Both family fields are editable and applied on every keystroke; **Restore
defaults** puts the two names above back. The block also shows:

- **Local check** — a per-name installation badge. A browser can only tell
  you what this machine really resolves, so the probe measures the family
  against the three generic baselines with canvas metrics; when the typed
  fallback is not a registered name but an alias in the tail is, the badge says
  the chain covers it instead of calling it missing, and the row names the
  family the chain actually hits.
- **Preview** — sample text drawn in the resulting stack.
- **Font stack** — the exact generated `font-family` value.

How it is applied — the layer is installed through the CSSOM, not as an
injected `<style>` element, and everything is gated on one
`html[data-dsh-font="on"]` attribute, so the switch is a single flip with no
stylesheet churn:

1. **inline tokens** — the shell's own family variables (`--dsw-font-family`,
   `--dsw-font-family-brand`, `--ds-font-family-code`, plus `--dsw-font` and
   `--dsw-font-mono` for the document previews) are written on `<html>` and
   `<body>` as inline `!important` custom properties. Inline custom
   properties inherit into shadow trees and outrank both the shell's
   stylesheets and the theme presenter's own inline token writes, so
   everything the shell builds from a `font:` shorthand follows them; a small
   mutation watcher takes the properties back if the presenter rewrites them
   while repainting a theme;
2. **enforcement** — one constructed stylesheet
   (`document.adoptedStyleSheets`) carries the same token rules plus
   `font-family: … !important` on every element, at a specificity above any
   class- or id-level rule, which catches the components that hard-code a
   family or set one inline. It is adopted into every shadow root present in
   the document as well.

Both channels are CSSOM writes. Unlike a `<style>` element they are not
covered by `style-src`, so a window that refuses inline styles — which leaves
an element-based version silently inert while the palette still works —
cannot drop the font. Where constructable stylesheets are unavailable, the
plugin falls back to that one `<style>` element.

SVG, canvas, images, video, iframes and pdf.js's text layer keep their own
fonts: they draw geometry rather than typography, and the PDF text layer has
to keep the document's own metrics for its selection boxes to stay aligned
with the canvas underneath.

The font must be installed on the machine — a browser never ships glyphs and
nothing is bundled or downloaded. Turning the switch off restores the
built-in stack exactly; the choice is persisted like the flavor (localStorage
plus the `$DSH_HOME` state file).

## FAQ

**Q: I installed the plugin but don't see the themes in Settings.**

Make sure the profile you installed into is the one `dsh web` runs
(`--profile web` above), and restart `dsh web` after installing.

**Q: How is my choice remembered?**

It lives in browser `localStorage` (instant) and, for Desktop users, in a
small durable file under `$DSH_HOME` — so it survives restarts, model
switches and Desktop's per-launch port changes. Your explicit
light/dark/system pick in the built-in Appearance row always wins.

**Q: How do I upgrade?**

Re-run the install command (it fetches the newest release), or `git pull` if
you run the repo from a checkout. Then restart `dsh web`. The plugin itself
makes no network requests, so there is no in-app update button.

**Q: The palette works but the font did not change.**

Read the **Local check** badges in the Settings row first: if the primary name
shows *not detected*, this machine does not register that family — type one it
does (on Windows the Maple Mono package registers
`Maple Mono Normal NF CN`; the bare `Maple Mono` often does not exist).

If the primary really is installed and still nothing changes, the window is
most likely still running an older plugin bundle: the bundle is only fetched
when the page loads, so **press Ctrl+R once** (your session and history are
kept). A DSH Desktop window cannot be attached to a debugger, so every apply
also writes the layer's own state to
`localStorage["dsh-catppuccin:font-diag"]`; `tools/app-check.ps1` reads that
report back out of the Desktop window when something needs diagnosing.

## How it works

The theme definitions are generated from the official
[catppuccin/palette](https://github.com/catppuccin/palette) `palette.json`
(never hand-edited). `scripts/gen-themes.mjs` maps the 26 Catppuccin colors
per flavor onto the `--dsw-alias-*` token directory from dsh's
`@deepseek-ai/dsh-client-ui-theme` stylesheets (including the `--shiki-*`
syntax palette and the leaked `--dsw-static-deepseek-*` static colors),
writes the per-flavor token tables to `themes/`, and embeds them into the
browser bundle `lib/client.js`. The dsh-TUI themes come from
`scripts/gen-tui-themes.mjs`.

The global font layer needs no generation step: it is hand-written in
`lib/client.tpl.js` (`buildFontCss` / `buildFontStack` / `applyFontState`) and
flows into the bundle with the rest of the template. It is the browser half's
only stylesheet, and it is installed as a constructed `CSSStyleSheet` plus
inline `:root` tokens rather than an injected `<style>` element, because the
Desktop window is the target and there is no debugger channel into it — the
layer is deliberately built out of the channels that are outside `style-src`
and outside the document's own stylesheet order. The color half works purely
through the runtime's token tables. An earlier build also shipped a glass
sheet, a glow sheet, surface-tint rules and an update-check route; all of that
is gone, and the client sweeps the leftover html attributes, seam markers and
localStorage keys once, so a session the old bundle already touched comes back
clean.
Two verifiers guard the result:

```sh
node tools/verify.mjs      # offline: runs the generated bundle in a fake DOM
node tools/verify-gui.mjs  # real GUI: headless Edge + the live session cookie
```

`tools/verify.mjs` executes the generated client bundle against a fake DOM and
cordis context — boot, every font delivery channel (constructed sheet, inline
tokens, the presenter-rewrite watcher, the shadow-root sweep, a shell that
refuses inline styles), the artifact-level "minimal surface" checks (font-only
declarations, no shadow/gradient/blur anywhere), the inject face, persistence,
host-state hydration, the legacy residue sweep, the row's component tree and
the host route round-trip.
`tools/verify-gui.mjs` drives the running GUI, reads the computed font of real
UI nodes, checks the installed face with canvas metrics, verifies that no
glass/glow gate or effect stylesheet survives in the live DOM, and toggles the
Settings row switch. Neither touches npm, and neither one talks to the network
beyond the local GUI.

Inside DSH Desktop the window cannot be attached to a debugger, so the layer
also reports its own view of itself (gate, sheet, inline tokens, computed
families, install probes) to `localStorage["dsh-catppuccin:font-diag"]` on every
apply. `tools/app-check.ps1` reads that report out of the Desktop window's
Local Storage log and captures the window, which is how a Desktop-only
regression gets diagnosed.

## 💝 Thanks to

- [zhijun-dai](https://github.com/zhijun-dai)
- [Catppuccin](https://github.com/catppuccin)
- [KinGao294/dsh-skin](https://github.com/KinGao294/dsh-skin) — the reference theme plugin this port is modeled on
- [DeepSeek](https://github.com/deepseek-ai)

<p align="center">
	🏆 Listed on <a href="https://github.com/awesome-dsh-plugin/awesome-dsh-plugin">Awesome DSH Plugin</a>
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
