import React, { useEffect, useRef, useState } from "react";
import { useContent, PRESETS, BG_SECTIONS, contrast, shrinkImage } from "./store.jsx";

const TABS = ["Look", "Backgrounds", "Projects", "Text", "Skills", "Timeline", "Backup"];
const csv = (s) => s.split(",").map((x) => x.trim()).filter(Boolean);
const swap = (arr, i, d) => {
  const j = i + d;
  if (j >= 0 && j < arr.length) [arr[i], arr[j]] = [arr[j], arr[i]];
};

function Field({ label, value, onChange, area }) {
  return (
    <label className="ed-field">
      <span>{label}</span>
      {area ? <textarea rows={3} value={value} onChange={(e) => onChange(e.target.value)} /> : <input value={value} onChange={(e) => onChange(e.target.value)} />}
    </label>
  );
}

function CsvField({ label, value, onChange }) {
  const [text, setText] = useState(value.join(", "));
  return (
    <label className="ed-field">
      <span>{label} <em>comma separated</em></span>
      <input value={text} onChange={(e) => setText(e.target.value)} onBlur={() => onChange(csv(text))} />
    </label>
  );
}

function Row({ i, len, onMove, onDelete, what }) {
  return (
    <div className="ed-row-actions">
      <button type="button" onClick={() => onMove(-1)} disabled={i === 0} aria-label={`Move ${what} up`}>↑ Up</button>
      <button type="button" onClick={() => onMove(1)} disabled={i === len - 1} aria-label={`Move ${what} down`}>↓ Down</button>
      <button type="button" className="ed-danger" onClick={onDelete}>Delete</button>
    </div>
  );
}

function Look() {
  const { c, update } = useContent();
  const t = c.theme;
  const set = (patch) => update((d) => { d.theme = { ...d.theme, ...patch, preset: "custom" }; });
  const ratio = contrast(t.text, t.bg);
  const accentRatio = contrast(t.accent, t.bg);
  const grade = (r) => (r >= 7 ? "AAA" : r >= 4.5 ? "AA" : "Too low");
  return (
    <>
      <p className="ed-help">Pick a colorway, then fine-tune any color. Changes apply instantly.</p>
      <div className="ed-presets">
        {Object.entries(PRESETS).map(([key, p]) => (
          <button key={key} type="button" className={t.preset === key ? "on" : ""} onClick={() => update((d) => { d.theme = { preset: key, bg: p.bg, accent: p.accent, accent2: p.accent2, accent3: p.accent3, text: p.text }; })}>
            <span style={{ background: p.bg, borderColor: p.accent }}><i style={{ background: p.accent }} /><i style={{ background: p.accent2 }} /></span>
            {p.label}
          </button>
        ))}
      </div>
      <div className="ed-colors">
        {[["bg", "Background"], ["text", "Text"], ["accent", "Main accent"], ["accent2", "Second accent"], ["accent3", "Soft accent"]].map(([k, label]) => (
          <label key={k}><span>{label}</span><input type="color" value={t[k]} onChange={(e) => set({ [k]: e.target.value })} /><code>{t[k]}</code></label>
        ))}
      </div>
      <div className="ed-contrast">
        <p>Text on background <b>{ratio.toFixed(1)}:1</b> <span className={ratio >= 4.5 ? "ok" : "bad"}>{grade(ratio)}</span></p>
        <p>Accent on background <b>{accentRatio.toFixed(1)}:1</b> <span className={accentRatio >= 4.5 ? "ok" : "bad"}>{grade(accentRatio)}</span></p>
      </div>
    </>
  );
}

const SIDES = [["left", "Left"], ["right", "Right"], ["top", "Top"], ["bottom", "Bottom"], ["full", "Whole panel"]];

function BackgroundsTab() {
  const { c, update } = useContent();
  const [id, setId] = useState("hero");
  const [url, setUrl] = useState("");
  const [msg, setMsg] = useState("");
  const fileRef = useRef(null);
  const h = c.bg[id];
  const showArt = c.ui.showHeroArt;
  const name = BG_SECTIONS.find((s) => s[0] === id)[1];
  const set = (k, v) => update((d) => { d.bg[id][k] = v; });
  const add = async (files) => {
    const list = Array.from(files || []).filter((f) => f.type.startsWith("image/"));
    if (!list.length) { setMsg("Choose image files (JPG, PNG, or WebP)."); return; }
    try {
      const urls = await Promise.all(list.map((f) => shrinkImage(f, 2000)));
      update((d) => { d.bg[id].images.push(...urls); });
      setMsg(`${urls.length} image${urls.length > 1 ? "s" : ""} added to ${name}.`);
    } catch { setMsg("One of those images couldn’t be read. Try another file."); }
  };
  const addUrl = () => {
    const v = url.trim();
    if (!/^(https?:\/\/|\/)/.test(v)) { setMsg("Enter a full image URL or a path like /images/photo.jpg."); return; }
    update((d) => { d.bg[id].images.push(v); });
    setUrl(""); setMsg("");
  };
  return (
    <>
      <p className="ed-help">Every section can have its own background photos. Add one image, or several for a slideshow, then choose where on the panel they appear. They fade out toward the opposite edge so text stays readable.</p>
      <div className="ed-chips" role="group" aria-label="Choose a section">
        {BG_SECTIONS.map(([key, label]) => (
          <button key={key} type="button" aria-pressed={id === key} className={id === key ? "on" : ""} onClick={() => { setId(key); setMsg(""); }}>
            {label}{c.bg[key].images.length > 0 && <small>{c.bg[key].images.length}</small>}
          </button>
        ))}
      </div>
      {id === "hero" && (
        <label className="ed-check">
          <input type="checkbox" checked={showArt} onChange={(e) => update((d) => { d.ui.showHeroArt = e.target.checked; })} />
          <span>Show the ESP32 chip card in the hero <em>off keeps the focus on your photos</em></span>
        </label>
      )}
      <div className="ed-images" onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); add(e.dataTransfer.files); }}>
        <span className="ed-label">{name} photos <em>{h.images.length ? "shown in this order" : "none yet"}</em></span>
        <div className="ed-thumbs">
          {h.images.map((src, k) => (
            <figure key={k}>
              <img src={src} alt={`${name} photo ${k + 1}`} />
              <div>
                <button type="button" onClick={() => update((d) => swap(d.bg[id].images, k, -1))} disabled={k === 0} aria-label="Move photo earlier">←</button>
                <button type="button" onClick={() => update((d) => swap(d.bg[id].images, k, 1))} disabled={k === h.images.length - 1} aria-label="Move photo later">→</button>
                <button type="button" className="ed-danger" onClick={() => update((d) => { d.bg[id].images.splice(k, 1); })} aria-label="Remove photo">×</button>
              </div>
            </figure>
          ))}
        </div>
        <input ref={fileRef} type="file" accept="image/*" multiple hidden onChange={(e) => { add(e.target.files); e.target.value = ""; }} />
        <button type="button" className="ed-primary" onClick={() => fileRef.current.click()}>Upload images</button>
        <span className="ed-or">or drop files here, or paste a link</span>
        <div className="ed-inline"><input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://… or /images/photo.jpg" aria-label="Background image URL" /><button type="button" onClick={addUrl}>Add</button></div>
        {msg && <p className="ed-msg" role="status">{msg}</p>}
      </div>
      <div className="ed-field"><span>Where on the panel</span>
        <div className="ed-place" role="group" aria-label="Where the photos appear">
          {SIDES.map(([key, label]) => <button key={key} type="button" aria-pressed={h.side === key} className={h.side === key ? "on" : ""} onClick={() => set("side", key)}><i data-side={key} />{label}</button>)}
        </div>
      </div>
      {h.side !== "full" && <label className="ed-field"><span>How much of the panel it covers <em>{h.reach}%</em></span><input type="range" min="30" max="100" value={h.reach} onChange={(e) => set("reach", +e.target.value)} /></label>}
      <label className="ed-field"><span>Strength <em>{h.opacity}%</em></span><input type="range" min="10" max="100" value={h.opacity} onChange={(e) => set("opacity", +e.target.value)} /></label>
      <label className="ed-field"><span>Darken for readability <em>{h.shade}%</em></span><input type="range" min="0" max="80" value={h.shade} onChange={(e) => set("shade", +e.target.value)} /></label>
      {h.images.length > 1 && <label className="ed-field"><span>Time per slide <em>{h.seconds} seconds</em></span><input type="range" min="3" max="15" value={h.seconds} onChange={(e) => set("seconds", +e.target.value)} /></label>}
      <label className="ed-field"><span>Focus <em>which part of the photo stays in view</em></span>
        <select value={h.focus} onChange={(e) => set("focus", e.target.value)}>{["center", "top", "bottom", "left", "right"].map((f) => <option key={f} value={f}>{f[0].toUpperCase() + f.slice(1)}</option>)}</select>
      </label>
      <button type="button" onClick={() => { update((d) => { Object.keys(d.bg).forEach((k) => { Object.assign(d.bg[k], { side: h.side, reach: h.reach, opacity: h.opacity, shade: h.shade, seconds: h.seconds, focus: h.focus }); }); }); setMsg("Placement and look copied to every section. Photos stay as they are."); }}>Use these settings for all sections</button>
    </>
  );
}

function ProjectEditor({ p, i, len }) {
  const { c, update } = useContent();
  const [url, setUrl] = useState("");
  const [msg, setMsg] = useState("");
  const fileRef = useRef(null);
  const set = (k, v) => update((d) => { d.projects[i][k] = v; });

  const addFiles = async (files) => {
    const list = Array.from(files).filter((f) => f.type.startsWith("image/"));
    if (!list.length) { setMsg("Choose image files (JPG, PNG, or WebP)."); return; }
    try {
      const urls = await Promise.all(list.map((f) => shrinkImage(f)));
      update((d) => { d.projects[i].images.push(...urls); });
      setMsg(`${urls.length} image${urls.length > 1 ? "s" : ""} added.`);
    } catch {
      setMsg("One of those images couldn’t be read. Try another file.");
    }
  };
  const addUrl = () => {
    const v = url.trim();
    if (!/^(https?:\/\/|\/)/.test(v)) { setMsg("Enter a full image URL or a path like /images/photo.jpg."); return; }
    update((d) => { d.projects[i].images.push(v); });
    setUrl("");
    setMsg("");
  };

  return (
    <details className="ed-card" open={i === 0}>
      <summary><b>{String(i + 1).padStart(2, "0")}</b> {p.name || "Untitled"} <small>{p.images.length} img</small></summary>
      <Field label="Name" value={p.name} onChange={(v) => set("name", v)} />
      <Field label="Category line" value={p.type} onChange={(v) => set("type", v)} />
      <Field label="Status label" value={p.status} onChange={(v) => set("status", v)} />
      <Field label="Short description" value={p.description} onChange={(v) => set("description", v)} area />
      <Field label="Full details (shown in the project window)" value={p.details} onChange={(v) => set("details", v)} area />
      <CsvField label="Tags" value={p.tags} onChange={(v) => set("tags", v)} />
      <Field label="Project link (optional)" value={p.url || ""} onChange={(v) => set("url", v)} />
      <label className="ed-field"><span>Card color</span>
        <select value={p.accent} onChange={(e) => set("accent", e.target.value)}><option value="cyan">Main accent</option><option value="blue">Second accent</option><option value="violet">Violet</option></select>
      </label>

      <div className="ed-images" onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); addFiles(e.dataTransfer.files); }}>
        <span className="ed-label">Images <em>first image is the cover</em></span>
        <div className="ed-thumbs">
          {p.images.map((src, k) => (
            <figure key={k}>
              <img src={src} alt={`${p.name} image ${k + 1}`} />
              <div>
                <button type="button" onClick={() => update((d) => swap(d.projects[i].images, k, -1))} disabled={k === 0} aria-label="Move image earlier">←</button>
                <button type="button" onClick={() => update((d) => swap(d.projects[i].images, k, 1))} disabled={k === p.images.length - 1} aria-label="Move image later">→</button>
                <button type="button" className="ed-danger" onClick={() => update((d) => { d.projects[i].images.splice(k, 1); })} aria-label="Remove image">×</button>
              </div>
            </figure>
          ))}
        </div>
        <input ref={fileRef} type="file" accept="image/*" multiple hidden onChange={(e) => { addFiles(e.target.files); e.target.value = ""; }} />
        <button type="button" className="ed-primary" onClick={() => fileRef.current.click()}>Upload images</button>
        <span className="ed-or">or drop files here, or paste a link</span>
        <div className="ed-inline"><input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://… or /images/photo.jpg" aria-label="Image URL" /><button type="button" onClick={addUrl}>Add</button></div>
        {msg && <p className="ed-msg" role="status">{msg}</p>}
      </div>
      <Row i={i} len={len} what="project" onMove={(d) => update((x) => swap(x.projects, i, d))} onDelete={() => { if (window.confirm(`Delete “${p.name}”?`)) update((x) => { x.projects.splice(i, 1); }); }} />
    </details>
  );
}

function Projects() {
  const { c, update } = useContent();
  return (
    <>
      {c.projects.map((p, i) => <ProjectEditor key={p.id} p={p} i={i} len={c.projects.length} />)}
      <button type="button" className="ed-primary" onClick={() => update((d) => { d.projects.push({ id: "p" + Date.now(), name: "New project", type: "CATEGORY / TYPE", description: "Describe what it does.", tags: [], accent: "cyan", mark: "NP", status: "IN PROGRESS", details: "", visual: "board", images: [], url: "" }); })}>Add project</button>
    </>
  );
}

function TextTab() {
  const { c, update } = useContent();
  const p = c.profile;
  const set = (k) => (v) => update((d) => { d.profile[k] = v; });
  return (
    <>
      <Field label="Intro under the headline" value={p.lead} onChange={set("lead")} area />
      <Field label="About: highlighted paragraph" value={p.aboutLarge} onChange={set("aboutLarge")} area />
      <Field label="About: second paragraph" value={p.aboutBody} onChange={set("aboutBody")} area />
      <Field label="Contact message" value={p.contactCopy} onChange={set("contactCopy")} area />
      <Field label="Email" value={p.email} onChange={set("email")} />
      <Field label="GitHub link" value={p.github} onChange={set("github")} />
      <Field label="LinkedIn link" value={p.linkedin} onChange={set("linkedin")} />
    </>
  );
}

function Skills() {
  const { c, update } = useContent();
  return (
    <>
      {c.skills.map((s, i) => (
        <details className="ed-card" key={i}>
          <summary><b>{String(i + 1).padStart(2, "0")}</b> {s.group || "Group"}</summary>
          <Field label="Group name" value={s.group} onChange={(v) => update((d) => { d.skills[i].group = v; })} />
          <Field label="Note" value={s.note} onChange={(v) => update((d) => { d.skills[i].note = v; })} />
          <CsvField label="Skills" value={s.items} onChange={(v) => update((d) => { d.skills[i].items = v; })} />
          <Row i={i} len={c.skills.length} what="group" onMove={(m) => update((d) => swap(d.skills, i, m))} onDelete={() => update((d) => { d.skills.splice(i, 1); })} />
        </details>
      ))}
      <button type="button" className="ed-primary" onClick={() => update((d) => { d.skills.push({ group: "New group", note: "What this covers", items: [] }); })}>Add skill group</button>
    </>
  );
}

function Timeline() {
  const { c, update } = useContent();
  return (
    <>
      {c.timeline.map((t, i) => (
        <details className="ed-card" key={i}>
          <summary><b>{String(i + 1).padStart(2, "0")}</b> {t.title || "Entry"}</summary>
          <Field label="Date label" value={t.date} onChange={(v) => update((d) => { d.timeline[i].date = v; })} />
          <Field label="Title" value={t.title} onChange={(v) => update((d) => { d.timeline[i].title = v; })} />
          <Field label="Organization or context" value={t.org} onChange={(v) => update((d) => { d.timeline[i].org = v; })} />
          <Field label="Description" value={t.text} onChange={(v) => update((d) => { d.timeline[i].text = v; })} area />
          <Row i={i} len={c.timeline.length} what="entry" onMove={(m) => update((d) => swap(d.timeline, i, m))} onDelete={() => update((d) => { d.timeline.splice(i, 1); })} />
        </details>
      ))}
      <button type="button" className="ed-primary" onClick={() => update((d) => { d.timeline.push({ date: "2026", title: "New entry", org: "", text: "" }); })}>Add entry</button>
      <CsvField label="Certifications" value={c.certs} onChange={(v) => update((d) => { d.certs = v; })} />
    </>
  );
}

function Backup() {
  const { c, replace, reset } = useContent();
  const [msg, setMsg] = useState("");
  const fileRef = useRef(null);
  const download = () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify(c, null, 1)], { type: "application/json" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: "content.json" });
    a.click();
    URL.revokeObjectURL(url);
  };
  const importFile = async (file) => {
    try { replace(JSON.parse(await file.text())); setMsg("Backup loaded."); } catch { setMsg("That file isn’t a valid backup."); }
  };
  return (
    <>
      <p className="ed-help">Your edits are saved in this browser only. Visitors see the published version until you update it.</p>
      <ol className="ed-steps">
        <li>Download <code>content.json</code> below.</li>
        <li>Replace <code>src/content.json</code> in your project with it.</li>
        <li>Commit and push. Vercel redeploys and everyone sees your changes.</li>
      </ol>
      <button type="button" className="ed-primary" onClick={download}>Download content.json</button>
      <input ref={fileRef} type="file" accept="application/json" hidden onChange={(e) => { if (e.target.files[0]) importFile(e.target.files[0]); e.target.value = ""; }} />
      <button type="button" onClick={() => fileRef.current.click()}>Load a backup</button>
      <button type="button" className="ed-danger" onClick={() => { if (window.confirm("Discard your edits and go back to the published version?")) { reset(); setMsg("Back to the published version."); } }}>Reset to published</button>
      {msg && <p className="ed-msg" role="status">{msg}</p>}
    </>
  );
}

export default function Editor() {
  const { error } = useContent();
  const [owner, setOwner] = useState(() => {
    try { return localStorage.getItem("vm-owner") === "1" || /[?#&]edit/.test(window.location.href); } catch { return false; }
  });
  const [open, setOpen] = useState(() => /[?#&]edit/.test(window.location.href));
  const [tab, setTab] = useState("Look");

  useEffect(() => { if (owner) { try { localStorage.setItem("vm-owner", "1"); } catch { /* ignore */ } } }, [owner]);
  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "e") { e.preventDefault(); setOwner(true); setOpen((o) => !o); }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => { document.body.classList.toggle("editor-open", open); return () => document.body.classList.remove("editor-open"); }, [open]);

  if (!owner) return null;
  const Panel = { Look, Backgrounds: BackgroundsTab, Projects, Text: TextTab, Skills, Timeline, Backup }[tab];
  return (
    <>
      {!open && <button type="button" className="ed-launch" onClick={() => setOpen(true)}>Edit site</button>}
      {open && (
        <aside className="ed-drawer" role="dialog" aria-label="Portfolio editor">
          <header>
            <h2>Edit portfolio</h2>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close editor">×</button>
          </header>
          <div className="ed-tabs" role="tablist">
            {TABS.map((t) => <button key={t} type="button" role="tab" aria-selected={tab === t} className={tab === t ? "on" : ""} onClick={() => setTab(t)}>{t}</button>)}
          </div>
          {error && <p className="ed-msg bad" role="alert">{error}</p>}
          <div className="ed-body"><Panel /></div>
        </aside>
      )}
    </>
  );
}
