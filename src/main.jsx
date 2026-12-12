import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Github,
  Linkedin,
  Menu,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import "./styles.css";

const projects = [
  {
    number: "01",
    title: "Daylight",
    type: "Product design · Web app",
    description:
      "A calmer way to plan the day. A small concept exploring focus, routines, and a little more breathing room.",
    className: "daylight",
    label: "A little space to think",
    link: "#contact",
  },
  {
    number: "02",
    title: "Fieldnotes",
    type: "Development · Editorial",
    description:
      "A home for collecting good ideas — designed to feel more like a well-loved notebook than another dashboard.",
    className: "fieldnotes",
    label: "Ideas worth keeping",
    link: "#contact",
  },
  {
    number: "03",
    title: "Goodform",
    type: "Identity · E-commerce",
    description:
      "A bright, simple storefront concept for objects made to be used every day and kept for a long time.",
    className: "goodform",
    label: "Made for everyday",
    link: "#contact",
  },
];

const skills = [
  "React",
  "JavaScript",
  "Python",
  "HTML & CSS",
  "UI design",
  "Prototyping",
  "Accessibility",
  "Responsive design",
];

function SectionHeading({ eyebrow, title, copy, id }) {
  return (
    <div className="section-heading" id={id}>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      {copy && <p className="section-copy">{copy}</p>}
    </div>
  );
}

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <a
        className={`project-art ${project.className}`}
        href={project.link}
        aria-label={`Ask me about ${project.title}`}
      >
        <span className="art-index">{project.number} / SELECTED WORK</span>
        <span className="art-window">
          <span className="window-dots"><i /><i /><i /></span>
          <span className="art-label">{project.label}</span>
          {project.className === "daylight" && (
            <span className="sun-shape" aria-hidden="true" />
          )}
          {project.className === "fieldnotes" && (
            <span className="note-stack" aria-hidden="true"><i /><i /><i /></span>
          )}
          {project.className === "goodform" && (
            <span className="goodform-object" aria-hidden="true"><i /></span>
          )}
          <span className="art-bottom">A CONCEPT IN PROGRESS <ArrowUpRight size={14} /></span>
        </span>
        <span className="project-open"><ArrowUpRight size={18} /></span>
      </a>
      <div className="project-details">
        <div>
          <p className="project-type">{project.type}</p>
          <h3>{project.title}</h3>
        </div>
        <p>{project.description}</p>
      </div>
    </article>
  );
}

function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle");
  const [feedback, setFeedback] = useState("");

  function updateField(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function submitForm(event) {
    event.preventDefault();
    setStatus("sending");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.error || "Your message couldn't be sent. Please try again.");
      }
      setStatus("sent");
      setFeedback("Thanks for reaching out. I'll be in touch soon.");
      setForm({ name: "", email: "", message: "" });
    } catch (error) {
      setStatus("error");
      setFeedback(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again in a moment."
      );
    }
  }

  return (
    <form className="contact-form" onSubmit={submitForm}>
      <label>
        <span>Your name</span>
        <input
          autoComplete="name"
          maxLength="100"
          name="name"
          onChange={updateField}
          placeholder="Jane Smith"
          required
          value={form.name}
        />
      </label>
      <label>
        <span>Email address</span>
        <input
          autoComplete="email"
          maxLength="254"
          name="email"
          onChange={updateField}
          placeholder="jane@example.com"
          required
          type="email"
          value={form.email}
        />
      </label>
      <label>
        <span>What’s on your mind?</span>
        <textarea
          maxLength="5000"
          name="message"
          onChange={updateField}
          placeholder="A little about your project, an idea, or just say hello..."
          required
          rows="4"
          value={form.message}
        />
      </label>
      <div className="form-footer">
        <button className="button button-lime" disabled={status === "sending"} type="submit">
          {status === "sending" ? "Sending…" : status === "sent" ? "Sent" : "Send a message"}
          {status === "sent" ? <Check size={16} /> : <Send size={15} />}
        </button>
        <p className={`form-feedback ${status}`} aria-live="polite">{feedback}</p>
      </div>
    </form>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div className="site-shell">
        <header className="site-header">
          <a className="brand" href="#home" onClick={closeMenu} aria-label="Alifa, home">
            <span className="brand-mark">A</span>
            <span>alifa<span className="brand-period">.</span></span>
          </a>
          <button
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            type="button"
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
          <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
            <a href="#work" onClick={closeMenu}>Work</a>
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#toolkit" onClick={closeMenu}>Toolkit</a>
            <a className="nav-contact" href="#contact" onClick={closeMenu}>
              Let’s talk <ArrowUpRight size={15} />
            </a>
          </nav>
        </header>

        <main>
          <section className="hero section-wrap" id="home">
            <div className="hero-copy">
              <p className="eyebrow hero-eyebrow"><span className="status-dot" /> AVAILABLE FOR SELECT PROJECTS</p>
              <h1>Thoughtful<br />digital things<span className="lime-dot">.</span></h1>
              <p className="hero-description">
                Hey, I’m Alifa — a developer and designer drawn to the sweet spot between
                how things work and how they feel.
              </p>
              <div className="hero-actions">
                <a className="button button-lime" href="#work">Explore my work <ArrowDownRight size={17} /></a>
                <a className="text-link" href="#contact">Get in touch <ArrowUpRight size={15} /></a>
              </div>
            </div>
            <div className="hero-visual" aria-label="Abstract illustration of creative process">
              <div className="visual-orbit orbit-one" />
              <div className="visual-orbit orbit-two" />
              <div className="visual-spark spark-one"><Sparkles size={17} /></div>
              <div className="visual-spark spark-two"><span>✳</span></div>
              <div className="visual-sun" />
              <div className="visual-card">
                <span className="visual-card-top">A GOOD PLACE TO START</span>
                <span className="visual-card-line">Curiosity first.</span>
                <span className="visual-card-line visual-card-accent">Always.</span>
                <span className="visual-card-bottom">DESIGN × CODE × CARE</span>
              </div>
              <div className="visual-caption"><span>01</span> A little of everything, with intention.</div>
              <span className="hero-coordinate">40°42&apos;46.0&quot;N<br />73°59&apos;10.0&quot;W</span>
            </div>
            <a className="scroll-cue" href="#work"><ArrowDown size={15} /> SCROLL TO EXPLORE</a>
          </section>

          <section className="work-section section-wrap" id="work">
            <SectionHeading
              eyebrow="A FEW THINGS I’VE BEEN MAKING"
              title={<>Selected <span className="muted-title">work</span></>}
              copy="A mix of ideas, experiments, and the details that make a product feel like itself."
            />
            <div className="projects-grid">
              {projects.map((project) => <ProjectCard key={project.number} project={project} />)}
            </div>
            <p className="projects-note"><span className="note-star">✳</span> These are concept projects — more real work coming soon.</p>
          </section>

          <section className="about-section" id="about">
            <div className="section-wrap about-inner">
              <div className="about-label">
                <p className="eyebrow">A LITTLE ABOUT ME</p>
                <span className="about-stamp">GOOD<br />THINGS<br />TAKE<br /><em>curiosity</em></span>
              </div>
              <div className="about-copy">
                <h2>Making the useful<br />feel a little more <span>human.</span></h2>
                <p>
                  I like turning tangled ideas into clear, welcoming experiences. I care
                  about the tiny details, the accessible defaults, and the moment when
                  something just clicks.
                </p>
                <p>
                  My favorite projects bring thoughtful design and careful engineering
                  into the same room. The best work feels simple on the surface — because
                  someone cared about what’s underneath.
                </p>
                <a className="text-link about-link" href="#contact">A project in mind? <ArrowUpRight size={15} /></a>
              </div>
              <div className="about-aside">
                <div className="aside-rule" />
                <p className="eyebrow">MY NORTH STAR</p>
                <p>Make it clear.<br />Make it kind.<br /><span>Make it matter.</span></p>
                <span className="aside-spark">✳</span>
              </div>
            </div>
          </section>

          <section className="toolkit-section section-wrap" id="toolkit">
            <SectionHeading
              eyebrow="THE TOOLS & THE THINKING"
              title={<>My creative <span className="muted-title">toolkit</span></>}
              copy="The right tool for the job — and an open mind when a better one comes along."
            />
            <div className="toolkit-content">
              <div className="toolkit-intro">
                <span className="toolkit-icon"><Sparkles size={19} /></span>
                <h3>Where ideas<br />get their hands dirty.</h3>
                <p>From a rough sketch to a polished interaction, I enjoy being part of the whole journey.</p>
              </div>
              <div className="skill-list">
                {skills.map((skill, index) => (
                  <span className="skill-pill" key={skill}><span>0{index + 1}</span>{skill}</span>
                ))}
              </div>
            </div>
          </section>

          <section className="contact-section" id="contact">
            <div className="section-wrap contact-inner">
              <div className="contact-copy">
                <p className="eyebrow"><span className="status-dot" /> OPEN TO GOOD CONVERSATIONS</p>
                <h2>Have a good<br />one in mind<span className="lime-dot">?</span></h2>
                <p>Tell me what you’re dreaming up. I’ll bring the curiosity and a fresh pot of coffee.</p>
                <div className="contact-socials">
                  <a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a>
                  <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a>
                  <span>GOOD IDEAS START WITH HELLO</span>
                </div>
              </div>
              <ContactForm />
            </div>
          </section>
        </main>

        <footer className="site-footer section-wrap">
          <a className="brand footer-brand" href="#home">
            <span className="brand-mark">A</span><span>alifa<span className="brand-period">.</span></span>
          </a>
          <span className="footer-note">Made with care, and probably too much coffee.</span>
          <a className="back-top" href="#home">BACK TO TOP <ArrowUpRight size={14} /></a>
          <span className="footer-copyright">© {new Date().getFullYear()} ALIFA</span>
        </footer>
      </div>
    </>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode><App /></React.StrictMode>
);
