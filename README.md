<h3 align="center">
	<img src="icon.svg" width="72" alt="Snow Palace"/><br/>
	Snow Palace for <a href="https://github.com/deepseek-ai/deepseek-harness">DeepSeek Harness</a>
</h3>

<p align="center">
	<a href="https://github.com/snow-palace/dsh-snowpalacetheme/stargazers"><img src="https://img.shields.io/github/stars/snow-palace/dsh-snowpalacetheme?colorA=363a4f&colorB=89b4fa&style=for-the-badge"></a>
	<a href="https://github.com/snow-palace/dsh-snowpalacetheme/issues"><img src="https://img.shields.io/github/issues/snow-palace/dsh-snowpalacetheme?colorA=363a4f&colorB=f5a97f&style=for-the-badge"></a>
	<a href="https://github.com/snow-palace/dsh-snowpalacetheme/contributors"><img src="https://img.shields.io/github/contributors/snow-palace/dsh-snowpalacetheme?colorA=363a4f&colorB=a6da95&style=for-the-badge"></a>
	<a href="https://github.com/snow-palace/dsh-snowpalacetheme/blob/main/LICENSE"><img src="https://img.shields.io/static/v1.svg?style=for-the-badge&label=License&message=MIT&colorA=363a4f&colorB=b7bdf8"></a>
</p>

<p align="center">
	<a href="README.zh.md">中文</a> | English
</p>

<p align="center">
	<img src="assets/preview.webp" width="100%" alt="The six Snow Palace starter palettes in DeepSeek Harness"/>
</p>

## Table of Contents

- [Intro](#intro)
- [Features](#features)
- [Previews](#previews)
- [Install](#install)
- [Usage](#usage)
- [Custom colors](#custom-colors)
- [Global font](#global-font)
- [FAQ](#faq)
- [How it works](#how-it-works)
- [💝 Thanks to](#-thanks-to)

## Intro

❄️ **Snow Palace** is a theme and font plugin for
[DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) — one
package that covers the **Web GUI** (`dsh web`), **DSH Desktop** and
**dsh-TUI**:

- **Web / Desktop**: six starter palettes — **Latte**, **Frappé**,
  **Macchiato**, **Mocha**, **Dracula** and **Dracula Light** — registered
  into the built-in theme runtime, plus one global font layer for every piece
  of UI text. Each preset can also be fine-tuned with its own **accent**,
  **background** and **foreground** colors.
- **dsh-TUI**: the same six themes are synced into
  `~/.dsh-tui/themes/` on install and on every start.

The first four starters are built from the official
[Catppuccin](https://github.com/catppuccin/catppuccin) 26-color palette; the
Dracula pair uses the official
[Dracula specification](https://draculatheme.com/spec) colors, with **Dracula
Light** being Dracula's Alucard light palette. The plugin itself is independent
and is where Snow Palace will keep growing new color schemes. The theme
picker, custom-color editor and global-font controls live together in the
plugin's own **Settings** tab: open **Plugins → Snow Palace themes → Settings**.
A fresh profile starts on **Mocha**, with its primary text lifted to the
Codex-style `#F8F8F2`; the choice is saved automatically and restored on
restart, and switching back to **Default** restores the built-in appearance
pixel-perfectly.

## Features

- 🎨 **Full palette coverage** — every value comes from the starter palette
  (or a mix of its colors); the default DeepSeek blue-gray never shows
  through. The palette travels through the theme runtime's own token surface,
  so each element DSH colors from a token follows the selected scheme.
- 🌿 **Mocha by default** — a fresh profile starts on **Mocha** with its
  primary text set to `#F8F8F2` (matching the screenshot's panel), while its
  background `#1E1E2E` and accent `#CBA6F7` stay the Catppuccin originals.
  Existing profiles keep their saved preset; **Default** remains a real,
  remembered choice rather than a "never picked anything" placeholder.
- 🎛️ **Per-preset custom colors** — a compact editor exposes the preset's
  **accent**, **background** and **foreground**. Changes are layered over the
  preset through the theme runtime's override API, so the starter definition
  is never mutated; switching back to **Reset colors** restores it exactly.
  See [Custom colors](#custom-colors).
- 💻 **dsh-TUI themes** — one install command drops the six themes into your
  terminal client; they auto-sync on every start. See
  [Install · dsh-TUI](#dsh-tui-terminal-themes).
- 🔤 **Global font** — one editable family stack for every piece of text in
  the UI, chrome and code alike (`JetBrains Maple Mono`, falling back to
  `Maple Mono`), with a local-installation probe and a live preview. See
  [Global font](#global-font).
- 🧠 **Choice remembered** — persisted across restarts and re-applied even
  when the host re-asserts its own preference; turning it off restores the
  built-in light/dark choice you had before, not a forced "system".
- 🗄️ **Durable state** — the choice survives DSH Desktop's random per-launch
  port, where browser localStorage always starts empty.
- ⚙️ **Zero intrusion** — colors and fonts are the only things this plugin
  touches: no injected component CSS, no radius, shadow, blur or material
  changes, no extra chrome in the shell. Switching to **Default** restores the
  built-in appearance pixel-identical, and uninstall leaves nothing behind.

## Scope

The plugin deliberately ships two features: it **recolors** (six starter
palettes registered into the built-in theme runtime, plus a per-preset
three-color override layer) and it **retypes** (one global font stack). It
does not restyle the shell: no glassmorphism, no glow layer, no component-level
accent rules, no update checker. The only stylesheet the browser half installs
is the font sheet — a constructed `CSSStyleSheet`, so nothing is injected into
`<head>` — whose sole declarations are `font-family` values and the five shell
font tokens.

## Previews

The six starter palettes in DeepSeek Harness (the headline image above is the
composite; each palette below in full):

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
<details>
<summary>🧛 Dracula</summary>
<img src="assets/dracula.webp"/>
</details>
<details>
<summary>🧛 Dracula Light</summary>
<img src="assets/dracula-light.webp"/>
</details>

## Install

> 📦 The package is distributed from this GitHub repository. It is not
> published to npm, so use a `github:` spec.
>
> 🧩 Version 0.4.0 uses DSH's bundle-settings slot and requires DSH
> `0.4.0-rc.1` or a later compatible 0.4.x release.

From GitHub (recommended — always the latest):

```sh
dsh plugin --profile web add github:snow-palace/dsh-snowpalacetheme
```

> 🔁 Coming from `dsh-catppuccin`? Remove the old package first so two theme
> plugins do not both own the font layer:
> `dsh plugin --profile web remove dsh-catppuccin`.

Pin a release or commit when you want a reproducible install:

```sh
dsh plugin --profile web add github:snow-palace/dsh-snowpalacetheme#v0.4.0
```

For DSH Desktop, target the desktop profile:

```sh
dsh plugin --profile desktop add github:snow-palace/dsh-snowpalacetheme
```

Then restart the web server:

```sh
dsh web
```

### dsh-TUI (terminal themes)

The same package also syncs the six themes into your dsh-TUI. Install into
the TUI profile and they land on the first start:

```sh
dsh plugin --profile tui add github:snow-palace/dsh-snowpalacetheme
```

Then pick a theme inside the TUI: `/theme snowpalace-mocha`, or
`/theme snowpalace-dracula` / `/theme snowpalace-dracula-light`.

> 💡 Installed into a web/desktop profile of a user who also runs dsh-TUI,
> the themes stay in sync on every web start — no second install needed.
> No `~/.dsh-tui` on disk? Strict no-op, nothing is created.

## Usage

Open the web UI, go to **Plugins → Snow Palace themes → Settings**, and pick
one of the six starter palettes (or **Default** to follow the built-in
appearance). The theme selector, custom colors and global font now live on
this plugin page rather than in DSH's global Settings. A fresh profile starts
on **Mocha**; the choice is saved per browser and in the profile's state file,
so it survives restarts and DSH Desktop's changing port. Existing profiles
keep their saved preset, custom colors and font choice after upgrading, and an
explicit **Default** stays Default instead of being replaced by the default
preset on the next start.

## Custom colors

In the same Settings tab, the section below the preset selector is a compact
color editor modeled on the Codex theme panel. It edits the selected preset
in place:

<img src="assets/panel-colors.webp" width="100%" alt="Snow Palace custom color panel: preset selector, accent/background/foreground rows and a WCAG contrast readout"/>

| Row | What it controls | What is derived from it |
| --- | --- | --- |
| **Accent** | Highlights, selected controls and primary buttons | Button fills/hovers, selected states, the Deep diving label and sweep, the brand/DeepSeek ramps, links and accent separators |
| **Background** | App and panel base | Layer 1/2/3, overlay, sidebar/menu/input/selector surfaces, markdown code blocks, toast/tooltip and mask colors; the code-block background |
| **Foreground** | Primary text (Mocha ships `#F8F8F2`) | Secondary/tertiary/caption/dimmed text, borders, scrollbars, hover tints, code foreground and muted syntax colors |

Each row has a color well and a `#RRGGBB` field; edits apply live on every
keystroke. The six presets stay untouched — the values are applied as a
**token override layer** on top of the active preset through
`ThemeRuntime.overrideTokens`, so switching to another preset drops the layer
immediately and the old preset still renders exactly as shipped. Custom
colors are stored **per preset**: editing Mocha's accent does not affect
Dracula, and returning to Mocha brings its custom layer back.

**已自定义 / Customized** appears in the editor header whenever the active
preset has a custom layer, next to **恢复预设 / Reset colors**. Reset removes
the layer and the stored trio for that preset, restoring the starter palette
pixel-for-pixel. **Default** has no color editor because it uses the built-in
theme.

Only the roles you actually change are overridden: editing just the accent
leaves the preset's sidebar and text colors alone; editing the background
derives the surfaces but not the text ramp. The editor shows the WCAG contrast
ratio of foreground against background and warns below **4.5:1** — it never
blocks a pick, because the built-in design should stay readable but the final
choice is yours. Custom colors live in localStorage and in the same
`$DSH_HOME` state file as the palette and font, so they survive a restart.

## Global font

The same plugin Settings tab carries a **Global font** block: it puts one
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
built-in stack exactly; the choice is persisted like the palette (localStorage
plus the `$DSH_HOME` state file).

## FAQ

**Q: I installed the plugin but don't see the theme controls.**

Make sure the profile you installed into is the one `dsh web` runs
(`--profile web` above), and restart `dsh web` after installing. Version 0.3.x
shows its controls in **Settings → General**; version 0.4.0 and newer move
them to **Plugins → Snow Palace themes → Settings** and require DSH
`0.4.0-rc.1` or a later compatible 0.4.x release. Refresh with **Ctrl+R** if
the plugin page still shows the old 0.3.x bundle after you upgrade.

**Q: How is my choice remembered?**

It lives in browser `localStorage` (instant) and, for Desktop users, in a
small durable file under `$DSH_HOME` — so it survives restarts, model
switches and Desktop's per-launch port changes. A fresh profile starts on
**Mocha**; once you save a choice (including an explicit **Default**), that
choice is restored instead of the default preset. Your explicit
light/dark/system pick in the built-in Appearance row always wins.

**Q: How do I upgrade?**

Install the new release tag over the old one (the plugin is not published on a
package registry):

```sh
dsh plugin --profile web add github:snow-palace/dsh-snowpalacetheme#v0.4.0
```

Then restart `dsh web`. The command updates the profile's dependency and
lockfile; your saved preset, custom colors and font choice remain in place.
If you run the repo from a checkout, `git pull` and restart instead. This
GitHub-distributed plugin makes no update requests of its own; update it by
running the release command above, not from an in-app update button.

**Q: The palette works but the font did not change.**

Read the **Local check** badges in the plugin's Settings tab first: if the
primary name shows *not detected*, this machine does not register that family —
type one it does (on Windows the Maple Mono package registers
`Maple Mono Normal NF CN`; the bare `Maple Mono` often does not exist).

If the primary really is installed and still nothing changes, the window is
most likely still running an older plugin bundle: the bundle is only fetched
when the page loads, so **press Ctrl+R once** (your session and history are
kept). A DSH Desktop window cannot be attached to a debugger, so every apply
also writes the layer's own state to
`localStorage["dsh-snowpalacetheme:font-diag"]`; `tools/app-check.ps1` reads
that report back out of the Desktop window when something needs diagnosing.

## How it works

The starter palettes are generated from two canonical sources: the official
[catppuccin/palette](https://github.com/catppuccin/palette) `palette.json`
for the four Catppuccin flavors, and `palette/dracula.json` (built from the
official [Dracula specification](https://draculatheme.com/spec)) for the
Dracula pair. Never hand-edited theme JSONs. `scripts/gen-themes.mjs` maps the
26 colors per palette onto the `--dsw-alias-*` token directory from DSH's
`@deepseek-ai/dsh-client-ui-theme` stylesheets (including the `--shiki-*`
syntax palette and the leaked `--dsw-static-*` static colors), writes the
per-palette token tables to `themes/`, and embeds them into the browser bundle
`lib/client.js`. It also pins the agent's **Deep diving** label/shimmer to the
active accent and covers the remaining stock state-dot and chart-ramp tokens,
so the working animation, dialogs and decision controls follow the palette
instead of leaking the default blues. The dsh-TUI themes come from
`scripts/gen-tui-themes.mjs`.

The global font layer needs no generation step: it is hand-written in
`lib/client.tpl.js` (`buildFontCss` / `buildFontStack` / `applyFontState`) and
flows into the bundle with the rest of the template. It is the browser half's
only stylesheet, and it is installed as a constructed `CSSStyleSheet` plus
inline `:root` tokens rather than an injected `<style>` element, because the
Desktop window is the target and there is no debugger channel into it — the
layer is deliberately built out of the channels that are outside `style-src`
and outside the document's own stylesheet order. The color half works purely
through the runtime's token tables.

Verifiers and regressions guard the result:

```sh
node tools/verify.mjs      # offline: runs the generated bundle in a fake DOM
node --test tests/          # theme-selection lifecycle regressions
node tools/verify-gui.mjs  # real GUI: headless Edge + the live session cookie
```

`tools/verify.mjs` executes the generated client bundle against a fake DOM and
cordis context — boot, every font delivery channel (constructed sheet, inline
tokens, the presenter-rewrite watcher, the shadow-root sweep, a shell that
refuses inline styles), the artifact-level "minimal surface" checks (font-only
declarations, no shadow/gradient/blur anywhere), the inject face, persistence,
host-state hydration, the legacy residue sweep, the plugin-settings component
tree and its bundle-only gating, and the host route round-trip.
`tests/client.test.mjs` covers the theme-selection lifecycle: saved-scheme
survival across settings reloads, explicit Appearance choices winning over a
saved scheme, third-party theme handoff, and delayed durable hydration.
`tools/verify-gui.mjs` drives the running GUI, opens the Snow Palace bundle's
Settings tab, reads the computed font of real UI nodes, checks the installed
face with canvas metrics, and toggles its global-font switch. Neither verifier
touches npm, and neither one talks to the network beyond the local GUI.

Inside DSH Desktop the window cannot be attached to a debugger, so the layer
also reports its own view of itself (gate, sheet, inline tokens, computed
families, install probes) to
`localStorage["dsh-snowpalacetheme:font-diag"]` on every apply.
`tools/app-check.ps1` reads that report out of the Desktop window's Local
Storage log and captures the window, which is how a Desktop-only regression
gets diagnosed.

## 💝 Thanks to

- [snow-palace](https://github.com/snow-palace) — maintainer
- [zhijun-dai](https://github.com/zhijun-dai) — the original
  [dsh-catppuccin](https://github.com/zhijun-dai/Catppuccin-dsh-theme) this
  project grew out of
- [Catppuccin](https://github.com/catppuccin) — the four pastel starter
  palettes and their official color data
- [Dracula](https://draculatheme.com) — the Dracula dark palette and the
  Alucard light palette used for Dracula Light
- [KinGao294/dsh-skin](https://github.com/KinGao294/dsh-skin) — the reference
  theme plugin this port is modeled on
- [DeepSeek](https://github.com/deepseek-ai)

<p align="center">
	Copyright &copy; 2026-present <a href="https://github.com/snow-palace" target="_blank">snow-palace</a><br/>
	Based on dsh-catppuccin by <a href="https://github.com/zhijun-dai" target="_blank">zhijun-dai</a>, MIT licensed.
</p>
