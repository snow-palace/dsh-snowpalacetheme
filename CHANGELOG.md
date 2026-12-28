# Changelog

## 0.4.0 — 2026-12-28

- Move the theme picker, custom-color editor and global-font controls out of
  DSH's global **Settings → General** into the plugin's own **Settings** tab
  under **Plugins → Snow Palace themes**. The panel registers in DSH 0.4's
  `plugins.bundle.settings` slot and renders only for the
  `dsh-snowpalacetheme` bundle's own detail page.
- Require DSH `^0.4.0-rc.1` and inject the plugin-manager client instead of
  the global settings client. Remove the old `settings.general.item`
  contribution so the plugin no longer adds a row to global Settings.
- Keep the existing appearance and state formats unchanged: saved presets,
  per-preset custom colors and global-font settings carry over after the
  upgrade. The picker, color editor and font preview themselves are unchanged.
- Extend the lifecycle tests and offline verifier for the new slot,
  bundle-only gating, and the absence of a global Settings contribution.
  Update the real-GUI verifier to drive the plugin's own Settings tab.

## 0.3.1 — 2026-11-29

- Make **Mocha** the preset a fresh profile starts on. The plugin now
  distinguishes "never chose a theme" from an explicit **Default**: the Default
  sentinel is stored literally, and the host reports `initialized: false` only
  when no state file exists yet. Existing profiles (including one that already
  chose Default) keep their saved appearance.
- Lift Mocha's primary foreground from Catppuccin's `#CDD6F4` to the
  Codex-style `#F8F8F2`, and follow it in `label-primary-bluish` and the Shiki
  foreground. Background `#1E1E2E`, accent `#CBA6F7` and the other five
  presets are unchanged.
- Match that foreground in the generated dsh-TUI Mocha theme (body text and
  syntax-variable color; derived shimmer colors follow).
- Extend the tests and offline verifier for the fresh-profile default, the
  persisted explicit Default, and the `initialized` host response.

## 0.3.0 — 2026-11-29

- Rebuild the Settings → General theme row as a compact preset-and-color
  editor: a native preset selector with a live mini preview and color-scheme
  tag, followed by accent / background / foreground rows with a color well and
  an editable `#RRGGBB` field.
- Add **per-preset custom colors**. The three values are applied as a token
  override layer through `ThemeRuntime.overrideTokens`, never by mutating a
  registered preset. Switching presets drops the layer; returning to a
  customized preset restores it; **Reset colors** removes it and the saved
  trio. **Default** has no editor because it uses the built-in theme.
- Derive only the roles that changed: accent edits repaint accent-dependent
  controls, background edits derive the surface layers and masks, and
  foreground edits derive text, borders and muted syntax colors. Other
  preset values stay exactly as designed.
- Add a live WCAG foreground/background contrast readout with an AA warning
  below 4.5:1; the editor warns but does not block a pick.
- Persist custom colors per preset in localStorage and in the host state file
  (schema version 3, with validation/normalization on both sides), and
  hydrate them on boot even when Desktop's port change emptied localStorage.
- Extend the lifecycle tests and offline/real-GUI verifiers to cover the
  override layer, per-preset isolation, reset, reload persistence, derived
  surfaces/text and the contrast warning.
- Update README (EN/中文), locale metadata, package keywords and previews for
  the new editor.

## 0.2.0 — 2026-11-28

- Add **Dracula** (dark) and **Dracula Light** (the official Alucard light
  palette) alongside the four Catppuccin starters. Both are registered into
  the built-in theme runtime and synced to dsh-TUI.
- Use Dracula's official syntax roles for the pair: pink keywords, green
  functions, yellow strings, orange constants, cyan types/links and readable
  comment/punctuation colors.
- Theme the agent's live **Deep diving** label and its shimmer sweep from each
  skin's own accent instead of the stock blue static ladder.
- Cover the remaining stock `--dsw-alias-state-idle-primary` token and the
  violet static chart ladder, so state dots and chart accents follow the
  selected palette too.
- Verify decision-dialog readability: body text on the input/overlay surfaces
  and selected-option / primary-button labels on the accent all keep at least
  WCAG AA contrast across the six palettes.
- Add the Dracula pair to the picker, locale dictionaries, README previews,
  TUI artifacts and the offline verifier.

## 0.1.1 — 2026-11-28

- Remove the spurious `react` peer dependency. The client bundle already takes
  React from the Web page's module table, so the peer only produced a
  "missing peer react" warning on install.
- Keep the install surface clean: a fresh `dsh plugin add` now resolves the
  package without peer-dependency warnings.

## 0.1.0 — 2026-11-28

Initial release of **Snow Palace** for DeepSeek Harness, growing out of
[dsh-catppuccin](https://github.com/zhijun-dai/Catppuccin-dsh-theme) 0.4.0.

- Four starter palettes — Latte, Frappé, Macchiato and Mocha — registered
  into the built-in theme runtime and switchable from **Settings → General**.
- Global font layer: one editable family stack for UI text and code, applied
  through the CSSOM, with installation probes and a live preview.
- dsh-TUI theme sync: the same four palettes are copied to
  `~/.dsh-tui/themes/` on activation.
- Durable two-layer state: browser localStorage plus a state file under
  `$DSH_HOME`, so the choice survives Desktop's per-launch port changes.
- Ported the upstream theme-selection race fix: an explicit Appearance choice
  now clears a saved palette before a delayed durable hydration can revive it.
- Added the theme-selection lifecycle test suite and a CI workflow.
- Rebranded the package, bundle rows, settings row, storage keys, state route
  and theme ids under the `dsh-snowpalacetheme` / `snowpalace-*` namespaces;
  the Catppuccin palette is retained as the starter color source and credited
  in the README and LICENSE.
