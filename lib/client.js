// dsh-snowpalacetheme — browser half (client plugin bundle). GENERATED FILE:
// run `node scripts/gen-themes.mjs` to regenerate from lib/client.tpl.js.
//
// Loaded by dsh-client-modules at /plugins/dsh-snowpalacetheme/client.js and
// executed through the vendored cordis Loader's lazy-CJS module table
// (window.__ModuleLoader__.load). The factory body is plain CJS with
// require() resolved against the shell's module table — the same shape the
// shipped ui-* packages' tsdown bundles emit.
//
// Scope: the Snow Palace starter palettes (registered into the built-in theme
// runtime) and a global font layer. Nothing here restyles the shell: no
// injected component CSS, no radius/shadow/material changes — the built-in
// DSH design stays exactly as shipped, only recolored and retyped.
window.__ModuleLoader__.load({
	id: "dsh-snowpalacetheme",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let react_jsx_runtime = require("react/jsx-runtime");
		let react = require("react");

		//#region dsh-snowpalacetheme: definitions
		/** The plugin-settings locale namespace. */
		const SETTINGS_NS = "settings.snowpalacetheme";
		/** The bundle package whose own Settings tab owns this panel. */
		const BUNDLE_NAME = "dsh-snowpalacetheme";
		/** The DSH 0.4 plugin-detail slot for bundle-owned settings. */
		const SETTINGS_SLOT = "plugins.bundle.settings";
		/** localStorage key holding the selected theme id. */
		const STORAGE_KEY = "dsh-snowpalacetheme:skin";
		/** localStorage key remembering the last built-in preference. */
		const RESTORE_KEY = "dsh-snowpalacetheme:restore";
		/** localStorage key holding the global-font state (JSON, on default). */
		const FONT_KEY = "dsh-snowpalacetheme:font";
		/** localStorage key holding per-preset custom color overrides (JSON). */
		const COLORS_KEY = "dsh-snowpalacetheme:colors";
		/** The three base colors the theme editor exposes. */
		const COLOR_ROLES = ["accent", "background", "foreground"];
		/** Token names that define each editable role in every generated skin. */
		const COLOR_ROLE_TOKENS = {
			accent: "--dsw-alias-brand-primary",
			background: "--dsw-alias-bg-base",
			foreground: "--dsw-alias-label-primary"
		};
		/** Keys an earlier build owned (glass layer, pastel-glow layer). */
		const LEGACY_KEYS = ["dsh-snowpalacetheme:glass", "dsh-snowpalacetheme:glow"];
		/** The family the global font ships with: the JetBrains Mono + Maple Mono merge. */
		const FONT_DEFAULT_PRIMARY = "JetBrains Maple Mono";
		/** Fallback family, used when the primary is absent or lacks a glyph. */
		const FONT_DEFAULT_FALLBACK = "Maple Mono";
		/** Sentinel meaning "no custom theme — follow the built-in appearance". */
		const DEFAULT_SKIN = "system";
		/** Fresh profiles start on Mocha (the Codex-style #F8F8F2 foreground). */
		const DEFAULT_FLAVOR = "snowpalace-mocha";

		/**
		 * The Snow Palace theme catalog, generated from the official
		 * catppuccin/palette palette.json. Each entry is a third-party theme
		 * for the built-in ThemeRuntime: an id, the base palette it builds on
		 * (colorScheme drives body[data-ds-dark-theme]), and --dsw-alias-*
		 * overrides applied as inline custom properties on <body> by
		 * ui-layout's ThemePresenter. Values are concrete CSS colors (no var()
		 * indirection). This is the whole color feature: the palette travels
		 * through the runtime's own token surface, so every element DSH
		 * colors from a token follows the flavor and everything else keeps
		 * the built-in design untouched.
		 */
		const SKINS = [
  {
    "id": "snowpalace-latte",
    "name": "Snow Palace Latte",
    "colorScheme": "light",
    "tokens": {
      "--dsw-static-neutral-bluish-50": "color-mix(in srgb, #eff1f5 50%, #e6e9ef)",
      "--dsw-static-neutral-50": "color-mix(in srgb, #eff1f5 50%, #e6e9ef)",
      "--dsw-static-neutral-bluish-60": "#e6e9ef",
      "--dsw-static-neutral-60": "#e6e9ef",
      "--dsw-static-neutral-bluish-75": "color-mix(in srgb, #e6e9ef 50%, #ccd0da)",
      "--dsw-static-neutral-75": "color-mix(in srgb, #e6e9ef 50%, #ccd0da)",
      "--dsw-static-neutral-bluish-100": "#ccd0da",
      "--dsw-static-neutral-100": "#ccd0da",
      "--dsw-static-neutral-bluish-150": "color-mix(in srgb, #ccd0da 50%, #bcc0cc)",
      "--dsw-static-neutral-150": "color-mix(in srgb, #ccd0da 50%, #bcc0cc)",
      "--dsw-static-neutral-bluish-200": "#bcc0cc",
      "--dsw-static-neutral-200": "#bcc0cc",
      "--dsw-static-neutral-bluish-250": "color-mix(in srgb, #bcc0cc 50%, #acb0be)",
      "--dsw-static-neutral-250": "color-mix(in srgb, #bcc0cc 50%, #acb0be)",
      "--dsw-static-neutral-bluish-300": "#acb0be",
      "--dsw-static-neutral-300": "#acb0be",
      "--dsw-static-neutral-bluish-400": "color-mix(in srgb, #acb0be 50%, #9ca0b0)",
      "--dsw-static-neutral-400": "color-mix(in srgb, #acb0be 50%, #9ca0b0)",
      "--dsw-static-neutral-bluish-500": "#8c8fa1",
      "--dsw-static-neutral-500": "#8c8fa1",
      "--dsw-static-neutral-bluish-550": "color-mix(in srgb, #8c8fa1 50%, #7c7f93)",
      "--dsw-static-neutral-550": "color-mix(in srgb, #8c8fa1 50%, #7c7f93)",
      "--dsw-static-neutral-bluish-600": "#7c7f93",
      "--dsw-static-neutral-600": "#7c7f93",
      "--dsw-static-neutral-bluish-700": "color-mix(in srgb, #7c7f93 50%, #6c6f85)",
      "--dsw-static-neutral-700": "color-mix(in srgb, #7c7f93 50%, #6c6f85)",
      "--dsw-static-neutral-bluish-750": "#6c6f85",
      "--dsw-static-neutral-750": "#6c6f85",
      "--dsw-static-neutral-bluish-800": "color-mix(in srgb, #6c6f85 50%, #5c5f77)",
      "--dsw-static-neutral-800": "color-mix(in srgb, #6c6f85 50%, #5c5f77)",
      "--dsw-static-neutral-bluish-850": "#5c5f77",
      "--dsw-static-neutral-850": "#5c5f77",
      "--dsw-static-neutral-bluish-875": "color-mix(in srgb, #5c5f77 50%, #4c4f69)",
      "--dsw-static-neutral-875": "color-mix(in srgb, #5c5f77 50%, #4c4f69)",
      "--dsw-static-neutral-bluish-900": "#4c4f69",
      "--dsw-static-neutral-900": "#4c4f69",
      "--dsw-static-neutral-bluish-950": "#4c4f69",
      "--dsw-static-neutral-950": "#4c4f69",
      "--dsw-static-neutral-bluish-1000": "#4c4f69",
      "--dsw-static-neutral-1000": "#4c4f69",
      "--dsw-static-neutral-bluish-00": "#eff1f5",
      "--dsw-static-neutral-00": "#eff1f5",
      "--dsw-static-deepseek-50": "color-mix(in srgb, #8839ef 60%, #eff1f5)",
      "--dsw-static-deepseek-100": "color-mix(in srgb, #8839ef 40%, #eff1f5)",
      "--dsw-static-deepseek-200": "#7287fd",
      "--dsw-static-deepseek-300": "color-mix(in srgb, #8839ef 75%, #eff1f5)",
      "--dsw-static-deepseek-400": "#8839ef",
      "--dsw-static-deepseek-450": "#8839ef",
      "--dsw-static-deepseek-500": "#8839ef",
      "--dsw-static-deepseek-600": "color-mix(in srgb, #8839ef 65%, #4c4f69)",
      "--dsw-static-deepseek-800": "color-mix(in srgb, #8839ef 30%, #4c4f69)",
      "--dsw-static-deepseek-900": "color-mix(in srgb, #8839ef 18%, #4c4f69)",
      "--dsw-static-deepseek-700-delete": "color-mix(in srgb, #8839ef 45%, #4c4f69)",
      "--dsw-static-blue-50": "color-mix(in srgb, #1e66f5 60%, #eff1f5)",
      "--dsw-static-blue-75": "color-mix(in srgb, #1e66f5 38%, #eff1f5)",
      "--dsw-static-blue-100": "color-mix(in srgb, #1e66f5 28%, #eff1f5)",
      "--dsw-static-blue-300": "color-mix(in srgb, #1e66f5 78%, #eff1f5)",
      "--dsw-static-blue-400": "color-mix(in srgb, #1e66f5 88%, #eff1f5)",
      "--dsw-static-blue-450": "#8839ef",
      "--dsw-static-blue-500": "#8839ef",
      "--dsw-static-blue-600": "color-mix(in srgb, #1e66f5 70%, #4c4f69)",
      "--dsw-static-blue-800": "color-mix(in srgb, #1e66f5 50%, #4c4f69)",
      "--dsw-static-blue-900": "color-mix(in srgb, #1e66f5 35%, #4c4f69)",
      "--dsw-static-blue-950": "color-mix(in srgb, #1e66f5 25%, #4c4f69)",
      "--dsw-static-blue-50p": "color-mix(in srgb, #1e66f5 48%, #eff1f5)",
      "--dsw-static-green-100": "color-mix(in srgb, #40a02b 35%, #eff1f5)",
      "--dsw-static-green-400": "color-mix(in srgb, #40a02b 80%, #eff1f5)",
      "--dsw-static-green-500": "#40a02b",
      "--dsw-static-green-900": "color-mix(in srgb, #40a02b 35%, #4c4f69)",
      "--dsw-static-red-50": "color-mix(in srgb, #d20f39 45%, #eff1f5)",
      "--dsw-static-red-100": "color-mix(in srgb, #d20f39 28%, #eff1f5)",
      "--dsw-static-red-400": "color-mix(in srgb, #d20f39 78%, #eff1f5)",
      "--dsw-static-red-500": "#d20f39",
      "--dsw-static-red-600": "color-mix(in srgb, #d20f39 68%, #4c4f69)",
      "--dsw-static-red-900": "color-mix(in srgb, #d20f39 35%, #4c4f69)",
      "--dsw-static-amber-100": "color-mix(in srgb, #df8e1d 35%, #eff1f5)",
      "--dsw-static-amber-400": "color-mix(in srgb, #df8e1d 88%, #eff1f5)",
      "--dsw-static-amber-500": "#fe640b",
      "--dsw-static-amber-600": "#fe640b",
      "--dsw-static-amber-900": "color-mix(in srgb, #fe640b 40%, #4c4f69)",
      "--dsw-static-violet-400": "#8839ef",
      "--dsw-static-violet-600": "color-mix(in srgb, #8839ef 50%, #4c4f69)",
      "--dsw-ctp-sky": "#04a5e5",
      "--dsw-ctp-peach": "#fe640b",
      "--dsw-ctp-lavender": "#7287fd",
      "--dsw-ctp-blue": "#1e66f5",
      "--dsw-ctp-pink": "#ea76cb",
      "--dsw-ctp-teal": "#179299",
      "--dsw-ctp-sapphire": "#209fb5",
      "--dsw-ctp-rosewater": "#dc8a78",
      "--dsw-ctp-flamingo": "#dd7878",
      "--dsw-ctp-maroon": "#e64553",
      "--dsw-alias-bg-base": "#eff1f5",
      "--dsw-alias-bg-layer-1": "#eff1f5",
      "--dsw-alias-bg-layer-2": "#e6e9ef",
      "--dsw-alias-bg-layer-3": "#ccd0da",
      "--dsw-alias-bg-overlay": "#eff1f5",
      "--dsw-alias-bg-mask-1": "rgba(220, 224, 232, 0.24)",
      "--dsw-alias-bg-mask-2": "rgba(220, 224, 232, 0.12)",
      "--dsw-alias-bg-mask-3": "rgba(220, 224, 232, 0.48)",
      "--dsw-alias-bg-module-platform": "#e6e9ef",
      "--dsw-alias-bg-multi-select": "#e6e9ef",
      "--dsw-alias-bg-skeleton": "rgba(204, 208, 218, 0.04)",
      "--dsw-alias-border-l1": "rgba(156, 160, 176, 0.3)",
      "--dsw-alias-border-l2": "rgba(140, 143, 161, 0.5)",
      "--dsw-alias-border-l3": "rgba(140, 143, 161, 0.6)",
      "--dsw-alias-border-l4": "rgba(140, 143, 161, 0.75)",
      "--dsw-alias-label-primary": "#4c4f69",
      "--dsw-alias-label-secondary": "#6c6f85",
      "--dsw-alias-label-tertiary": "#5c5f77",
      "--dsw-alias-label-caption": "#7c7f93",
      "--dsw-alias-label-dimmed": "#5c5f77",
      "--dsw-alias-label-deep-diving": "#8839ef",
      "--dsw-alias-label-deep-diving-shimmer": "#ea76cb",
      "--dsw-alias-state-idle-primary": "#8839ef",
      "--dsw-alias-brand-primary": "#8839ef",
      "--dsw-alias-brand-text": "#eff1f5",
      "--dsw-alias-button-primary-hover": "#7287fd",
      "--dsw-alias-button-primary-dimmed": "#e6e9ef",
      "--dsw-alias-button-elevated-fill": "#eff1f5",
      "--dsw-alias-button-floating-fill": "#eff1f5",
      "--dsw-alias-button-floating-hover": "#e6e9ef",
      "--dsw-alias-button-ghost-active-border": "#bcc0cc",
      "--dsw-alias-button-ghost-active-fill": "#e6e9ef",
      "--dsw-alias-button-ghost-active-hover": "#ccd0da",
      "--dsw-alias-state-business-primary": "#8839ef",
      "--dsw-alias-state-business-tertiary": "#e6e9ef",
      "--dsw-alias-state-error-primary": "#d20f39",
      "--dsw-alias-state-error-secondary": "#d20f39",
      "--dsw-alias-state-success-primary": "#40a02b",
      "--dsw-alias-state-success-secondary": "#40a02b",
      "--dsw-alias-state-success-tertiary": "#e6e9ef",
      "--dsw-alias-state-warn-label": "#fe640b",
      "--dsw-alias-state-warn-primary": "#fe640b",
      "--dsw-alias-state-warn-secondary": "#fe640b",
      "--dsw-alias-state-warn-tertiary": "#e6e9ef",
      "--dsw-alias-interactive-bg-hover": "rgba(204, 208, 218, 0.3)",
      "--dsw-alias-interactive-bg-active": "rgba(188, 192, 204, 0.4)",
      "--dsw-alias-interactive-bg-hover-accent": "rgba(136, 57, 239, 0.1)",
      "--dsw-alias-interactive-bg-hover-danger": "rgba(210, 15, 57, 0.05)",
      "--dsw-alias-interactive-bg-hover-solid": "#e6e9ef",
      "--dsw-alias-markdown-code-block": "#e6e9ef",
      "--dsw-alias-markdown-code-block-banner": "#e6e9ef",
      "--dsw-alias-markdown-code-segment-selected": "#eff1f5",
      "--dsw-alias-markdown-code-segment-unselected": "#e6e9ef",
      "--dsw-alias-markdown-citation": "#e6e9ef",
      "--dsw-alias-markdown-inline-code": "#eff1f5",
      "--dsw-alias-markdown-placeholder": "#e6e9ef",
      "--dsw-alias-markdown-tag": "#e6e9ef",
      "--dsw-alias-toast-bg": "#ccd0da",
      "--dsw-alias-tooltip-bg": "#bcc0cc",
      "--dsw-specific-sidebar-fill": "#e6e9ef",
      "--dsw-specific-sidebar-nav-item-active": "#bcc0cc",
      "--dsw-specific-sidebar-nav-item-active-accent": "rgba(136, 57, 239, 0.2)",
      "--dsw-specific-sidebar-nav-item-hover": "#ccd0da",
      "--dsw-specific-bubble": "#e6e9ef",
      "--dsw-specific-bubble-highlight": "#ccd0da",
      "--dsw-specific-input-major": "#eff1f5",
      "--dsw-specific-login-input": "#e6e9ef",
      "--dsw-specific-menu": "#e6e9ef",
      "--dsw-specific-selector": "#ccd0da",
      "--dsw-specific-tip": "#e6e9ef",
      "--dsw-alias-separator-primary": "rgba(136, 57, 239, 0.7)",
      "--dsw-alias-scrollbar-bg-l1": "#ccd0da",
      "--dsw-alias-scrollbar-bg-l2": "#bcc0cc",
      "--dsw-alias-scrollbar-hover-l1": "#acb0be",
      "--dsw-alias-scrollbar-hover-l2": "#acb0be",
      "--dsw-alias-bg-mask-photo": "rgba(0, 0, 0, 0.88)",
      "--dsw-alias-bg-mask-drop": "rgba(255, 255, 255, 0.7)",
      "--dsw-alias-border-inverted": "rgba(0, 0, 0, 0)",
      "--dsw-alias-border-inverted2": "rgba(0, 0, 0, 0)",
      "--dsw-alias-border-l2-darkmode-thin": "rgba(140, 143, 161, 0.35)",
      "--dsw-alias-brand-primary-invert": "#4c4f69",
      "--dsw-alias-brand-primary-new-colorprimary-new-color": "#8839ef",
      "--dsw-alias-button-contrast-fill": "#4c4f69",
      "--dsw-alias-button-info-fill": "#8839ef",
      "--dsw-alias-button-info-hover": "#c6a7f3",
      "--dsw-alias-button-primary-fill": "#8839ef",
      "--dsw-alias-button-tool-bar-fill": "rgba(140, 143, 161, 0.5)",
      "--dsw-alias-button-tool-bar-fill-invisible": "rgba(140, 143, 161, 0.36)",
      "--dsw-alias-button-tool-bar-hover": "rgba(124, 127, 147, 0.6)",
      "--dsw-alias-label-primary-bluish": "#4c4f69",
      "--dsw-alias-label-primary-dimmed": "#6c6f85",
      "--dsw-alias-label-primary-foreground": "#eff1f5",
      "--dsw-alias-label-on-color": "#eff1f5",
      "--dsw-alias-label-primary-inverted": "#eff1f5",
      "--shiki-foreground": "#4c4f69",
      "--shiki-background": "#e6e9ef",
      "--shiki-token-constant": "#fe640b",
      "--shiki-token-string": "#40a02b",
      "--shiki-token-comment": "#8c8fa1",
      "--shiki-token-keyword": "#8839ef",
      "--shiki-token-parameter": "#e64553",
      "--shiki-token-function": "#1e66f5",
      "--shiki-token-string-expression": "#40a02b",
      "--shiki-token-punctuation": "#5c5f77",
      "--shiki-token-link": "#1e66f5",
      "--shiki-token-inserted": "#40a02b",
      "--shiki-token-deleted": "#d20f39",
      "--shiki-token-changed": "#fe640b"
    }
  },
  {
    "id": "snowpalace-frappe",
    "name": "Snow Palace Frappé",
    "colorScheme": "dark",
    "tokens": {
      "--dsw-static-neutral-bluish-50": "color-mix(in srgb, #c6d0f5 50%, #b5bfe2)",
      "--dsw-static-neutral-50": "color-mix(in srgb, #c6d0f5 50%, #b5bfe2)",
      "--dsw-static-neutral-bluish-60": "#b5bfe2",
      "--dsw-static-neutral-60": "#b5bfe2",
      "--dsw-static-neutral-bluish-75": "color-mix(in srgb, #b5bfe2 50%, #a5adce)",
      "--dsw-static-neutral-75": "color-mix(in srgb, #b5bfe2 50%, #a5adce)",
      "--dsw-static-neutral-bluish-100": "#a5adce",
      "--dsw-static-neutral-100": "#a5adce",
      "--dsw-static-neutral-bluish-150": "color-mix(in srgb, #a5adce 50%, #949cbb)",
      "--dsw-static-neutral-150": "color-mix(in srgb, #a5adce 50%, #949cbb)",
      "--dsw-static-neutral-bluish-200": "#949cbb",
      "--dsw-static-neutral-200": "#949cbb",
      "--dsw-static-neutral-bluish-250": "color-mix(in srgb, #949cbb 50%, #838ba7)",
      "--dsw-static-neutral-250": "color-mix(in srgb, #949cbb 50%, #838ba7)",
      "--dsw-static-neutral-bluish-300": "#838ba7",
      "--dsw-static-neutral-300": "#838ba7",
      "--dsw-static-neutral-bluish-400": "color-mix(in srgb, #838ba7 50%, #737994)",
      "--dsw-static-neutral-400": "color-mix(in srgb, #838ba7 50%, #737994)",
      "--dsw-static-neutral-bluish-500": "#626880",
      "--dsw-static-neutral-500": "#626880",
      "--dsw-static-neutral-bluish-550": "color-mix(in srgb, #626880 50%, #51576d)",
      "--dsw-static-neutral-550": "color-mix(in srgb, #626880 50%, #51576d)",
      "--dsw-static-neutral-bluish-600": "#51576d",
      "--dsw-static-neutral-600": "#51576d",
      "--dsw-static-neutral-bluish-700": "#414559",
      "--dsw-static-neutral-700": "#414559",
      "--dsw-static-neutral-bluish-750": "color-mix(in srgb, #414559 50%, #303446)",
      "--dsw-static-neutral-750": "color-mix(in srgb, #414559 50%, #303446)",
      "--dsw-static-neutral-bluish-800": "color-mix(in srgb, #414559 25%, #303446)",
      "--dsw-static-neutral-800": "color-mix(in srgb, #414559 25%, #303446)",
      "--dsw-static-neutral-bluish-850": "#303446",
      "--dsw-static-neutral-850": "#303446",
      "--dsw-static-neutral-bluish-875": "color-mix(in srgb, #303446 50%, #292c3c)",
      "--dsw-static-neutral-875": "color-mix(in srgb, #303446 50%, #292c3c)",
      "--dsw-static-neutral-bluish-900": "#292c3c",
      "--dsw-static-neutral-900": "#292c3c",
      "--dsw-static-neutral-bluish-950": "color-mix(in srgb, #292c3c 50%, #232634)",
      "--dsw-static-neutral-950": "color-mix(in srgb, #292c3c 50%, #232634)",
      "--dsw-static-neutral-bluish-1000": "#232634",
      "--dsw-static-neutral-1000": "#232634",
      "--dsw-static-neutral-bluish-00": "#c6d0f5",
      "--dsw-static-neutral-00": "#c6d0f5",
      "--dsw-static-deepseek-50": "color-mix(in srgb, #ca9ee6 55%, #c6d0f5)",
      "--dsw-static-deepseek-100": "color-mix(in srgb, #ca9ee6 35%, #c6d0f5)",
      "--dsw-static-deepseek-200": "#babbf1",
      "--dsw-static-deepseek-300": "color-mix(in srgb, #ca9ee6 70%, #303446)",
      "--dsw-static-deepseek-400": "#ca9ee6",
      "--dsw-static-deepseek-450": "#ca9ee6",
      "--dsw-static-deepseek-500": "#ca9ee6",
      "--dsw-static-deepseek-600": "color-mix(in srgb, #ca9ee6 60%, #303446)",
      "--dsw-static-deepseek-800": "color-mix(in srgb, #ca9ee6 30%, #303446)",
      "--dsw-static-deepseek-900": "color-mix(in srgb, #ca9ee6 20%, #303446)",
      "--dsw-static-deepseek-700-delete": "color-mix(in srgb, #ca9ee6 45%, #303446)",
      "--dsw-static-blue-50": "color-mix(in srgb, #8caaee 55%, #c6d0f5)",
      "--dsw-static-blue-75": "color-mix(in srgb, #8caaee 35%, #c6d0f5)",
      "--dsw-static-blue-100": "color-mix(in srgb, #8caaee 25%, #c6d0f5)",
      "--dsw-static-blue-300": "color-mix(in srgb, #8caaee 75%, #303446)",
      "--dsw-static-blue-400": "color-mix(in srgb, #8caaee 85%, #303446)",
      "--dsw-static-blue-450": "#ca9ee6",
      "--dsw-static-blue-500": "#ca9ee6",
      "--dsw-static-blue-600": "color-mix(in srgb, #8caaee 70%, #303446)",
      "--dsw-static-blue-800": "color-mix(in srgb, #8caaee 50%, #303446)",
      "--dsw-static-blue-900": "color-mix(in srgb, #8caaee 35%, #303446)",
      "--dsw-static-blue-950": "color-mix(in srgb, #8caaee 25%, #303446)",
      "--dsw-static-blue-50p": "color-mix(in srgb, #8caaee 45%, #c6d0f5)",
      "--dsw-static-green-100": "color-mix(in srgb, #a6d189 30%, #c6d0f5)",
      "--dsw-static-green-400": "color-mix(in srgb, #a6d189 75%, #303446)",
      "--dsw-static-green-500": "#a6d189",
      "--dsw-static-green-900": "color-mix(in srgb, #a6d189 35%, #303446)",
      "--dsw-static-red-50": "color-mix(in srgb, #e78284 40%, #c6d0f5)",
      "--dsw-static-red-100": "color-mix(in srgb, #e78284 25%, #c6d0f5)",
      "--dsw-static-red-400": "color-mix(in srgb, #e78284 75%, #303446)",
      "--dsw-static-red-500": "#e78284",
      "--dsw-static-red-600": "color-mix(in srgb, #e78284 65%, #303446)",
      "--dsw-static-red-900": "color-mix(in srgb, #e78284 35%, #303446)",
      "--dsw-static-amber-100": "color-mix(in srgb, #e5c890 30%, #c6d0f5)",
      "--dsw-static-amber-400": "color-mix(in srgb, #e5c890 85%, #303446)",
      "--dsw-static-amber-500": "#ef9f76",
      "--dsw-static-amber-600": "#ef9f76",
      "--dsw-static-amber-900": "color-mix(in srgb, #ef9f76 40%, #303446)",
      "--dsw-static-violet-400": "#ca9ee6",
      "--dsw-static-violet-600": "color-mix(in srgb, #ca9ee6 60%, #303446)",
      "--dsw-ctp-sky": "#99d1db",
      "--dsw-ctp-peach": "#ef9f76",
      "--dsw-ctp-lavender": "#babbf1",
      "--dsw-ctp-blue": "#8caaee",
      "--dsw-ctp-pink": "#f4b8e4",
      "--dsw-ctp-teal": "#81c8be",
      "--dsw-ctp-sapphire": "#85c1dc",
      "--dsw-ctp-rosewater": "#f2d5cf",
      "--dsw-ctp-flamingo": "#eebebe",
      "--dsw-ctp-maroon": "#ea999c",
      "--dsw-alias-bg-base": "#303446",
      "--dsw-alias-bg-layer-1": "#292c3c",
      "--dsw-alias-bg-layer-2": "#414559",
      "--dsw-alias-bg-layer-3": "#51576d",
      "--dsw-alias-bg-overlay": "#414559",
      "--dsw-alias-bg-mask-1": "rgba(35, 38, 52, 0.5)",
      "--dsw-alias-bg-mask-2": "rgba(35, 38, 52, 0.2)",
      "--dsw-alias-bg-mask-3": "rgba(35, 38, 52, 0.48)",
      "--dsw-alias-bg-module-platform": "#414559",
      "--dsw-alias-bg-multi-select": "#414559",
      "--dsw-alias-bg-skeleton": "rgba(81, 87, 109, 0.08)",
      "--dsw-alias-border-l1": "rgba(115, 121, 148, 0.25)",
      "--dsw-alias-border-l2": "rgba(131, 139, 167, 0.45)",
      "--dsw-alias-border-l3": "rgba(131, 139, 167, 0.55)",
      "--dsw-alias-border-l4": "rgba(131, 139, 167, 0.7)",
      "--dsw-alias-label-primary": "#c6d0f5",
      "--dsw-alias-label-secondary": "#a5adce",
      "--dsw-alias-label-tertiary": "#b5bfe2",
      "--dsw-alias-label-caption": "#949cbb",
      "--dsw-alias-label-dimmed": "#b5bfe2",
      "--dsw-alias-label-deep-diving": "#ca9ee6",
      "--dsw-alias-label-deep-diving-shimmer": "#f4b8e4",
      "--dsw-alias-state-idle-primary": "#ca9ee6",
      "--dsw-alias-brand-primary": "#ca9ee6",
      "--dsw-alias-brand-text": "#232634",
      "--dsw-alias-button-primary-hover": "#babbf1",
      "--dsw-alias-button-primary-dimmed": "#414559",
      "--dsw-alias-button-elevated-fill": "#414559",
      "--dsw-alias-button-floating-fill": "#51576d",
      "--dsw-alias-button-floating-hover": "#626880",
      "--dsw-alias-button-ghost-active-border": "#626880",
      "--dsw-alias-button-ghost-active-fill": "#414559",
      "--dsw-alias-button-ghost-active-hover": "#51576d",
      "--dsw-alias-state-business-primary": "#ca9ee6",
      "--dsw-alias-state-business-tertiary": "#414559",
      "--dsw-alias-state-error-primary": "#e78284",
      "--dsw-alias-state-error-secondary": "#e78284",
      "--dsw-alias-state-success-primary": "#a6d189",
      "--dsw-alias-state-success-secondary": "#a6d189",
      "--dsw-alias-state-success-tertiary": "#414559",
      "--dsw-alias-state-warn-label": "#e5c890",
      "--dsw-alias-state-warn-primary": "#e5c890",
      "--dsw-alias-state-warn-secondary": "#e5c890",
      "--dsw-alias-state-warn-tertiary": "#414559",
      "--dsw-alias-interactive-bg-hover": "rgba(65, 69, 89, 0.45)",
      "--dsw-alias-interactive-bg-active": "rgba(81, 87, 109, 0.55)",
      "--dsw-alias-interactive-bg-hover-accent": "rgba(202, 158, 230, 0.14)",
      "--dsw-alias-interactive-bg-hover-danger": "rgba(231, 130, 132, 0.15)",
      "--dsw-alias-interactive-bg-hover-solid": "#51576d",
      "--dsw-alias-markdown-code-block": "#292c3c",
      "--dsw-alias-markdown-code-block-banner": "#414559",
      "--dsw-alias-markdown-code-segment-selected": "#414559",
      "--dsw-alias-markdown-code-segment-unselected": "#292c3c",
      "--dsw-alias-markdown-citation": "#414559",
      "--dsw-alias-markdown-inline-code": "#414559",
      "--dsw-alias-markdown-placeholder": "#414559",
      "--dsw-alias-markdown-tag": "#414559",
      "--dsw-alias-toast-bg": "#292c3c",
      "--dsw-alias-tooltip-bg": "#414559",
      "--dsw-specific-sidebar-fill": "#292c3c",
      "--dsw-specific-sidebar-nav-item-active": "#51576d",
      "--dsw-specific-sidebar-nav-item-active-accent": "rgba(202, 158, 230, 0.25)",
      "--dsw-specific-sidebar-nav-item-hover": "#414559",
      "--dsw-specific-bubble": "#414559",
      "--dsw-specific-bubble-highlight": "#51576d",
      "--dsw-specific-input-major": "#292c3c",
      "--dsw-specific-login-input": "#292c3c",
      "--dsw-specific-menu": "#414559",
      "--dsw-specific-selector": "#51576d",
      "--dsw-specific-tip": "#414559",
      "--dsw-alias-separator-primary": "rgba(202, 158, 230, 0.8)",
      "--dsw-alias-scrollbar-bg-l1": "#414559",
      "--dsw-alias-scrollbar-bg-l2": "#51576d",
      "--dsw-alias-scrollbar-hover-l1": "#626880",
      "--dsw-alias-scrollbar-hover-l2": "#626880",
      "--dsw-alias-bg-mask-photo": "rgba(0, 0, 0, 0.88)",
      "--dsw-alias-bg-mask-drop": "rgba(39, 39, 48, 0.7)",
      "--dsw-alias-border-inverted": "rgba(255, 255, 255, 0.06)",
      "--dsw-alias-border-inverted2": "rgba(255, 255, 255, 0.08)",
      "--dsw-alias-border-l2-darkmode-thin": "rgba(131, 139, 167, 0.3)",
      "--dsw-alias-brand-primary-invert": "#c6d0f5",
      "--dsw-alias-brand-primary-new-colorprimary-new-color": "#ca9ee6",
      "--dsw-alias-button-contrast-fill": "#c6d0f5",
      "--dsw-alias-button-info-fill": "#ca9ee6",
      "--dsw-alias-button-info-hover": "#6e5e86",
      "--dsw-alias-button-primary-fill": "#ca9ee6",
      "--dsw-alias-button-tool-bar-fill": "rgba(115, 121, 148, 0.5)",
      "--dsw-alias-button-tool-bar-fill-invisible": "rgba(115, 121, 148, 0.36)",
      "--dsw-alias-button-tool-bar-hover": "rgba(131, 139, 167, 0.6)",
      "--dsw-alias-label-primary-bluish": "#c6d0f5",
      "--dsw-alias-label-primary-dimmed": "#a5adce",
      "--dsw-alias-label-primary-foreground": "#232634",
      "--dsw-alias-label-on-color": "#232634",
      "--dsw-alias-label-primary-inverted": "#414559",
      "--shiki-foreground": "#c6d0f5",
      "--shiki-background": "#292c3c",
      "--shiki-token-constant": "#ef9f76",
      "--shiki-token-string": "#a6d189",
      "--shiki-token-comment": "#949cbb",
      "--shiki-token-keyword": "#ca9ee6",
      "--shiki-token-parameter": "#ea999c",
      "--shiki-token-function": "#8caaee",
      "--shiki-token-string-expression": "#a6d189",
      "--shiki-token-punctuation": "#a5adce",
      "--shiki-token-link": "#8caaee",
      "--shiki-token-inserted": "#a6d189",
      "--shiki-token-deleted": "#e78284",
      "--shiki-token-changed": "#ef9f76"
    }
  },
  {
    "id": "snowpalace-macchiato",
    "name": "Snow Palace Macchiato",
    "colorScheme": "dark",
    "tokens": {
      "--dsw-static-neutral-bluish-50": "color-mix(in srgb, #cad3f5 50%, #b8c0e0)",
      "--dsw-static-neutral-50": "color-mix(in srgb, #cad3f5 50%, #b8c0e0)",
      "--dsw-static-neutral-bluish-60": "#b8c0e0",
      "--dsw-static-neutral-60": "#b8c0e0",
      "--dsw-static-neutral-bluish-75": "color-mix(in srgb, #b8c0e0 50%, #a5adcb)",
      "--dsw-static-neutral-75": "color-mix(in srgb, #b8c0e0 50%, #a5adcb)",
      "--dsw-static-neutral-bluish-100": "#a5adcb",
      "--dsw-static-neutral-100": "#a5adcb",
      "--dsw-static-neutral-bluish-150": "color-mix(in srgb, #a5adcb 50%, #939ab7)",
      "--dsw-static-neutral-150": "color-mix(in srgb, #a5adcb 50%, #939ab7)",
      "--dsw-static-neutral-bluish-200": "#939ab7",
      "--dsw-static-neutral-200": "#939ab7",
      "--dsw-static-neutral-bluish-250": "color-mix(in srgb, #939ab7 50%, #8087a2)",
      "--dsw-static-neutral-250": "color-mix(in srgb, #939ab7 50%, #8087a2)",
      "--dsw-static-neutral-bluish-300": "#8087a2",
      "--dsw-static-neutral-300": "#8087a2",
      "--dsw-static-neutral-bluish-400": "color-mix(in srgb, #8087a2 50%, #6e738d)",
      "--dsw-static-neutral-400": "color-mix(in srgb, #8087a2 50%, #6e738d)",
      "--dsw-static-neutral-bluish-500": "#5b6078",
      "--dsw-static-neutral-500": "#5b6078",
      "--dsw-static-neutral-bluish-550": "color-mix(in srgb, #5b6078 50%, #494d64)",
      "--dsw-static-neutral-550": "color-mix(in srgb, #5b6078 50%, #494d64)",
      "--dsw-static-neutral-bluish-600": "#494d64",
      "--dsw-static-neutral-600": "#494d64",
      "--dsw-static-neutral-bluish-700": "#363a4f",
      "--dsw-static-neutral-700": "#363a4f",
      "--dsw-static-neutral-bluish-750": "color-mix(in srgb, #363a4f 50%, #24273a)",
      "--dsw-static-neutral-750": "color-mix(in srgb, #363a4f 50%, #24273a)",
      "--dsw-static-neutral-bluish-800": "color-mix(in srgb, #363a4f 25%, #24273a)",
      "--dsw-static-neutral-800": "color-mix(in srgb, #363a4f 25%, #24273a)",
      "--dsw-static-neutral-bluish-850": "#24273a",
      "--dsw-static-neutral-850": "#24273a",
      "--dsw-static-neutral-bluish-875": "color-mix(in srgb, #24273a 50%, #1e2030)",
      "--dsw-static-neutral-875": "color-mix(in srgb, #24273a 50%, #1e2030)",
      "--dsw-static-neutral-bluish-900": "#1e2030",
      "--dsw-static-neutral-900": "#1e2030",
      "--dsw-static-neutral-bluish-950": "color-mix(in srgb, #1e2030 50%, #181926)",
      "--dsw-static-neutral-950": "color-mix(in srgb, #1e2030 50%, #181926)",
      "--dsw-static-neutral-bluish-1000": "#181926",
      "--dsw-static-neutral-1000": "#181926",
      "--dsw-static-neutral-bluish-00": "#cad3f5",
      "--dsw-static-neutral-00": "#cad3f5",
      "--dsw-static-deepseek-50": "color-mix(in srgb, #c6a0f6 55%, #cad3f5)",
      "--dsw-static-deepseek-100": "color-mix(in srgb, #c6a0f6 35%, #cad3f5)",
      "--dsw-static-deepseek-200": "#b7bdf8",
      "--dsw-static-deepseek-300": "color-mix(in srgb, #c6a0f6 70%, #24273a)",
      "--dsw-static-deepseek-400": "#c6a0f6",
      "--dsw-static-deepseek-450": "#c6a0f6",
      "--dsw-static-deepseek-500": "#c6a0f6",
      "--dsw-static-deepseek-600": "color-mix(in srgb, #c6a0f6 60%, #24273a)",
      "--dsw-static-deepseek-800": "color-mix(in srgb, #c6a0f6 30%, #24273a)",
      "--dsw-static-deepseek-900": "color-mix(in srgb, #c6a0f6 20%, #24273a)",
      "--dsw-static-deepseek-700-delete": "color-mix(in srgb, #c6a0f6 45%, #24273a)",
      "--dsw-static-blue-50": "color-mix(in srgb, #8aadf4 55%, #cad3f5)",
      "--dsw-static-blue-75": "color-mix(in srgb, #8aadf4 35%, #cad3f5)",
      "--dsw-static-blue-100": "color-mix(in srgb, #8aadf4 25%, #cad3f5)",
      "--dsw-static-blue-300": "color-mix(in srgb, #8aadf4 75%, #24273a)",
      "--dsw-static-blue-400": "color-mix(in srgb, #8aadf4 85%, #24273a)",
      "--dsw-static-blue-450": "#c6a0f6",
      "--dsw-static-blue-500": "#c6a0f6",
      "--dsw-static-blue-600": "color-mix(in srgb, #8aadf4 70%, #24273a)",
      "--dsw-static-blue-800": "color-mix(in srgb, #8aadf4 50%, #24273a)",
      "--dsw-static-blue-900": "color-mix(in srgb, #8aadf4 35%, #24273a)",
      "--dsw-static-blue-950": "color-mix(in srgb, #8aadf4 25%, #24273a)",
      "--dsw-static-blue-50p": "color-mix(in srgb, #8aadf4 45%, #cad3f5)",
      "--dsw-static-green-100": "color-mix(in srgb, #a6da95 30%, #cad3f5)",
      "--dsw-static-green-400": "color-mix(in srgb, #a6da95 75%, #24273a)",
      "--dsw-static-green-500": "#a6da95",
      "--dsw-static-green-900": "color-mix(in srgb, #a6da95 35%, #24273a)",
      "--dsw-static-red-50": "color-mix(in srgb, #ed8796 40%, #cad3f5)",
      "--dsw-static-red-100": "color-mix(in srgb, #ed8796 25%, #cad3f5)",
      "--dsw-static-red-400": "color-mix(in srgb, #ed8796 75%, #24273a)",
      "--dsw-static-red-500": "#ed8796",
      "--dsw-static-red-600": "color-mix(in srgb, #ed8796 65%, #24273a)",
      "--dsw-static-red-900": "color-mix(in srgb, #ed8796 35%, #24273a)",
      "--dsw-static-amber-100": "color-mix(in srgb, #eed49f 30%, #cad3f5)",
      "--dsw-static-amber-400": "color-mix(in srgb, #eed49f 85%, #24273a)",
      "--dsw-static-amber-500": "#f5a97f",
      "--dsw-static-amber-600": "#f5a97f",
      "--dsw-static-amber-900": "color-mix(in srgb, #f5a97f 40%, #24273a)",
      "--dsw-static-violet-400": "#c6a0f6",
      "--dsw-static-violet-600": "color-mix(in srgb, #c6a0f6 60%, #24273a)",
      "--dsw-ctp-sky": "#91d7e3",
      "--dsw-ctp-peach": "#f5a97f",
      "--dsw-ctp-lavender": "#b7bdf8",
      "--dsw-ctp-blue": "#8aadf4",
      "--dsw-ctp-pink": "#f5bde6",
      "--dsw-ctp-teal": "#8bd5ca",
      "--dsw-ctp-sapphire": "#7dc4e4",
      "--dsw-ctp-rosewater": "#f4dbd6",
      "--dsw-ctp-flamingo": "#f0c6c6",
      "--dsw-ctp-maroon": "#ee99a0",
      "--dsw-alias-bg-base": "#24273a",
      "--dsw-alias-bg-layer-1": "#1e2030",
      "--dsw-alias-bg-layer-2": "#363a4f",
      "--dsw-alias-bg-layer-3": "#494d64",
      "--dsw-alias-bg-overlay": "#363a4f",
      "--dsw-alias-bg-mask-1": "rgba(24, 25, 38, 0.5)",
      "--dsw-alias-bg-mask-2": "rgba(24, 25, 38, 0.2)",
      "--dsw-alias-bg-mask-3": "rgba(24, 25, 38, 0.48)",
      "--dsw-alias-bg-module-platform": "#363a4f",
      "--dsw-alias-bg-multi-select": "#363a4f",
      "--dsw-alias-bg-skeleton": "rgba(73, 77, 100, 0.08)",
      "--dsw-alias-border-l1": "rgba(110, 115, 141, 0.25)",
      "--dsw-alias-border-l2": "rgba(128, 135, 162, 0.45)",
      "--dsw-alias-border-l3": "rgba(128, 135, 162, 0.55)",
      "--dsw-alias-border-l4": "rgba(128, 135, 162, 0.7)",
      "--dsw-alias-label-primary": "#cad3f5",
      "--dsw-alias-label-secondary": "#a5adcb",
      "--dsw-alias-label-tertiary": "#b8c0e0",
      "--dsw-alias-label-caption": "#939ab7",
      "--dsw-alias-label-dimmed": "#b8c0e0",
      "--dsw-alias-label-deep-diving": "#c6a0f6",
      "--dsw-alias-label-deep-diving-shimmer": "#f5bde6",
      "--dsw-alias-state-idle-primary": "#c6a0f6",
      "--dsw-alias-brand-primary": "#c6a0f6",
      "--dsw-alias-brand-text": "#181926",
      "--dsw-alias-button-primary-hover": "#b7bdf8",
      "--dsw-alias-button-primary-dimmed": "#363a4f",
      "--dsw-alias-button-elevated-fill": "#363a4f",
      "--dsw-alias-button-floating-fill": "#494d64",
      "--dsw-alias-button-floating-hover": "#5b6078",
      "--dsw-alias-button-ghost-active-border": "#5b6078",
      "--dsw-alias-button-ghost-active-fill": "#363a4f",
      "--dsw-alias-button-ghost-active-hover": "#494d64",
      "--dsw-alias-state-business-primary": "#c6a0f6",
      "--dsw-alias-state-business-tertiary": "#363a4f",
      "--dsw-alias-state-error-primary": "#ed8796",
      "--dsw-alias-state-error-secondary": "#ed8796",
      "--dsw-alias-state-success-primary": "#a6da95",
      "--dsw-alias-state-success-secondary": "#a6da95",
      "--dsw-alias-state-success-tertiary": "#363a4f",
      "--dsw-alias-state-warn-label": "#eed49f",
      "--dsw-alias-state-warn-primary": "#eed49f",
      "--dsw-alias-state-warn-secondary": "#eed49f",
      "--dsw-alias-state-warn-tertiary": "#363a4f",
      "--dsw-alias-interactive-bg-hover": "rgba(54, 58, 79, 0.45)",
      "--dsw-alias-interactive-bg-active": "rgba(73, 77, 100, 0.55)",
      "--dsw-alias-interactive-bg-hover-accent": "rgba(198, 160, 246, 0.14)",
      "--dsw-alias-interactive-bg-hover-danger": "rgba(237, 135, 150, 0.15)",
      "--dsw-alias-interactive-bg-hover-solid": "#494d64",
      "--dsw-alias-markdown-code-block": "#1e2030",
      "--dsw-alias-markdown-code-block-banner": "#363a4f",
      "--dsw-alias-markdown-code-segment-selected": "#363a4f",
      "--dsw-alias-markdown-code-segment-unselected": "#1e2030",
      "--dsw-alias-markdown-citation": "#363a4f",
      "--dsw-alias-markdown-inline-code": "#363a4f",
      "--dsw-alias-markdown-placeholder": "#363a4f",
      "--dsw-alias-markdown-tag": "#363a4f",
      "--dsw-alias-toast-bg": "#1e2030",
      "--dsw-alias-tooltip-bg": "#363a4f",
      "--dsw-specific-sidebar-fill": "#1e2030",
      "--dsw-specific-sidebar-nav-item-active": "#494d64",
      "--dsw-specific-sidebar-nav-item-active-accent": "rgba(198, 160, 246, 0.25)",
      "--dsw-specific-sidebar-nav-item-hover": "#363a4f",
      "--dsw-specific-bubble": "#363a4f",
      "--dsw-specific-bubble-highlight": "#494d64",
      "--dsw-specific-input-major": "#1e2030",
      "--dsw-specific-login-input": "#1e2030",
      "--dsw-specific-menu": "#363a4f",
      "--dsw-specific-selector": "#494d64",
      "--dsw-specific-tip": "#363a4f",
      "--dsw-alias-separator-primary": "rgba(198, 160, 246, 0.8)",
      "--dsw-alias-scrollbar-bg-l1": "#363a4f",
      "--dsw-alias-scrollbar-bg-l2": "#494d64",
      "--dsw-alias-scrollbar-hover-l1": "#5b6078",
      "--dsw-alias-scrollbar-hover-l2": "#5b6078",
      "--dsw-alias-bg-mask-photo": "rgba(0, 0, 0, 0.88)",
      "--dsw-alias-bg-mask-drop": "rgba(39, 39, 48, 0.7)",
      "--dsw-alias-border-inverted": "rgba(255, 255, 255, 0.06)",
      "--dsw-alias-border-inverted2": "rgba(255, 255, 255, 0.08)",
      "--dsw-alias-border-l2-darkmode-thin": "rgba(128, 135, 162, 0.3)",
      "--dsw-alias-brand-primary-invert": "#cad3f5",
      "--dsw-alias-brand-primary-new-colorprimary-new-color": "#c6a0f6",
      "--dsw-alias-button-contrast-fill": "#cad3f5",
      "--dsw-alias-button-info-fill": "#c6a0f6",
      "--dsw-alias-button-info-hover": "#655785",
      "--dsw-alias-button-primary-fill": "#c6a0f6",
      "--dsw-alias-button-tool-bar-fill": "rgba(110, 115, 141, 0.5)",
      "--dsw-alias-button-tool-bar-fill-invisible": "rgba(110, 115, 141, 0.36)",
      "--dsw-alias-button-tool-bar-hover": "rgba(128, 135, 162, 0.6)",
      "--dsw-alias-label-primary-bluish": "#cad3f5",
      "--dsw-alias-label-primary-dimmed": "#a5adcb",
      "--dsw-alias-label-primary-foreground": "#181926",
      "--dsw-alias-label-on-color": "#181926",
      "--dsw-alias-label-primary-inverted": "#363a4f",
      "--shiki-foreground": "#cad3f5",
      "--shiki-background": "#1e2030",
      "--shiki-token-constant": "#f5a97f",
      "--shiki-token-string": "#a6da95",
      "--shiki-token-comment": "#939ab7",
      "--shiki-token-keyword": "#c6a0f6",
      "--shiki-token-parameter": "#ee99a0",
      "--shiki-token-function": "#8aadf4",
      "--shiki-token-string-expression": "#a6da95",
      "--shiki-token-punctuation": "#a5adcb",
      "--shiki-token-link": "#8aadf4",
      "--shiki-token-inserted": "#a6da95",
      "--shiki-token-deleted": "#ed8796",
      "--shiki-token-changed": "#f5a97f"
    }
  },
  {
    "id": "snowpalace-mocha",
    "name": "Snow Palace Mocha",
    "colorScheme": "dark",
    "tokens": {
      "--dsw-static-neutral-bluish-50": "color-mix(in srgb, #cdd6f4 50%, #bac2de)",
      "--dsw-static-neutral-50": "color-mix(in srgb, #cdd6f4 50%, #bac2de)",
      "--dsw-static-neutral-bluish-60": "#bac2de",
      "--dsw-static-neutral-60": "#bac2de",
      "--dsw-static-neutral-bluish-75": "color-mix(in srgb, #bac2de 50%, #a6adc8)",
      "--dsw-static-neutral-75": "color-mix(in srgb, #bac2de 50%, #a6adc8)",
      "--dsw-static-neutral-bluish-100": "#a6adc8",
      "--dsw-static-neutral-100": "#a6adc8",
      "--dsw-static-neutral-bluish-150": "color-mix(in srgb, #a6adc8 50%, #9399b2)",
      "--dsw-static-neutral-150": "color-mix(in srgb, #a6adc8 50%, #9399b2)",
      "--dsw-static-neutral-bluish-200": "#9399b2",
      "--dsw-static-neutral-200": "#9399b2",
      "--dsw-static-neutral-bluish-250": "color-mix(in srgb, #9399b2 50%, #7f849c)",
      "--dsw-static-neutral-250": "color-mix(in srgb, #9399b2 50%, #7f849c)",
      "--dsw-static-neutral-bluish-300": "#7f849c",
      "--dsw-static-neutral-300": "#7f849c",
      "--dsw-static-neutral-bluish-400": "color-mix(in srgb, #7f849c 50%, #6c7086)",
      "--dsw-static-neutral-400": "color-mix(in srgb, #7f849c 50%, #6c7086)",
      "--dsw-static-neutral-bluish-500": "#585b70",
      "--dsw-static-neutral-500": "#585b70",
      "--dsw-static-neutral-bluish-550": "color-mix(in srgb, #585b70 50%, #45475a)",
      "--dsw-static-neutral-550": "color-mix(in srgb, #585b70 50%, #45475a)",
      "--dsw-static-neutral-bluish-600": "#45475a",
      "--dsw-static-neutral-600": "#45475a",
      "--dsw-static-neutral-bluish-700": "#313244",
      "--dsw-static-neutral-700": "#313244",
      "--dsw-static-neutral-bluish-750": "color-mix(in srgb, #313244 50%, #1e1e2e)",
      "--dsw-static-neutral-750": "color-mix(in srgb, #313244 50%, #1e1e2e)",
      "--dsw-static-neutral-bluish-800": "color-mix(in srgb, #313244 25%, #1e1e2e)",
      "--dsw-static-neutral-800": "color-mix(in srgb, #313244 25%, #1e1e2e)",
      "--dsw-static-neutral-bluish-850": "#1e1e2e",
      "--dsw-static-neutral-850": "#1e1e2e",
      "--dsw-static-neutral-bluish-875": "color-mix(in srgb, #1e1e2e 50%, #181825)",
      "--dsw-static-neutral-875": "color-mix(in srgb, #1e1e2e 50%, #181825)",
      "--dsw-static-neutral-bluish-900": "#181825",
      "--dsw-static-neutral-900": "#181825",
      "--dsw-static-neutral-bluish-950": "color-mix(in srgb, #181825 50%, #11111b)",
      "--dsw-static-neutral-950": "color-mix(in srgb, #181825 50%, #11111b)",
      "--dsw-static-neutral-bluish-1000": "#11111b",
      "--dsw-static-neutral-1000": "#11111b",
      "--dsw-static-neutral-bluish-00": "#cdd6f4",
      "--dsw-static-neutral-00": "#cdd6f4",
      "--dsw-static-deepseek-50": "color-mix(in srgb, #cba6f7 55%, #cdd6f4)",
      "--dsw-static-deepseek-100": "color-mix(in srgb, #cba6f7 35%, #cdd6f4)",
      "--dsw-static-deepseek-200": "#b4befe",
      "--dsw-static-deepseek-300": "color-mix(in srgb, #cba6f7 70%, #1e1e2e)",
      "--dsw-static-deepseek-400": "#cba6f7",
      "--dsw-static-deepseek-450": "#cba6f7",
      "--dsw-static-deepseek-500": "#cba6f7",
      "--dsw-static-deepseek-600": "color-mix(in srgb, #cba6f7 60%, #1e1e2e)",
      "--dsw-static-deepseek-800": "color-mix(in srgb, #cba6f7 30%, #1e1e2e)",
      "--dsw-static-deepseek-900": "color-mix(in srgb, #cba6f7 20%, #1e1e2e)",
      "--dsw-static-deepseek-700-delete": "color-mix(in srgb, #cba6f7 45%, #1e1e2e)",
      "--dsw-static-blue-50": "color-mix(in srgb, #89b4fa 55%, #cdd6f4)",
      "--dsw-static-blue-75": "color-mix(in srgb, #89b4fa 35%, #cdd6f4)",
      "--dsw-static-blue-100": "color-mix(in srgb, #89b4fa 25%, #cdd6f4)",
      "--dsw-static-blue-300": "color-mix(in srgb, #89b4fa 75%, #1e1e2e)",
      "--dsw-static-blue-400": "color-mix(in srgb, #89b4fa 85%, #1e1e2e)",
      "--dsw-static-blue-450": "#cba6f7",
      "--dsw-static-blue-500": "#cba6f7",
      "--dsw-static-blue-600": "color-mix(in srgb, #89b4fa 70%, #1e1e2e)",
      "--dsw-static-blue-800": "color-mix(in srgb, #89b4fa 50%, #1e1e2e)",
      "--dsw-static-blue-900": "color-mix(in srgb, #89b4fa 35%, #1e1e2e)",
      "--dsw-static-blue-950": "color-mix(in srgb, #89b4fa 25%, #1e1e2e)",
      "--dsw-static-blue-50p": "color-mix(in srgb, #89b4fa 45%, #cdd6f4)",
      "--dsw-static-green-100": "color-mix(in srgb, #a6e3a1 30%, #cdd6f4)",
      "--dsw-static-green-400": "color-mix(in srgb, #a6e3a1 75%, #1e1e2e)",
      "--dsw-static-green-500": "#a6e3a1",
      "--dsw-static-green-900": "color-mix(in srgb, #a6e3a1 35%, #1e1e2e)",
      "--dsw-static-red-50": "color-mix(in srgb, #f38ba8 40%, #cdd6f4)",
      "--dsw-static-red-100": "color-mix(in srgb, #f38ba8 25%, #cdd6f4)",
      "--dsw-static-red-400": "color-mix(in srgb, #f38ba8 75%, #1e1e2e)",
      "--dsw-static-red-500": "#f38ba8",
      "--dsw-static-red-600": "color-mix(in srgb, #f38ba8 65%, #1e1e2e)",
      "--dsw-static-red-900": "color-mix(in srgb, #f38ba8 35%, #1e1e2e)",
      "--dsw-static-amber-100": "color-mix(in srgb, #f9e2af 30%, #cdd6f4)",
      "--dsw-static-amber-400": "color-mix(in srgb, #f9e2af 85%, #1e1e2e)",
      "--dsw-static-amber-500": "#fab387",
      "--dsw-static-amber-600": "#fab387",
      "--dsw-static-amber-900": "color-mix(in srgb, #fab387 40%, #1e1e2e)",
      "--dsw-static-violet-400": "#cba6f7",
      "--dsw-static-violet-600": "color-mix(in srgb, #cba6f7 60%, #1e1e2e)",
      "--dsw-ctp-sky": "#89dceb",
      "--dsw-ctp-peach": "#fab387",
      "--dsw-ctp-lavender": "#b4befe",
      "--dsw-ctp-blue": "#89b4fa",
      "--dsw-ctp-pink": "#f5c2e7",
      "--dsw-ctp-teal": "#94e2d5",
      "--dsw-ctp-sapphire": "#74c7ec",
      "--dsw-ctp-rosewater": "#f5e0dc",
      "--dsw-ctp-flamingo": "#f2cdcd",
      "--dsw-ctp-maroon": "#eba0ac",
      "--dsw-alias-bg-base": "#1e1e2e",
      "--dsw-alias-bg-layer-1": "#181825",
      "--dsw-alias-bg-layer-2": "#313244",
      "--dsw-alias-bg-layer-3": "#45475a",
      "--dsw-alias-bg-overlay": "#313244",
      "--dsw-alias-bg-mask-1": "rgba(17, 17, 27, 0.5)",
      "--dsw-alias-bg-mask-2": "rgba(17, 17, 27, 0.2)",
      "--dsw-alias-bg-mask-3": "rgba(17, 17, 27, 0.48)",
      "--dsw-alias-bg-module-platform": "#313244",
      "--dsw-alias-bg-multi-select": "#313244",
      "--dsw-alias-bg-skeleton": "rgba(69, 71, 90, 0.08)",
      "--dsw-alias-border-l1": "rgba(108, 112, 134, 0.25)",
      "--dsw-alias-border-l2": "rgba(127, 132, 156, 0.45)",
      "--dsw-alias-border-l3": "rgba(127, 132, 156, 0.55)",
      "--dsw-alias-border-l4": "rgba(127, 132, 156, 0.7)",
      "--dsw-alias-label-primary": "#f8f8f2",
      "--dsw-alias-label-secondary": "#a6adc8",
      "--dsw-alias-label-tertiary": "#bac2de",
      "--dsw-alias-label-caption": "#9399b2",
      "--dsw-alias-label-dimmed": "#bac2de",
      "--dsw-alias-label-deep-diving": "#cba6f7",
      "--dsw-alias-label-deep-diving-shimmer": "#f5c2e7",
      "--dsw-alias-state-idle-primary": "#cba6f7",
      "--dsw-alias-brand-primary": "#cba6f7",
      "--dsw-alias-brand-text": "#11111b",
      "--dsw-alias-button-primary-hover": "#b4befe",
      "--dsw-alias-button-primary-dimmed": "#313244",
      "--dsw-alias-button-elevated-fill": "#313244",
      "--dsw-alias-button-floating-fill": "#45475a",
      "--dsw-alias-button-floating-hover": "#585b70",
      "--dsw-alias-button-ghost-active-border": "#585b70",
      "--dsw-alias-button-ghost-active-fill": "#313244",
      "--dsw-alias-button-ghost-active-hover": "#45475a",
      "--dsw-alias-state-business-primary": "#cba6f7",
      "--dsw-alias-state-business-tertiary": "#313244",
      "--dsw-alias-state-error-primary": "#f38ba8",
      "--dsw-alias-state-error-secondary": "#f38ba8",
      "--dsw-alias-state-success-primary": "#a6e3a1",
      "--dsw-alias-state-success-secondary": "#a6e3a1",
      "--dsw-alias-state-success-tertiary": "#313244",
      "--dsw-alias-state-warn-label": "#f9e2af",
      "--dsw-alias-state-warn-primary": "#f9e2af",
      "--dsw-alias-state-warn-secondary": "#f9e2af",
      "--dsw-alias-state-warn-tertiary": "#313244",
      "--dsw-alias-interactive-bg-hover": "rgba(49, 50, 68, 0.45)",
      "--dsw-alias-interactive-bg-active": "rgba(69, 71, 90, 0.55)",
      "--dsw-alias-interactive-bg-hover-accent": "rgba(203, 166, 247, 0.14)",
      "--dsw-alias-interactive-bg-hover-danger": "rgba(243, 139, 168, 0.15)",
      "--dsw-alias-interactive-bg-hover-solid": "#45475a",
      "--dsw-alias-markdown-code-block": "#181825",
      "--dsw-alias-markdown-code-block-banner": "#313244",
      "--dsw-alias-markdown-code-segment-selected": "#313244",
      "--dsw-alias-markdown-code-segment-unselected": "#181825",
      "--dsw-alias-markdown-citation": "#313244",
      "--dsw-alias-markdown-inline-code": "#313244",
      "--dsw-alias-markdown-placeholder": "#313244",
      "--dsw-alias-markdown-tag": "#313244",
      "--dsw-alias-toast-bg": "#181825",
      "--dsw-alias-tooltip-bg": "#313244",
      "--dsw-specific-sidebar-fill": "#181825",
      "--dsw-specific-sidebar-nav-item-active": "#45475a",
      "--dsw-specific-sidebar-nav-item-active-accent": "rgba(203, 166, 247, 0.25)",
      "--dsw-specific-sidebar-nav-item-hover": "#313244",
      "--dsw-specific-bubble": "#313244",
      "--dsw-specific-bubble-highlight": "#45475a",
      "--dsw-specific-input-major": "#181825",
      "--dsw-specific-login-input": "#181825",
      "--dsw-specific-menu": "#313244",
      "--dsw-specific-selector": "#45475a",
      "--dsw-specific-tip": "#313244",
      "--dsw-alias-separator-primary": "rgba(203, 166, 247, 0.8)",
      "--dsw-alias-scrollbar-bg-l1": "#313244",
      "--dsw-alias-scrollbar-bg-l2": "#45475a",
      "--dsw-alias-scrollbar-hover-l1": "#585b70",
      "--dsw-alias-scrollbar-hover-l2": "#585b70",
      "--dsw-alias-bg-mask-photo": "rgba(0, 0, 0, 0.88)",
      "--dsw-alias-bg-mask-drop": "rgba(39, 39, 48, 0.7)",
      "--dsw-alias-border-inverted": "rgba(255, 255, 255, 0.06)",
      "--dsw-alias-border-inverted2": "rgba(255, 255, 255, 0.08)",
      "--dsw-alias-border-l2-darkmode-thin": "rgba(127, 132, 156, 0.3)",
      "--dsw-alias-brand-primary-invert": "#cdd6f4",
      "--dsw-alias-brand-primary-new-colorprimary-new-color": "#cba6f7",
      "--dsw-alias-button-contrast-fill": "#cdd6f4",
      "--dsw-alias-button-info-fill": "#cba6f7",
      "--dsw-alias-button-info-hover": "#63547e",
      "--dsw-alias-button-primary-fill": "#cba6f7",
      "--dsw-alias-button-tool-bar-fill": "rgba(108, 112, 134, 0.5)",
      "--dsw-alias-button-tool-bar-fill-invisible": "rgba(108, 112, 134, 0.36)",
      "--dsw-alias-button-tool-bar-hover": "rgba(127, 132, 156, 0.6)",
      "--dsw-alias-label-primary-bluish": "#f8f8f2",
      "--dsw-alias-label-primary-dimmed": "#a6adc8",
      "--dsw-alias-label-primary-foreground": "#11111b",
      "--dsw-alias-label-on-color": "#11111b",
      "--dsw-alias-label-primary-inverted": "#313244",
      "--shiki-foreground": "#f8f8f2",
      "--shiki-background": "#181825",
      "--shiki-token-constant": "#fab387",
      "--shiki-token-string": "#a6e3a1",
      "--shiki-token-comment": "#9399b2",
      "--shiki-token-keyword": "#cba6f7",
      "--shiki-token-parameter": "#eba0ac",
      "--shiki-token-function": "#89b4fa",
      "--shiki-token-string-expression": "#a6e3a1",
      "--shiki-token-punctuation": "#a6adc8",
      "--shiki-token-link": "#89b4fa",
      "--shiki-token-inserted": "#a6e3a1",
      "--shiki-token-deleted": "#f38ba8",
      "--shiki-token-changed": "#fab387"
    }
  },
  {
    "id": "snowpalace-dracula",
    "name": "Snow Palace Dracula",
    "colorScheme": "dark",
    "tokens": {
      "--dsw-static-neutral-bluish-50": "color-mix(in srgb, #f8f8f2 50%, #d8d8e8)",
      "--dsw-static-neutral-50": "color-mix(in srgb, #f8f8f2 50%, #d8d8e8)",
      "--dsw-static-neutral-bluish-60": "#d8d8e8",
      "--dsw-static-neutral-60": "#d8d8e8",
      "--dsw-static-neutral-bluish-75": "color-mix(in srgb, #d8d8e8 50%, #b0b6d0)",
      "--dsw-static-neutral-75": "color-mix(in srgb, #d8d8e8 50%, #b0b6d0)",
      "--dsw-static-neutral-bluish-100": "#b0b6d0",
      "--dsw-static-neutral-100": "#b0b6d0",
      "--dsw-static-neutral-bluish-150": "color-mix(in srgb, #b0b6d0 50%, #9299b8)",
      "--dsw-static-neutral-150": "color-mix(in srgb, #b0b6d0 50%, #9299b8)",
      "--dsw-static-neutral-bluish-200": "#9299b8",
      "--dsw-static-neutral-200": "#9299b8",
      "--dsw-static-neutral-bluish-250": "color-mix(in srgb, #9299b8 50%, #767d9e)",
      "--dsw-static-neutral-250": "color-mix(in srgb, #9299b8 50%, #767d9e)",
      "--dsw-static-neutral-bluish-300": "#767d9e",
      "--dsw-static-neutral-300": "#767d9e",
      "--dsw-static-neutral-bluish-400": "color-mix(in srgb, #767d9e 50%, #5c6380)",
      "--dsw-static-neutral-400": "color-mix(in srgb, #767d9e 50%, #5c6380)",
      "--dsw-static-neutral-bluish-500": "#44475a",
      "--dsw-static-neutral-500": "#44475a",
      "--dsw-static-neutral-bluish-550": "color-mix(in srgb, #44475a 50%, #3a3d4d)",
      "--dsw-static-neutral-550": "color-mix(in srgb, #44475a 50%, #3a3d4d)",
      "--dsw-static-neutral-bluish-600": "#3a3d4d",
      "--dsw-static-neutral-600": "#3a3d4d",
      "--dsw-static-neutral-bluish-700": "#30323f",
      "--dsw-static-neutral-700": "#30323f",
      "--dsw-static-neutral-bluish-750": "color-mix(in srgb, #30323f 50%, #282a36)",
      "--dsw-static-neutral-750": "color-mix(in srgb, #30323f 50%, #282a36)",
      "--dsw-static-neutral-bluish-800": "color-mix(in srgb, #30323f 25%, #282a36)",
      "--dsw-static-neutral-800": "color-mix(in srgb, #30323f 25%, #282a36)",
      "--dsw-static-neutral-bluish-850": "#282a36",
      "--dsw-static-neutral-850": "#282a36",
      "--dsw-static-neutral-bluish-875": "color-mix(in srgb, #282a36 50%, #21222c)",
      "--dsw-static-neutral-875": "color-mix(in srgb, #282a36 50%, #21222c)",
      "--dsw-static-neutral-bluish-900": "#21222c",
      "--dsw-static-neutral-900": "#21222c",
      "--dsw-static-neutral-bluish-950": "color-mix(in srgb, #21222c 50%, #191a21)",
      "--dsw-static-neutral-950": "color-mix(in srgb, #21222c 50%, #191a21)",
      "--dsw-static-neutral-bluish-1000": "#191a21",
      "--dsw-static-neutral-1000": "#191a21",
      "--dsw-static-neutral-bluish-00": "#f8f8f2",
      "--dsw-static-neutral-00": "#f8f8f2",
      "--dsw-static-deepseek-50": "color-mix(in srgb, #bd93f9 55%, #f8f8f2)",
      "--dsw-static-deepseek-100": "color-mix(in srgb, #bd93f9 35%, #f8f8f2)",
      "--dsw-static-deepseek-200": "#d6bbff",
      "--dsw-static-deepseek-300": "color-mix(in srgb, #bd93f9 70%, #282a36)",
      "--dsw-static-deepseek-400": "#bd93f9",
      "--dsw-static-deepseek-450": "#bd93f9",
      "--dsw-static-deepseek-500": "#bd93f9",
      "--dsw-static-deepseek-600": "color-mix(in srgb, #bd93f9 60%, #282a36)",
      "--dsw-static-deepseek-800": "color-mix(in srgb, #bd93f9 30%, #282a36)",
      "--dsw-static-deepseek-900": "color-mix(in srgb, #bd93f9 20%, #282a36)",
      "--dsw-static-deepseek-700-delete": "color-mix(in srgb, #bd93f9 45%, #282a36)",
      "--dsw-static-blue-50": "color-mix(in srgb, #8be9fd 55%, #f8f8f2)",
      "--dsw-static-blue-75": "color-mix(in srgb, #8be9fd 35%, #f8f8f2)",
      "--dsw-static-blue-100": "color-mix(in srgb, #8be9fd 25%, #f8f8f2)",
      "--dsw-static-blue-300": "color-mix(in srgb, #8be9fd 75%, #282a36)",
      "--dsw-static-blue-400": "color-mix(in srgb, #8be9fd 85%, #282a36)",
      "--dsw-static-blue-450": "#bd93f9",
      "--dsw-static-blue-500": "#bd93f9",
      "--dsw-static-blue-600": "color-mix(in srgb, #8be9fd 70%, #282a36)",
      "--dsw-static-blue-800": "color-mix(in srgb, #8be9fd 50%, #282a36)",
      "--dsw-static-blue-900": "color-mix(in srgb, #8be9fd 35%, #282a36)",
      "--dsw-static-blue-950": "color-mix(in srgb, #8be9fd 25%, #282a36)",
      "--dsw-static-blue-50p": "color-mix(in srgb, #8be9fd 45%, #f8f8f2)",
      "--dsw-static-green-100": "color-mix(in srgb, #50fa7b 30%, #f8f8f2)",
      "--dsw-static-green-400": "color-mix(in srgb, #50fa7b 75%, #282a36)",
      "--dsw-static-green-500": "#50fa7b",
      "--dsw-static-green-900": "color-mix(in srgb, #50fa7b 35%, #282a36)",
      "--dsw-static-red-50": "color-mix(in srgb, #ff5555 40%, #f8f8f2)",
      "--dsw-static-red-100": "color-mix(in srgb, #ff5555 25%, #f8f8f2)",
      "--dsw-static-red-400": "color-mix(in srgb, #ff5555 75%, #282a36)",
      "--dsw-static-red-500": "#ff5555",
      "--dsw-static-red-600": "color-mix(in srgb, #ff5555 65%, #282a36)",
      "--dsw-static-red-900": "color-mix(in srgb, #ff5555 35%, #282a36)",
      "--dsw-static-amber-100": "color-mix(in srgb, #f1fa8c 30%, #f8f8f2)",
      "--dsw-static-amber-400": "color-mix(in srgb, #f1fa8c 85%, #282a36)",
      "--dsw-static-amber-500": "#ffb86c",
      "--dsw-static-amber-600": "#ffb86c",
      "--dsw-static-amber-900": "color-mix(in srgb, #ffb86c 40%, #282a36)",
      "--dsw-static-violet-400": "#bd93f9",
      "--dsw-static-violet-600": "color-mix(in srgb, #bd93f9 60%, #282a36)",
      "--dsw-ctp-sky": "#8be9fd",
      "--dsw-ctp-peach": "#ffb86c",
      "--dsw-ctp-lavender": "#d6bbff",
      "--dsw-ctp-blue": "#8be9fd",
      "--dsw-ctp-pink": "#ff79c6",
      "--dsw-ctp-teal": "#8be9fd",
      "--dsw-ctp-sapphire": "#7ad7f0",
      "--dsw-ctp-rosewater": "#ffb8d1",
      "--dsw-ctp-flamingo": "#ff92d0",
      "--dsw-ctp-maroon": "#ff6e6e",
      "--dsw-alias-bg-base": "#282a36",
      "--dsw-alias-bg-layer-1": "#21222c",
      "--dsw-alias-bg-layer-2": "#30323f",
      "--dsw-alias-bg-layer-3": "#3a3d4d",
      "--dsw-alias-bg-overlay": "#30323f",
      "--dsw-alias-bg-mask-1": "rgba(25, 26, 33, 0.5)",
      "--dsw-alias-bg-mask-2": "rgba(25, 26, 33, 0.2)",
      "--dsw-alias-bg-mask-3": "rgba(25, 26, 33, 0.48)",
      "--dsw-alias-bg-module-platform": "#30323f",
      "--dsw-alias-bg-multi-select": "#30323f",
      "--dsw-alias-bg-skeleton": "rgba(58, 61, 77, 0.08)",
      "--dsw-alias-border-l1": "rgba(92, 99, 128, 0.25)",
      "--dsw-alias-border-l2": "rgba(118, 125, 158, 0.45)",
      "--dsw-alias-border-l3": "rgba(118, 125, 158, 0.55)",
      "--dsw-alias-border-l4": "rgba(118, 125, 158, 0.7)",
      "--dsw-alias-label-primary": "#f8f8f2",
      "--dsw-alias-label-secondary": "#b0b6d0",
      "--dsw-alias-label-tertiary": "#d8d8e8",
      "--dsw-alias-label-caption": "#9299b8",
      "--dsw-alias-label-dimmed": "#d8d8e8",
      "--dsw-alias-label-deep-diving": "#bd93f9",
      "--dsw-alias-label-deep-diving-shimmer": "#ff79c6",
      "--dsw-alias-state-idle-primary": "#bd93f9",
      "--dsw-alias-brand-primary": "#bd93f9",
      "--dsw-alias-brand-text": "#191a21",
      "--dsw-alias-button-primary-hover": "#d6bbff",
      "--dsw-alias-button-primary-dimmed": "#30323f",
      "--dsw-alias-button-elevated-fill": "#30323f",
      "--dsw-alias-button-floating-fill": "#3a3d4d",
      "--dsw-alias-button-floating-hover": "#44475a",
      "--dsw-alias-button-ghost-active-border": "#44475a",
      "--dsw-alias-button-ghost-active-fill": "#30323f",
      "--dsw-alias-button-ghost-active-hover": "#3a3d4d",
      "--dsw-alias-state-business-primary": "#bd93f9",
      "--dsw-alias-state-business-tertiary": "#30323f",
      "--dsw-alias-state-error-primary": "#ff5555",
      "--dsw-alias-state-error-secondary": "#ff5555",
      "--dsw-alias-state-success-primary": "#50fa7b",
      "--dsw-alias-state-success-secondary": "#50fa7b",
      "--dsw-alias-state-success-tertiary": "#30323f",
      "--dsw-alias-state-warn-label": "#f1fa8c",
      "--dsw-alias-state-warn-primary": "#f1fa8c",
      "--dsw-alias-state-warn-secondary": "#f1fa8c",
      "--dsw-alias-state-warn-tertiary": "#30323f",
      "--dsw-alias-interactive-bg-hover": "rgba(48, 50, 63, 0.45)",
      "--dsw-alias-interactive-bg-active": "rgba(58, 61, 77, 0.55)",
      "--dsw-alias-interactive-bg-hover-accent": "rgba(189, 147, 249, 0.14)",
      "--dsw-alias-interactive-bg-hover-danger": "rgba(255, 85, 85, 0.15)",
      "--dsw-alias-interactive-bg-hover-solid": "#3a3d4d",
      "--dsw-alias-markdown-code-block": "#21222c",
      "--dsw-alias-markdown-code-block-banner": "#30323f",
      "--dsw-alias-markdown-code-segment-selected": "#30323f",
      "--dsw-alias-markdown-code-segment-unselected": "#21222c",
      "--dsw-alias-markdown-citation": "#30323f",
      "--dsw-alias-markdown-inline-code": "#30323f",
      "--dsw-alias-markdown-placeholder": "#30323f",
      "--dsw-alias-markdown-tag": "#30323f",
      "--dsw-alias-toast-bg": "#21222c",
      "--dsw-alias-tooltip-bg": "#30323f",
      "--dsw-specific-sidebar-fill": "#21222c",
      "--dsw-specific-sidebar-nav-item-active": "#3a3d4d",
      "--dsw-specific-sidebar-nav-item-active-accent": "rgba(189, 147, 249, 0.25)",
      "--dsw-specific-sidebar-nav-item-hover": "#30323f",
      "--dsw-specific-bubble": "#30323f",
      "--dsw-specific-bubble-highlight": "#3a3d4d",
      "--dsw-specific-input-major": "#21222c",
      "--dsw-specific-login-input": "#21222c",
      "--dsw-specific-menu": "#30323f",
      "--dsw-specific-selector": "#3a3d4d",
      "--dsw-specific-tip": "#30323f",
      "--dsw-alias-separator-primary": "rgba(189, 147, 249, 0.8)",
      "--dsw-alias-scrollbar-bg-l1": "#30323f",
      "--dsw-alias-scrollbar-bg-l2": "#3a3d4d",
      "--dsw-alias-scrollbar-hover-l1": "#44475a",
      "--dsw-alias-scrollbar-hover-l2": "#44475a",
      "--dsw-alias-bg-mask-photo": "rgba(0, 0, 0, 0.88)",
      "--dsw-alias-bg-mask-drop": "rgba(39, 39, 48, 0.7)",
      "--dsw-alias-border-inverted": "rgba(255, 255, 255, 0.06)",
      "--dsw-alias-border-inverted2": "rgba(255, 255, 255, 0.08)",
      "--dsw-alias-border-l2-darkmode-thin": "rgba(118, 125, 158, 0.3)",
      "--dsw-alias-brand-primary-invert": "#f8f8f2",
      "--dsw-alias-brand-primary-new-colorprimary-new-color": "#bd93f9",
      "--dsw-alias-button-contrast-fill": "#f8f8f2",
      "--dsw-alias-button-info-fill": "#bd93f9",
      "--dsw-alias-button-info-hover": "#645484",
      "--dsw-alias-button-primary-fill": "#bd93f9",
      "--dsw-alias-button-tool-bar-fill": "rgba(92, 99, 128, 0.5)",
      "--dsw-alias-button-tool-bar-fill-invisible": "rgba(92, 99, 128, 0.36)",
      "--dsw-alias-button-tool-bar-hover": "rgba(118, 125, 158, 0.6)",
      "--dsw-alias-label-primary-bluish": "#f8f8f2",
      "--dsw-alias-label-primary-dimmed": "#b0b6d0",
      "--dsw-alias-label-primary-foreground": "#191a21",
      "--dsw-alias-label-on-color": "#191a21",
      "--dsw-alias-label-primary-inverted": "#30323f",
      "--shiki-foreground": "#f8f8f2",
      "--shiki-background": "#21222c",
      "--shiki-token-constant": "#ffb86c",
      "--shiki-token-string": "#f1fa8c",
      "--shiki-token-comment": "#9299b8",
      "--shiki-token-keyword": "#ff79c6",
      "--shiki-token-parameter": "#ffb86c",
      "--shiki-token-function": "#50fa7b",
      "--shiki-token-string-expression": "#f1fa8c",
      "--shiki-token-punctuation": "#b0b6d0",
      "--shiki-token-link": "#8be9fd",
      "--shiki-token-inserted": "#50fa7b",
      "--shiki-token-deleted": "#ff5555",
      "--shiki-token-changed": "#ffb86c"
    }
  },
  {
    "id": "snowpalace-dracula-light",
    "name": "Snow Palace Dracula Light",
    "colorScheme": "light",
    "tokens": {
      "--dsw-static-neutral-bluish-50": "color-mix(in srgb, #fffbeb 50%, #f2eedf)",
      "--dsw-static-neutral-50": "color-mix(in srgb, #fffbeb 50%, #f2eedf)",
      "--dsw-static-neutral-bluish-60": "#f2eedf",
      "--dsw-static-neutral-60": "#f2eedf",
      "--dsw-static-neutral-bluish-75": "color-mix(in srgb, #f2eedf 50%, #e8e3d3)",
      "--dsw-static-neutral-75": "color-mix(in srgb, #f2eedf 50%, #e8e3d3)",
      "--dsw-static-neutral-bluish-100": "#e8e3d3",
      "--dsw-static-neutral-100": "#e8e3d3",
      "--dsw-static-neutral-bluish-150": "color-mix(in srgb, #e8e3d3 50%, #ded9ca)",
      "--dsw-static-neutral-150": "color-mix(in srgb, #e8e3d3 50%, #ded9ca)",
      "--dsw-static-neutral-bluish-200": "#ded9ca",
      "--dsw-static-neutral-200": "#ded9ca",
      "--dsw-static-neutral-bluish-250": "color-mix(in srgb, #ded9ca 50%, #d4cec0)",
      "--dsw-static-neutral-250": "color-mix(in srgb, #ded9ca 50%, #d4cec0)",
      "--dsw-static-neutral-bluish-300": "#d4cec0",
      "--dsw-static-neutral-300": "#d4cec0",
      "--dsw-static-neutral-bluish-400": "color-mix(in srgb, #d4cec0 50%, #a8a28a)",
      "--dsw-static-neutral-400": "color-mix(in srgb, #d4cec0 50%, #a8a28a)",
      "--dsw-static-neutral-bluish-500": "#8c866e",
      "--dsw-static-neutral-500": "#8c866e",
      "--dsw-static-neutral-bluish-550": "color-mix(in srgb, #8c866e 50%, #6c664b)",
      "--dsw-static-neutral-550": "color-mix(in srgb, #8c866e 50%, #6c664b)",
      "--dsw-static-neutral-bluish-600": "#6c664b",
      "--dsw-static-neutral-600": "#6c664b",
      "--dsw-static-neutral-bluish-700": "color-mix(in srgb, #6c664b 50%, #5c5742)",
      "--dsw-static-neutral-700": "color-mix(in srgb, #6c664b 50%, #5c5742)",
      "--dsw-static-neutral-bluish-750": "#5c5742",
      "--dsw-static-neutral-750": "#5c5742",
      "--dsw-static-neutral-bluish-800": "color-mix(in srgb, #5c5742 50%, #45412f)",
      "--dsw-static-neutral-800": "color-mix(in srgb, #5c5742 50%, #45412f)",
      "--dsw-static-neutral-bluish-850": "#45412f",
      "--dsw-static-neutral-850": "#45412f",
      "--dsw-static-neutral-bluish-875": "color-mix(in srgb, #45412f 50%, #1f1f1f)",
      "--dsw-static-neutral-875": "color-mix(in srgb, #45412f 50%, #1f1f1f)",
      "--dsw-static-neutral-bluish-900": "#1f1f1f",
      "--dsw-static-neutral-900": "#1f1f1f",
      "--dsw-static-neutral-bluish-950": "#1f1f1f",
      "--dsw-static-neutral-950": "#1f1f1f",
      "--dsw-static-neutral-bluish-1000": "#1f1f1f",
      "--dsw-static-neutral-1000": "#1f1f1f",
      "--dsw-static-neutral-bluish-00": "#fffbeb",
      "--dsw-static-neutral-00": "#fffbeb",
      "--dsw-static-deepseek-50": "color-mix(in srgb, #644ac9 60%, #fffbeb)",
      "--dsw-static-deepseek-100": "color-mix(in srgb, #644ac9 40%, #fffbeb)",
      "--dsw-static-deepseek-200": "#745bcf",
      "--dsw-static-deepseek-300": "color-mix(in srgb, #644ac9 75%, #fffbeb)",
      "--dsw-static-deepseek-400": "#644ac9",
      "--dsw-static-deepseek-450": "#644ac9",
      "--dsw-static-deepseek-500": "#644ac9",
      "--dsw-static-deepseek-600": "color-mix(in srgb, #644ac9 65%, #1f1f1f)",
      "--dsw-static-deepseek-800": "color-mix(in srgb, #644ac9 30%, #1f1f1f)",
      "--dsw-static-deepseek-900": "color-mix(in srgb, #644ac9 18%, #1f1f1f)",
      "--dsw-static-deepseek-700-delete": "color-mix(in srgb, #644ac9 45%, #1f1f1f)",
      "--dsw-static-blue-50": "color-mix(in srgb, #036a96 60%, #fffbeb)",
      "--dsw-static-blue-75": "color-mix(in srgb, #036a96 38%, #fffbeb)",
      "--dsw-static-blue-100": "color-mix(in srgb, #036a96 28%, #fffbeb)",
      "--dsw-static-blue-300": "color-mix(in srgb, #036a96 78%, #fffbeb)",
      "--dsw-static-blue-400": "color-mix(in srgb, #036a96 88%, #fffbeb)",
      "--dsw-static-blue-450": "#644ac9",
      "--dsw-static-blue-500": "#644ac9",
      "--dsw-static-blue-600": "color-mix(in srgb, #036a96 70%, #1f1f1f)",
      "--dsw-static-blue-800": "color-mix(in srgb, #036a96 50%, #1f1f1f)",
      "--dsw-static-blue-900": "color-mix(in srgb, #036a96 35%, #1f1f1f)",
      "--dsw-static-blue-950": "color-mix(in srgb, #036a96 25%, #1f1f1f)",
      "--dsw-static-blue-50p": "color-mix(in srgb, #036a96 48%, #fffbeb)",
      "--dsw-static-green-100": "color-mix(in srgb, #14710a 35%, #fffbeb)",
      "--dsw-static-green-400": "color-mix(in srgb, #14710a 80%, #fffbeb)",
      "--dsw-static-green-500": "#14710a",
      "--dsw-static-green-900": "color-mix(in srgb, #14710a 35%, #1f1f1f)",
      "--dsw-static-red-50": "color-mix(in srgb, #cb3a2a 45%, #fffbeb)",
      "--dsw-static-red-100": "color-mix(in srgb, #cb3a2a 28%, #fffbeb)",
      "--dsw-static-red-400": "color-mix(in srgb, #cb3a2a 78%, #fffbeb)",
      "--dsw-static-red-500": "#cb3a2a",
      "--dsw-static-red-600": "color-mix(in srgb, #cb3a2a 68%, #1f1f1f)",
      "--dsw-static-red-900": "color-mix(in srgb, #cb3a2a 35%, #1f1f1f)",
      "--dsw-static-amber-100": "color-mix(in srgb, #846e15 35%, #fffbeb)",
      "--dsw-static-amber-400": "color-mix(in srgb, #846e15 88%, #fffbeb)",
      "--dsw-static-amber-500": "#a34d14",
      "--dsw-static-amber-600": "#a34d14",
      "--dsw-static-amber-900": "color-mix(in srgb, #a34d14 40%, #1f1f1f)",
      "--dsw-static-violet-400": "#644ac9",
      "--dsw-static-violet-600": "color-mix(in srgb, #644ac9 50%, #1f1f1f)",
      "--dsw-ctp-sky": "#036a96",
      "--dsw-ctp-peach": "#a34d14",
      "--dsw-ctp-lavender": "#745bcf",
      "--dsw-ctp-blue": "#036a96",
      "--dsw-ctp-pink": "#a3144d",
      "--dsw-ctp-teal": "#036a96",
      "--dsw-ctp-sapphire": "#2e6e9e",
      "--dsw-ctp-rosewater": "#c97a95",
      "--dsw-ctp-flamingo": "#b23a68",
      "--dsw-ctp-maroon": "#8c3a2a",
      "--dsw-alias-bg-base": "#fffbeb",
      "--dsw-alias-bg-layer-1": "#fffbeb",
      "--dsw-alias-bg-layer-2": "#f2eedf",
      "--dsw-alias-bg-layer-3": "#e8e3d3",
      "--dsw-alias-bg-overlay": "#fffbeb",
      "--dsw-alias-bg-mask-1": "rgba(226, 221, 205, 0.24)",
      "--dsw-alias-bg-mask-2": "rgba(226, 221, 205, 0.12)",
      "--dsw-alias-bg-mask-3": "rgba(226, 221, 205, 0.48)",
      "--dsw-alias-bg-module-platform": "#f2eedf",
      "--dsw-alias-bg-multi-select": "#f2eedf",
      "--dsw-alias-bg-skeleton": "rgba(232, 227, 211, 0.04)",
      "--dsw-alias-border-l1": "rgba(168, 162, 138, 0.3)",
      "--dsw-alias-border-l2": "rgba(140, 134, 110, 0.5)",
      "--dsw-alias-border-l3": "rgba(140, 134, 110, 0.6)",
      "--dsw-alias-border-l4": "rgba(140, 134, 110, 0.75)",
      "--dsw-alias-label-primary": "#1f1f1f",
      "--dsw-alias-label-secondary": "#5c5742",
      "--dsw-alias-label-tertiary": "#45412f",
      "--dsw-alias-label-caption": "#6c664b",
      "--dsw-alias-label-dimmed": "#45412f",
      "--dsw-alias-label-deep-diving": "#644ac9",
      "--dsw-alias-label-deep-diving-shimmer": "#a3144d",
      "--dsw-alias-state-idle-primary": "#644ac9",
      "--dsw-alias-brand-primary": "#644ac9",
      "--dsw-alias-brand-text": "#fffbeb",
      "--dsw-alias-button-primary-hover": "#745bcf",
      "--dsw-alias-button-primary-dimmed": "#f2eedf",
      "--dsw-alias-button-elevated-fill": "#fffbeb",
      "--dsw-alias-button-floating-fill": "#fffbeb",
      "--dsw-alias-button-floating-hover": "#f2eedf",
      "--dsw-alias-button-ghost-active-border": "#ded9ca",
      "--dsw-alias-button-ghost-active-fill": "#f2eedf",
      "--dsw-alias-button-ghost-active-hover": "#e8e3d3",
      "--dsw-alias-state-business-primary": "#644ac9",
      "--dsw-alias-state-business-tertiary": "#f2eedf",
      "--dsw-alias-state-error-primary": "#cb3a2a",
      "--dsw-alias-state-error-secondary": "#cb3a2a",
      "--dsw-alias-state-success-primary": "#14710a",
      "--dsw-alias-state-success-secondary": "#14710a",
      "--dsw-alias-state-success-tertiary": "#f2eedf",
      "--dsw-alias-state-warn-label": "#a34d14",
      "--dsw-alias-state-warn-primary": "#a34d14",
      "--dsw-alias-state-warn-secondary": "#a34d14",
      "--dsw-alias-state-warn-tertiary": "#f2eedf",
      "--dsw-alias-interactive-bg-hover": "rgba(232, 227, 211, 0.3)",
      "--dsw-alias-interactive-bg-active": "rgba(222, 217, 202, 0.4)",
      "--dsw-alias-interactive-bg-hover-accent": "rgba(100, 74, 201, 0.1)",
      "--dsw-alias-interactive-bg-hover-danger": "rgba(203, 58, 42, 0.05)",
      "--dsw-alias-interactive-bg-hover-solid": "#f2eedf",
      "--dsw-alias-markdown-code-block": "#f2eedf",
      "--dsw-alias-markdown-code-block-banner": "#f2eedf",
      "--dsw-alias-markdown-code-segment-selected": "#fffbeb",
      "--dsw-alias-markdown-code-segment-unselected": "#f2eedf",
      "--dsw-alias-markdown-citation": "#f2eedf",
      "--dsw-alias-markdown-inline-code": "#fffbeb",
      "--dsw-alias-markdown-placeholder": "#f2eedf",
      "--dsw-alias-markdown-tag": "#f2eedf",
      "--dsw-alias-toast-bg": "#e8e3d3",
      "--dsw-alias-tooltip-bg": "#ded9ca",
      "--dsw-specific-sidebar-fill": "#f2eedf",
      "--dsw-specific-sidebar-nav-item-active": "#ded9ca",
      "--dsw-specific-sidebar-nav-item-active-accent": "rgba(100, 74, 201, 0.2)",
      "--dsw-specific-sidebar-nav-item-hover": "#e8e3d3",
      "--dsw-specific-bubble": "#f2eedf",
      "--dsw-specific-bubble-highlight": "#e8e3d3",
      "--dsw-specific-input-major": "#fffbeb",
      "--dsw-specific-login-input": "#f2eedf",
      "--dsw-specific-menu": "#f2eedf",
      "--dsw-specific-selector": "#e8e3d3",
      "--dsw-specific-tip": "#f2eedf",
      "--dsw-alias-separator-primary": "rgba(100, 74, 201, 0.7)",
      "--dsw-alias-scrollbar-bg-l1": "#e8e3d3",
      "--dsw-alias-scrollbar-bg-l2": "#ded9ca",
      "--dsw-alias-scrollbar-hover-l1": "#d4cec0",
      "--dsw-alias-scrollbar-hover-l2": "#d4cec0",
      "--dsw-alias-bg-mask-photo": "rgba(0, 0, 0, 0.88)",
      "--dsw-alias-bg-mask-drop": "rgba(255, 255, 255, 0.7)",
      "--dsw-alias-border-inverted": "rgba(0, 0, 0, 0)",
      "--dsw-alias-border-inverted2": "rgba(0, 0, 0, 0)",
      "--dsw-alias-border-l2-darkmode-thin": "rgba(140, 134, 110, 0.35)",
      "--dsw-alias-brand-primary-invert": "#1f1f1f",
      "--dsw-alias-brand-primary-new-colorprimary-new-color": "#644ac9",
      "--dsw-alias-button-contrast-fill": "#1f1f1f",
      "--dsw-alias-button-info-fill": "#644ac9",
      "--dsw-alias-button-info-hover": "#c1b4dd",
      "--dsw-alias-button-primary-fill": "#644ac9",
      "--dsw-alias-button-tool-bar-fill": "rgba(140, 134, 110, 0.5)",
      "--dsw-alias-button-tool-bar-fill-invisible": "rgba(140, 134, 110, 0.36)",
      "--dsw-alias-button-tool-bar-hover": "rgba(108, 102, 75, 0.6)",
      "--dsw-alias-label-primary-bluish": "#1f1f1f",
      "--dsw-alias-label-primary-dimmed": "#5c5742",
      "--dsw-alias-label-primary-foreground": "#fffbeb",
      "--dsw-alias-label-on-color": "#fffbeb",
      "--dsw-alias-label-primary-inverted": "#fffbeb",
      "--shiki-foreground": "#1f1f1f",
      "--shiki-background": "#f2eedf",
      "--shiki-token-constant": "#a34d14",
      "--shiki-token-string": "#846e15",
      "--shiki-token-comment": "#6c664b",
      "--shiki-token-keyword": "#a3144d",
      "--shiki-token-parameter": "#a34d14",
      "--shiki-token-function": "#14710a",
      "--shiki-token-string-expression": "#846e15",
      "--shiki-token-punctuation": "#5c5742",
      "--shiki-token-link": "#036a96",
      "--shiki-token-inserted": "#14710a",
      "--shiki-token-deleted": "#cb3a2a",
      "--shiki-token-changed": "#a34d14"
    }
  }
];

		/** Simplified Chinese dictionary (the key-set source of truth). */
		const zh = {
			"skin.title": "Snow Palace 主题",
			"skin.theme": "主题",
			"skin.themeDesc": "先选择一个预设，再单独调整下面的颜色和字体。",
			"skin.selectTheme": "选择 Snow Palace 主题",
			"skin.default": "默认",
			"skin.snowpalace-latte": "Latte",
			"skin.snowpalace-frappe": "Frappé",
			"skin.snowpalace-macchiato": "Macchiato",
			"skin.snowpalace-mocha": "Mocha",
			"skin.snowpalace-dracula": "Dracula",
			"skin.snowpalace-dracula-light": "Dracula 亮色",
			"skin.schemeLight": "浅色",
			"skin.schemeDark": "深色",
			"skin.colorsTitle": "自定义颜色",
			"skin.colorsDesc": "只改这三个基础色，界面其余层级会按当前预设自动推导。",
			"skin.customBadge": "已自定义",
			"skin.resetColors": "恢复预设",
			"skin.colorsNeedPreset": "选择一个 Snow Palace 预设后即可单独调色。",
			"skin.accent": "强调色",
			"skin.accentDesc": "高亮、选中控件和主要按钮",
			"skin.background": "背景",
			"skin.backgroundDesc": "应用与面板的底色",
			"skin.foreground": "前景",
			"skin.foregroundDesc": "主要文字颜色",
			"skin.colorInvalid": "请输入 #RRGGBB",
			"skin.contrast": "文字对比度",
			"skin.contrastOk": "达到 AA",
			"skin.contrastLow": "低于 AA（4.5:1），文字可能难读",
			"skin.fontTitle": "全局字体",
			"skin.fontDesc": "把界面、菜单与代码的字体全部换成 JetBrains Maple Mono，该字体缺失时回退到 Maple Mono。字体必须已装在这台电脑上，浏览器不会自带字形。",
			"skin.fontEnable": "启用全局字体",
			"skin.fontPrimary": "主字体",
			"skin.fontFallback": "回退字体",
			"skin.fontDetect": "本机检测",
			"skin.fontInstalled": "已安装",
			"skin.fontMissing": "未检测到",
			"skin.fontFallbackCovered": "未安装（回退链已覆盖）",
			"skin.fontChainHit": "回退链实际命中",
			"skin.fontPreview": "字体预览：JetBrains Maple Mono 0123456789 中文字形 —— All UI text, code and menus",
			"skin.fontStack": "字体栈",
			"skin.fontReset": "恢复默认字体"
		};

		/** English dictionary, checked complete against the zh key set. */
		const en = {
			"skin.title": "Snow Palace themes",
			"skin.theme": "Theme",
			"skin.themeDesc": "Pick a preset first, then fine-tune the colors and font below.",
			"skin.selectTheme": "Choose a Snow Palace theme",
			"skin.default": "Default",
			"skin.snowpalace-latte": "Latte",
			"skin.snowpalace-frappe": "Frappé",
			"skin.snowpalace-macchiato": "Macchiato",
			"skin.snowpalace-mocha": "Mocha",
			"skin.snowpalace-dracula": "Dracula",
			"skin.snowpalace-dracula-light": "Dracula Light",
			"skin.schemeLight": "light",
			"skin.schemeDark": "dark",
			"skin.colorsTitle": "Custom colors",
			"skin.colorsDesc": "Only these three base colors change; the rest of the UI is derived from them and the current preset.",
			"skin.customBadge": "Customized",
			"skin.resetColors": "Reset colors",
			"skin.colorsNeedPreset": "Choose a Snow Palace preset to edit its colors.",
			"skin.accent": "Accent",
			"skin.accentDesc": "Highlights, selected controls and primary buttons",
			"skin.background": "Background",
			"skin.backgroundDesc": "App and panel background",
			"skin.foreground": "Foreground",
			"skin.foregroundDesc": "Primary text color",
			"skin.colorInvalid": "Enter #RRGGBB",
			"skin.contrast": "Text contrast",
			"skin.contrastOk": "meets AA",
			"skin.contrastLow": "below AA (4.5:1), text may be hard to read",
			"skin.fontTitle": "Global font",
			"skin.fontDesc": "Set every UI, menu and code family to JetBrains Maple Mono, falling back to Maple Mono when it is missing. The font must be installed on this computer; a browser never ships the glyphs.",
			"skin.fontEnable": "Enable global font",
			"skin.fontPrimary": "Primary",
			"skin.fontFallback": "Fallback",
			"skin.fontDetect": "Local check",
			"skin.fontInstalled": "installed",
			"skin.fontMissing": "not found",
			"skin.fontFallbackCovered": "not installed (the chain covers it)",
			"skin.fontChainHit": "Fallback chain resolves to",
			"skin.fontPreview": "Font preview: JetBrains Maple Mono 0123456789 — all UI text, code and menus",
			"skin.fontStack": "Font stack",
			"skin.fontReset": "Reset font"
		};
		//#endregion

		//#region dsh-snowpalacetheme: persistence
		/** Read a localStorage string value (null on absence or error). */
		function readStorage(key) {
			try {
				const value = window.localStorage.getItem(key);
				return typeof value === "string" ? value : null;
			} catch {
				return null;
			}
		}

		/** Write (or remove with null) a localStorage value. */
		function writeStorage(key, value) {
			try {
				if (value === null) window.localStorage.removeItem(key);
				else window.localStorage.setItem(key, value);
			} catch {
				// storage unavailable / quota — the preference stays process-local
			}
		}

		/** Saved skin id (may be unknown/absent). */
		function readSavedSkin() {
			return readStorage(STORAGE_KEY);
		}

		/**
		 * Persist a skin choice. The explicit Default sentinel is stored
		 * literally: a missing value means "never chose", which lets a fresh
		 * profile start on DEFAULT_FLAVOR without reviving itself after the
		 * user deliberately picks Default.
		 */
		function writeSavedSkin(id) {
			writeStorage(STORAGE_KEY, id);
		}

		/**
		 * Remember a built-in preference (system/light/dark) whenever the
		 * runtime is not on a Snow Palace flavor, so turning the skin off
		 * hands the user back exactly what they had before the plugin —
		 * instead of dropping them onto "system".
		 */
		function rememberBuiltinPreference(preference) {
			if (SKINS.some((skinDefinition) => skinDefinition.id === preference)) return;
			if (preference === "light" || preference === "dark" || preference === DEFAULT_SKIN) {
				writeStorage(RESTORE_KEY, preference);
			}
		}

		/** The preference to restore when turning the skin off (default: system). */
		function readRestoredPreference() {
			const raw = readStorage(RESTORE_KEY);
			return raw === "light" || raw === "dark" ? raw : DEFAULT_SKIN;
		}

		/**
		 * Sweep away everything an earlier build of this plugin injected into
		 * the live document or into localStorage: the glass layer's html
		 * attributes, custom properties, seam markers and edge-fade nodes, the
		 * pastel-glow gate, and the diff-row tags the surface tint needed.
		 * Nothing in this build reads any of it, so this is purely a migration
		 * for a session where the previous bundle already ran (a page reload
		 * makes it a no-op). The scan only runs when a residue signal is
		 * present, so a clean boot pays nothing.
		 */
		function dropLegacyArtifacts() {
			for (const key of LEGACY_KEYS) writeStorage(key, null);
			const root = document.documentElement;
			const residue = root.hasAttribute("data-dsh-glass")
				|| root.hasAttribute("data-dsh-glass-float")
				|| root.hasAttribute("data-dsh-glass-compat")
				|| root.hasAttribute("data-dsh-glow")
				|| document.querySelector("[data-dsh-glass-fade], [data-dsh-glass-frame], [data-dsh-glass-surface], [data-dsh-glass-sidebar-root], [data-dsh-glass-trajectory], [data-dsh-glass-details], [data-dsh-glass-inputbar], [data-dsh-glass-add], [data-dsh-glass-stats], [data-diff-kind]") !== null;
			if (!residue) return;
			root.removeAttribute("data-dsh-glass");
			root.removeAttribute("data-dsh-glass-float");
			root.removeAttribute("data-dsh-glass-compat");
			root.removeAttribute("data-dsh-glow");
			for (const property of ["--dsh-glass-blur", "--dsh-glass-frost", "--dsh-glass-brightness-black", "--dsh-glass-brightness-white"]) {
				root.style.removeProperty(property);
			}
			for (const node of document.querySelectorAll("[data-dsh-glass-fade]")) node.remove();
			for (const node of document.querySelectorAll("*")) {
				for (const attribute of [...node.attributes]) {
					if (attribute.name.startsWith("data-dsh-glass-") || attribute.name === "data-diff-kind") node.removeAttribute(attribute.name);
				}
			}
		}

		/**
		 * Durable two-layer persistence: localStorage is the instant layer,
		 * the host's state file (under $DSH_HOME) survives Desktop's
		 * per-launch port churn where localStorage always starts empty.
		 * Changes are debounced into a single PUT.
		 */
		const STATE_ROUTE = "/snowpalacetheme/state";
		let stateTimer = null;
		function flushState() {
			fetch(STATE_ROUTE, {
				method: "PUT",
				headers: { "content-type": "application/json" },
				body: JSON.stringify({
					version: 3,
					skin: readSavedSkin(),
					font: readFontState(),
					colors: readColorState()
				})
			}).catch(() => {
				// best-effort; localStorage still holds the choice
			});
		}
		function scheduleFlush() {
			if (stateTimer !== null) clearTimeout(stateTimer);
			stateTimer = setTimeout(() => {
				stateTimer = null;
				flushState();
			}, 300);
		}
		//#endregion

		//#region dsh-snowpalacetheme: custom colors
		/**
		 * Custom colors are a token override layer on top of a preset, not a
		 * mutation of the registered theme: the preset stays intact, every
		 * custom value is derived from three base colors, and removing the
		 * layer restores the preset exactly.
		 */
		/** Normalize #rgb/#rrggbb to lowercase #rrggbb; null when not a color. */
		function normalizeHex(value) {
			if (typeof value !== "string") return null;
			const match = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(value.trim());
			if (match === null) return null;
			let hex = match[1];
			if (hex.length === 3) hex = hex.split("").map((part) => part + part).join("");
			return `#${hex.toLowerCase()}`;
		}

		/** Parse a normalized hex color into 0-255 channels. */
		function hexToRgb(value) {
			const hex = normalizeHex(value) ?? "#000000";
			return {
				r: parseInt(hex.slice(1, 3), 16),
				g: parseInt(hex.slice(3, 5), 16),
				b: parseInt(hex.slice(5, 7), 16)
			};
		}

		/** 0-255 channels to a lowercase #rrggbb string. */
		function rgbToHex(r, g, b) {
			const channel = (value) => Math.max(0, Math.min(255, Math.round(value))).toString(16).padStart(2, "0");
			return `#${channel(r)}${channel(g)}${channel(b)}`;
		}

		/** Mix two opaque colors; weight is the share of `to` (0..1). */
		function mixColor(from, to, weight) {
			const a = hexToRgb(from);
			const b = hexToRgb(to);
			const t = Math.max(0, Math.min(1, weight));
			return rgbToHex(a.r + (b.r - a.r) * t, a.g + (b.g - a.g) * t, a.b + (b.b - a.b) * t);
		}

		/** A concrete rgba() string for a normalized hex color. */
		function withAlpha(value, alpha) {
			const { r, g, b } = hexToRgb(value);
			return `rgba(${r}, ${g}, ${b}, ${Number(alpha.toFixed(3))})`;
		}

		/** WCAG relative luminance. */
		function relativeLuminance(value) {
			const { r, g, b } = hexToRgb(value);
			const linear = (channel) => {
				const c = channel / 255;
				return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
			};
			return 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b);
		}

		/** WCAG contrast ratio between two opaque colors. */
		function contrastRatio(foreground, background) {
			const light = Math.max(relativeLuminance(foreground), relativeLuminance(background));
			const dark = Math.min(relativeLuminance(foreground), relativeLuminance(background));
			return (light + 0.05) / (dark + 0.05);
		}

		/** The black/white foreground with the best contrast on `background`. */
		function bestOnColor(background) {
			return contrastRatio("#000000", background) >= contrastRatio("#ffffff", background) ? "#000000" : "#ffffff";
		}

		/** A skin's editable base colors, normalized. */
		function canonicalColors(skin) {
			return {
				accent: normalizeHex(skin.tokens[COLOR_ROLE_TOKENS.accent]) ?? "#7c7c7c",
				background: normalizeHex(skin.tokens[COLOR_ROLE_TOKENS.background]) ?? "#000000",
				foreground: normalizeHex(skin.tokens[COLOR_ROLE_TOKENS.foreground]) ?? "#ffffff"
			};
		}

		/** Keep only known skins and complete, valid three-color entries. */
		function sanitizeColorState(parsed) {
			const result = {};
			if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) return result;
			for (const skin of SKINS) {
				const entry = parsed[skin.id];
				if (typeof entry !== "object" || entry === null) continue;
				const colors = {};
				for (const role of COLOR_ROLES) {
					const hex = normalizeHex(entry[role]);
					if (hex === null) break;
					colors[role] = hex;
				}
				if (Object.keys(colors).length === COLOR_ROLES.length) result[skin.id] = colors;
			}
			return result;
		}

		let colorCache = null;
		/** Per-preset custom colors (empty object when nothing is customized). */
		function readColorState() {
			if (colorCache !== null) return colorCache;
			try {
				const raw = readStorage(COLORS_KEY);
				colorCache = raw === null ? {} : sanitizeColorState(JSON.parse(raw));
			} catch {
				colorCache = {};
			}
			return colorCache;
		}

		/** Persist the custom-color map (localStorage is the instant layer). */
		function writeColorState(state) {
			colorCache = state;
			writeStorage(COLORS_KEY, Object.keys(state).length === 0 ? null : JSON.stringify(state));
		}

		const colorListeners = new Set();
		function emitColor() {
			for (const listener of [...colorListeners]) listener();
		}

		/**
		 * Derive the token layer for one preset's three custom colors.
		 * Surfaces mix the background toward the foreground (lighter on a dark
		 * scheme, darker on a light one), text mixes the other way, and every
		 * accent-dependent token follows the chosen accent. Semantic colors
		 * (error/success/warn) stay with the preset on purpose.
		 * @returns token name → { light, dark } pairs for ThemeRuntime.overrideTokens.
		 */
		function deriveCustomTokens(skin, custom) {
			const base = canonicalColors(skin);
			const accent = normalizeHex(custom.accent) ?? base.accent;
			const background = normalizeHex(custom.background) ?? base.background;
			const foreground = normalizeHex(custom.foreground) ?? base.foreground;
			const layer = (step) => mixColor(background, foreground, step);
			const muted = (step) => mixColor(foreground, background, step);
			const shade = (step) => mixColor(background, "#000000", step);
			const accentHover = mixColor(accent, foreground, 0.18);
			const accentSoft = mixColor(accent, background, 0.82);
			const accentDim = mixColor(accent, background, 0.62);
			const onAccent = bestOnColor(accent);
			const layer1 = layer(0.045);
			const layer2 = layer(0.09);
			const layer3 = layer(0.14);
			const accentChanged = accent !== base.accent;
			const backgroundChanged = background !== base.background;
			const foregroundChanged = foreground !== base.foreground;
			const surfaceTokens = {
				// Background and its layers / surfaces.
				"--dsw-alias-bg-base": background,
				"--dsw-alias-bg-layer-1": layer1,
				"--dsw-alias-bg-layer-2": layer2,
				"--dsw-alias-bg-layer-3": layer3,
				"--dsw-alias-bg-overlay": layer2,
				"--dsw-alias-bg-module-platform": layer1,
				"--dsw-alias-bg-multi-select": layer2,
				"--dsw-alias-bg-mask-1": withAlpha(shade(0.55), 0.5),
				"--dsw-alias-bg-mask-2": withAlpha(shade(0.35), 0.2),
				"--dsw-alias-bg-mask-3": withAlpha(shade(0.55), 0.48),
				"--dsw-alias-bg-mask-drop": withAlpha(shade(0.15), 0.7),
				"--dsw-specific-sidebar-fill": layer1,
				"--dsw-specific-sidebar-nav-item-active": layer2,
				"--dsw-specific-sidebar-nav-item-hover": layer2,
				"--dsw-specific-bubble": layer2,
				"--dsw-specific-bubble-highlight": layer3,
				"--dsw-specific-input-major": layer1,
				"--dsw-specific-login-input": layer1,
				"--dsw-specific-menu": layer2,
				"--dsw-specific-selector": layer2,
				"--dsw-specific-tip": layer2,
				"--dsw-alias-markdown-code-block": layer1,
				"--dsw-alias-markdown-code-block-banner": layer2,
				"--dsw-alias-markdown-code-segment-selected": layer3,
				"--dsw-alias-markdown-code-segment-unselected": layer1,
				"--dsw-alias-markdown-citation": layer2,
				"--dsw-alias-markdown-inline-code": layer2,
				"--dsw-alias-markdown-placeholder": layer2,
				"--dsw-alias-markdown-tag": layer2,
				"--dsw-alias-toast-bg": layer2,
				"--dsw-alias-tooltip-bg": layer3,
				"--dsw-alias-button-elevated-fill": layer2,
				"--dsw-alias-button-floating-fill": layer2,
				"--dsw-alias-button-floating-hover": layer3,
				"--dsw-alias-button-ghost-active-fill": layer2,
				"--dsw-alias-button-ghost-active-hover": layer3,
				"--dsw-alias-interactive-bg-hover-solid": layer2,
				"--shiki-background": layer1
			};
			const foregroundTokens = {
				// Text readable on the background, plus the alpha surfaces that
				// are tinted with the foreground.
				"--dsw-alias-label-primary": foreground,
				"--dsw-alias-label-secondary": muted(0.2),
				"--dsw-alias-label-tertiary": muted(0.1),
				"--dsw-alias-label-caption": muted(0.3),
				"--dsw-alias-label-dimmed": muted(0.1),
				"--dsw-alias-label-primary-bluish": foreground,
				"--dsw-alias-label-primary-dimmed": muted(0.1),
				"--dsw-alias-brand-primary-invert": foreground,
				"--dsw-alias-bg-skeleton": withAlpha(foreground, 0.08),
				"--dsw-alias-interactive-bg-hover": withAlpha(foreground, 0.065),
				"--dsw-alias-interactive-bg-active": withAlpha(foreground, 0.1),
				"--dsw-alias-button-tool-bar-fill": withAlpha(foreground, 0.1),
				"--dsw-alias-button-tool-bar-fill-invisible": withAlpha(foreground, 0.06),
				"--dsw-alias-button-tool-bar-hover": withAlpha(foreground, 0.16),
				"--dsw-alias-scrollbar-bg-l1": withAlpha(foreground, 0.12),
				"--dsw-alias-scrollbar-bg-l2": withAlpha(foreground, 0.2),
				"--dsw-alias-scrollbar-hover-l1": withAlpha(foreground, 0.24),
				"--dsw-alias-scrollbar-hover-l2": withAlpha(foreground, 0.34),
				"--shiki-foreground": foreground,
				"--shiki-token-comment": muted(0.3),
				"--shiki-token-punctuation": muted(0.18)
			};
			const accentTokens = {
				// Accent and everything derived from it.
				"--dsw-alias-brand-primary": accent,
				"--dsw-alias-brand-text": onAccent,
				"--dsw-alias-brand-primary-new-colorprimary-new-color": accent,
				"--dsw-alias-label-primary-foreground": onAccent,
				"--dsw-alias-label-on-color": onAccent,
				"--dsw-alias-button-primary-fill": accent,
				"--dsw-alias-button-primary-hover": accentHover,
				"--dsw-alias-button-primary-dimmed": accentDim,
				"--dsw-alias-button-info-fill": accent,
				"--dsw-alias-button-info-hover": accentHover,
				"--dsw-alias-state-business-primary": accent,
				"--dsw-alias-state-business-tertiary": accentSoft,
				"--dsw-alias-state-idle-primary": accent,
				"--dsw-alias-label-deep-diving": accent,
				"--dsw-alias-label-deep-diving-shimmer": accentHover,
				"--dsw-specific-sidebar-nav-item-active-accent": withAlpha(accent, 0.28),
				"--dsw-alias-interactive-bg-hover-accent": withAlpha(accent, 0.14),
				"--dsw-alias-separator-primary": withAlpha(accent, 0.75),
				"--dsw-static-deepseek-50": mixColor(accent, foreground, 0.7),
				"--dsw-static-deepseek-100": mixColor(accent, foreground, 0.55),
				"--dsw-static-deepseek-200": mixColor(accent, foreground, 0.36),
				"--dsw-static-deepseek-300": mixColor(accent, foreground, 0.18),
				"--dsw-static-deepseek-400": accent,
				"--dsw-static-deepseek-450": accent,
				"--dsw-static-deepseek-500": accent,
				"--dsw-static-deepseek-600": mixColor(accent, background, 0.25),
				"--dsw-static-deepseek-700-delete": mixColor(accent, background, 0.45),
				"--dsw-static-deepseek-800": mixColor(accent, background, 0.65),
				"--dsw-static-deepseek-900": mixColor(accent, background, 0.8),
				"--dsw-static-violet-400": accent,
				"--dsw-static-violet-600": accentHover,
				"--dsw-static-blue-450": accent,
				"--dsw-static-blue-500": accent,
				"--shiki-token-link": accent
			};
			const borderTokens = {
				"--dsw-alias-border-l1": withAlpha(foreground, 0.16),
				"--dsw-alias-border-l2": withAlpha(foreground, 0.24),
				"--dsw-alias-border-l3": withAlpha(foreground, 0.32),
				"--dsw-alias-border-l4": withAlpha(foreground, 0.4),
				"--dsw-alias-border-l2-darkmode-thin": withAlpha(foreground, 0.16),
				"--dsw-alias-border-inverted": withAlpha(foreground, 0.06),
				"--dsw-alias-border-inverted2": withAlpha(foreground, 0.08),
				"--dsw-alias-button-ghost-active-border": withAlpha(foreground, 0.16)
			};
			const contrastTokens = {
				"--dsw-alias-label-primary-inverted": background,
				"--dsw-alias-button-contrast-fill": foreground
			};
			// Only the roles the user actually changed are overridden. Editing
			// the accent must not repaint the preset's carefully picked
			// sidebar/input surfaces, and editing the background must not
			// silently rewrite the text ramp.
			const tokens = {
				...(backgroundChanged ? surfaceTokens : {}),
				...(foregroundChanged ? foregroundTokens : {}),
				...(accentChanged ? accentTokens : {}),
				...(backgroundChanged || foregroundChanged ? borderTokens : {}),
				...(backgroundChanged || foregroundChanged ? contrastTokens : {})
			};
			return Object.fromEntries(Object.entries(tokens)
				.filter(([name, value]) => Object.hasOwn(skin.tokens, name) && typeof value === "string")
				.map(([name, value]) => [name, { light: value, dark: value }]));
		}

		/** Current display colors for one preset (custom entry or its canonical trio). */
		function colorsForSkin(skin) {
			const custom = readColorState()[skin.id];
			return custom === undefined ? canonicalColors(skin) : { ...canonicalColors(skin), ...custom };
		}
		//#endregion

		//#region dsh-snowpalacetheme: global font
		/**
		 * Global font: every family in the UI — chrome, menus, markdown and
		 * code — resolves to one user-editable stack whose first entry is
		 * JetBrains Maple Mono and whose fallback is Maple Mono. That build
		 * is the merged JetBrains Mono + Maple Mono face (CJK included) and
		 * is monospaced, so a single stack serves both UI text and code; no
		 * separate code family is needed.
		 *
		 * Two layers, both gated on html[data-dsh-font="on"] so the toggle
		 * is one attribute flip with no stylesheet churn:
		 *
		 *   1. token layer — ui-theme's base.css declares the shell's family
		 *      variables on :root (--dsw-font-family,
		 *      --dsw-font-family-brand, --ds-font-family-code) and builds
		 *      every `font:` shorthand from them, so overriding the
		 *      variables reaches everything that goes through a token;
		 *   2. enforcement layer — `font-family: … !important` on every
		 *      element, which catches the rules that hard-code a family
		 *      (e.g. `font-family: Inter, var(--dsw-font-family)`) and any
		 *      inline style. Both layers carry an id-level :not() boost and
		 *      !important, so the shell's later-injected stylesheets and the
		 *      theme presenter's inline token writes never win by order.
		 *
		 * Fonts are the one thing this layer changes; nothing here touches
		 * size, weight, spacing, radius, shadow or material.
		 */
		const FONT_DEFAULT = {
			enabled: true,
			primary: FONT_DEFAULT_PRIMARY,
			fallback: FONT_DEFAULT_FALLBACK
		};

		/**
		 * Tail of every generated stack: the names a Maple Mono build is
		 * registered under (the Windows package family is "Maple Mono Normal
		 * NF CN", other builds expose "Maple Mono NF" — the bare "Maple Mono"
		 * is not a family name every install registers), then the platform
		 * monospace chain and CJK-capable faces, so a glyph the merged font
		 * lacks still lands on something intentional rather than on whatever
		 * the browser picks. Names are unquoted here and quoted when the
		 * stack is built.
		 */
		const FONT_TAIL = [
			"Maple Mono NF",
			"Maple Mono Normal NF CN",
			"ui-monospace",
			"SFMono-Regular",
			"Consolas",
			"PingFang SC",
			"Microsoft YaHei",
			"monospace"
		];

		/** Generic families that must never be quoted. */
		const FONT_GENERIC = /^(serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-monospace|ui-sans-serif|ui-serif|ui-rounded|math|emoji|fangsong)$/i;

		/** Quote one family for CSS; empty values return null, generics pass through. */
		function quoteFontFamily(family) {
			const value = String(family ?? "").trim();
			if (value === "") return null;
			if (/^".*"$/.test(value) || /^'.*'$/.test(value)) return value;
			if (FONT_GENERIC.test(value)) return value;
			return `"${value.replaceAll('"', "")}"`;
		}

		/** Font stack string for one state (case-insensitively deduplicated, order kept). */
		function buildFontStack(state) {
			const families = [];
			for (const family of [state.primary, state.fallback, ...FONT_TAIL]) {
				const quoted = quoteFontFamily(family);
				if (quoted === null) continue;
				if (!families.some((existing) => existing.toLowerCase() === quoted.toLowerCase())) families.push(quoted);
			}
			return families.join(", ");
		}

		/**
		 * Sanitize an untrusted font state. Absent/invalid shapes fall back to
		 * the defaults; a deliberately emptied family name is kept as-is (the
		 * settings row could not be typed into otherwise) and the stack
		 * builder simply skips it.
		 */
		function sanitizeFont(parsed) {
			if (typeof parsed !== "object" || parsed === null) return { ...FONT_DEFAULT };
			return {
				enabled: parsed.enabled !== false,
				primary: typeof parsed.primary === "string" ? parsed.primary : FONT_DEFAULT.primary,
				fallback: typeof parsed.fallback === "string" ? parsed.fallback : FONT_DEFAULT.fallback
			};
		}

		/**
		 * Cached font state. The settings row reads it through
		 * useSyncExternalStore, which requires a referentially stable
		 * snapshot, so reads hand back the cache and writes replace it.
		 */
		let fontCache = null;
		function readFontState() {
			if (fontCache !== null) return fontCache;
			let parsed = null;
			try {
				const raw = readStorage(FONT_KEY);
				parsed = raw !== null ? JSON.parse(raw) : null;
			} catch {
				parsed = null;
			}
			fontCache = sanitizeFont(parsed);
			return fontCache;
		}

		/** Persist a font state (localStorage) and adopt it as the cached snapshot. */
		function writeFontState(state) {
			fontCache = state;
			writeStorage(FONT_KEY, JSON.stringify(state));
		}

		/** Row subscription: the font state is plugin-owned, so a listener set drives it. */
		const fontListeners = new Set();
		function emitFont() {
			for (const listener of [...fontListeners]) listener();
		}

		/**
		 * The global-font stylesheet (see the region comment for the two
		 * layers). Excluded subtrees keep their own fonts: SVG (icon and
		 * diagram text is geometry, not typography), canvas/img/video/iframe
		 * (no text of their own), and pdf.js's text layer, whose transparent
		 * spans must keep the document's metrics for its selection boxes to
		 * stay aligned with the canvas underneath.
		 */
		function buildFontCss(state) {
			const stack = buildFontStack(state);
			const gate = 'html[data-dsh-font="on"]';
			// Two :not(#id) clauses put the layer's specificity at (2,0,0), above
			// any class- or id-level !important rule the shell may declare, while
			// still matching every element (neither id ever exists in the DOM).
			const boost = ":not(#dsh-snowpalacetheme-font):not(#dsh-snowpalacetheme-font-root)";
			const keep = ':not(svg):not(svg *):not(canvas):not(img):not(video):not(iframe):not([class*="textLayer"]):not([class*="textLayer"] *)';
			return [
				`${gate}${boost},`,
				`${gate} body${boost} {`,
				`  --dsw-font-family: ${stack} !important;`,
				`  --dsw-font-family-brand: ${stack} !important;`,
				`  --ds-font-family-code: ${stack} !important;`,
				`  --dsw-font-mono: ${stack} !important;`,
				`  --dsw-font: ${stack} !important;`,
				`}`,
				`${gate}${boost} *${keep} {`,
				`  font-family: ${stack} !important;`,
				`}`,
				""
			].join("\n");
		}

		/**
		 * Local-font probe: measure one family against the three generic
		 * baselines and call it installed only when its metrics differ from
		 * all of them. FontFaceSet.check() cannot answer this — it reports
		 * true for a missing family because the fallback renders — so canvas
		 * metrics are the only signal available without the Local Font Access
		 * permission prompt.
		 */
		function isFontInstalled(family) {
			const quoted = quoteFontFamily(family);
			if (quoted === null) return false;
			try {
				const context = document.createElement("canvas").getContext("2d");
				if (context === null) return false;
				const probe = "mmmwwwiiiWWW0123中文字形";
				const widthOf = (font) => {
					context.font = font;
					return context.measureText(probe).width;
				};
				const baselines = ["monospace", "serif", "sans-serif"].map((generic) => widthOf(`72px ${generic}`));
				const candidate = widthOf(`72px ${quoted}, monospace`);
				return baselines.every((baseline) => Math.abs(candidate - baseline) > 0.5);
			} catch {
				return false;
			}
		}

		/** Id of the fallback stylesheet element (see installFontSheet). */
		const FONT_STYLE_ID = "dsh-snowpalacetheme-font";
		/** The family tokens every shell `font:` shorthand is built from. */
		const FONT_TOKENS = [
			"--dsw-font-family",
			"--dsw-font-family-brand",
			"--ds-font-family-code",
			"--dsw-font-mono",
			"--dsw-font"
		];
		/**
		 * Where the layer reports what this document really computed. Desktop
		 * windows are not reachable over the DevTools protocol, so the app's
		 * own view of the layer has to be readable from outside; this key is
		 * what the verifiers read back.
		 */
		const FONT_DIAG_KEY = "dsh-snowpalacetheme:font-diag";

		/** The resident font sheet: a constructed CSSStyleSheet, or the fallback element. */
		let fontSheet = null;
		/** Element -> (token -> [value, priority]) captured before the plugin first overrode it. */
		const fontTokenBackup = new Map();
		/** ShadowRoot -> the sheet this plugin adopted there (weak: roots come and go). */
		const fontShadowSheets = new WeakMap();
		/** The last state the layer applied (the token watcher re-writes from it). */
		let fontAppliedState = { enabled: false, primary: FONT_DEFAULT_PRIMARY, fallback: FONT_DEFAULT_FALLBACK };
		/** True only while this plugin itself is writing the tokens. */
		let fontWritingTokens = false;
		/** Watches the shell's inline token rewrites while the layer is on. */
		let fontTokenObserver = null;
		/** How often the watcher had to take the tokens back, and what it saw. */
		let fontTokenTakebacks = 0;
		let fontLastForeignToken = "";

		function supportsConstructedSheets() {
			if (typeof CSSStyleSheet !== "function" || typeof CSSStyleSheet.prototype.replaceSync !== "function") return false;
			try {
				return Array.isArray(document.adoptedStyleSheets);
			} catch {
				return false;
			}
		}
		function isConstructedSheet(sheet) {
			return sheet !== null && typeof CSSStyleSheet === "function" && sheet instanceof CSSStyleSheet;
		}
		function newConstructedSheet(css) {
			const sheet = new CSSStyleSheet();
			sheet.replaceSync(css);
			return sheet;
		}
		/**
		 * Install the resident sheet. Constructable stylesheets and inline
		 * custom properties are plain CSSOM writes: unlike a <style> element
		 * they are outside style-src, so an embedding shell (the Desktop
		 * window) cannot silently refuse them. The element stays as the
		 * fallback for engines without adoptedStyleSheets.
		 */
		function installFontSheet(css) {
			if (supportsConstructedSheets()) {
				try {
					const sheet = newConstructedSheet(css);
					document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
					return sheet;
				} catch {
					// fall through to the element path
				}
			}
			const element = document.createElement("style");
			element.id = FONT_STYLE_ID;
			element.textContent = css;
			document.head.appendChild(element);
			return element;
		}
		function writeFontSheet(css) {
			if (fontSheet === null) return;
			try {
				if (isConstructedSheet(fontSheet)) fontSheet.replaceSync(css);
				else fontSheet.textContent = css;
			} catch {
				// keep the previous rules rather than drop the layer
			}
		}
		function uninstallFontSheet() {
			if (fontSheet === null) return;
			try {
				if (isConstructedSheet(fontSheet)) document.adoptedStyleSheets = document.adoptedStyleSheets.filter((sheet) => sheet !== fontSheet);
				else fontSheet.remove();
			} catch {
				// teardown is best-effort
			}
			fontSheet = null;
		}
		/**
		 * Adopt the same rules into every shadow root in the document, which
		 * a document-level selector cannot reach. Idempotent; the tokens on
		 * :root already inherit into those trees, this closes the gap for
		 * components that hard-code a family inside one.
		 */
		function syncFontShadowSheets(css) {
			if (!supportsConstructedSheets()) return;
			let elements = null;
			try {
				elements = document.querySelectorAll("*");
			} catch {
				return;
			}
			for (const element of elements) {
				const shadow = element.shadowRoot;
				if (shadow === null) continue;
				try {
					const existing = fontShadowSheets.get(shadow);
					if (existing === undefined) {
						const sheet = newConstructedSheet(css);
						shadow.adoptedStyleSheets = [...shadow.adoptedStyleSheets, sheet];
						fontShadowSheets.set(shadow, sheet);
					} else {
						existing.replaceSync(css);
					}
				} catch {
					// one hostile root must not stop the sweep
				}
			}
		}
		/**
		 * Write the family tokens as inline !important custom properties on
		 * both <html> and <body> — the two elements a shell declares its
		 * theme tokens on. Inline custom properties inherit into shadow trees
		 * and outrank the shell's stylesheets, so every `font:` shorthand
		 * built from a token follows them.
		 */
		function tokenTargets() {
			const targets = [document.documentElement];
			if (document.body !== null && document.body !== undefined) targets.push(document.body);
			return targets;
		}
		function applyFontTokens(stack) {
			fontWritingTokens = true;
			try {
				for (const target of tokenTargets()) {
					let backup = fontTokenBackup.get(target);
					if (backup === undefined) {
						backup = new Map();
						fontTokenBackup.set(target, backup);
					}
					for (const token of FONT_TOKENS) {
						if (!backup.has(token)) backup.set(token, [target.style.getPropertyValue(token), target.style.getPropertyPriority(token)]);
						target.style.setProperty(token, stack, "important");
					}
				}
			} finally {
				fontWritingTokens = false;
			}
		}
		/** Hand the tokens back exactly as the shell had them. */
		function restoreFontTokens() {
			fontWritingTokens = true;
			try {
				for (const [target, backup] of fontTokenBackup) {
					for (const [token, [value, priority]] of backup) {
						if (value === "") target.style.removeProperty(token);
						else target.style.setProperty(token, value, priority);
					}
				}
			} finally {
				fontWritingTokens = false;
			}
			fontTokenBackup.clear();
		}
		/**
		 * The theme presenter owns those same inline custom properties and
		 * rewrites them whenever it repaints a theme. Watch for that write and
		 * take the properties back: otherwise a theme repaint quietly restores
		 * the stock font behind the layer, which is exactly the "colours work,
		 * the font does not" failure. Idempotent — our own write leaves the
		 * value equal to the stack, so the callback returns without touching it
		 * again and cannot loop.
		 */
		function watchFontTokens() {
			if (fontTokenObserver !== null) return;
			try {
				fontTokenObserver = new MutationObserver(() => {
					if (fontWritingTokens || document.documentElement.dataset.dshFont !== "on") return;
					const current = document.documentElement.style.getPropertyValue(FONT_TOKENS[0]);
					const stack = buildFontStack(fontAppliedState);
					if (current === stack && document.documentElement.style.getPropertyPriority(FONT_TOKENS[0]) === "important") return;
					fontTokenTakebacks += 1;
					fontLastForeignToken = current;
					applyFontTokens(stack);
				});
				for (const target of tokenTargets()) fontTokenObserver.observe(target, { attributes: true, attributeFilter: ["style"] });
			} catch {
				fontTokenObserver = null;
			}
		}
		function unwatchFontTokens() {
			if (fontTokenObserver === null) return;
			try {
				fontTokenObserver.disconnect();
			} catch {
				// teardown is best-effort
			}
			fontTokenObserver = null;
		}
		/**
		 * Does an inline <style> element still take effect in this document?
		 * A shell that serves the page with style-src (no 'unsafe-inline')
		 * refuses it, which is invisible to every external check and was the
		 * one failure mode the element-only implementation could not survive.
		 * CSSOM writes and constructable stylesheets are not covered by
		 * style-src, so the layer itself no longer depends on the answer.
		 */
		function inlineStyleTakesEffect() {
			try {
				const probe = document.createElement("style");
				probe.textContent = "html{--dsh-snowpalacetheme-probe:1}";
				document.head.appendChild(probe);
				const effect = getComputedStyle(document.documentElement).getPropertyValue("--dsh-snowpalacetheme-probe");
				probe.remove();
				return effect.trim() === "1";
			} catch {
				return false;
			}
		}
		/**
		 * Report this document's own view of the layer (gate, sheet, computed
		 * families, font probes) into storage, so a verifier can read back what
		 * a window that no debugger can attach to actually computed.
		 */
		function reportFontDiag(state) {
			try {
				const root = document.documentElement;
				const element = document.getElementById(FONT_STYLE_ID);
				const elementSheet = element !== null ? element.sheet : null;
				let rules = -1;
				try {
					if (isConstructedSheet(fontSheet)) rules = fontSheet.cssRules.length;
					else if (elementSheet !== null) rules = elementSheet.cssRules.length;
				} catch {
					rules = -2;
				}
				const probe = (selector) => {
					const node = document.querySelector(selector);
					return node === null ? null : getComputedStyle(node).fontFamily;
				};
				let shadowRoots = 0;
				for (const candidate of document.querySelectorAll("*")) if (candidate.shadowRoot !== null) shadowRoots += 1;
				writeStorage(FONT_DIAG_KEY, JSON.stringify({
					at: Date.now(),
					href: location.href,
					gate: root.dataset.dshFont ?? null,
					constructed: isConstructedSheet(fontSheet),
					adoptedSheets: document.adoptedStyleSheets.length,
					styleElementPresent: element !== null,
					styleElementRefused: element !== null && element.sheet === null,
					rules,
					styleSheets: document.styleSheets.length,
					tokenInline: root.style.getPropertyValue("--dsw-font-family"),
					tokenPriority: root.style.getPropertyPriority("--dsw-font-family"),
					tokenComputed: getComputedStyle(root).getPropertyValue("--dsw-font-family"),
					bodyFont: probe("body"),
					buttonFont: probe("button"),
					codeFont: probe("code"),
					frameFont: probe('[class$="_frame"]'),
					sidebarFont: probe('[class*="_sidebar"]'),
					composerFont: probe('[class*="_composer"]'),
					frames: document.querySelectorAll("iframe").length,
					shadowRoots,
					inlineStyleTakesEffect: inlineStyleTakesEffect(),
					tokenTakebacks: fontTokenTakebacks,
					lastForeignToken: fontLastForeignToken,
					installedPrimary: isFontInstalled(state.primary),
					installedFallback: isFontInstalled(state.fallback),
					installedConsolas: isFontInstalled("Consolas"),
					stack: buildFontStack(state)
				}));
			} catch {
				// diagnostics must never break the layer
			}
		}

		/**
		 * Apply (or drop) the global-font layer: one html attribute gates the
		 * whole sheet, the sheet text follows the edited families, and the
		 * root token writes carry the layer on their own.
		 * Idempotent and cheap, so boot, a settings edit, a host-state
		 * hydration and a theme change can all call it.
		 */
		function applyFontState(state) {
			const root = document.documentElement;
			const on = state.enabled === true;
			fontAppliedState = state;
			if (on) root.dataset.dshFont = "on";
			else delete root.dataset.dshFont;
			const css = buildFontCss(state);
			writeFontSheet(css);
			if (on) {
				applyFontTokens(buildFontStack(state));
				syncFontShadowSheets(css);
				watchFontTokens();
			} else {
				restoreFontTokens();
				unwatchFontTokens();
			}
			reportFontDiag(state);
		}
		//#endregion

		//#region dsh-snowpalacetheme: settings row subscription
		/**
		 * Skin row subscription: the row reads the live theme preference
		 * through react.useSyncExternalStore, so the plugin only owns a
		 * listener set it pokes on theme/change. Since DSH 0.1.2 the frozen
		 * module table has no dsh-client-runtime (its slots role moved to
		 * dsh-client-ui-renderer), so nothing in this bundle may require()
		 * that package — snapshot stores are plugin-owned here.
		 */
		const skinListeners = new Set();
		function emitSkin() {
			for (const listener of [...skinListeners]) listener();
		}
		//#endregion

		//#region dsh-snowpalacetheme: plugin settings
		/** Inline style sheet for the settings panel (kept dependency-free). */
		const styles = {
			group: {
				borderBottom: "1px solid var(--dsw-alias-border-l2)",
				display: "flex",
				flexDirection: "column",
				gap: "10px",
				padding: "16px 0"
			},
			title: {
				color: "var(--dsw-alias-label-primary)",
				fontSize: "14px",
				fontWeight: 400,
				lineHeight: "22px"
			},
			headRow: {
				display: "flex",
				alignItems: "center",
				justifyContent: "space-between",
				gap: "12px",
				minHeight: "24px"
			},
			headActions: {
				display: "flex",
				alignItems: "center",
				gap: "8px",
				minWidth: 0
			},
			badge: {
				display: "inline-flex",
				alignItems: "center",
				height: "20px",
				padding: "0 8px",
				borderRadius: "999px",
				border: "1px solid var(--dsw-alias-border-l2)",
				color: "var(--dsw-alias-label-secondary)",
				background: "var(--dsw-alias-bg-layer-2)",
				fontSize: "11px",
				lineHeight: "18px",
				whiteSpace: "nowrap"
			},
			resetButton: {
				appearance: "none",
				border: 0,
				padding: "2px 0",
				background: "transparent",
				color: "var(--dsw-alias-brand-primary)",
				font: "inherit",
				fontSize: "12px",
				lineHeight: "18px",
				cursor: "pointer",
				whiteSpace: "nowrap"
			},
			themeRow: {
				display: "flex",
				alignItems: "center",
				justifyContent: "space-between",
				gap: "16px",
				padding: "2px 0 4px"
			},
			themeMeta: {
				display: "flex",
				flexDirection: "column",
				gap: "2px",
				minWidth: 0
			},
			rowLabel: {
				color: "var(--dsw-alias-label-primary)",
				fontSize: "13px",
				lineHeight: "20px"
			},
			rowDesc: {
				color: "var(--dsw-alias-label-tertiary)",
				fontSize: "12px",
				lineHeight: "18px"
			},
			themeControls: {
				display: "flex",
				alignItems: "center",
				gap: "8px",
				flex: "none"
			},
			presetPreview: {
				display: "flex",
				flexDirection: "column",
				justifyContent: "center",
				gap: "3px",
				width: "38px",
				height: "28px",
				padding: "0 6px",
				boxSizing: "border-box",
				border: "1px solid var(--dsw-alias-border-l2)",
				borderRadius: "7px",
				overflow: "hidden"
			},
			presetPreviewLine: {
				height: "4px",
				borderRadius: "2px"
			},
			select: {
				height: "30px",
				minWidth: "142px",
				padding: "0 28px 0 10px",
				border: "1px solid var(--dsw-alias-border-l2)",
				borderRadius: "8px",
				background: "var(--dsw-alias-bg-layer-1)",
				color: "var(--dsw-alias-label-primary)",
				font: "inherit",
				fontSize: "12px",
				lineHeight: "28px",
				cursor: "pointer"
			},
			schemeTag: {
				color: "var(--dsw-alias-label-tertiary)",
				fontSize: "11px",
				lineHeight: "16px",
				whiteSpace: "nowrap"
			},
			colorBlock: {
				display: "flex",
				flexDirection: "column",
				gap: "4px",
				marginTop: "2px",
				paddingTop: "10px",
				borderTop: "1px solid var(--dsw-alias-border-l2)"
			},
			colorHeader: {
				display: "flex",
				alignItems: "center",
				justifyContent: "space-between",
				gap: "10px"
			},
			colorTitle: {
				color: "var(--dsw-alias-label-primary)",
				fontSize: "13px",
				lineHeight: "20px"
			},
			colorRow: {
				display: "flex",
				alignItems: "center",
				justifyContent: "space-between",
				gap: "16px",
				minHeight: "46px",
				padding: "4px 0"
			},
			colorMeta: {
				display: "flex",
				flexDirection: "column",
				gap: "1px",
				minWidth: 0
			},
			colorLabel: {
				color: "var(--dsw-alias-label-primary)",
				fontSize: "12px",
				lineHeight: "18px"
			},
			colorSub: {
				color: "var(--dsw-alias-label-tertiary)",
				fontSize: "11px",
				lineHeight: "16px"
			},
			colorControls: {
				display: "flex",
				alignItems: "center",
				gap: "8px",
				flex: "none"
			},
			colorSwatch: {
				position: "relative",
				width: "32px",
				height: "28px",
				border: "1px solid var(--dsw-alias-border-l2)",
				borderRadius: "7px",
				overflow: "hidden",
				flex: "none",
				boxSizing: "border-box"
			},
			colorInput: {
				position: "absolute",
				inset: 0,
				width: "100%",
				height: "100%",
				padding: 0,
				border: 0,
				opacity: 0,
				cursor: "pointer"
			},
			hexInput: {
				width: "88px",
				height: "28px",
				padding: "0 8px",
				border: "1px solid var(--dsw-alias-border-l2)",
				borderRadius: "7px",
				background: "var(--dsw-alias-bg-layer-1)",
				color: "var(--dsw-alias-label-primary)",
				font: "inherit",
				fontSize: "12px",
				fontFamily: "var(--dsw-font-mono, monospace)",
				letterSpacing: "0.02em",
				boxSizing: "border-box"
			},
			hexInputInvalid: {
				borderColor: "var(--dsw-alias-state-warn-primary)"
			},
			contrastRow: {
				display: "flex",
				alignItems: "center",
				justifyContent: "space-between",
				gap: "12px",
				padding: "6px 0 2px",
				color: "var(--dsw-alias-label-tertiary)",
				fontSize: "11px",
				lineHeight: "16px"
			},
			contrastOk: {
				color: "var(--dsw-alias-state-success-primary)"
			},
			contrastLow: {
				color: "var(--dsw-alias-state-warn-label)"
			},
			note: {
				color: "var(--dsw-alias-label-tertiary)",
				fontSize: "12px",
				lineHeight: "18px"
			},
			fontBlock: {
				display: "flex",
				flexDirection: "column",
				gap: "8px",
				marginTop: "4px",
				paddingTop: "12px",
				borderTop: "1px solid var(--dsw-alias-border-l2)"
			},
			fontDesc: {
				color: "var(--dsw-alias-label-tertiary)",
				fontSize: "12px",
				lineHeight: "18px"
			},
			fontRow: {
				display: "flex",
				alignItems: "center",
				gap: "10px"
			},
			fontRowLabel: {
				color: "var(--dsw-alias-label-secondary)",
				flex: "none",
				fontSize: "12px",
				lineHeight: "18px",
				width: "92px"
			},
			// The switch is this row's own control, so it uses the palette
			// tokens directly: flat fills, no gradient, no box-shadow.
			fontTrack: {
				position: "relative",
				display: "inline-flex",
				flex: "none",
				width: "44px",
				height: "24px",
				padding: 0,
				border: "1px solid var(--dsw-alias-border-l2)",
				borderRadius: "12px",
				background: "color-mix(in srgb, var(--dsw-alias-label-primary) 18%, transparent)",
				cursor: "pointer",
				transition: "background 0.2s ease, border-color 0.2s ease"
			},
			fontTrackOn: {
				borderColor: "transparent",
				background: "var(--dsw-alias-state-business-primary)"
			},
			fontThumb: {
				position: "absolute",
				top: "3px",
				left: "3px",
				display: "inline-flex",
				alignItems: "center",
				justifyContent: "center",
				width: "16px",
				height: "16px",
				borderRadius: "50%",
				background: "var(--dsw-alias-bg-layer-1)",
				color: "var(--dsw-alias-state-business-primary)",
				fontSize: "10px",
				lineHeight: 1,
				transition: "transform 0.18s cubic-bezier(0.4, 0, 0.2, 1)"
			},
			fontThumbOn: {
				transform: "translateX(22px)"
			},
			fontInput: {
				background: "var(--dsw-alias-bg-layer-1)",
				border: "1px solid var(--dsw-alias-border-l2)",
				borderRadius: "6px",
				boxSizing: "border-box",
				color: "var(--dsw-alias-label-primary)",
				flex: "0 1 300px",
				font: "inherit",
				fontSize: "12px",
				lineHeight: "18px",
				maxWidth: "100%",
				minWidth: "160px",
				padding: "3px 8px"
			},
			fontBadge: {
				border: "1px solid var(--dsw-alias-border-l2)",
				borderRadius: "999px",
				fontSize: "11px",
				lineHeight: "16px",
				padding: "1px 8px",
				whiteSpace: "nowrap"
			},
			fontBadgeOk: {
				borderColor: "color-mix(in srgb, var(--dsw-alias-state-success-primary) 55%, transparent)",
				color: "var(--dsw-alias-state-success-primary)"
			},
			fontBadgeMissing: {
				borderColor: "color-mix(in srgb, var(--dsw-alias-state-warn-primary) 55%, transparent)",
				color: "var(--dsw-alias-state-warn-primary)"
			},
			fontPreview: {
				background: "var(--dsw-alias-markdown-code-block)",
				border: "1px solid var(--dsw-alias-border-l1)",
				borderRadius: "8px",
				color: "var(--dsw-alias-label-primary)",
				fontSize: "14px",
				lineHeight: "22px",
				overflowWrap: "anywhere",
				padding: "10px 12px"
			},
			fontChainHint: {
				color: "var(--dsw-alias-label-tertiary)",
				fontSize: "12px",
				lineHeight: "18px",
				marginLeft: "102px"
			},
			fontChainName: {
				color: "var(--dsw-alias-label-secondary)",
				fontFamily: "var(--ds-font-family-code)",
				fontSize: "11px"
			},
			fontStackCode: {
				background: "var(--dsw-alias-markdown-code-block)",
				borderRadius: "6px",
				color: "var(--dsw-alias-label-primary)",
				fontFamily: "var(--ds-font-family-code)",
				fontSize: "11px",
				padding: "2px 8px",
				wordBreak: "break-all"
			},
			fontReset: {
				background: "transparent",
				border: "none",
				color: "var(--dsw-alias-state-business-primary)",
				cursor: "pointer",
				font: "inherit",
				fontSize: "12px",
				lineHeight: "18px",
				padding: 0
			}
		};

		/**
		 * Global-font block: one switch, the two editable family names with a
		 * local-installation probe for both, a live preview drawn in the
		 * resulting stack, and a reset. Every edit applies instantly through
		 * the html attribute gate and is persisted by the shared debounced
		 * host-state flush (localStorage is the instant layer).
		 */
		function FontRow({ t, getFont, setFont, subscribeFont }) {
			const font = react.useSyncExternalStore(subscribeFont, getFont);
			const installed = react.useMemo(() => ({
				primary: isFontInstalled(font.primary),
				fallback: isFontInstalled(font.fallback)
			}), [font.primary, font.fallback]);
			const on = font.enabled === true;
			const stack = buildFontStack(font);
			// Which real Maple Mono build the tail actually hits: the typed
			// fallback name is not registered on every install, and the row
			// must say what the chain resolves to instead of leaving the user
			// with a bare "not found".
			const chainHits = react.useMemo(
				() => FONT_TAIL.filter((name) => !FONT_GENERIC.test(name) && isFontInstalled(name)),
				[font.primary, font.fallback]
			);
			const badge = (ok, name, missingKey) => (0, react_jsx_runtime.jsxs)("span", {
				style: {
					...styles.fontBadge,
					...(ok ? styles.fontBadgeOk : styles.fontBadgeMissing)
				},
				children: [
					`${ok ? "✓" : "✕"} ${name} · ${t(ok ? "skin.fontInstalled" : missingKey ?? "skin.fontMissing")}`
				]
			}, `${name}:${ok}`);
			const field = (labelKey, value, key) => (0, react_jsx_runtime.jsxs)("div", {
				style: styles.fontRow,
				children: [
					(0, react_jsx_runtime.jsx)("span", {
						style: styles.fontRowLabel,
						children: t(labelKey)
					}),
					(0, react_jsx_runtime.jsx)("input", {
						type: "text",
						value,
						placeholder: FONT_DEFAULT[key],
						spellCheck: false,
						"aria-label": t(labelKey),
						onChange: (event) => setFont({ [key]: event.target.value }),
						style: styles.fontInput
					})
				]
			});
			return (0, react_jsx_runtime.jsxs)("div", {
				style: styles.fontBlock,
				children: [
					(0, react_jsx_runtime.jsx)("div", {
						style: styles.title,
						children: t("skin.fontTitle")
					}),
					(0, react_jsx_runtime.jsx)("div", {
						style: styles.fontDesc,
						children: t("skin.fontDesc")
					}),
					(0, react_jsx_runtime.jsxs)("div", {
						style: styles.fontRow,
						children: [
							(0, react_jsx_runtime.jsx)("span", {
								style: styles.fontRowLabel,
								children: t("skin.fontEnable")
							}),
							(0, react_jsx_runtime.jsxs)("button", {
								type: "button",
								role: "switch",
								"aria-checked": on,
								"aria-label": t("skin.fontEnable"),
								onClick: () => setFont({ enabled: !on }),
								style: {
									...styles.fontTrack,
									...(on ? styles.fontTrackOn : {})
								},
								children: [
									(0, react_jsx_runtime.jsx)("span", {
										"aria-hidden": true,
										style: {
											...styles.fontThumb,
											...(on ? styles.fontThumbOn : {})
										},
										children: on ? "✓" : ""
									})
								]
							})
						]
					}),
					on ? (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, {
						children: [
							field("skin.fontPrimary", font.primary, "primary"),
							field("skin.fontFallback", font.fallback, "fallback"),
							(0, react_jsx_runtime.jsxs)("div", {
								style: {
									...styles.fontRow,
									flexWrap: "wrap"
								},
								children: [
									(0, react_jsx_runtime.jsx)("span", {
										style: {
											...styles.fontRowLabel,
											width: "auto"
										},
										children: t("skin.fontDetect")
									}),
									badge(installed.primary, font.primary),
									// A missing fallback name is only alarming when the
									// chain has a real Maple build to land on; say so.
									badge(installed.fallback, font.fallback, chainHits.length > 0 ? "skin.fontFallbackCovered" : null)
								]
							}),
							!installed.fallback && chainHits.length > 0 ? (0, react_jsx_runtime.jsxs)("div", {
								style: styles.fontChainHint,
								children: [
									`${t("skin.fontChainHit")}: `,
									(0, react_jsx_runtime.jsx)("code", {
										style: styles.fontChainName,
										children: chainHits.join(", ")
									})
								]
							}) : null,
							(0, react_jsx_runtime.jsx)("div", {
								style: {
									...styles.fontPreview,
									fontFamily: stack
								},
								children: t("skin.fontPreview")
							}),
							(0, react_jsx_runtime.jsxs)("div", {
								style: styles.fontRow,
								children: [
									(0, react_jsx_runtime.jsx)("span", {
										style: styles.fontRowLabel,
										children: t("skin.fontStack")
									}),
									(0, react_jsx_runtime.jsx)("code", {
										style: styles.fontStackCode,
										children: stack
									})
								]
							})
						]
					}) : null,
					(0, react_jsx_runtime.jsxs)("div", {
						style: styles.fontRow,
						children: [
							(0, react_jsx_runtime.jsx)("span", {
								style: styles.fontRowLabel,
								children: null
							}),
							(0, react_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setFont({ ...FONT_DEFAULT }),
								style: styles.fontReset,
								children: t("skin.fontReset")
							})
						]
					})
				]
			});
		}

		/** Live three-line preview of a preset (or the split default swatch). */
		function PresetPreview({ skin }) {
			const colors = skin === null ? null : colorsForSkin(skin);
			return (0, react_jsx_runtime.jsxs)("span", {
				"aria-hidden": true,
				style: {
					...styles.presetPreview,
					background: colors === null ? "var(--dsw-alias-bg-layer-1)" : colors.background
				},
				children: [
					(0, react_jsx_runtime.jsx)("span", {
						style: {
							...styles.presetPreviewLine,
							width: "100%",
							backgroundColor: colors === null ? "var(--dsw-alias-label-tertiary)" : colors.accent
						}
					}),
					(0, react_jsx_runtime.jsx)("span", {
						style: {
							...styles.presetPreviewLine,
							width: "64%",
							backgroundColor: colors === null ? "var(--dsw-alias-label-tertiary)" : colors.foreground,
							opacity: colors === null ? 0.55 : 0.65
						}
					})
				]
			});
		}

		/**
		 * One color editor row: label + description on the left, native color
		 * well and a #RRGGBB field on the right. Text input edits stay local
		 * until a complete valid hex is typed, then publish on every keystroke.
		 */
		function ColorField({ t, role, value, onChange }) {
			const [draft, setDraft] = react.useState(value.toUpperCase());
			const [focused, setFocused] = react.useState(false);
			react.useEffect(() => {
				setDraft(value.toUpperCase());
			}, [value]);
			const valid = normalizeHex(draft) !== null;
			const label = t(`skin.${role}`);
			const inputId = `dsh-snowpalace-color-${role}`;
			const commit = (raw) => {
				const hex = normalizeHex(raw);
				if (hex === null) {
					setDraft(value.toUpperCase());
					return;
				}
				setDraft(hex.toUpperCase());
				if (hex !== value) onChange(hex);
			};
			return (0, react_jsx_runtime.jsxs)("div", {
				style: styles.colorRow,
				children: [
					(0, react_jsx_runtime.jsxs)("div", {
						style: styles.colorMeta,
						children: [
							(0, react_jsx_runtime.jsx)("label", {
								htmlFor: inputId,
								style: styles.colorLabel,
								children: label
							}),
							(0, react_jsx_runtime.jsx)("span", {
								style: styles.colorSub,
								children: t(`skin.${role}Desc`)
							})
						]
					}),
					(0, react_jsx_runtime.jsxs)("div", {
						style: styles.colorControls,
						children: [
							(0, react_jsx_runtime.jsx)("span", {
								style: {
									...styles.colorSwatch,
									backgroundColor: value,
									outline: focused ? "2px solid var(--dsw-alias-brand-primary)" : "none",
									outlineOffset: "1px"
								},
								children: (0, react_jsx_runtime.jsx)("input", {
									type: "color",
									value,
									"aria-label": label,
									onFocus: () => setFocused(true),
									onBlur: () => setFocused(false),
									onChange: (event) => {
										const hex = normalizeHex(event.target.value);
										if (hex === null) return;
										setDraft(hex.toUpperCase());
										onChange(hex);
									},
									style: styles.colorInput
								})
							}),
							(0, react_jsx_runtime.jsx)("input", {
								id: inputId,
								type: "text",
								value: draft,
								maxLength: 7,
								spellCheck: false,
								autoComplete: "off",
								"aria-invalid": !valid,
								"aria-label": label,
								title: valid ? label : t("skin.colorInvalid"),
								onChange: (event) => {
									const next = event.target.value;
									setDraft(next);
									const hex = normalizeHex(next);
									if (hex !== null && next.trim().length === 7) onChange(hex);
								},
								onBlur: () => commit(draft),
								onKeyDown: (event) => {
									if (event.key === "Enter") {
										commit(draft);
										event.currentTarget.blur();
									} else if (event.key === "Escape") {
										setDraft(value.toUpperCase());
										event.currentTarget.blur();
									}
								},
								style: {
									...styles.hexInput,
									...(valid ? {} : styles.hexInputInvalid)
								}
							})
						]
					})
				]
			});
		}

		/** The three color rows plus the WCAG text-contrast readout. */
		function ColorEditor({ t, values, customized, setColor, resetColors }) {
			const ratio = contrastRatio(values.foreground, values.background);
			return (0, react_jsx_runtime.jsxs)("div", {
				style: styles.colorBlock,
				children: [
					(0, react_jsx_runtime.jsxs)("div", {
						style: styles.colorHeader,
						children: [
							(0, react_jsx_runtime.jsx)("span", {
								style: styles.colorTitle,
								children: t("skin.colorsTitle")
							}),
							(0, react_jsx_runtime.jsxs)("div", {
								style: styles.headActions,
								children: [
									customized ? (0, react_jsx_runtime.jsx)("span", {
										style: styles.badge,
										children: t("skin.customBadge")
									}) : null,
									customized ? (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: resetColors,
										style: styles.resetButton,
										children: t("skin.resetColors")
									}) : null
								]
							})
						]
					}),
					(0, react_jsx_runtime.jsx)("span", {
						style: styles.rowDesc,
						children: t("skin.colorsDesc")
					}),
					COLOR_ROLES.map((role) => (0, react_jsx_runtime.jsx)(ColorField, {
						t,
						role,
						value: values[role],
						onChange: (hex) => setColor(role, hex)
					}, role)),
					(0, react_jsx_runtime.jsxs)("div", {
						style: styles.contrastRow,
						children: [
							(0, react_jsx_runtime.jsxs)("span", {
								children: [
									t("skin.contrast"),
									" ",
									ratio.toFixed(2),
									":1"
								]
							}),
							(0, react_jsx_runtime.jsx)("span", {
								style: ratio >= 4.5 ? styles.contrastOk : styles.contrastLow,
								children: t(ratio >= 4.5 ? "skin.contrastOk" : "skin.contrastLow")
							})
						]
					})
				]
			});
		}

		/**
		 * The Snow Palace settings panel: a preset selector, the per-preset
		 * color editor, and the global-font block. It is rendered inside the
		 * plugin's own Settings tab, not in DSH's global Settings panel.
		 */
		function SkinRow({ t, setSkin, getSkin, subscribeSkin, getColors, subscribeColors, setColor, resetColors, getFont, setFont, subscribeFont }) {
			const skin = react.useSyncExternalStore(subscribeSkin, getSkin);
			const colorState = react.useSyncExternalStore(subscribeColors, getColors);
			const selected = SKINS.some((candidate) => candidate.id === skin) ? skin : null;
			const active = selected === null ? undefined : SKINS.find((candidate) => candidate.id === selected);
			const custom = active === undefined ? null : colorState[active.id] ?? null;
			const values = active === undefined ? null : {
				...canonicalColors(active),
				...custom
			};
			return (0, react_jsx_runtime.jsxs)("div", {
				style: styles.group,
				children: [
					(0, react_jsx_runtime.jsx)("div", {
						style: styles.headRow,
						children: (0, react_jsx_runtime.jsx)("span", {
							style: styles.title,
							children: t("skin.title")
						})
					}),
					(0, react_jsx_runtime.jsxs)("div", {
						style: styles.themeRow,
						children: [
							(0, react_jsx_runtime.jsxs)("div", {
								style: styles.themeMeta,
								children: [
									(0, react_jsx_runtime.jsx)("span", {
										style: styles.rowLabel,
										children: t("skin.theme")
									}),
									(0, react_jsx_runtime.jsx)("span", {
										style: styles.rowDesc,
										children: t("skin.themeDesc")
									})
								]
							}),
							(0, react_jsx_runtime.jsxs)("div", {
								style: styles.themeControls,
								children: [
									(0, react_jsx_runtime.jsx)(PresetPreview, { skin: active ?? null }),
									(0, react_jsx_runtime.jsxs)("select", {
										value: selected ?? "",
										"aria-label": t("skin.selectTheme"),
										onChange: (event) => setSkin(event.target.value === "" ? DEFAULT_SKIN : event.target.value),
										style: styles.select,
										children: [
											(0, react_jsx_runtime.jsx)("option", {
												value: "",
												children: t("skin.default")
											}),
											SKINS.map((skinDefinition) => (0, react_jsx_runtime.jsx)("option", {
												value: skinDefinition.id,
												children: t(`skin.${skinDefinition.id}`)
											}, skinDefinition.id))
										]
									}),
									active === undefined ? null : (0, react_jsx_runtime.jsx)("span", {
										style: styles.schemeTag,
										children: t(active.colorScheme === "light" ? "skin.schemeLight" : "skin.schemeDark")
									})
								]
							})
						]
					}),
					active === undefined || values === null ? (0, react_jsx_runtime.jsx)("div", {
						style: styles.note,
						children: t("skin.colorsNeedPreset")
					}) : (0, react_jsx_runtime.jsx)(ColorEditor, {
						t,
						values,
						customized: custom !== null,
						setColor,
						resetColors
					}),
					(0, react_jsx_runtime.jsx)(FontRow, {
						t,
						getFont,
						setFont,
						subscribeFont
					})
				]
			});
		}

		/** Whether a plugin-detail subject is the Snow Palace bundle itself. */
		function isSnowPalaceBundle(subject) {
			return subject !== null && typeof subject === "object" && subject.kind === "bundle" && subject.pkg !== null && typeof subject.pkg === "object" && subject.pkg.name === BUNDLE_NAME && Array.isArray(subject.pkg.rows) && subject.pkg.rows.some((row) => row !== null && typeof row === "object" && (row.moduleName === BUNDLE_NAME || row.rowId === "snowpalacetheme"));
		}

		/**
		 * The bundle-settings entry. The Plugins page renders it with every
		 * bundle's subject, so Snow Palace renders nothing for other packages
		 * and for row or official-item pages.
		 */
		function SnowPalaceBundleSettings({ subject, ...settingsProps }) {
			return isSnowPalaceBundle(subject) ? (0, react_jsx_runtime.jsx)(SkinRow, settingsProps) : null;
		}
		//#endregion

		//#region dsh-snowpalacetheme: client plugin body
		/**
		 * Required services: theme runtime (skins, switching), slots/locale
		 * (the plugin settings panel). Persistence is localStorage, so no settings
		 * transport is needed. No style service is injected: the only CSS this
		 * half ships is the font sheet, which scopes itself to families.
		 */
		const inject = [
			"slots",
			"locale",
			"theme"
		];

		/**
		 * Client plugin body: register the Snow Palace flavors into the theme
		 * runtime, restore the saved choice, keep the panel's store in sync with
		 * theme/change, apply the global font, and register the picker into
		 * the Snow Palace bundle's own Settings tab.
		 * @param ctx - client cordis context.
		 */
		function apply(ctx) {
			const disposers = SKINS.map((skinDefinition) => ctx.theme.register(skinDefinition));
			ctx.effect(() => () => {
				for (const dispose of disposers) dispose();
			}, "dsh-snowpalacetheme: theme registration");

			// A session where an earlier build already ran may still carry its
			// glass/glow residue; clear it before anything else reads the DOM.
			dropLegacyArtifacts();

			// Restore the saved skin. The ThemeService adopts its durable
			// built-in preference from the Host settings scope asynchronously
			// after boot, and re-adopts it on every settings-document reload
			// — switching a model rewrites the settings doc and clobbers our
			// third-party preference back to the document's value ("system"
			// when never written, or a persisted light/dark). So instead of
			// a one-shot boot window, defend on every theme/change.
			//
			// The one seam that tells "the user clicked light/dark in the
			// Appearance row THIS session" apart from "adopt() copied the
			// settings document at boot/reload" is the setTheme wrapper:
			// adopt() writes the runtime preference directly and never goes
			// through setTheme. A built-in preference only wins while it
			// matches a live explicit pick; values adopted from the document
			// (livePick null) are stale for us — the Snow Palace row choice is
			// newer than the document's light/dark — so the flavor is
			// re-applied then. Picking a flavor clears the record.
			let liveBuiltinPick = null;
			let themePicked = false;
			// The custom-color layer is one ThemeRuntime override layer. It is
			// present only while a preset with a custom trio is active, so the
			// layer can never tint a built-in theme or another plugin's theme.
			let colorLayerDispose = null;
			let colorLayerSignature = null;
			const dropColorLayer = () => {
				const dispose = colorLayerDispose;
				colorLayerDispose = null;
				colorLayerSignature = null;
				if (dispose !== null) dispose();
			};
			const syncColorLayer = () => {
				if (typeof ctx.theme.overrideTokens !== "function") return;
				const preference = ctx.theme.getTheme().preference;
				const skin = SKINS.find((skinDefinition) => skinDefinition.id === preference);
				const custom = skin === undefined ? undefined : readColorState()[skin.id];
				const signature = skin !== undefined && custom !== undefined ? JSON.stringify([skin.id, custom]) : null;
				if (signature === colorLayerSignature) return;
				if (signature === null) {
					dropColorLayer();
					return;
				}
				colorLayerSignature = signature;
				colorLayerDispose = ctx.theme.overrideTokens("snowpalacetheme:colors", deriveCustomTokens(skin, custom));
			};
			const originalSetTheme = ctx.theme.setTheme;
			ctx.theme.setTheme = (id) => {
				themePicked = true;
				liveBuiltinPick = id === "light" || id === "dark" || id === DEFAULT_SKIN ? id : null;
				// An explicit Appearance pick replaces the saved flavor, including
				// system. Clear it before the synchronous theme/change dispatch.
				if (liveBuiltinPick !== null) {
					writeSavedSkin(DEFAULT_SKIN);
					dropColorLayer();
					scheduleFlush();
				}
				originalSetTheme.call(ctx.theme, id);
			};
			const reassertSaved = () => {
				const current = ctx.theme.getTheme().preference;
				if (liveBuiltinPick !== null && current === liveBuiltinPick) return;
				const latest = readSavedSkin();
				if (typeof latest === "string" && latest !== DEFAULT_SKIN && SKINS.some((skinDefinition) => skinDefinition.id === latest)) {
					ctx.theme.setTheme(latest);
				}
			};
			reassertSaved();
			// Re-apply the saved custom layer after the boot-time skin choice.
			syncColorLayer();

			// The global-font layer is resident and gated on
			// html[data-dsh-font="on"]: enabling/disabling the layer is a
			// single attribute flip, and editing a family name only rewrites
			// this one sheet. Installed before applyFontState runs below so
			// the gate never exists without rules behind it.
			fontSheet = installFontSheet(buildFontCss(readFontState()));
			ctx.effect(() => () => {
				uninstallFontSheet();
				unwatchFontTokens();
				restoreFontTokens();
			}, "dsh-snowpalacetheme: global font lifecycle");

			// Apply the global-font state at boot (the settings row reads the
			// same storage).
			applyFontState(readFontState());

			// Durable two-layer persistence: localStorage is the instant
			// layer, the module-level flushState/scheduleFlush push changes
			// to the host's state file (under $DSH_HOME), which survives
			// Desktop's per-launch port churn where localStorage always
			// starts empty. Hydrate once at boot per empty layer.
			const hydrateFromFile = async () => {
				try {
					const response = await fetch(STATE_ROUTE);
					if (!response.ok) return;
					const state = await response.json();
					const skin = state && typeof state.skin === "string" && SKINS.some((skinDefinition) => skinDefinition.id === state.skin) ? state.skin : null;
					if (!themePicked && readSavedSkin() === null) {
						if (skin !== null) {
							writeSavedSkin(skin);
							if (ctx.theme.getTheme().preference === DEFAULT_SKIN) ctx.theme.setTheme(skin);
						} else if (state && state.initialized === false) {
							// A brand-new state file: apply the plugin's default
							// preset. An existing state file with no skin means
							// the user explicitly chose Default, so keep it.
							writeSavedSkin(DEFAULT_FLAVOR);
							ctx.theme.setTheme(DEFAULT_FLAVOR);
							scheduleFlush();
						}
					}
					const colors = state && typeof state.colors === "object" && state.colors !== null ? sanitizeColorState(state.colors) : {};
					if (readStorage(COLORS_KEY) === null && Object.keys(colors).length > 0) {
						writeColorState(colors);
						emitColor();
					}
					syncColorLayer();
					const font = state && typeof state.font === "object" && state.font !== null ? sanitizeFont(state.font) : null;
					if (readStorage(FONT_KEY) === null && font !== null) {
						writeFontState(font);
						applyFontState(font);
						emitFont();
					}
				} catch {
					// route absent (older host) — localStorage-only mode
				}
			};
			hydrateFromFile();

			// Shadow-rooted surfaces (dialogs, pickers) mount after boot; sweep
			// once more so their sheets are adopted too.
			setTimeout(() => applyFontState(readFontState()), 1500);

			ctx.on("theme/change", (snapshot) => {
				emitSkin();
				const pref = snapshot.preference;
				// Record the built-in preference on every non-flavor
				// observation (boot, adopt() reloads, explicit Appearance
				// changes) BEFORE any re-assert, so turning the skin off
				// can hand the user back exactly what they had.
				rememberBuiltinPreference(pref);
				// If the preference moved to another plugin's third-party theme,
				// drop our stored choice so only the last-picked plugin restores
				// at boot (both plugins must implement this convention).
				if (pref !== DEFAULT_SKIN && pref !== "light" && pref !== "dark" && !SKINS.some((skinDefinition) => skinDefinition.id === pref)) {
					writeSavedSkin(DEFAULT_SKIN);
				}
				// Re-assert from a fresh task: a re-entrant setTheme inside the
				// dispatch is missed by other subscribers (ui-layout's
				// ThemePresenter), so the restored skin would never reach the DOM.
				scheduleFlush();
				setTimeout(() => {
					reassertSaved();
					// The presenter writes its own font tokens inline while it
					// dispatches theme/change, so the layer re-asserts behind it.
					applyFontState(readFontState());
					syncColorLayer();
				}, 0);
			});

			ctx.effect(() => ctx.locale.register(SETTINGS_NS, {
				zh,
				en
			}), "dsh-snowpalacetheme: plugin settings dictionaries");

			const rowInjected = () => ({
				setSkin: (id) => {
					// persist first: setTheme publishes a synchronous
					// theme/change, so the re-assert handler must
					// already see the new saved value (otherwise
					// toggling back to the default re-applies the old
					// flavor)
					writeSavedSkin(id);
					// Drop the old override layer before switching: it would
					// otherwise tint the new theme for the synchronous publish.
					dropColorLayer();
					// turning the skin off restores the user's last
					// built-in preference instead of forcing "system"
					ctx.theme.setTheme(id === DEFAULT_SKIN ? readRestoredPreference() : id);
					syncColorLayer();
					scheduleFlush();
				},
				getSkin: () => ctx.theme.getTheme().preference,
				subscribeSkin: (listener) => {
					skinListeners.add(listener);
					return () => {
						skinListeners.delete(listener);
					};
				},
				// Custom colors are stored per preset; the display value is the
				// preset's canonical trio with the saved entry merged over it.
				getColors: () => readColorState(),
				subscribeColors: (listener) => {
					colorListeners.add(listener);
					return () => {
						colorListeners.delete(listener);
					};
				},
				setColor: (role, value) => {
					const current = SKINS.find((skinDefinition) => skinDefinition.id === ctx.theme.getTheme().preference);
					if (current === undefined || !COLOR_ROLES.includes(role)) return;
					const hex = normalizeHex(value);
					if (hex === null) return;
					const canonical = canonicalColors(current);
					const entry = {
						...canonical,
						...(readColorState()[current.id] ?? {}),
						[role]: hex
					};
					const state = {
						...readColorState()
					};
					if (COLOR_ROLES.every((colorRole) => entry[colorRole] === canonical[colorRole])) delete state[current.id];
					else state[current.id] = entry;
					writeColorState(state);
					syncColorLayer();
					emitColor();
					scheduleFlush();
				},
				resetColors: () => {
					const current = SKINS.find((skinDefinition) => skinDefinition.id === ctx.theme.getTheme().preference);
					if (current === undefined) return;
					const state = {
						...readColorState()
					};
					if (!Object.hasOwn(state, current.id)) return;
					delete state[current.id];
					writeColorState(state);
					syncColorLayer();
					emitColor();
					scheduleFlush();
				},
				// Global font: a patch merges over the cached state, is
				// persisted (localStorage + the debounced host flush) and is
				// applied via the html attribute gate in one step, so the row
				// never renders a value the DOM has not adopted yet.
				setFont: (patch) => {
					const next = sanitizeFont({
						...readFontState(),
						...patch
					});
					writeFontState(next);
					applyFontState(next);
					emitFont();
					scheduleFlush();
				},
				getFont: () => readFontState(),
				subscribeFont: (listener) => {
					fontListeners.add(listener);
					return () => {
						fontListeners.delete(listener);
					};
				}
			});
			ctx.slots.inject(SETTINGS_SLOT, () => ctx.slots.register({
				name: SETTINGS_SLOT,
				id: "snowpalacetheme",
				order: 19,
				locale: SETTINGS_NS,
				inject: rowInjected
			}, SnowPalaceBundleSettings));

			ctx.effect(() => () => {
				if (stateTimer !== null) clearTimeout(stateTimer);
				dropColorLayer();
				// undo the setTheme wrapper so a stopped plugin leaves the
				// runtime as it found it
				ctx.theme.setTheme = originalSetTheme;
			}, "dsh-snowpalacetheme: state flush timer");
		}
		//#endregion

		exports.SKINS = SKINS;
		exports.DEFAULT_SKIN = DEFAULT_SKIN;
		exports.deriveCustomTokens = deriveCustomTokens;
		exports.sanitizeColorState = sanitizeColorState;
		exports.contrastRatio = contrastRatio;
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});
