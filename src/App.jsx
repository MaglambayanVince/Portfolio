import React, { useState } from "react";

const projects = [
  {
    number: "01",
    name: "MobiCane",
    type: "Assistive Technology · Embedded Systems",
    description: "A smart assistive cane designed to help users navigate their surroundings through obstacle awareness, location support, and connected hardware.",
    tags: ["ESP32", "C++", "Ultrasonic", "BLE", "IoT"],
    accent: "blue",
    mark: "MC",
    status: "Competition project",
    details: "Developed collaboratively through programming, hardware assembly, sensor integration, and presentation. The system combines an ESP32-based cane with ultrasonic sensing, camera-based detection, compass and GSM modules, audio feedback, an OLED display, and BLE beacons for location estimation."
  },
  {
    number: "02",
    name: "AquaGuard",
    type: "IoT · Flood Monitoring",
    description: "An early flood detection prototype that monitors water levels and estimates how quickly conditions may reach a critical threshold.",
    tags: ["ESP32-S3", "C++", "JavaScript", "Ultrasonic", "Web UI"],
    accent: "cyan",
    mark: "AG",
    status: "Functional prototype",
    details: "Uses two ultrasonic sensors for water-level measurement, three float sensors for threshold triggers, an OLED readout, and an audible alert. A local web dashboard displays readings, calculates the rate of rise, and estimates time to a critical level."
  },
  {
    number: "03",
    name: "Embedded & IoT Builds",
    type: "Prototyping · Hardware / Software",
    description: "A growing collection of microcontroller experiments, sensor integrations, and connected-device interfaces.",
    tags: ["ESP32", "Arduino IDE", "Sensors", "BLE", "Web Development"],
    accent: "violet",
    mark: "</>",
    status: "Ongoing experiments",
    details: "Hands-on practice with microcontroller programming, circuit assembly, sensor readings, local network interfaces, and debugging hardware-software interactions."
  }
];

const skills = [
  ["Programming", "Python", "C++", "JavaScript", "HTML / CSS"],
  ["Embedded & IoT", "ESP32 / ESP32-S3", "Arduino IDE", "Sensor Integration", "BLE", "Embedded Systems"],
  ["Engineering", "Robotics", "Circuit Design", "Hardware Assembly", "Prototyping"],
  ["Tools & Platforms", "Git / GitHub", "MATLAB", "VS Code", "Web Development"]
];

function Icon({ children }) {
  return <span className="icon" aria-hidden="true">{children}</span>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  const [copied, setCopied] = useState(false);

  const closeMenu = () => setMenuOpen(false);
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("maglambayanvince30@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = "mailto:maglambayanvince30@gmail.com";
    }
  };

  return (
    <>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark">VM<span>.</span></span>
          <span className="brand-name">VINCE MAGLAMBAYAN</span>
        </a>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? "✕" : "☰"}
        </button>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          {["About", "Projects", "Skills", "Experience", "Contact"].map(item =>
            <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>
          )}
          <a className="nav-cta" href="mailto:maglambayanvince30@gmail.com">Let's talk <span>↗</span></a>
        </nav>
      </header>

      <main id="home">
        <section className="hero section-wrap">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> OPEN TO OPPORTUNITIES <span className="eyebrow-line" /></div>
            <h1>Building at the<br /><span className="gradient-text">intersection</span> of<br />software & hardware.</h1>
            <p className="hero-lead">I'm Vince — a developer and engineering student interested in creating practical technology through code, electronics, and connected systems.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <span>↘</span></a>
              <a className="button button-quiet" href="#contact">Get in touch <span>↗</span></a>
            </div>
            <div className="hero-meta">
              <div><span className="meta-label">FOCUS</span><strong>Embedded · IoT · Software</strong></div>
              <div><span className="meta-label">BASED IN</span><strong>Philippines</strong></div>
            </div>
          </div>
          <div className="hero-art" aria-label="Abstract illustration of connected hardware and software">
            <div className="art-grid" />
            <div className="orbit orbit-a" /><div className="orbit orbit-b" />
            <div className="core-card">
              <div className="core-top"><span className="mini-led" /> SYSTEM ONLINE <span className="core-dots">•••</span></div>
              <div className="chip"><span>ESP</span><b>32</b><i /></div>
              <div className="core-lines"><span /><span /><span /></div>
              <div className="core-bottom"><span>INPUT</span><span>PROCESS</span><span>OUTPUT</span></div>
            </div>
            <div className="float-tag tag-code"><span>⌘</span> SOFTWARE</div>
            <div className="float-tag tag-circuit"><span>⌁</span> HARDWARE</div>
            <div className="art-caption">IDEAS → PROTOTYPES → IMPACT</div>
          </div>
          <a className="scroll-cue" href="#about"><span className="scroll-line" /> SCROLL TO EXPLORE</a>
        </section>

        <section className="intro-strip">
          <div className="section-wrap strip-inner">
            <span>CURIOUS BY NATURE.</span><i /> <span>BUILDER BY PRACTICE.</span><i /> <span>ENGINEER IN PROGRESS.</span>
          </div>
        </section>

        <section className="section-wrap section-block" id="about">
          <div className="section-heading">
            <span className="section-index">01 / ABOUT</span>
            <h2>Turning curiosity<br />into <span className="gradient-text">working systems.</span></h2>
          </div>
          <div className="about-grid">
            <div className="about-main">
              <p className="large-copy">I enjoy working across the boundary between software and the physical world — writing code, connecting sensors, building prototypes, and figuring out how all the pieces work together.</p>
              <p>I'm currently a third-year college student at National University – Clark, developing my skills in software development, embedded systems, IoT, and robotics. I value learning by building, collaborating with others, and solving problems with technology.</p>
              <a className="text-link" href="https://github.com/MaglambayanVince" target="_blank" rel="noreferrer">Explore my GitHub <span>↗</span></a>
            </div>
            <div className="about-facts">
              <div className="fact"><span className="fact-label">EDUCATION</span><strong>National University – Clark</strong><small>Undergraduate · Expected 2028</small></div>
              <div className="fact"><span className="fact-label">INTERESTS</span><strong>Software / Hardware Engineering</strong><small>AI · Robotics · IoT · Embedded Systems</small></div>
              <div className="fact"><span className="fact-label">APPROACH</span><strong>Build. Test. Improve.</strong><small>Hands-on learning and practical problem solving</small></div>
            </div>
          </div>
        </section>

        <section className="section-wrap section-block" id="projects">
          <div className="section-heading heading-row">
            <div><span className="section-index">02 / SELECTED WORK</span><h2>Projects with<br /><span className="gradient-text">purpose.</span></h2></div>
            <p className="heading-note">A selection of engineering builds and experiments. Each one is a chance to learn, test ideas, and make something useful.</p>
          </div>
          <div className="project-grid">
            {projects.map(project => (
              <article className={`project-card ${project.accent}`} key={project.number}>
                <div className="project-visual">
                  <div className="visual-top"><span>PROJECT / {project.number}</span><span className="visual-arrow">↗</span></div>
                  <div className="visual-symbol">{project.mark}</div>
                  <div className="visual-circuit"><span /><span /><span /><span /><span /></div>
                  <span className="visual-status">{project.status}</span>
                </div>
                <div className="project-content">
                  <span className="project-type">{project.type}</span>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="tag-list">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                  <button className="project-link" onClick={() => setActiveProject(project)}>View project details <span>↗</span></button>
                </div>
              </article>
            ))}
          </div>
          <p className="project-footnote"><span>↳</span> More projects and technical documentation will be added as they develop.</p>
        </section>

        <section className="skills-section" id="skills">
          <div className="section-wrap section-block">
            <div className="section-heading heading-row">
              <div><span className="section-index">03 / TOOLKIT</span><h2>Tools I use to<br /><span className="gradient-text">make things work.</span></h2></div>
              <p className="heading-note">A growing toolkit across programming, electronics, and practical engineering.</p>
            </div>
            <div className="skills-grid">
              {skills.map(([group, ...items], i) => (
                <div className="skill-group" key={group}>
                  <div className="skill-number">0{i + 1}</div>
                  <h3>{group}</h3>
                  <div className="skill-items">{items.map(item => <span key={item}>{item}</span>)}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-wrap section-block" id="experience">
          <div className="section-heading">
            <span className="section-index">04 / EXPERIENCE & RECOGNITION</span>
            <h2>Learning through<br /><span className="gradient-text">doing.</span></h2>
          </div>
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-date">JUL 2026 — PRESENT</div>
              <div className="timeline-body"><span className="timeline-dot" /><h3>Freelance Online Tutor</h3><span className="timeline-org">Independent</span><p>Teach college-level Mathematics, Physics, and Abstract Algebra. Develop supporting learning materials and guide students through challenging concepts.</p></div>
            </div>
            <div className="timeline-item">
              <div className="timeline-date">2026</div>
              <div className="timeline-body"><span className="timeline-dot" /><h3>ICPEP-Robothon — Regional 1st Place</h3><span className="timeline-org">MobiCane · Regional Competition</span><p>Recognized for a collaborative smart assistive cane project combining embedded programming, hardware, and sensor integration.</p></div>
            </div>
            <div className="timeline-item">
              <div className="timeline-date">2026</div>
              <div className="timeline-body"><span className="timeline-dot" /><h3>ICPEP-Robothon — National 3rd Runner-up</h3><span className="timeline-org">MobiCane · National Competition</span><p>Advanced to the national level and earned 3rd runner-up recognition.</p></div>
            </div>
            <div className="timeline-item">
              <div className="timeline-date">2026</div>
              <div className="timeline-body"><span className="timeline-dot" /><h3>Bach Khoa Innovation — Grand Finals Qualifier</h3><span className="timeline-org">MobiCane · Innovation Competition</span><p>Qualified for the Grand Finals with the MobiCane project.</p></div>
            </div>
          </div>
          <div className="cert-row"><div><span className="section-index">CERTIFICATIONS</span><h3>Continuous learning.</h3></div><div className="cert-pills"><span>MATLAB Onramp</span><span>MATLAB Vectors and Matrices</span></div></div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <span className="section-index">05 / CONTACT</span>
            <p className="contact-kicker">HAVE A PROJECT OR OPPORTUNITY?</p>
            <h2>Let's build<br /><span className="gradient-text">something meaningful.</span></h2>
            <p className="contact-copy">I'm open to connecting with people working in software, embedded systems, IoT, and robotics. If you have an opportunity or an idea to discuss, I'd be glad to hear from you.</p>
            <div className="contact-actions">
              <a className="button button-primary" href="mailto:maglambayanvince30@gmail.com">Email me <span>↗</span></a>
              <button className="button button-quiet copy-button" onClick={copyEmail}>{copied ? "Email copied ✓" : "Copy email"} <span>⌁</span></button>
            </div>
            <div className="social-links">
              <a href="https://github.com/MaglambayanVince" target="_blank" rel="noreferrer">GitHub <span>↗</span></a>
              <a href="https://linkedin.com/in/vince-maglambayan" target="_blank" rel="noreferrer">LinkedIn <span>↗</span></a>
              <a href="mailto:maglambayanvince30@gmail.com">Email <span>↗</span></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="brand" href="#home"><span className="brand-mark">VM<span>.</span></span></a>
        <span>© {new Date().getFullYear()} Vince Maglambayan. Built with curiosity.</span>
        <a href="#home" className="back-top">BACK TO TOP ↑</a>
      </footer>

      {activeProject && (
        <div className="modal-backdrop" role="presentation" onClick={() => setActiveProject(null)}>
          <div className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={e => e.stopPropagation()}>
            <button className="modal-close" aria-label="Close project details" onClick={() => setActiveProject(null)}>✕</button>
            <span className="section-index">PROJECT / {activeProject.number}</span>
            <h2 id="modal-title">{activeProject.name}</h2>
            <p className="modal-type">{activeProject.type}</p>
            <p>{activeProject.details}</p>
            <div className="tag-list">{activeProject.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
            <button className="button button-primary modal-done" onClick={() => setActiveProject(null)}>Close details</button>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
