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
		const SKINS = __SKINS__;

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
