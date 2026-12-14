import React, { useState } from "react";
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Github, Linkedin, Mail,
  Menu, X, Code2, Layers3, Database, Smartphone, Sparkles, BriefcaseBusiness,
  GraduationCap, MapPin, Download, ExternalLink, CheckCircle2
} from "lucide-react";

const GITHUB = "https://github.com/Muhammad-Hassan-Tahir";
const PROJECT = "https://github.com/Muhammad-Hassan-Tahir/Zenvora-Jewelry-store";

const skills = [
  { title: "Frontend", items: ["React.js", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "Responsive UI"], icon: Code2 },
  { title: "Backend", items: ["Node.js", "Express.js", "REST APIs", "Authentication"], icon: Layers3 },
  { title: "Database", items: ["MongoDB", "Data modelling", "CRUD operations"], icon: Database },
  { title: "Tools & foundations", items: ["Git", "GitHub", "C++", "Data Structures", "Problem Solving"], icon: Smartphone },
];

const projects = [
  {
    number: "01",
    name: "ZENVORA",
    type: "FULL-STACK E-COMMERCE",
    description: "A full-stack jewelry e-commerce experience focused on a polished storefront and practical shopping workflows.",
    stack: ["React", "Node.js", "Express", "MongoDB"],
    link: PROJECT,
    featured: true,
    mark: "Z."
  },
  {
    number: "02",
    name: "More projects in progress",
    type: "CONTINUOUS DEVELOPMENT",
    description: "I am actively building and refining projects to strengthen my engineering fundamentals and deliver useful products.",
    stack: ["React", "JavaScript", "Git"],
    link: GITHUB,
    featured: false,
    mark: "+"
  }
];

function SectionLabel({ number, children }) {
  return <div className="section-label"><span>{number}</span><i />{children}</div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const nav = [["About", "#about"], ["Experience", "#experience"], ["Skills", "#skills"], ["Projects", "#projects"], ["Contact", "#contact"]];

  return (
    <div className="site-shell">
      <div className="grain" />
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">HT.</span><span>HASSAN TAHIR</span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {nav.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15}/></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability"><span className="pulse" /> OPEN TO INTERESTING OPPORTUNITIES</div>
            <p className="eyebrow">SOFTWARE ENGINEERING · LAHORE, PAKISTAN</p>
            <h1>Building digital<br/><em>experiences</em> that<br/>move ideas forward<span className="lime">.</span></h1>
            <p className="hero-intro">I’m <strong>Muhammad Hassan Tahir</strong>, a Full-Stack Developer focused on creating responsive, user-friendly web applications with clean interfaces and dependable functionality.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
              <a className="text-link" href="#contact">Get in touch <ArrowDownRight size={17}/></a>
            </div>
            <div className="hero-meta">
              <div><strong>01<span>+</span></strong>YEAR HANDS-ON<br/>EXPERIENCE*</div>
              <div><strong>3.86 CGPA</strong><small>CGPA / 4.00<br/>BS SOFTWARE ENGINEERING</small></div>
              <div><strong>06</strong><small>MONTHS<br/>PROFESSIONAL TRAINING</small></div>
            </div>
            <p>Combined practical experience as stated; includes the six-month training placement below.</p>
          </div>
          <div className="hero-art" aria-label="Abstract decorative portfolio artwork">
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
            <div className="art-grid" />
            <div className="art-card card-top"><span>DEVELOPER</span><Code2 size={19}/></div>
            <div className="monogram">H<span>.</span>T</div>
            <div className="art-card card-bottom"><span>IDEA → INTERFACE → IMPACT</span><Sparkles size={17}/></div>
            <div className="art-stamp">CRAFT<br/>WITH<br/>PURPOSE</div>
          </div>
          <a href="#about" className="scroll-cue"><span /> SCROLL TO EXPLORE</a>
        </section>

        <section className="intro-band">
          <div className="section-wrap band-inner"><span>MY APPROACH</span><p>Curiosity in the process.<br/><em>Clarity in the product.</em></p><span className="band-index">01 / 05</span></div>
        </section>

        <section className="content-section section-wrap" id="about">
          <SectionLabel number="01">A LITTLE ABOUT ME</SectionLabel>
          <div className="about-grid">
            <h2>Developer by craft.<br/><em>Problem-solver</em><br/>by mindset.</h2>
            <div className="about-copy">
              <p>I’m a Software Engineering student at the University of Lahore and Full-Stack Developer. I enjoy turning ideas into practical web experiences — from shaping a clear interface to connecting it with backend logic and data.</p>
              <p>My learning is grounded in building, testing, improving, and understanding why things work. I value readable code, thoughtful user experiences, collaboration, and steady growth.</p>
              <div className="about-facts">
                <div><MapPin size={16}/><span>Based in Lahore, Pakistan</span></div>
                <div><GraduationCap size={16}/><span>BS Software Engineering · University of Lahore</span></div>
                <div><BriefcaseBusiness size={16}/><span>Full-Stack / MERN Stack opportunities</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="content-section experience-section" id="experience">
          <div className="section-wrap">
            <SectionLabel number="02">EXPERIENCE & TRAINING</SectionLabel>
            <div className="experience-card">
              <div className="experience-date"><span>2026</span><small>6 MONTHS</small></div>
              <div className="experience-main">
                <div className="experience-heading"><div><p className="eyebrow">PROFESSIONAL TRAINING</p><h3>Web Application Trainee</h3></div><span className="experience-tag">TRAINING</span></div>
                <h4>Arfa Kareem Technology Incubator <span>·</span> Arfa Kareem Tower</h4>
                <p>Completed a six-month training program and received a certificate. This experience forms part of my practical development journey, strengthening my exposure to web application development and professional learning.</p>
                <div className="experience-skills"><span>Web application development</span><span>Practical learning</span><span>Certificate completed</span></div>
              </div>
            </div>
            <div className="experience-footnote"><CheckCircle2 size={16}/> 1 year of combined hands-on experience, including the six-month training program and additional project-based development.</div>
          </div>
        </section>

        <section className="content-section section-wrap" id="skills">
          <SectionLabel number="03">TOOLS OF THE TRADE</SectionLabel>
          <div className="skills-heading"><h2>My technical<br/><em>toolkit.</em></h2><p>A growing set of technologies and fundamentals I use to build, understand, and improve web applications.</p></div>
          <div className="skills-grid">
            {skills.map(({title, items, icon: Icon}, i) => <article className="skill-card" key={title}><div className="skill-card-top"><span>0{i+1}</span><Icon size={22}/></div><h3>{title}</h3><div className="skill-tags">{items.map(item => <span key={item}>{item}</span>)}</div></article>)}
          </div>
        </section>

        <section className="content-section projects-section" id="projects">
          <div className="section-wrap">
            <SectionLabel number="04">SELECTED WORK</SectionLabel>
            <div className="projects-heading"><h2>Proof in the<br/><em>projects.</em></h2><a href={GITHUB} target="_blank" rel="noreferrer" className="text-link">View GitHub profile <ArrowUpRight size={17}/></a></div>
            <div className="project-list">
              {projects.map(project => <article className={`project-card ${project.featured ? "featured" : ""}`} key={project.number}>
                <div className="project-visual"><span className="project-number">{project.number} / WORK</span><div className="project-logo">{project.mark}</div><span className="visual-caption">DESIGN · ENGINEERING · DETAIL</span></div>
                <div className="project-info"><p className="eyebrow">{project.type}</p><h3>{project.name}</h3><p>{project.description}</p><div className="project-stack">{project.stack.map(s => <span key={s}>{s}</span>)}</div><a href={project.link} target="_blank" rel="noreferrer" className="project-link">Explore project <ArrowUpRight size={17}/></a></div>
              </article>)}
            </div>
            <p className="project-note">Project descriptions and technology labels should be kept aligned with the features actually implemented in the repository.</p>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <SectionLabel number="05">HAVE A ROLE OR IDEA IN MIND?</SectionLabel>
            <p className="eyebrow contact-eyebrow">LET'S BUILD SOMETHING MEANINGFUL</p>
            <h2>Good work starts<br/>with a <em>conversation.</em></h2>
            <p className="contact-copy">I’m interested in junior full-stack roles, and interesting opportunities to contribute to a thoughtful engineering team.</p>
            <div className="contact-actions">
              <a className="button button-primary" href={GITHUB} target="_blank" rel="noreferrer"><Github size={17}/> Connect on GitHub <ArrowUpRight size={16}/></a>
              <a className="button button-outline" href="mailto:hassan18571924@gmail.com"><Mail size={17}/> Email me</a>
            </div>
            <p className="replace-note">Before publishing, replace the email placeholder with your professional email address.</p>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="brand" href="#home"><span className="brand-mark">HT.</span><span>MUHAMMAD HASSAN TAHIR</span></a>
        <span>DESIGNED TO GROW · © {new Date().getFullYear()}</span>
        <a href="#home" className="back-top">BACK TO TOP ↑</a>
      </footer>
    </div>
  );
}

export default App;