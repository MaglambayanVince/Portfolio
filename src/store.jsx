import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import defaults from "./content.json";

const KEY = "vm-portfolio-content-v1";

export const PRESETS = {
  aqua: { label: "Aqua", bg: "#070b12", accent: "#65e4d7", accent2: "#79baff", accent3: "#9af0d6", text: "#eaf1f7" },
  violet: { label: "Violet", bg: "#0a0813", accent: "#b9a6ff", accent2: "#8fb4ff", accent3: "#e0b8ff", text: "#f0edfa" },
  amber: { label: "Amber", bg: "#0d0a06", accent: "#ffbf5a", accent2: "#ff8a5c", accent3: "#ffe08a", text: "#f7f0e4" },
  rose: { label: "Rose", bg: "#0e0810", accent: "#ff7ab0", accent2: "#ff9d7a", accent3: "#ffc2dc", text: "#f8ecf2" },
  lime: { label: "Lime", bg: "#080c07", accent: "#a6f05c", accent2: "#5cf0b4", accent3: "#d5ff9a", text: "#eef6e6" },
  mono: { label: "Mono", bg: "#0a0a0a", accent: "#f2f2f2", accent2: "#bdbdbd", accent3: "#ffffff", text: "#f5f5f5" },
};

const BG = { images: [], seconds: 6, opacity: 70, shade: 35, reach: 70, side: "right", focus: "center" };
export const BG_SECTIONS = [["hero", "Hero"], ["about", "About"], ["projects", "Projects"], ["skills", "Skills"], ["experience", "Experience"], ["contact", "Contact"]];
const SIDE_DEFAULT = { projects: "full", contact: "full" };

function legacyHero(def, saved) {
  const h = { ...def, ...saved };
  if (!(saved && saved.images) && !(def && def.images) && h.image) h.images = [h.image];
  delete h.image;
  return def || saved ? h : {};
}

function mergeBg(def, saved, legacy) {
  const out = {};
  BG_SECTIONS.forEach(([id]) => {
    const b = { ...BG, side: SIDE_DEFAULT[id] || "right", ...(id === "hero" ? legacy : {}), ...(def && def[id]), ...(saved && saved[id]) };
    b.images = Array.isArray(b.images) ? [...b.images] : [];
    out[id] = b;
  });
  return out;
}

function merge(saved) {
  return {
    ...defaults,
    ...saved,
    bg: mergeBg(defaults.bg, saved.bg, legacyHero(defaults.hero, saved.hero)),
    ui: { showHeroArt: false, ...defaults.ui, ...saved.ui },
    hero: undefined,
    theme: { ...defaults.theme, ...saved.theme },
    profile: { ...defaults.profile, ...saved.profile },
  };
}

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    return merge(raw ? JSON.parse(raw) : {});
  } catch {
    return merge({});
  }
}

export function applyTheme(t) {
  const s = document.documentElement.style;
  s.setProperty("--bg", t.bg);
  s.setProperty("--text", t.text);
  s.setProperty("--panel", `color-mix(in srgb, ${t.bg}, #fff 4%)`);
  s.setProperty("--panel-2", `color-mix(in srgb, ${t.bg}, #fff 8%)`);
  s.setProperty("--muted", `color-mix(in srgb, ${t.text} 76%, ${t.bg})`);
  s.setProperty("--dim", `color-mix(in srgb, ${t.text} 56%, ${t.bg})`);
  s.setProperty("--cyan", t.accent);
  s.setProperty("--blue", t.accent2);
  s.setProperty("--mint", t.accent3);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", t.bg);
}

export function contrast(a, b) {
  const lum = (hex) => {
    const h = hex.replace("#", "");
    const [r, g, bl] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

export function shrinkImage(file, max = 1400) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const img = new Image();
      img.onerror = reject;
      img.onload = () => {
        const k = Math.min(1, max / Math.max(img.width, img.height));
        const c = document.createElement("canvas");
        c.width = Math.round(img.width * k);
        c.height = Math.round(img.height * k);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        let url = c.toDataURL("image/webp", 0.82);
        if (!url.startsWith("data:image/webp")) url = c.toDataURL("image/jpeg", 0.82);
        resolve(url);
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

const Ctx = createContext(null);

export function ContentProvider({ children }) {
  const [c, setC] = useState(load);
  const [error, setError] = useState("");

  const commit = useCallback((next) => {
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
      setError("");
    } catch {
      setError("Browser storage is full. Remove some images or use smaller ones.");
    }
  }, []);

  const update = useCallback(
    (fn) =>
      setC((prev) => {
        const next = structuredClone(prev);
        fn(next);
        commit(next);
        return next;
      }),
    [commit]
  );

  const replace = useCallback((obj) => {
    const next = merge(obj);
    commit(next);
    setC(next);
  }, [commit]);

  const reset = useCallback(() => {
    try { localStorage.removeItem(KEY); } catch { /* ignore */ }
    setC(merge({}));
    setError("");
  }, []);

  useEffect(() => applyTheme(c.theme), [c.theme]);

  return <Ctx.Provider value={{ c, update, replace, reset, error }}>{children}</Ctx.Provider>;
}

export const useContent = () => useContext(Ctx);
