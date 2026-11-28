# Changelog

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
