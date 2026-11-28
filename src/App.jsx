import React, { useEffect, useState } from "react";

const EMAIL = "maglambayanvince30@gmail.com";

const projects = [
  {
    number: "01",
    name: "MobiCane",
    type: "ASSISTIVE TECHNOLOGY / EMBEDDED SYSTEMS",
    description:
      "A smart assistive cane concept that brings together obstacle awareness, location support, and connected hardware to help users navigate their surroundings.",
    tags: ["ESP32", "C++", "Ultrasonic", "BLE", "IoT"],
    accent: "blue",
    mark: "MC",
    status: "COMPETITION PROJECT",
    details:
      "Developed collaboratively through programming, hardware assembly, sensor integration, and presentation. The system combines an ESP32-based cane with ultrasonic sensing, camera-based detection, compass and GSM modules, audio feedback, an OLED display, and BLE beacons for location estimation.",
    visual: "cane",
  },
  {
    number: "02",
    name: "AquaGuard",
    type: "IOT / FLOOD MONITORING",
    description:
      "An early flood detection prototype that monitors water levels and estimates how quickly conditions may reach a critical threshold.",
    tags: ["ESP32-S3", "C++", "JavaScript", "Ultrasonic", "Web UI"],
    accent: "cyan",
    mark: "AG",
    status: "FUNCTIONAL PROTOTYPE",
    details:
      "Uses two ultrasonic sensors for water-level measurement, three float sensors for threshold triggers, an OLED readout, and an audible alert. A local web dashboard displays readings, calculates the rate of rise, and estimates time to a critical level.",
    visual: "flood",
  },
  {
    number: "03",
    name: "Embedded & IoT Builds",
    type: "PROTOTYPING / HARDWARE + SOFTWARE",
    description:
      "A growing collection of microcontroller experiments, sensor integrations, and connected-device interfaces.",
    tags: ["ESP32", "Arduino IDE", "Sensors", "BLE", "Web Development"],
    accent: "violet",
    mark: "</>",
    status: "ONGOING EXPERIMENTS",
    details:
      "Hands-on practice with microcontroller programming, circuit assembly, sensor readings, local network interfaces, and debugging hardware-software interactions.",
    visual: "board",
  },
];

const skills = [
  {
    number: "01",
    group: "Programming",
    note: "Logic, interfaces & application development",
    items: ["Python", "C++", "JavaScript", "HTML / CSS"],
  },
  {
    number: "02",
    group: "Embedded & IoT",
    note: "Microcontrollers & connected devices",
    items: ["ESP32 / ESP32-S3", "Arduino IDE", "Sensor Integration", "BLE", "Embedded Systems"],
  },
  {
    number: "03",
    group: "Engineering",
    note: "From circuit concepts to physical builds",
    items: ["Robotics", "Circuit Design", "Hardware Assembly", "Prototyping"],
  },
  {
    number: "04",
    group: "Tools & Platforms",
    note: "Development, testing & technical tools",
    items: ["Git / GitHub", "MATLAB", "VS Code", "Web Development"],
  },
];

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

function App() {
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
    const targets = document.querySelectorAll("[data-reveal]");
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
  }, []);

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
        <section className="hero section-wrap">
          <div className="hero-copy" data-reveal>
            <div className="eyebrow"><span className="status-dot" /> AVAILABLE FOR OPPORTUNITIES <span className="eyebrow-rule" /></div>
            <p className="hero-pretitle">SOFTWARE <span>/</span> HARDWARE <span>/</span> CONNECTED SYSTEMS</p>
            <h1>Making ideas<br />work in the <span className="gradient-text">real world.</span></h1>
            <p className="hero-lead">I'm Vince — a developer and engineering student interested in building practical technology where software meets the physical world.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore selected work <ArrowUpRight /></a>
              <a className="button button-quiet" href="#contact">Start a conversation <span className="button-arrow">↘</span></a>
            </div>
            <div className="hero-meta">
              <div><span className="meta-label">CURRENT FOCUS</span><strong>Embedded · IoT · Software</strong></div>
              <div><span className="meta-label">LOCATION</span><strong>Philippines <span className="meta-separator">/</span> UTC+8</strong></div>
            </div>
          </div>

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

          <a className="scroll-cue" href="#about"><span className="scroll-cue-line" /> SCROLL TO EXPLORE</a>
          <span className="hero-side-index">01 <i /> 05</span>
        </section>

        <section className="signal-strip" aria-label="Engineering mindset">
          <div className="signal-track section-wrap">
            <span>CURIOUS BY NATURE</span><i /><span>BUILDER BY PRACTICE</span><i /><span>ENGINEER IN PROGRESS</span><i /><span>ALWAYS ITERATING</span>
          </div>
        </section>

        <section className="section-wrap section-block about-section" id="about">
          <div className="section-heading" data-reveal>
            <span className="section-index">01 / ABOUT</span>
            <h2>Curiosity, translated<br />into <span className="gradient-text">working systems.</span></h2>
          </div>
          <div className="about-grid">
            <div className="about-main" data-reveal>
              <p className="large-copy">I enjoy working across the boundary between software and the physical world — writing code, connecting sensors, building prototypes, and figuring out how all the pieces work together.</p>
              <p>I'm a third-year college student at National University – Clark, developing my skills in software development, embedded systems, IoT, and robotics. I value learning by building, collaborating with others, and solving problems with technology.</p>
              <a className="text-link" href="https://github.com/MaglambayanVince" target="_blank" rel="noreferrer">Explore my GitHub <ArrowUpRight /></a>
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
            <div className="proof-item"><strong>03</strong><span>Featured builds<br />in this portfolio</span></div>
            <div className="proof-caption">PROOF OF WORK<br />BUILT THROUGH PRACTICE</div>
          </div>
        </section>

        <section className="section-wrap section-block projects-section" id="projects">
          <div className="section-heading heading-row" data-reveal>
            <div><span className="section-index">02 / SELECTED WORK</span><h2>Technology with<br /><span className="gradient-text">a reason to exist.</span></h2></div>
            <p className="heading-note">A selection of engineering builds and experiments. Each one is a chance to learn, test ideas, and make something useful.</p>
          </div>
          <div className="project-grid">
            {projects.map((project, index) => (
              <article className={`project-card ${project.accent} ${index === 0 ? "project-featured" : ""}`} key={project.number} data-reveal>
                <div className="project-visual">
                  <div className="visual-top"><span>FIELD NOTE / {project.number}</span><span className="visual-status"><i /> {project.status}</span></div>
                  <ProjectGraphic project={project} />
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

        <section className="skills-section" id="skills">
          <div className="section-wrap section-block">
            <div className="section-heading heading-row" data-reveal>
              <div><span className="section-index">03 / TECHNICAL TOOLKIT</span><h2>Fluent in the<br /><span className="gradient-text">building blocks.</span></h2></div>
              <p className="heading-note">A growing toolkit across programming, electronics, and practical engineering. Skills developed through coursework, projects, and hands-on experimentation.</p>
            </div>
            <div className="skills-grid">
              {skills.map((skill) => (
                <div className="skill-group" key={skill.group} data-reveal>
                  <div className="skill-topline"><span className="skill-number">{skill.number}</span><span className="skill-plus">＋</span></div>
                  <h3>{skill.group}</h3>
                  <p>{skill.note}</p>
                  <div className="skill-items">{skill.items.map((item) => <span key={item}>{item}</span>)}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-wrap section-block experience-section" id="experience">
          <div className="section-heading" data-reveal>
            <span className="section-index">04 / EXPERIENCE & RECOGNITION</span>
            <h2>Progress made<br /><span className="gradient-text">by doing.</span></h2>
          </div>
          <div className="timeline">
            <div className="timeline-item" data-reveal>
              <div className="timeline-date">JUL 2026 — PRESENT</div>
              <div className="timeline-body"><span className="timeline-dot" /><h3>Freelance Online Tutor</h3><span className="timeline-org">INDEPENDENT</span><p>Teach college-level Mathematics, Physics, and Abstract Algebra. Develop supporting learning materials and guide students through challenging concepts.</p></div>
            </div>
            <div className="timeline-item" data-reveal>
              <div className="timeline-date">2026 / REGIONAL</div>
              <div className="timeline-body"><span className="timeline-dot" /><h3>ICPEP-Robothon — Regional 1st Place</h3><span className="timeline-org">MOBICANE / REGIONAL COMPETITION</span><p>Recognized for a collaborative smart assistive cane project combining embedded programming, hardware, and sensor integration.</p></div>
            </div>
            <div className="timeline-item" data-reveal>
              <div className="timeline-date">2026 / NATIONAL</div>
              <div className="timeline-body"><span className="timeline-dot" /><h3>ICPEP-Robothon — National 3rd Runner-up</h3><span className="timeline-org">MOBICANE / NATIONAL COMPETITION</span><p>Advanced to the national level and earned 3rd runner-up recognition.</p></div>
            </div>
            <div className="timeline-item" data-reveal>
              <div className="timeline-date">2026 / INNOVATION</div>
              <div className="timeline-body"><span className="timeline-dot" /><h3>Bach Khoa Innovation — Grand Finals Qualifier</h3><span className="timeline-org">MOBICANE / INNOVATION COMPETITION</span><p>Qualified for the Grand Finals with the MobiCane project.</p></div>
            </div>
          </div>
          <div className="cert-row" data-reveal>
            <div><span className="section-index">CERTIFICATIONS</span><h3>Continuous learning.</h3></div>
            <div className="cert-pills"><span>MATLAB Onramp</span><span>MATLAB Vectors and Matrices</span></div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-grid-mark" aria-hidden="true" />
          <div className="section-wrap contact-inner" data-reveal>
            <span className="section-index">05 / CONTACT</span>
            <p className="contact-kicker"><i /> HAVE A PROJECT OR OPPORTUNITY?</p>
            <h2>Let's make<br /><span className="gradient-text">something matter.</span></h2>
            <p className="contact-copy">I'm open to connecting with people working in software, embedded systems, IoT, and robotics. If you have an opportunity or an idea to discuss, I'd be glad to hear from you.</p>
            <div className="contact-actions">
              <a className="button button-primary" href={`mailto:${EMAIL}`}>Email me <ArrowUpRight /></a>
              <button className="button button-quiet copy-button" onClick={copyEmail}>{copied ? "Email copied ✓" : "Copy email"} <span className="button-arrow">⌁</span></button>
            </div>
            <div className="social-links">
              <a href="https://github.com/MaglambayanVince" target="_blank" rel="noreferrer">GitHub <ArrowUpRight /></a>
              <a href="https://linkedin.com/in/vince-maglambayan" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight /></a>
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

      {activeProject && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setActiveProject(null); }}>
          <div className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
            <button className="modal-close" aria-label="Close project details" onClick={() => setActiveProject(null)}>×</button>
            <span className="section-index">FIELD NOTE / {activeProject.number}</span>
            <p className="modal-type">{activeProject.type}</p>
            <h2 id="modal-title">{activeProject.name}</h2>
            <p className="modal-description">{activeProject.details}</p>
            <div className="tag-list">{activeProject.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            <div className="modal-status"><i /> {activeProject.status}</div>
            <button className="button button-primary modal-done" onClick={() => setActiveProject(null)}>Close details <span>×</span></button>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
