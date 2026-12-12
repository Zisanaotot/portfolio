import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  Dumbbell,
  FileDown,
  Film,
  Gamepad2,
  Github,
  Footprints,
  Linkedin,
  Mail,
  Menu,
  Mountain,
  Moon,
  Sun,
  Trophy,
  X,
} from "lucide-react";
import "./styles.css";

const skills = [
  "Python", "Java", "C", "C#", "Dart", "SQL", "TypeScript",
  ".NET", "Angular", "React", "Next.js", "Flutter", "REST APIs",
  "NumPy", "SciPy", "PostgreSQL", "Supabase", "SQL Server",
  "MySQL", "Firebase", "Power Apps", "Power BI", "SharePoint", "Git", "Azure DevOps",
];

const experience = [
  {
    period: "SEP 2026 — PRESENT",
    role: "Software Developer co-op",
    company: "Ontario Power Generation",
    location: "Bowmanville, ON",
    highlights: [
      "Built a Power Apps overtime system with employee records, access controls, and automated approvals for 1,500+ employees.",
      "Automated quarterly approvals and weekly reporting, saving 12+ hours monthly and cutting request-processing time by about 70%.",
      "Develop and maintain an Operations Support website with C#, .NET, Angular, TypeScript, and SQL.",
      "Created a Power BI dashboard that helped reduce outstanding invoices by 65%.",
      "Automated Station Condition Tags reporting, reducing generation time by 50% while preventing conflicting edits.",
      "Serve as Co-Chair of a student innovation hub, bringing interns together to share knowledge and develop solutions to operational challenges.",
    ],
  },
  {
    period: "MAY 2024 — AUG 2026",
    role: "Research Assistant - Software Development",
    company: "Toronto Metropolitan Photonics Group",
    location: "Toronto, ON",
    highlights: [
      "Built a real-time Python system to collect and process multiple biomedical sensor streams.",
      "Used multithreading, queues, and locks to coordinate concurrent sensor workflows.",
      "Applied NumPy and SciPy signal processing to improve data quality and visualization.",
      "Created a Flutter and Supabase inventory app with QR-code lookup, live sync, and search.",
    ],
  },
];

const playHighlights = [
  {
    kicker: "FIRST PASS · INDUSTRY",
    title: "Software Developer co-op",
    copy: "Building tools at Ontario Power Generation for teams across the organization.",
    marker: "player-two",
  },
  {
    kicker: "SWITCH THE PLAY · IMPACT",
    title: "12+ hours saved each month",
    copy: "Automated overtime approvals and reporting to give time back to the team.",
    marker: "player-three",
  },
  {
    kicker: "THROUGH BALL · RESEARCH",
    title: "Software with real-world signals",
    copy: "Created real-time Python biomedical monitoring tools with the TMU Photonics Group.",
    marker: "player-four",
  },
  {
    kicker: "ON THE RUN · PERSONAL PROJECT",
    title: "Full-stack builder",
    copy: "Designed and shipped FootyJournal, a football platform built around fans and match stories.",
    marker: "player-five",
  },
];

const interests = [
  { title: "Movie nights", copy: "Always up for a great film, from clever dramas to big-screen adventures.", icon: Film },
  { title: "Liverpool FC", copy: "A proud Liverpool supporter. You'll Never Walk Alone.", icon: Trophy },
  { title: "Video games", copy: "I enjoy getting lost in a good game, whether it's a quick session or a long campaign.", icon: Gamepad2 },
  { title: "Rock climbing", copy: "A fun challenge that keeps me thinking one move ahead.", icon: Mountain },
  { title: "Hiking", copy: "I like finding a new trail, getting outside, and taking in the view.", icon: Footprints },
  { title: "The gym", copy: "Making time to train, stay consistent, and keep improving.", icon: Dumbbell },
];

function SectionHeading({ eyebrow, title, copy, id, className = "" }) {
  return (
    <div className={`section-heading ${className}`} id={id}>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      {copy && <p className="section-copy">{copy}</p>}
    </div>
  );
}

function PortfolioPlay() {
  const [playIndex, setPlayIndex] = useState(-1);
  const isGoal = playIndex === playHighlights.length;
  const activeHighlight = playHighlights[playIndex];
  const ballPositions = [
    { left: "20%", top: "67%" },
    { left: "39%", top: "55%" },
    { left: "57%", top: "35%" },
    { left: "73%", top: "37%" },
    { left: "82%", top: "27%" },
    { left: "96%", top: "50%" },
  ];
  const ballPosition = ballPositions[Math.min(playIndex + 1, ballPositions.length - 1)];
  const buttonLabel = isGoal
    ? "Play again"
    : playIndex < 0
      ? "Start the play"
      : playIndex === playHighlights.length - 1
        ? "Shoot for goal"
        : `Play pass ${playIndex + 2}`;

  function advancePlay() {
    if (isGoal) {
      setPlayIndex(-1);
    } else if (playIndex === playHighlights.length - 1) {
      setPlayIndex(playHighlights.length);
    } else {
      setPlayIndex(playIndex + 1);
    }
  }

  return (
    <div className="hero-visual" role="group" aria-label="Interactive football play. Click play to reveal portfolio highlights, pass by pass.">
      <div className={`tactics-board${isGoal ? " is-goal" : ""}`}>
        <div className="tactics-topline">
          <span><i /> {isGoal ? "WHAT A FINISH" : "ALI FARES · THE PLAY"}</span>
          <span>4—3—3 <b>·</b> IN POSSESSION</span>
        </div>
        <div className="tactics-field">
          <svg className="field-markings" viewBox="0 0 500 310" fill="none" aria-hidden="true">
            <rect x="8" y="8" width="484" height="294" rx="5" />
            <path d="M250 8v294M8 155h48m388 0h48" />
            <circle cx="250" cy="155" r="49" />
            <circle cx="250" cy="155" r="2" className="field-spot" />
            <path d="M8 91h67v128H8m484-128h-67v128h67M8 118h27v74H8m484-74h-27v74h27" />
            <path d="M75 122h10m340 0h-10M75 188h10m340 0h-10" />
            <path
              className={`pass-path${playIndex >= 0 ? " is-active" : ""}`}
              d="M110 222Q156 177 202 186T291 129q43-43 92-14"
              pathLength="100"
              strokeDasharray="100"
              strokeDashoffset={playIndex < 0 ? 100 : Math.max(0, 100 - (playIndex + 1) * 25)}
            />
          </svg>
          {["player-one", "player-two", "player-three", "player-four", "player-five"].map((marker, index) => (
            <span
              className={`player-marker ${marker}${activeHighlight?.marker === marker ? " is-active" : ""}${isGoal && marker === "player-five" ? " is-scorer" : ""}`}
              key={marker}
            >
              <i>{["6", "8", "10", "11", "9"][index]}</i>
            </span>
          ))}
          <span
            className={`ball-marker${isGoal ? " is-goal-ball" : ""}`}
            style={ballPosition}
            aria-hidden="true"
          />
          <span className="field-label field-label-left">BUILD</span>
          <span className="field-label field-label-right">FIND SPACE</span>
          {isGoal && (
            <div className="goal-overlay" aria-live="polite">
              <span className="goal-burst" aria-hidden="true">✳</span>
              <span className="goal-score">LIVERPOOL 4 — 0 MAN UNITED</span>
              <strong>GOAL!</strong>
              <span className="goal-stat">12+ HOURS BACK EACH MONTH</span>
              <a href="#work">See what I’ve built <ArrowUpRight size={14} /></a>
            </div>
          )}
        </div>
        <div className="play-insight" aria-live="polite" aria-atomic="true">
          {isGoal ? (
            <>
              <span className="insight-kicker">FULL TIME · BIG FINISH</span>
              <strong>Ideas into impact.</strong>
              <span>That’s the kind of result I’m here to build.</span>
            </>
          ) : activeHighlight ? (
            <>
              <span className="insight-kicker">{activeHighlight.kicker}</span>
              <strong>{activeHighlight.title}</strong>
              <span>{activeHighlight.copy}</span>
            </>
          ) : (
            <>
              <span className="insight-kicker">YOUR MOVE</span>
              <strong>Four passes. One portfolio.</strong>
              <span>Follow the ball to see what I’ve been working on.</span>
            </>
          )}
        </div>
        <div className="tactics-bottomline">
          <span className="play-progress">{isGoal ? "FULL TIME" : `PASS ${Math.max(playIndex + 1, 0)} / ${playHighlights.length}`}</span>
          <button className="play-button" onClick={advancePlay} type="button">
            {buttonLabel}<ArrowUpRight size={14} />
          </button>
        </div>
        <span className="tactics-index">{isGoal ? "GOAL" : `0${playIndex + 2} / 05`}</span>
      </div>
      <div className="visual-caption"><span>01</span> An interactive look at my work.</div>
    </div>
  );
}

function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === "dark";
  return (
    <button
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      aria-pressed={isDark}
      className="theme-toggle"
      onClick={onToggle}
      title={`Switch to ${isDark ? "light" : "dark"} mode`}
      type="button"
    >
      {isDark ? <Sun size={16} /> : <Moon size={16} />}
      <span>{isDark ? "Light" : "Dark"} mode</span>
    </button>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    const savedTheme = window.localStorage.getItem("portfolio-theme");
    if (savedTheme === "light" || savedTheme === "dark") return savedTheme;
    return "dark";
  });
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      "content",
      theme === "dark" ? "#101725" : "#f4f7fb"
    );
    window.localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Ali Fares, home">
          <span className="brand-mark">AF</span>
          <span>Ali Fares<span className="accent-dot">.</span></span>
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
          <a href="#experience" onClick={closeMenu}>Experience</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#interests" onClick={closeMenu}>Interests</a>
          <ThemeToggle theme={theme} onToggle={() => setTheme(theme === "dark" ? "light" : "dark")} />
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow"><span className="status-dot" /> SOFTWARE DEVELOPER CO-OP · TORONTO</p>
            <h1>Turning real-world<br />problems into<br />useful software<span className="accent-dot">.</span></h1>
            <p className="hero-description">
              I’m Ali Fares, a Software Developer co-op at Ontario Power Generation
              and Software Engineering student at Toronto Metropolitan University. I build
              practical software for people, teams, and the work they do.
            </p>
            <div className="hero-actions">
              <a className="button button-accent" href="#work">Explore my work <ArrowDownRight size={17} /></a>
            </div>
            <div className="hero-facts">
              <span>TORONTO, CANADA</span><i /><span>SOFTWARE ENGINEERING · TMU</span>
            </div>
          </div>
          <PortfolioPlay />
          <a className="scroll-cue" href="#work"><ArrowDown size={15} /> SCROLL TO EXPLORE</a>
        </section>

        <section className="work-section section-wrap" id="work">
          <SectionHeading
            eyebrow="SELECTED PROJECTS"
            title={<>Built with <span className="muted-title">purpose</span></>}
            copy="A selection of projects across full-stack product development and modular Java applications."
            className="projects-heading"
          />
          <article className="project-feature">
            <div className="project-preview" aria-label="FootyJournal match dashboard preview">
              <div className="preview-topbar">
                <span className="preview-brand"><i /> FootyJournal</span>
                <span className="preview-nav">MATCHES　 JOURNAL　 REVIEWS</span>
                <span className="preview-avatar">AF</span>
              </div>
              <div className="preview-content">
                <p className="preview-eyebrow">YOUR FOOTBALL, YOUR STORY</p>
                <h3>The beautiful game,<br /><span>your way.</span></h3>
                <div className="match-card">
                  <div className="match-meta"><span>PREMIER LEAGUE</span><span>FULL TIME</span></div>
                  <div className="match-teams">
                    <span><i className="team-dot team-liverpool" /> Liverpool</span>
                    <strong>4 <small>—</small> 0</strong>
                    <span><i className="team-dot team-united" /> Manchester United</span>
                  </div>
                  <div className="match-footer">YOUR MATCH JOURNAL <ArrowUpRight size={13} /></div>
                </div>
                <span className="preview-caption">FIXTURES · MATCH LOGS · REVIEWS</span>
              </div>
              <span className="preview-orbit" aria-hidden="true" />
            </div>
            <div className="project-details">
              <p className="project-type">FULL-STACK WEB APP · PERSONAL PROJECT</p>
              <h3>FootyJournal</h3>
              <p>
                A football platform for keeping up with fixtures, logging matches,
                and sharing reviews. Built to make following the game feel personal.
              </p>
              <ul className="project-highlights">
                <li>Built a full-stack football platform for authentication, match logs, and reviews.</li>
                <li>Integrated external REST APIs for fixture and match data.</li>
                <li>Scheduled Supabase functions to sync match data every 30 minutes.</li>
                <li>Designed a normalized PostgreSQL database with row-level security.</li>
                <li>Built a responsive Next.js and React interface with server-side rendering and pagination.</li>
              </ul>
              <div className="project-stack" aria-label="Technologies used">
                {["Next.js", "React", "TypeScript", "Supabase", "PostgreSQL", "Vercel"].map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
              <a
                className="text-link project-link"
                href="https://footyjournal.com"
                target="_blank"
                rel="noreferrer"
              >
                Visit FootyJournal <ArrowUpRight size={15} />
              </a>
            </div>
          </article>
          <article className="project-feature exam-feature">
            <div className="exam-preview" aria-label="ExamSubmissions modular application architecture">
              <div className="exam-preview-header">
                <span className="exam-preview-mark">ES</span>
                <span>EXAM SUBMISSIONS</span>
                <span className="exam-status"><i /> MODULAR JAVA EE</span>
              </div>
              <div className="exam-module-list">
                <div className="exam-module exam-module-front">
                  <span className="module-number">01</span>
                  <strong>Frontend</strong>
                  <span>JSP · SERVLETS</span>
                </div>
                <div className="exam-module-connector"><i /><i /></div>
                <div className="exam-module exam-module-search">
                  <span className="module-number">02</span>
                  <strong>Search</strong>
                  <span>REST · JAX-RS</span>
                </div>
                <div className="exam-module-connector"><i /><i /></div>
                <div className="exam-module exam-module-submit">
                  <span className="module-number">03</span>
                  <strong>Submission Management</strong>
                  <span>REST · MYSQL</span>
                </div>
              </div>
              <div className="exam-preview-footer">
                <span>THREE MODULES</span>
                <span>JAVA · XML · MAVEN</span>
              </div>
            </div>
            <div className="project-details">
              <p className="project-type">MODULAR JAVA EE WEB APPLICATION · COURSE PROJECT</p>
              <h3>ExamSubmissions</h3>
              <p>
                A multi-module web application for exam submissions, with a JSP-based
                frontend and separate search and submission-management services.
              </p>
              <ul className="project-highlights">
                <li>Structured the application as separate frontend, search, and submission-management modules.</li>
                <li>Built the frontend with JSP pages and Java servlets.</li>
                <li>Implemented search and submission-management services with RESTful JAX-RS APIs.</li>
                <li>Used MySQL persistence and XML processing in a Maven-based Java EE application.</li>
              </ul>
              <div className="project-stack" aria-label="Technologies used">
                {["Java EE", "JSP", "Servlets", "JAX-RS", "MySQL", "XML", "Maven"].map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
              <a
                className="text-link project-link"
                href="https://github.com/Zisanaotot/ExamSubmissions"
                target="_blank"
                rel="noreferrer"
              >
                View project on GitHub <Github size={15} />
              </a>
            </div>
          </article>
        </section>

        <section className="experience-section" id="experience">
          <div className="section-wrap">
            <SectionHeading
              eyebrow="WHERE I’VE MADE AN IMPACT"
              title={<>Experience <span className="muted-title">& research</span></>}
              copy="Building useful tools across industry and university research."
              className="experience-heading"
            />
            <div className="experience-list">
              {experience.map((job) => (
                <article className="experience-card" key={job.company}>
                  <div className="experience-meta">
                    <span className="experience-period">{job.period}</span>
                    <span className="experience-location">{job.location}</span>
                  </div>
                  <div className="experience-content">
                    <h3>{job.role}</h3>
                    <p className="experience-company">{job.company}</p>
                    <ul>
                      {job.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="section-wrap about-inner">
            <div className="about-label">
              <p className="eyebrow">ABOUT ALI</p>
              <img
                className="about-portrait"
                src="/ali-fares-profile.png"
                alt="Ali Fares"
                width="160"
                height="160"
              />
            </div>
            <div className="about-copy">
              <h2>Engineering with<br />a focus on <span>people.</span></h2>
              <p>
                I’m pursuing a Bachelor of Engineering in Software Engineering at
                Toronto Metropolitan University, with an expected graduation in 2028.
                I enjoy taking a problem from the first question through to a working
                product.
              </p>
              <p>
                At OPG, I work on tools that help employees and operational teams.
                In research, I built software for biomedical sensors and a shared
                equipment inventory. Those experiences taught me to value reliable
                systems, clear interfaces, and the people using them.
              </p>
              <div className="profile-links" aria-label="Contact and professional profile">
                <a href="/ali-fares-resume.pdf" download="Ali-Fares-Resume.pdf">
                  <FileDown size={17} /> <span>Download resume (PDF)</span> <ArrowUpRight size={14} />
                </a>
                <a href="mailto:fares8941@gmail.com">
                  <Mail size={17} /> <span>fares8941@gmail.com</span> <ArrowUpRight size={14} />
                </a>
                <a href="https://www.linkedin.com/in/ali-fares8941" target="_blank" rel="noreferrer">
                  <Linkedin size={17} /> <span>LinkedIn profile</span> <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
            <div className="education-aside">
              <div className="aside-rule" />
              <p className="eyebrow">EDUCATION</p>
              <h3>Toronto Metropolitan University</h3>
              <p className="degree">Bachelor of Engineering<br />Software Engineering</p>
              <p className="graduation">EXPECTED APRIL 2028</p>
              <div className="coursework">
                <span>SELECTED COURSEWORK</span>
                <p>Advanced Algorithms · Database Systems · Operating Systems · Software Design &amp; Architecture · Computer Organization</p>
              </div>
            </div>
          </div>
        </section>

        <section className="toolkit-section section-wrap" id="toolkit">
          <SectionHeading
            eyebrow="TOOLS I USE"
            title={<>A practical <span className="muted-title">toolkit</span></>}
            copy="From software and data to automation and visualization."
            className="toolkit-heading"
          />
          <div className="toolkit-content">
            <div className="toolkit-intro">
              <span className="toolkit-icon"><span>AF</span></span>
              <h3>Curious by nature.<br />Practical by design.</h3>
              <p>Languages, frameworks, and platforms from my software, research, and co-op work.</p>
            </div>
            <div className="skill-list">
              {skills.map((skill, index) => (
                <span className="skill-pill" key={skill}><span>{String(index + 1).padStart(2, "0")}</span>{skill}</span>
              ))}
            </div>
          </div>
        </section>

        <section className="interests-section" id="interests">
          <div className="section-wrap">
            <SectionHeading
              eyebrow="OFF THE CLOCK"
              title={<>A few other <span className="muted-title">interests</span></>}
              copy="A little of what I enjoy outside of building software."
              className="interests-heading"
            />
            <div className="interests-grid">
              {interests.map(({ title, copy, icon: Icon }) => (
                <article className="interest-card" key={title}>
                  <span className="interest-icon"><Icon size={20} strokeWidth={1.7} /></span>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark">AF</span><span>Ali Fares<span className="accent-dot">.</span></span>
        </a>
        <span className="footer-note">Building useful software in Toronto.</span>
        <a className="back-top" href="#home">BACK TO TOP <ArrowUpRight size={14} /></a>
        <span className="footer-copyright">© {new Date().getFullYear()} ALI FARES</span>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode><App /></React.StrictMode>
);
