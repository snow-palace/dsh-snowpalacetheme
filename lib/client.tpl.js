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
		/** The settings row's locale namespace. */
		const SETTINGS_NS = "settings.snowpalacetheme";
		/** localStorage key holding the selected theme id. */
		const STORAGE_KEY = "dsh-snowpalacetheme:skin";
		/** localStorage key remembering the last built-in preference. */
		const RESTORE_KEY = "dsh-snowpalacetheme:restore";
		/** localStorage key holding the global-font state (JSON, on default). */
		const FONT_KEY = "dsh-snowpalacetheme:font";
		/** Keys an earlier build owned (glass layer, pastel-glow layer). */
		const LEGACY_KEYS = ["dsh-snowpalacetheme:glass", "dsh-snowpalacetheme:glow"];
		/** The family the global font ships with: the JetBrains Mono + Maple Mono merge. */
		const FONT_DEFAULT_PRIMARY = "JetBrains Maple Mono";
		/** Fallback family, used when the primary is absent or lacks a glyph. */
		const FONT_DEFAULT_FALLBACK = "Maple Mono";
		/** Sentinel meaning "no custom theme — follow the built-in appearance". */
		const DEFAULT_SKIN = "system";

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
			"skin.default": "默认",
			"skin.snowpalace-latte": "Latte",
			"skin.snowpalace-frappe": "Frappé",
			"skin.snowpalace-macchiato": "Macchiato",
			"skin.snowpalace-mocha": "Mocha",
			"skin.snowpalace-dracula": "Dracula",
			"skin.snowpalace-dracula-light": "Dracula 亮色",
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
			"skin.default": "Default",
			"skin.snowpalace-latte": "Latte",
			"skin.snowpalace-frappe": "Frappé",
			"skin.snowpalace-macchiato": "Macchiato",
			"skin.snowpalace-mocha": "Mocha",
			"skin.snowpalace-dracula": "Dracula",
			"skin.snowpalace-dracula-light": "Dracula Light",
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

		/** Persist a skin choice; DEFAULT_SKIN clears the stored value. */
		function writeSavedSkin(id) {
			writeStorage(STORAGE_KEY, id === DEFAULT_SKIN ? null : id);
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
					version: 2,
					skin: readSavedSkin(),
					font: readFontState()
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

		//#region dsh-snowpalacetheme: settings row
		/** Inline style sheet for the row (kept dependency-free). */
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
			grid: {
				display: "flex",
				flexWrap: "wrap",
				gap: "10px"
			},
			card: {
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
				gap: "6px",
				width: "96px",
				padding: "3px",
				borderRadius: "10px",
				// longhand on purpose: the shorthand leaves borderColor to
				// fall back to currentColor once React clears the selected
				// override, painting stale black/white boxes on deselect
				borderWidth: "2px",
				borderStyle: "solid",
				borderColor: "transparent",
				background: "transparent",
				cursor: "pointer",
				font: "inherit",
				boxSizing: "border-box"
			},
			cardSelected: {
				borderColor: "var(--dsw-alias-brand-primary)",
				background: "var(--dsw-alias-interactive-bg-hover)"
			},
			cardLabel: {
				color: "var(--dsw-alias-label-secondary)",
				fontSize: "12px",
				lineHeight: "16px",
				whiteSpace: "nowrap"
			},
			cardLabelSelected: {
				color: "var(--dsw-alias-label-primary)"
			},
			swatch: {
				width: "100%",
				height: "52px",
				borderRadius: "8px",
				boxSizing: "border-box",
				padding: "8px",
				display: "flex",
				flexDirection: "column",
				justifyContent: "center",
				gap: "6px"
			},
			swatchLine: {
				height: "7px",
				borderRadius: "4px"
			},
			defaultSwatch: {
				width: "100%",
				height: "52px",
				borderRadius: "8px",
				boxSizing: "border-box",
				display: "flex",
				overflow: "hidden",
				border: "1px solid var(--dsw-alias-border-l2)"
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

		/** Mini palette preview driven by one skin's token table. */
		function Swatch({ tokens }) {
			return (0, react_jsx_runtime.jsxs)("div", {
				style: {
					...styles.swatch,
					background: tokens["--dsw-alias-bg-layer-1"],
					border: `1px solid ${tokens["--dsw-alias-border-l2"]}`
				},
				children: [
					(0, react_jsx_runtime.jsx)("div", {
						style: {
							...styles.swatchLine,
							width: "70%",
							background: tokens["--dsw-alias-label-primary"],
							opacity: 0.85
						}
					}),
					(0, react_jsx_runtime.jsx)("div", {
						style: {
							...styles.swatchLine,
							width: "45%",
							background: tokens["--dsw-alias-brand-primary"]
						}
					}),
					(0, react_jsx_runtime.jsx)("div", {
						style: {
							...styles.swatchLine,
							width: "55%",
							background: tokens["--dsw-alias-label-secondary"],
							opacity: 0.55
						}
					})
				]
			});
		}

		/** "Default" chip: follow the built-in appearance (light + dark halves). */
		function DefaultSwatch() {
			return (0, react_jsx_runtime.jsxs)("div", {
				style: styles.defaultSwatch,
				children: [
					(0, react_jsx_runtime.jsx)("div", { style: { flex: 1, background: "#f4f4f5" } }),
					(0, react_jsx_runtime.jsx)("div", { style: { flex: 1, background: "#1c1c20" } })
				]
			});
		}

		/** One selectable skin card. */
		function SkinCard({ skin, selected, onSelect, t }) {
			return (0, react_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: (event) => {
					onSelect();
					// drop focus so a stale focus ring never outlives the selection
					event.currentTarget.blur();
				},
				"aria-pressed": selected,
				style: {
					...styles.card,
					...(selected ? styles.cardSelected : {})
				},
				children: [
					(0, react_jsx_runtime.jsx)(Swatch, { tokens: skin.tokens }),
					(0, react_jsx_runtime.jsx)("span", {
						style: {
							...styles.cardLabel,
							...(selected ? styles.cardLabelSelected : {})
						},
						children: t(`skin.${skin.id}`)
					})
				]
			});
		}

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

		/**
		 * Skin picker row registered into the Settings → General item slot,
		 * right after the built-in Appearance row: title + a "Default" chip,
		 * one swatch card per Snow Palace flavor, and the global-font block.
		 * That is the plugin's whole surface — the palette and the font.
		 */
		function SkinRow({ t, setSkin, getSkin, subscribeSkin, getFont, setFont, subscribeFont }) {
			const skin = react.useSyncExternalStore(subscribeSkin, getSkin);
			const selected = SKINS.some((candidate) => candidate.id === skin) ? skin : null;
			return (0, react_jsx_runtime.jsxs)("div", {
				style: styles.group,
				children: [
					(0, react_jsx_runtime.jsx)("div", {
						style: styles.title,
						children: t("skin.title")
					}),
					(0, react_jsx_runtime.jsxs)("div", {
						style: styles.grid,
						children: [
							(0, react_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: (event) => {
									setSkin(DEFAULT_SKIN);
									// drop focus so a stale focus ring never outlives the selection
									event.currentTarget.blur();
								},
								"aria-pressed": selected === null,
								style: {
									...styles.card,
									...(selected === null ? styles.cardSelected : {})
								},
								children: [
									(0, react_jsx_runtime.jsx)(DefaultSwatch, {}),
									(0, react_jsx_runtime.jsx)("span", {
										style: {
											...styles.cardLabel,
											...(selected === null ? styles.cardLabelSelected : {})
										},
										children: t("skin.default")
									})
								]
							}),
							SKINS.map((skinDefinition) => (0, react_jsx_runtime.jsx)(SkinCard, {
								skin: skinDefinition,
								selected: selected === skinDefinition.id,
								onSelect: () => setSkin(skinDefinition.id),
								t
							}, skinDefinition.id))
						]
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
		//#endregion

		//#region dsh-snowpalacetheme: client plugin body
		/**
		 * Required services: theme runtime (skins, switching), slots/locale
		 * (the settings row). Persistence is localStorage, so no settings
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
		 * runtime, restore the saved choice, keep the row's store in sync with
		 * theme/change, apply the global font, and register the picker into
		 * Settings → General.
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
			const originalSetTheme = ctx.theme.setTheme;
			ctx.theme.setTheme = (id) => {
				themePicked = true;
				liveBuiltinPick = id === "light" || id === "dark" || id === DEFAULT_SKIN ? id : null;
				// An explicit Appearance pick replaces the saved flavor, including
				// system. Clear it before the synchronous theme/change dispatch.
				if (liveBuiltinPick !== null) {
					writeSavedSkin(DEFAULT_SKIN);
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
					if (!themePicked && readSavedSkin() === null && skin !== null) {
						writeSavedSkin(skin);
						if (ctx.theme.getTheme().preference === DEFAULT_SKIN) ctx.theme.setTheme(skin);
					}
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
				}, 0);
			});

			ctx.effect(() => ctx.locale.register(SETTINGS_NS, {
				zh,
				en
			}), "dsh-snowpalacetheme: settings row dictionaries");

			const rowInjected = () => ({
				setSkin: (id) => {
					// persist first: setTheme publishes a synchronous
					// theme/change, so the re-assert handler must
					// already see the new saved value (otherwise
					// toggling back to the default re-applies the old
					// flavor)
					writeSavedSkin(id);
					// turning the skin off restores the user's last
					// built-in preference instead of forcing "system"
					ctx.theme.setTheme(id === DEFAULT_SKIN ? readRestoredPreference() : id);
					scheduleFlush();
				},
				getSkin: () => ctx.theme.getTheme().preference,
				subscribeSkin: (listener) => {
					skinListeners.add(listener);
					return () => {
						skinListeners.delete(listener);
					};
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
			ctx.slots.inject("settings.general.item", () => ctx.slots.register({
				name: "settings.general.item",
				id: "snowpalacetheme",
				order: 19,
				locale: SETTINGS_NS,
				inject: rowInjected
			}, SkinRow));

			ctx.effect(() => () => {
				if (stateTimer !== null) clearTimeout(stateTimer);
				// undo the setTheme wrapper so a stopped plugin leaves the
				// runtime as it found it
				ctx.theme.setTheme = originalSetTheme;
			}, "dsh-snowpalacetheme: state flush timer");
		}
		//#endregion

		exports.SKINS = SKINS;
		exports.DEFAULT_SKIN = DEFAULT_SKIN;
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});
