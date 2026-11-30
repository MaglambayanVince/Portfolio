import React, { useEffect, useRef, useState } from "react";
import { useContent } from "./store.jsx";
import Editor from "./Editor.jsx";

const navItems = ["About", "Projects", "Skills", "Experience", "Contact"];

function ArrowUpRight() {
  return <span className="arrow-icon" aria-hidden="true">↗</span>;
}

function ProjectGraphic({ project }) {
  if (project.visual === "cane") {
    return (
      <div className="graphic graphic-cane" aria-hidden="true">
        <div className="cane-orbit orbit-one" />
        <div className="cane-orbit orbit-two" />
        <div className="cane-device"><span className="device-head" /><span className="device-screen">MOBI<br />CANE</span><span className="device-grip" /><span className="device-shaft" /><span className="device-tip" /></div>
        <span className="graphic-node node-a">ULTRASONIC</span>
        <span className="graphic-node node-b">BLE LINK</span>
        <span className="graphic-cross cross-a">+</span>
        <span className="graphic-cross cross-b">+</span>
      </div>
    );
  }

  if (project.visual === "flood") {
    return (
      <div className="graphic graphic-flood" aria-hidden="true">
        <div className="gauge-ring"><div className="gauge-inner"><span>LEVEL</span><strong>68<small>%</small></strong><i>RISING</i></div></div>
        <div className="waterline waterline-one" /><div className="waterline waterline-two" />
        <span className="graphic-node flood-node-a">SENSOR 01</span>
        <span className="graphic-node flood-node-b">EARLY ALERT</span>
        <span className="flood-pulse pulse-a" /><span className="flood-pulse pulse-b" />
      </div>
    );
  }

  return (
    <div className="graphic graphic-board" aria-hidden="true">
      <div className="board-grid" />
      <div className="board-chip"><span>ESP</span><strong>32</strong><i /></div>
      <div className="board-trace trace-a" /><div className="board-trace trace-b" /><div className="board-trace trace-c" />
      <span className="board-pin pin-a" /><span className="board-pin pin-b" /><span className="board-pin pin-c" /><span className="board-pin pin-d" />
      <span className="graphic-node board-node-a">INPUT</span>
      <span className="graphic-node board-node-b">OUTPUT</span>
    </div>
  );
}

function ProjectMedia({ project }) {
  const imgs = project.images || [];
  const [i, setI] = useState(0);
  useEffect(() => {
    if (imgs.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const t = window.setInterval(() => setI((n) => (n + 1) % imgs.length), 3800);
    return () => window.clearInterval(t);
  }, [imgs.length]);
  if (!imgs.length) return <ProjectGraphic project={project} />;
  return (
    <div className="pm">
      {imgs.map((src, k) => <img key={k} src={src} alt={k === i ? `${project.name} preview ${k + 1} of ${imgs.length}` : ""} className={k === i % imgs.length ? "on" : ""} loading="lazy" />)}
      <span className="pm-badge">{imgs.length} {imgs.length > 1 ? "images" : "image"} · View</span>
      {imgs.length > 1 && <span className="pm-dots" aria-hidden="true">{imgs.map((_, k) => <i key={k} className={k === i % imgs.length ? "on" : ""} />)}</span>}
    </div>
  );
}

function ModalGallery({ images, name }) {
  const [i, setI] = useState(0);
  const n = images.length;
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") setI((x) => (x + 1) % n);
      if (e.key === "ArrowLeft") setI((x) => (x - 1 + n) % n);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [n]);
  return (
    <div className="mg">
      <div className="mg-stage">
        {images.map((src, k) => <img key={k} src={src} alt={k === i ? `${name} image ${k + 1} of ${n}` : ""} className={k === i ? "on" : ""} />)}
        {n > 1 && <><button className="mg-nav mg-prev" onClick={() => setI((x) => (x - 1 + n) % n)} aria-label="Previous image">‹</button><button className="mg-nav mg-next" onClick={() => setI((x) => (x + 1) % n)} aria-label="Next image">›</button></>}
      </div>
      {n > 1 && <div className="mg-thumbs">{images.map((src, k) => <button key={k} className={k === i ? "on" : ""} onClick={() => setI(k)} aria-label={`Show image ${k + 1}`}><img src={src} alt="" /></button>)}</div>}
    </div>
  );
}

function ScrollProgress() {
  const ref = useRef(null);
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (ref.current) ref.current.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(tick); };
    window.addEventListener("scroll", onScroll, { passive: true });
    tick();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return <div className="scroll-progress" ref={ref} aria-hidden="true" />;
}

function SectionBg({ bg }) {
  const imgs = bg.images || [];
  const [i, setI] = useState(0);
  useEffect(() => {
    setI(0);
    if (imgs.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const t = window.setInterval(() => setI((n) => (n + 1) % imgs.length), Math.max(3, bg.seconds) * 1000);
    return () => window.clearInterval(t);
  }, [imgs.length, bg.seconds]);
  if (!imgs.length) return null;
  return (
    <div className="sbg" aria-hidden="true" data-side={bg.side} style={{ "--o": bg.opacity / 100, "--shade": bg.shade / 100, "--reach": `${bg.reach}%`, "--pos": bg.focus }}>
      {imgs.map((src, k) => <img key={k} src={src} alt="" className={k === i % imgs.length ? "on" : ""} />)}
    </div>
  );
}

function spot(e) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width;
  const y = (e.clientY - r.top) / r.height;
  el.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
  el.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
  el.style.setProperty("--rx", `${((0.5 - y) * 5).toFixed(2)}deg`);
  el.style.setProperty("--ry", `${((x - 0.5) * 6).toFixed(2)}deg`);
}
function unspot(e) {
  e.currentTarget.style.setProperty("--rx", "0deg");
  e.currentTarget.style.setProperty("--ry", "0deg");
}

function App() {
  const { c } = useContent();
  const { skills, timeline, certs, profile, bg, ui } = c;
  const EMAIL = profile.email;
  const projects = c.projects.map((p, i) => ({ ...p, number: String(i + 1).padStart(2, "0") }));
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  const [copied, setCopied] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  useEffect(() => {
    const targets = document.querySelectorAll("[data-reveal]:not(.is-visible)");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((target) => target.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [c.projects.length, c.timeline.length, c.skills.length, c.ui.showHeroArt]);

  useEffect(() => {
    if (!activeProject) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setActiveProject(null);
    };
    document.body.classList.add("modal-open");
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.classList.remove("modal-open");
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeProject]);

  return (
    <>
      <ScrollProgress />
      <div className="site-noise" aria-hidden="true" />
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />

      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Vince Maglambayan, home">
          <span className="brand-mark">V<span>.</span>M</span>
          <span className="brand-divider" />
          <span className="brand-name">VINCE MAGLAMBAYAN</span>
        </a>

        <button
          className="menu-toggle"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span /><span />
        </button>

        <nav className={menuOpen ? "nav nav-open" : "nav"} aria-label="Main navigation">
          {navItems.map((item, index) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>
              <span className="nav-index">0{index + 1}</span>{item}
            </a>
          ))}
          <a className="nav-cta" href={`mailto:${EMAIL}`} onClick={closeMenu}>Let's talk <ArrowUpRight /></a>
        </nav>
      </header>

      <main id="home">
        <div className="hero-wrap">
          <SectionBg bg={bg.hero} />
        <section className="hero section-wrap">
          <div className="hero-copy" data-reveal>
            <div className="eyebrow"><span className="status-dot" /> AVAILABLE FOR OPPORTUNITIES <span className="eyebrow-rule" /></div>
            <p className="hero-pretitle">SOFTWARE <span>/</span> HARDWARE <span>/</span> CONNECTED SYSTEMS</p>
            <h1>Making ideas<br />work in the <span className="gradient-text">real world.</span></h1>
            <p className="hero-lead">{profile.lead}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore selected work <ArrowUpRight /></a>
              <a className="button button-quiet" href="#contact">Start a conversation <span className="button-arrow">↘</span></a>
            </div>
            <div className="hero-meta">
              <div><span className="meta-label">CURRENT FOCUS</span><strong>Embedded · IoT · Software</strong></div>
              <div><span className="meta-label">LOCATION</span><strong>Philippines <span className="meta-separator">/</span> UTC+8</strong></div>
            </div>
          </div>

          {ui.showHeroArt && (
            <div className="hero-art" data-reveal aria-label="Abstract connected systems illustration">
            <div className="art-grid" />
            <div className="art-radar radar-a" /><div className="art-radar radar-b" /><div className="art-radar radar-c" />
            <div className="art-crosshair crosshair-a" /><div className="art-crosshair crosshair-b" />
            <div className="system-panel">
              <div className="system-panel-top"><span><i className="live-led" /> LIVE SYSTEM / 001</span><span className="system-menu">···</span></div>
              <div className="system-core">
                <div className="core-chip"><span>ESP</span><strong>32</strong><i /></div>
                <div className="core-glow" />
              </div>
              <div className="system-data"><span>INPUT SIGNAL</span><b>CONNECTED</b><span className="data-bars"><i /><i /><i /><i /><i /><i /><i /></span></div>
              <div className="system-panel-bottom"><span>01 / SENSE</span><span>02 / PROCESS</span><span>03 / RESPOND</span></div>
            </div>
            <div className="float-label label-code"><span className="label-symbol">{`{ }`}</span><span>SOFTWARE<br /><b>LOGIC & CODE</b></span></div>
            <div className="float-label label-circuit"><span className="label-symbol">⌁</span><span>HARDWARE<br /><b>SENSORS & SYSTEMS</b></span></div>
            <div className="art-coordinate coordinate-a">15° 08' N<br />120° 35' E</div>
            <div className="art-coordinate coordinate-b">FIG. 01 — SYSTEMS THINKING</div>
          </div>
          )}
          <a className="scroll-cue" href="#about"><span className="scroll-cue-line" /> SCROLL TO EXPLORE</a>
          <span className="hero-side-index">01 <i /> 05</span>
        </section>
        </div>

        <section className="signal-strip" aria-label="Engineering mindset">
          <div className="signal-track section-wrap">
            <span>CURIOUS BY NATURE</span><i /><span>BUILDER BY PRACTICE</span><i /><span>ENGINEER IN PROGRESS</span><i /><span>ALWAYS ITERATING</span>
          </div>
        </section>

        <div className="sbg-wrap">
          <SectionBg bg={bg.about} />
          <section className="section-wrap section-block about-section" id="about">
          <div className="section-heading" data-reveal>
            <span className="section-index">01 / ABOUT</span>
            <h2>Curiosity, translated<br />into <span className="gradient-text">working systems.</span></h2>
          </div>
          <div className="about-grid">
            <div className="about-main" data-reveal>
              <p className="large-copy">{profile.aboutLarge}</p>
              <p>{profile.aboutBody}</p>
              <a className="text-link" href={profile.github} target="_blank" rel="noreferrer">Explore my GitHub <ArrowUpRight /></a>
            </div>
            <div className="about-facts" data-reveal>
              <div className="fact"><span className="fact-label">EDUCATION / 2028</span><strong>National University – Clark</strong><small>Undergraduate · Expected graduation 2028</small></div>
              <div className="fact"><span className="fact-label">INTERESTS / CROSS-DISCIPLINARY</span><strong>Software + Hardware Engineering</strong><small>AI · Robotics · IoT · Embedded Systems</small></div>
              <div className="fact"><span className="fact-label">APPROACH / BUILD LOOP</span><strong>Build. Test. Improve.</strong><small>Hands-on learning and practical problem solving</small></div>
            </div>
          </div>
          <div className="proof-grid" data-reveal>
            <div className="proof-item"><strong>1<span>st</span></strong><span>ICPEP-Robothon<br />Regional · 2026</span></div>
            <div className="proof-item"><strong>3<span>rd</span></strong><span>ICPEP-Robothon<br />National Runner-up · 2026</span></div>
            <div className="proof-item"><strong>{String(projects.length).padStart(2, "0")}</strong><span>Featured builds<br />in this portfolio</span></div>
            <div className="proof-caption">PROOF OF WORK<br />BUILT THROUGH PRACTICE</div>
          </div>
        </section>
        </div>

        <div className="sbg-wrap">
          <SectionBg bg={bg.projects} />
          <section className="section-wrap section-block projects-section" id="projects">
          <div className="section-heading heading-row" data-reveal>
            <div><span className="section-index">02 / SELECTED WORK</span><h2>Technology with<br /><span className="gradient-text">a reason to exist.</span></h2></div>
            <p className="heading-note">A selection of engineering builds and experiments. Each one is a chance to learn, test ideas, and make something useful.</p>
          </div>
          <div className="project-grid">
            {projects.map((project, index) => (
              <article className={`project-card ${project.accent} ${index === 0 ? "project-featured" : ""}`} key={project.id} data-reveal style={{ "--i": index }} onPointerMove={spot} onPointerLeave={unspot}>
                <div className={`project-visual ${project.images?.length ? "has-media" : ""}`} onClick={() => setActiveProject(project)}>
                  <div className="visual-top"><span>FIELD NOTE / {project.number}</span><span className="visual-status"><i /> {project.status}</span></div>
                  <ProjectMedia project={project} />
                  <div className="visual-bottom"><span>VM / ENGINEERING LOG</span><span>0{index + 1} — 03</span></div>
                </div>
                <div className="project-content">
                  <span className="project-type">{project.type}</span>
                  <div className="project-title-row"><h3>{project.name}</h3><span className="project-number">{project.number}</span></div>
                  <p>{project.description}</p>
                  <div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  <button className="project-link" onClick={() => setActiveProject(project)} aria-label={`View ${project.name} project details`}>Explore project <ArrowUpRight /></button>
                </div>
              </article>
            ))}
          </div>
          <p className="project-footnote"><span>↳</span> More projects and technical documentation will be added as they develop.</p>
        </section>
        </div>

        <section className="skills-section" id="skills">
          <SectionBg bg={bg.skills} />
          <div className="section-wrap section-block">
            <div className="section-heading heading-row" data-reveal>
              <div><span className="section-index">03 / TECHNICAL TOOLKIT</span><h2>Fluent in the<br /><span className="gradient-text">building blocks.</span></h2></div>
              <p className="heading-note">A growing toolkit across programming, electronics, and practical engineering. Skills developed through coursework, projects, and hands-on experimentation.</p>
            </div>
            <div className="skills-grid">
              {skills.map((skill, k) => (
                <div className="skill-group" key={k} data-reveal>
                  <div className="skill-topline"><span className="skill-number">{String(k + 1).padStart(2, "0")}</span><span className="skill-plus">＋</span></div>
                  <h3>{skill.group}</h3>
                  <p>{skill.note}</p>
                  <div className="skill-items">{skill.items.map((item) => <span key={item}>{item}</span>)}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="sbg-wrap">
          <SectionBg bg={bg.experience} />
          <section className="section-wrap section-block experience-section" id="experience">
          <div className="section-heading" data-reveal>
            <span className="section-index">04 / EXPERIENCE & RECOGNITION</span>
            <h2>Progress made<br /><span className="gradient-text">by doing.</span></h2>
          </div>
          <div className="timeline">
            {timeline.map((t, k) => (
              <div className="timeline-item" data-reveal key={k}>
                <div className="timeline-date">{t.date}</div>
                <div className="timeline-body"><span className="timeline-dot" /><h3>{t.title}</h3><span className="timeline-org">{t.org}</span><p>{t.text}</p></div>
              </div>
            ))}
          </div>
          <div className="cert-row" data-reveal>
            <div><span className="section-index">CERTIFICATIONS</span><h3>Continuous learning.</h3></div>
            <div className="cert-pills">{certs.map((x) => <span key={x}>{x}</span>)}</div>
          </div>
        </section>
        </div>

        <section className="contact-section" id="contact">
          <SectionBg bg={bg.contact} />
          <div className="contact-grid-mark" aria-hidden="true" />
          <div className="section-wrap contact-inner" data-reveal>
            <span className="section-index">05 / CONTACT</span>
            <p className="contact-kicker"><i /> HAVE A PROJECT OR OPPORTUNITY?</p>
            <h2>Let's make<br /><span className="gradient-text">something matter.</span></h2>
            <p className="contact-copy">{profile.contactCopy}</p>
            <div className="contact-actions">
              <a className="button button-primary" href={`mailto:${EMAIL}`}>Email me <ArrowUpRight /></a>
              <button className="button button-quiet copy-button" onClick={copyEmail}>{copied ? "Email copied ✓" : "Copy email"} <span className="button-arrow">⌁</span></button>
            </div>
            <div className="social-links">
              <a href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight /></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight /></a>
              <a href={`mailto:${EMAIL}`}>Email <ArrowUpRight /></a>
            </div>
            <div className="contact-coordinate">CURRENTLY BASED IN THE PHILIPPINES <span>·</span> OPEN TO CONNECTIONS</div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="brand" href="#home" aria-label="Back to home"><span className="brand-mark">V<span>.</span>M</span></a>
        <span>© {new Date().getFullYear()} Vince Maglambayan. Built with curiosity.</span>
        <a href="#home" className="back-top">BACK TO TOP <span>↑</span></a>
      </footer>

      <Editor />

      {activeProject && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setActiveProject(null); }}>
          <div className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
            <button className="modal-close" aria-label="Close project details" onClick={() => setActiveProject(null)}>×</button>
            <span className="section-index">FIELD NOTE / {activeProject.number}</span>
            <p className="modal-type">{activeProject.type}</p>
            <h2 id="modal-title">{activeProject.name}</h2>
            <p className="modal-description">{activeProject.details}</p>
            {activeProject.images?.length > 0 && <ModalGallery images={activeProject.images} name={activeProject.name} />}
            <div className="tag-list">{activeProject.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            <div className="modal-status"><i /> {activeProject.status}</div>
            {activeProject.url && <a className="text-link modal-link" href={activeProject.url} target="_blank" rel="noreferrer">Visit project <ArrowUpRight /></a>}
            <button className="button button-primary modal-done" onClick={() => setActiveProject(null)}>Close details <span>×</span></button>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
