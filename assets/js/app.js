(function () {
	"use strict";

	const { LANGS, I18N } = window.APEXO;
	const DESKTOP_QUERY = "(min-width: 900px) and (orientation: landscape), (max-height: 560px) and (orientation: landscape)";
	const STORE_KEY = "apexo.lang";
	const RELEASE_URL = "https://download.apexo.app/metadata.json";
	const RM = window.matchMedia("(prefers-reduced-motion: reduce)");

	const FEATURES = [
		{
			id: "calendar",
			slug: "calendar",
			tint: "#5E93FF",
			desktop: "assets/screens/desktop/01-calendar.png",
			mobile: "assets/screens/mobile/01-calendar.png"
		},
		{
			id: "patients",
			slug: "patients",
			tint: "#2BA8FF",
			desktop: "assets/screens/desktop/02-patients.png",
			mobile: "assets/screens/mobile/02-patients.png"
		},
		{
			id: "charting",
			slug: "charting",
			tint: "#4A7BFF",
			desktop: "assets/screens/desktop/03-charting.png",
			mobile: "assets/screens/mobile/03-charting.png"
		},
		{
			id: "billing",
			slug: "billing",
			tint: "#1E6BFF",
			desktop: "assets/screens/desktop/04-billing.png",
			mobile: "assets/screens/mobile/04-billing.png"
		},
		{
			id: "insights",
			slug: "insights",
			tint: "#7FA8FF",
			desktop: "assets/screens/desktop/05-insights.png",
			mobile: "assets/screens/mobile/05-insights.png"
		},
		{
			id: "offline",
			slug: "offline",
			tint: "#2FC2E8",
			desktop: "assets/screens/desktop/06-offline.png",
			mobile: "assets/screens/mobile/06-offline.png"
		},
		{
			id: "sync",
			slug: "sync",
			tint: "#3E7DFF",
			desktop: "assets/screens/desktop/07-sync.png",
			mobile: "assets/screens/mobile/07-sync.png"
		},
		{
			id: "ownership",
			slug: "ownership",
			tint: "#0B5CD5",
			desktop: "assets/screens/desktop/08-ownership.png",
			mobile: "assets/screens/mobile/08-ownership.png"
		}
	];

	const PLATFORMS = [
		{
			id: "windows", name: "Windows 10/11", short: "Windows", action: "download",
			url: "https://get.microsoft.com/installer/download/9n2j1h8dz6mt"
		},
		{
			id: "ms_store", name: "Microsoft Store", short: "MS Store", action: "store",
			url: "https://apps.microsoft.com/detail/9n2j1h8dz6mt"
		},
		{
			id: "macos", name: "macOS", short: "macOS", action: "download",
			url: "https://download.apexo.app/releases/0.17.1/Apexo-Installer.dmg"
		},
		{
			id: "ios", name: "App Store", short: "App Store", action: "store",
			url: "https://apps.apple.com/us/app/apexo-app/id6767690393"
		},
		{
			id: "android", name: "Google Play", short: "Google Play", action: "store",
			url: "https://play.google.com/store/apps/details?id=app.apexo.mobile"
		},
		{
			id: "web", name: "Web app", short: "Web app", action: "web",
			url: "https://web.apexo.app"
		}
	];

	const N = FEATURES.length;

	const $ = (sel, root) => (root || document).querySelector(sel);
	const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
	const pad = (n) => String(n).padStart(2, "0");
	const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

	const dom = {
		stage: $("#stage"),
		railwrap: $("#railwrap"),
		rail: $("#rail"),
		copies: $("#copies"),
		timeline: $("#timeline"),
		archFill: $("#archFill"),
		archHead: $("#archHead"),
		archNodes: $("#archNodes"),
		archName: $("#archName"),
		archCount: $("#archCount"),
		readoutNum: $("#readoutNum"),
		readoutTotal: $("#readoutTotal"),
		readoutName: $("#readoutName"),
		ghostIndex: $("#ghostIndex"),
		live: $("#live"),
		langBtn: $("#langBtn"),
		langPanel: $("#langPanel"),
		langNative: $("#langNative"),
		langCode: $("#langCode"),
		menuBtn: $("#menuBtn"),
		menu: $("#menu"),
		menuNav: $("#menuNav"),
		menuClose: $("#menuClose"),
		menuDownload: $("#menuDownload"),
		selfhost: $("#selfhost"),
		dl: $("#dl"),
		dlMain: $("#dlMain"),
		dlIcon: $("#dlIcon"),
		dlKicker: $("#dlKicker"),
		dlName: $("#dlName"),
		dlMore: $("#dlMore"),
		dlPop: $("#dlPop"),
		dlList: $("#dlList"),
		dlVersion: $("#dlVersion"),
		alt: $("#alt"),
		versionChip: $("#versionChip")
	};

	const state = {
		lang: "en",
		dir: "ltr",
		index: 0,
		target: 0,
		progress: 0,
		step: 420,
		width: 640,
		copyW: 0,
		gap: 96,
		desktop: true,
		animating: false,
		moved: false,
		platform: "web",
		version: "0.17.1",
		narrow: window.innerWidth < 700,
		menuOpen: false,
		langOpen: false,
		popOpen: false,
		lastFocus: null
	};

	const ui = (key) => {
		const d = I18N[state.lang] || I18N.en;
		return (d.ui && d.ui[key]) || I18N.en.ui[key] || "";
	};
	const fx = (id, key) => {
		const d = I18N[state.lang] || I18N.en;
		return (d.features[id] && d.features[id][key]) || I18N.en.features[id][key] || "";
	};
	const overlaysOpen = () => state.menuOpen || state.langOpen || state.popOpen;
	const dirSign = () => (state.dir === "rtl" ? -1 : 1);

	/* ------------------------------------------------------------ building */

	const slides = [];
	const copies = [];
	const ticks = [];

	function buildSlides() {
		FEATURES.forEach((f, i) => {
			const el = document.createElement("article");
			el.className = "slide";
			el.dataset.index = String(i);
			el.setAttribute("role", "group");
			el.setAttribute("aria-roledescription", "slide");
			el.innerHTML =
				'<div class="device">' +
				'  <div class="device__bar" aria-hidden="true"><i></i><i></i><i></i>' +
				'    <span class="device__url">apexo.app</span><span class="device__meta">PMS</span></div>' +
				'  <div class="device__island" aria-hidden="true"></div>' +
				'  <div class="device__screen">' +
				'    <picture>' +
				'      <source media="' + DESKTOP_QUERY + '" srcset="' + f.desktop + '">' +
				'      <img src="' + f.mobile + '" alt="" draggable="false" ' +
				(i < 2 ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"') +
				' decoding="async">' +
				'    </picture>' +
				'  </div>' +
				'</div>';
			dom.rail.appendChild(el);
			slides.push(el);
		});
	}

	function buildCopies() {
		FEATURES.forEach((f, i) => {
			const el = document.createElement("article");
			el.className = "copy " + (i % 2 === 0 ? "copy--start" : "copy--end");
			el.dataset.index = String(i);
			el.setAttribute("role", "group");
			el.setAttribute("aria-roledescription", "feature");
			el.innerHTML =
				'<p class="copy__kicker">' +
				'  <span class="copy__idx">' + pad(i + 1) + '</span>' +
				'  <span class="copy__rule" aria-hidden="true"></span>' +
				'  <span class="copy__cat"></span>' +
				'</p>' +
				'<h2 class="copy__title"><span class="copy__titleMask"><span class="copy__titleLine"></span></span></h2>' +
				'<p class="copy__body"></p>' +
				'<svg class="copy__pulse" viewBox="0 0 160 20" aria-hidden="true">' +
				'  <path pathLength="100" d="M2 12h34l7-7 9 14 8-12 6 5h92"/></svg>';
			dom.copies.appendChild(el);
			copies.push(el);
		});
	}

	function buildTimeline() {
		dom.archNodes.innerHTML = "";
		ticks.length = 0;
		FEATURES.forEach((f, i) => {
			const pct = N > 1 ? (i / (N - 1)) * 100 : 50;
			const btn = document.createElement("button");
			btn.type = "button";
			btn.className = "timeline__tick";
			btn.dataset.index = String(i);
			btn.style.setProperty("inset-inline-start", pct.toFixed(3) + "%");
			btn.addEventListener("click", (event) => {
				event.preventDefault();
				setIndex(i);
			});
			dom.archNodes.appendChild(btn);
			ticks.push(btn);
		});
	}

	function buildLangPanel() {
		dom.langPanel.innerHTML = LANGS.map((l) =>
			'<button class="lang__opt" type="button" role="option" data-lang="' + l.code + '" lang="' + l.code + '"' +
			' aria-selected="' + (l.code === state.lang) + '">' +
			'  <span class="lang__opt-native" dir="auto">' + l.native + '</span>' +
			'  <span class="lang__opt-en">' + l.english + '</span>' +
			'  <svg class="lang__opt-check" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.6 6.4 12 13 4.6"/></svg>' +
			'</button>'
		).join("");
	}

	/* ----------------------------------------------------------------- i18n */

	const ALIAS = {
		en: "en", ar: "ar", es: "es", el: "el",
		ku: "ckb", ckb: "ckb", ckb_iq: "ckb",
		fa: "fa", pes: "fa", fr: "fr", it: "it", tr: "tr", ur: "ur"
	};

	function resolveLang(code) {
		const key = String(code || "").toLowerCase().split(/[-_]/)[0];
		const mapped = ALIAS[key] || key;
		return LANGS.some((l) => l.code === mapped) ? mapped : "en";
	}

	function detectLang() {
		const params = new URLSearchParams(location.search);
		const fromUrl = params.get("lang");
		if (fromUrl && ALIAS[fromUrl.toLowerCase()]) return resolveLang(fromUrl);

		try {
			const saved = localStorage.getItem(STORE_KEY);
			if (saved && ALIAS[saved.toLowerCase()]) return resolveLang(saved);
		} catch (err) { /* storage blocked */ }

		const list = navigator.languages && navigator.languages.length
			? navigator.languages
			: [navigator.language || "en"];

		for (let i = 0; i < list.length; i++) {
			const key = String(list[i]).toLowerCase().split(/[-_]/)[0];
			if (ALIAS[key]) return ALIAS[key];
		}
		return "en";
	}

	function applyLang(code, options) {
		const opts = options || {};
		state.lang = resolveLang(code);
		const meta = I18N[state.lang] || I18N.en;
		const lang = LANGS.find((l) => l.code === state.lang) || LANGS[0];
		state.dir = lang.dir;

		document.documentElement.lang = lang.code;
		document.documentElement.dir = lang.dir;
		document.documentElement.dataset.lang = lang.code;

		if (meta.meta) {
			document.title = meta.meta.title;
			const desc = document.querySelector('meta[name="description"]');
			if (desc) desc.setAttribute("content", meta.meta.description);
		}

		$$("[data-i18n]").forEach((el) => {
			const value = ui(el.dataset.i18n);
			if (value) el.textContent = value;
		});

		dom.langNative.textContent = lang.native;
		dom.langCode.textContent = lang.short;
		dom.langBtn.setAttribute("aria-label", ui("language"));
		dom.langPanel.setAttribute("aria-label", ui("language"));
		dom.menuClose.setAttribute("aria-label", ui("close"));
		dom.menuBtn.setAttribute("aria-label", ui("menu"));
		dom.menuNav.setAttribute("aria-label", ui("menu"));
		dom.dlMore.setAttribute("aria-label", ui("morePlatforms"));
		dom.selfhost.setAttribute("aria-label", ui("selfhost"));
		dom.selfhost.setAttribute("title", ui("selfhost"));
		dom.timeline.setAttribute("aria-label", ui("carousel"));
		dom.alt.setAttribute("aria-label", ui("morePlatforms"));
		dom.stage.setAttribute("aria-label", ui("carousel"));
		dom.readoutTotal.textContent = pad(N);

		buildLangPanel();

		copies.forEach((el, i) => {
			const f = FEATURES[i];
			$(".copy__cat", el).textContent = fx(f.id, "kicker");
			$(".copy__titleLine", el).textContent = fx(f.id, "title");
			$(".copy__body", el).textContent = fx(f.id, "body");
			el.setAttribute("aria-label", pad(i + 1) + " / " + pad(N) + " — " + fx(f.id, "name"));
		});

		slides.forEach((el, i) => {
			const img = $("img", el);
			if (img) img.alt = fx(FEATURES[i].id, "name") + " — Apexo";
		});

		ticks.forEach((tick, i) => {
			tick.setAttribute("aria-label", pad(i + 1) + " — " + fx(FEATURES[i].id, "name"));
		});

		updateActive(state.index, true);
		renderPlatformUI();
		applyShift();
		render();

		if (opts.persist) {
			try { localStorage.setItem(STORE_KEY, lang.code); } catch (err) { /* ignore */ }
			try {
				const url = new URL(location.href);
				if (url.searchParams.has("lang")) {
					url.searchParams.set("lang", lang.code);
					history.replaceState(null, "", url.pathname + url.search + url.hash);
				}
			} catch (err) { /* ignore */ }
		}
	}

	/* -------------------------------------------------------------- platform */

	function detectPlatform() {
		const ua = navigator.userAgent || "";
		const touchMac = navigator.platform === "MacIntel" && (navigator.maxTouchPoints || 0) > 1;
		if (/Android/i.test(ua)) return "android";
		if (/iPhone|iPad|iPod/i.test(ua) || touchMac) return "ios";
		if (/Windows/i.test(ua)) return "windows";
		if (/Macintosh|Mac OS X/i.test(ua) && !touchMac) return "macos";
		return "web";
	}

	function platformById(id) {
		return PLATFORMS.find((p) => p.id === id);
	}

	function primaryPlatform() {
		const found = platformById(state.platform);
		if (found && found.url) return found;
		return platformById("web") || PLATFORMS[0];
	}

	function platformPrefix(action) {
		if (action === "web") return ui("useAs");
		if (action === "store") return ui("getItOn");
		return ui("downloadFor");
	}

	function renderPlatformUI() {
		const p = primaryPlatform();
		dom.dlMain.href = p.url;
		dom.dlMain.setAttribute("aria-label", ui("downloadAria").replace("{platform}", p.name));
		dom.dlIcon.src = "assets/images/platform-" + p.id + ".svg";
		dom.dlKicker.textContent = platformPrefix(p.action);
		dom.dlName.textContent = state.narrow ? p.short : p.name;

		dom.dlList.innerHTML = PLATFORMS.map((item) =>
			'<li><a class="dl__item' + (item.id === state.platform ? " is-detected" : "") + '"' +
			' href="' + item.url + '" target="_blank" rel="noopener">' +
			'  <img src="assets/images/platform-' + item.id + '.svg" alt="" width="20" height="20">' +
			'  <span class="dl__itemName">' + item.name + '</span>' +
			'  <span class="dl__itemHint">' + (item.id === state.platform ? ui("detected") : "") + '</span>' +
			'</a></li>'
		).join("");

		dom.alt.innerHTML = PLATFORMS.filter((item) => item.id !== p.id).map((item) =>
			'<li><a href="' + item.url + '" target="_blank" rel="noopener"' +
			' aria-label="' + item.name + '" title="' + item.name + '">' +
			'  <img src="assets/images/platform-' + item.id + '.svg" alt="">' +
			'</a></li>'
		).join("");
	}

	function loadRelease() {
		if (!window.fetch) return;
		const controller = typeof AbortController === "function" ? new AbortController() : null;
		const timer = window.setTimeout(() => { if (controller) controller.abort(); }, 5000);

		fetch(RELEASE_URL, { signal: controller ? controller.signal : undefined, cache: "no-store" })
			.then((response) => {
				if (!response.ok) throw new Error("bad status");
				return response.json();
			})
			.then((data) => {
				if (data && data.downloads) {
					Object.keys(data.downloads).forEach((key) => {
						const item = platformById(key);
						if (item && typeof data.downloads[key] === "string") item.url = data.downloads[key];
					});
				}
				if (data && data.latest_version) {
					state.version = String(data.latest_version);
					dom.versionChip.textContent = "v" + state.version;
					dom.dlVersion.textContent = "v" + state.version;
				}
				renderPlatformUI();
			})
			.catch(() => { /* keep the static links */ })
			.finally(() => window.clearTimeout(timer));
	}

	/* ------------------------------------------------------------ navigation */

	function setIndex(next, options) {
		const opts = options || {};
		const value = clamp(next, 0, N - 1);
		if (opts.instant) {
			state.target = value;
			state.progress = value;
			state.animating = false;
			updateActive(value);
			render();
			return;
		}
		if (value === state.target) return;
		state.target = value;
		updateActive(value);
		startMotion();
		if (!state.moved) {
			state.moved = true;
			document.body.classList.add("has-moved");
		}
	}

	function startMotion() {
		if (RM.matches) {
			state.progress = state.target;
			render();
			return;
		}
		if (state.animating) return;
		state.animating = true;
		state.lastFrame = performance.now();
		window.requestAnimationFrame(tick);
	}

	function tick(now) {
		if (!state.animating) return;
		const dt = Math.min(4, Math.max(0.25, (now - (state.lastFrame || now)) / 16.6667));
		state.lastFrame = now;
		const diff = state.target - state.progress;

		if (Math.abs(diff) < 0.0015) {
			state.progress = state.target;
			render();
			state.animating = false;
			return;
		}
		const ease = 1 - Math.exp(-dt * 0.15);
		state.progress += diff * ease;
		render();
		window.requestAnimationFrame(tick);
	}

	function updateActive(i, silent) {
		state.index = i;
		const f = FEATURES[i];
		const name = fx(f.id, "name");

		dom.stage.style.setProperty("--tint", f.tint);
		dom.stage.classList.toggle("is-start", i % 2 === 0);
		dom.stage.classList.toggle("is-end", i % 2 !== 0);

		copies.forEach((el, k) => el.classList.toggle("is-active", k === i));
		slides.forEach((el, k) => el.classList.toggle("is-active", k === i));

		dom.readoutNum.textContent = pad(i + 1);
		dom.readoutName.textContent = name;
		dom.ghostIndex.textContent = pad(i + 1);
		dom.archName.textContent = name;
		dom.archCount.textContent = pad(i + 1) + " / " + pad(N);

		ticks.forEach((tick, k) => {
			tick.classList.toggle("is-active", k === i);
			tick.classList.toggle("is-done", k < i);
			tick.setAttribute("aria-current", k === i ? "true" : "false");
		});

		if (state.moved || !silent) {
			dom.live.textContent = pad(i + 1) + " / " + pad(N) + " — " + name;
		}

		applyShift();

		if (history.replaceState) {
			try { history.replaceState(null, "", "#" + f.slug); } catch (err) { /* ignore */ }
		}
	}

	function render() {
		const progress = state.progress;
		const sign = dirSign();
		const step = state.step;

		slides.forEach((el, i) => {
			const off = i - progress;
			const abs = Math.abs(off);
			const depth = Math.min(abs, 4);
			const x = off * step * sign;
			const z = -depth * 245;
			const rotY = -off * 15 * sign;
			const scale = 1 - depth * 0.072;
			const y = depth * 8;
			const opacity = abs < 0.02 ? 1 : clamp(1 - abs * 0.36, 0, 1);
			const bright = 1 - Math.min(0.7, abs * 0.6);
			const sat = 1 - Math.min(0.5, abs * 0.32);

			el.style.transform =
				"translate3d(" + x.toFixed(2) + "px," + y.toFixed(2) + "px," + z.toFixed(2) + "px) " +
				"rotateY(" + rotY.toFixed(2) + "deg) scale(" + scale.toFixed(4) + ")";
			el.style.opacity = opacity.toFixed(3);
			el.style.zIndex = String(100 - Math.round(abs * 10));
			el.style.filter = "brightness(" + bright.toFixed(3) + ") saturate(" + sat.toFixed(3) + ")";
			el.style.pointerEvents = abs < 1.7 ? "auto" : "none";
			el.setAttribute("aria-hidden", abs < 0.5 ? "false" : "true");
		});

		dom.stage.style.setProperty("--p", progress.toFixed(3));
		renderTimeline();
	}

	function renderTimeline() {
		const ratio = N > 1 ? clamp(state.progress / (N - 1), 0, 1) : 0;
		const pct = (ratio * 100).toFixed(3) + "%";
		dom.archFill.style.width = pct;
		dom.archHead.style.insetInlineStart = pct;
	}

	/* --------------------------------------------------------------- sizing */

	function cssPx(value, fallback) {
		const n = parseFloat(value);
		return Number.isFinite(n) ? n : fallback;
	}

	function applyShift() {
		if (!state.desktop) {
			dom.stage.style.setProperty("--shift", "0px");
			return;
		}
		const rect = dom.stage.getBoundingClientRect();
		if (!rect.width) return;
		const gutter = cssPx(getComputedStyle(document.documentElement).getPropertyValue("--gutter"), 40);
		const onStart = state.index % 2 === 0;
		const near = Math.min(gutter + state.copyW + state.gap, rect.width - gutter - state.width);
		const left = onStart ? near : rect.width - near - state.width;
		const shift = (left + state.width / 2 - rect.width / 2) * dirSign();
		dom.stage.style.setProperty("--shift", shift.toFixed(1) + "px");
	}

	function measure() {
		const rect = dom.stage.getBoundingClientRect();
		if (!rect.width || !rect.height) return;
		const desktop = window.matchMedia(DESKTOP_QUERY).matches;
		const short = rect.width > rect.height && window.innerHeight <= 560;
		state.desktop = desktop;

		if (desktop) {
			const gutterPx = cssPx(getComputedStyle(document.documentElement).getPropertyValue("--gutter"), 40);
			const copyW = clamp(rect.width * 0.215, 250, 356);
			const gap = clamp(rect.width * 0.075, 56, 120);
			const chrome = short ? 14 : 42;
			const heightFactor = short ? 0.97 : 0.95;
			const fromHeight = (rect.height * heightFactor - chrome) * (16 / 10) + 12;
			const byWidth = rect.width * 0.68;
			const bySpace = rect.width - gutterPx * 2 - copyW - gap;
			state.copyW = copyW;
			state.gap = gap;
			state.width = Math.max(280, Math.min(fromHeight, byWidth, bySpace));
			state.step = state.width * 0.6;
			dom.stage.style.setProperty("--gap", gap.toFixed(1) + "px");
			dom.stage.style.setProperty("--shift-y", "0px");
		} else {
			const topStrip = 46;
			const copyEst = rect.height < 620 ? 98 : 154;
			const avail = Math.max(150, rect.height - topStrip - copyEst);
			const fromHeight = (avail - 14) * (430 / 932) + 14;
			const fromWidth = rect.width * 0.82;
			state.copyW = 0;
			state.width = Math.max(140, Math.min(fromHeight, fromWidth));
			state.step = state.width * 0.88;
			const shiftY = topStrip + avail / 2 - rect.height / 2;
			dom.stage.style.setProperty("--shift-y", shiftY.toFixed(1) + "px");
		}

		dom.stage.style.setProperty("--slide-w", state.width.toFixed(1) + "px");
		applyShift();
		render();
	}

	let resizeFrame = 0;
	function onResize() {
		window.cancelAnimationFrame(resizeFrame);
		resizeFrame = window.requestAnimationFrame(measure);
		window.clearTimeout(onResize.timer);
		onResize.timer = window.setTimeout(measure, 240);

		const narrow = window.innerWidth < 700;
		if (narrow !== state.narrow) {
			state.narrow = narrow;
			renderPlatformUI();
		}
	}

	/* --------------------------------------------------------------- gestures */

	let tiltFrame = 0;

	function onStageMove(event) {
		if (event.pointerType !== "mouse" || RM.matches || overlaysOpen() || drag.active) return;
		const rect = dom.stage.getBoundingClientRect();
		if (!rect.width || !rect.height) return;
		const nx = (event.clientX - rect.left) / rect.width - 0.5;
		const ny = (event.clientY - rect.top) / rect.height - 0.5;
		if (tiltFrame) return;
		tiltFrame = window.requestAnimationFrame(() => {
			tiltFrame = 0;
			dom.rail.style.transform =
				"rotateX(" + (-ny * 4).toFixed(2) + "deg) rotateY(" + (nx * 4).toFixed(2) + "deg)";
		});
	}

	function resetTilt() {
		dom.rail.style.transform = "";
	}

	let wheelAccum = 0;
	let wheelLock = 0;
	let wheelTimer = 0;

	function onWheel(event) {
		if (overlaysOpen()) return;
		if (event.target.closest && event.target.closest(".lang, .dl, .menu")) return;
		event.preventDefault();

		const horizontal = Math.abs(event.deltaX) > Math.abs(event.deltaY) * 1.2;
		let delta = horizontal ? event.deltaX * dirSign() : event.deltaY;
		if (event.deltaMode === 1) delta *= 16;
		if (event.deltaMode === 2) delta *= 100;

		const now = performance.now();
		if (now < wheelLock) { wheelAccum = 0; return; }

		if ((delta > 0) !== (wheelAccum > 0)) wheelAccum = 0;
		wheelAccum += delta;

		if (Math.abs(wheelAccum) > 42) {
			const direction = wheelAccum > 0 ? 1 : -1;
			wheelAccum = 0;
			wheelLock = now + 420;
			setIndex(state.target + direction);
		}

		window.clearTimeout(wheelTimer);
		wheelTimer = window.setTimeout(() => { wheelAccum = 0; }, 200);
	}

	const drag = {
		active: false,
		id: null,
		x: 0,
		y: 0,
		start: 0,
		moved: false,
		axis: null,
		target: null
	};

	function onPointerDown(event) {
		if (overlaysOpen() || drag.active) return;
		if (event.pointerType === "mouse" && event.button !== 0) return;
		const target = event.target;
		if (target.closest && target.closest("a, button, [role='button']")) return;

		drag.active = true;
		drag.id = event.pointerId;
		drag.x = event.clientX;
		drag.y = event.clientY;
		drag.start = state.progress;
		drag.moved = false;
		drag.axis = null;
		drag.target = target;
		state.animating = false;
		dom.stage.classList.add("is-dragging");
		try { dom.stage.setPointerCapture(event.pointerId); } catch (err) { /* ignore */ }
	}

	function onPointerMove(event) {
		if (!drag.active || event.pointerId !== drag.id) return;
		const dx = event.clientX - drag.x;
		const dy = event.clientY - drag.y;

		if (!drag.moved && Math.hypot(dx, dy) < 8) return;
		if (!drag.axis) {
			drag.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
			drag.moved = true;
		}
		if (drag.axis !== "x") return;

		const travelled = -(dx * dirSign()) / state.step;
		state.progress = clamp(drag.start + travelled, 0, N - 1);
		render();
		if (event.cancelable) event.preventDefault();
	}

	function onPointerUp(event) {
		if (!drag.active || event.pointerId !== drag.id) return;
		const dx = event.clientX - drag.x;
		const dy = event.clientY - drag.y;
		const wasMoved = drag.moved;
		const axis = drag.axis;

		drag.active = false;
		drag.moved = false;
		drag.axis = null;
		dom.stage.classList.remove("is-dragging");
		try { dom.stage.releasePointerCapture(event.pointerId); } catch (err) { /* ignore */ }

		if (!wasMoved) {
			const origin = drag.target;
			const slide = origin && origin.closest ? origin.closest(".slide") : null;
			if (slide) {
				const index = Number(slide.dataset.index);
				if (index !== state.index) setIndex(index);
			}
			return;
		}

		if (axis === "y") {
			if (Math.abs(dy) > 42) setIndex(state.target + (dy < 0 ? 1 : -1));
			else setIndex(Math.round(state.progress));
			return;
		}

		const travelled = -(dx * dirSign()) / state.step;
		const projected = drag.start + travelled;
		const flick = Math.abs(dx) > 56 ? Math.sign(travelled) * 0.26 : 0;
		setIndex(Math.round(clamp(projected + flick, 0, N - 1)));
	}

	function onKeyDown(event) {
		if (event.key === "Escape") {
			if (state.langOpen) { closeLang(); return; }
			if (state.popOpen) { closePopover(); return; }
			if (state.menuOpen) { closeMenu(); return; }
		}
		if (overlaysOpen()) return;

		const tag = (event.target.tagName || "").toLowerCase();
		if (tag === "input" || tag === "textarea" || tag === "select") return;
		const sign = dirSign();
		let handled = true;

		switch (event.key) {
			case "ArrowRight":
				setIndex(state.target + sign);
				break;
			case "ArrowLeft":
				setIndex(state.target - sign);
				break;
			case "ArrowDown":
			case "PageDown":
				setIndex(state.target + 1);
				break;
			case "ArrowUp":
			case "PageUp":
				setIndex(state.target - 1);
				break;
			case "Home":
				setIndex(0);
				break;
			case "End":
				setIndex(N - 1);
				break;
			default:
				handled = false;
		}
		if (handled) event.preventDefault();
	}

	/* --------------------------------------------------------------- popovers */

	function openLang() {
		if (state.langOpen) return;
		closePopover(true);
		state.langOpen = true;
		dom.langPanel.hidden = false;
		dom.langBtn.setAttribute("aria-expanded", "true");
		const current = dom.langPanel.querySelector('[aria-selected="true"]');
		if (current) window.setTimeout(() => current.focus({ preventScroll: true }), 30);
	}

	function closeLang(silent) {
		state.langOpen = false;
		dom.langPanel.hidden = true;
		dom.langBtn.setAttribute("aria-expanded", "false");
		if (!silent) dom.langBtn.focus({ preventScroll: true });
	}

	function openPopover() {
		if (state.popOpen) return;
		closeLang(true);
		state.popOpen = true;
		dom.dlPop.hidden = false;
		dom.dlMore.setAttribute("aria-expanded", "true");
	}

	function closePopover(silent) {
		state.popOpen = false;
		dom.dlPop.hidden = true;
		dom.dlMore.setAttribute("aria-expanded", "false");
		if (!silent) dom.dlMore.focus({ preventScroll: true });
	}

	function openMenu() {
		if (state.menuOpen) return;
		closeLang(true);
		closePopover(true);
		state.menuOpen = true;
		state.lastFocus = document.activeElement;
		dom.menu.hidden = false;
		dom.menuBtn.setAttribute("aria-expanded", "true");
		window.requestAnimationFrame(() => dom.menu.classList.add("is-open"));
		window.setTimeout(() => dom.menuClose.focus({ preventScroll: true }), 60);
	}

	function closeMenu(silent) {
		if (!state.menuOpen) return;
		state.menuOpen = false;
		dom.menu.classList.remove("is-open");
		dom.menuBtn.setAttribute("aria-expanded", "false");
		window.setTimeout(() => {
			if (!state.menuOpen) dom.menu.hidden = true;
		}, 340);
		if (!silent) {
			const back = state.lastFocus && document.contains(state.lastFocus) ? state.lastFocus : dom.menuBtn;
			back.focus({ preventScroll: true });
		}
	}

	/* ------------------------------------------------------------------- init */

	function init() {
		buildSlides();
		buildCopies();
		buildTimeline();

		const initialHash = location.hash.replace("#", "");
		state.platform = detectPlatform();
		applyLang(detectLang());
		renderPlatformUI();

		const start = FEATURES.findIndex((f) => f.slug === initialHash);
		const startIndex = start >= 0 ? start : 0;

		state.index = startIndex;
		state.target = startIndex;
		state.progress = startIndex;
		updateActive(startIndex, true);
		measure();

		if (copies[startIndex]) copies[startIndex].classList.remove("is-active");

		requestAnimationFrame(() => {
			document.body.classList.add("is-ready");
			measure();
			window.setTimeout(() => {
				if (copies[startIndex]) copies[startIndex].classList.add("is-active");
			}, 180);
		});

		dom.langBtn.addEventListener("click", () => {
			if (state.langOpen) closeLang();
			else openLang();
		});

		dom.langPanel.addEventListener("click", (event) => {
			const option = event.target.closest("[data-lang]");
			if (!option) return;
			applyLang(option.dataset.lang, { persist: true });
			closeLang();
		});

		dom.langPanel.addEventListener("keydown", (event) => {
			const options = $$(".lang__opt", dom.langPanel);
			const current = options.indexOf(document.activeElement);
			if (event.key === "ArrowDown" || event.key === "ArrowUp") {
				event.preventDefault();
				event.stopPropagation();
				const step = event.key === "ArrowDown" ? 1 : -1;
				const next = options[(current + step + options.length) % options.length];
				if (next) next.focus();
			} else if (event.key === "Tab") {
				closeLang(true);
			}
		});

		dom.dlMore.addEventListener("click", () => {
			if (state.popOpen) closePopover();
			else openPopover();
		});

		dom.menuBtn.addEventListener("click", openMenu);
		dom.menuClose.addEventListener("click", () => closeMenu());
		$$("[data-close-menu]").forEach((el) => el.addEventListener("click", () => closeMenu()));

		dom.menuDownload.addEventListener("click", () => {
			const href = dom.dlMain.href;
			closeMenu(true);
			window.open(href, "_blank", "noopener");
		});

		document.addEventListener("click", (event) => {
			if (state.langOpen && !event.target.closest(".lang")) closeLang(true);
			if (state.popOpen && !event.target.closest(".dl")) closePopover(true);
		});

		dom.stage.addEventListener("pointerdown", onPointerDown);
		dom.stage.addEventListener("pointermove", onPointerMove, { passive: false });
		dom.stage.addEventListener("pointerup", onPointerUp);
		dom.stage.addEventListener("pointercancel", onPointerUp);
		dom.stage.addEventListener("pointermove", onStageMove);
		dom.stage.addEventListener("pointerleave", resetTilt);
		dom.stage.addEventListener("dragstart", (event) => event.preventDefault());
		window.addEventListener("wheel", onWheel, { passive: false });
		document.addEventListener("keydown", onKeyDown);
		window.addEventListener("resize", onResize);
		window.addEventListener("orientationchange", onResize);

		dom.menu.addEventListener("keydown", (event) => {
			if (event.key !== "Tab" || !state.menuOpen) return;
			const focusable = $$("a[href], button:not([disabled])", dom.menu)
				.filter((el) => el.offsetParent !== null);
			if (!focusable.length) return;
			const first = focusable[0];
			const last = focusable[focusable.length - 1];
			if (event.shiftKey && document.activeElement === first) {
				event.preventDefault();
				last.focus();
			} else if (!event.shiftKey && document.activeElement === last) {
				event.preventDefault();
				first.focus();
			}
		});

		window.addEventListener("hashchange", () => {
			const slug = location.hash.replace("#", "");
			const index = FEATURES.findIndex((f) => f.slug === slug);
			if (index >= 0 && index !== state.target) setIndex(index);
		});

		if (document.fonts && document.fonts.ready) {
			document.fonts.ready.then(measure).catch(() => { });
		}

		loadRelease();
	}

	if (document.readyState === "loading") {
		document.addEventListener("DOMContentLoaded", init);
	} else {
		init();
	}
})();
