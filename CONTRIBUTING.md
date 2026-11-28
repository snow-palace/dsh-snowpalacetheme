# Contributing

Thanks for considering contributing to Snow Palace for DeepSeek Harness!

## Workflow

1. Fork the repository and create a feature branch off `main`.
2. Make your changes. Do not hand-edit theme colors — regenerate them with the
   generator scripts:
   ```sh
   node scripts/gen-themes.mjs      # web/desktop palettes + lib/client.js
   node scripts/gen-tui-themes.mjs  # dsh-TUI themes
   ```
3. Run the checks:
   ```sh
   npm test        # theme-selection lifecycle regressions
   npm run verify  # offline bundle/DOM verification
   ```
4. Commit and open a pull request.

## Theme colors

The four starter palettes are generated from the official
[catppuccin/palette](https://github.com/catppuccin/palette) `palette.json`
(check it in under `palette/palette.json`). The Catppuccin color →
`--dsw-alias-*` token mapping lives in `scripts/gen-themes.mjs`. To change a
color assignment, edit the mapping there and re-run the script — never edit
`themes/*.json` or the token tables in `lib/client.js` by hand.

New color schemes should keep the same shape: a theme `id`, a `name`, a
`colorScheme` (`light` or `dark`), and a `tokens` table of concrete CSS
colors. Add the scheme to `scripts/gen-themes.mjs` (web) and, when the TUI
should carry it too, to `scripts/gen-tui-themes.mjs`.

## Style

- Keep the browser bundle (`lib/client.js`) in the same hand-written
  `window.__ModuleLoader__` CJS format as the shipped ui-* packages; no build
  step required.
- Follow the Catppuccin [style guide](https://github.com/catppuccin/catppuccin)
  for palette-related naming and color choices.
- Keep the plugin's two-feature scope: colors and fonts only. Do not add
  component CSS, layout changes, glass/glow effects, or network calls.

## Attribution

The four starter palettes come from Catppuccin (MIT). This project grew out
of [zhijun-dai/dsh-catppuccin](https://github.com/zhijun-dai/Catppuccin-dsh-theme)
(MIT). Keep the LICENSE notices and the README credits when redistributing.

## License

All contributions are licensed under the MIT license.
