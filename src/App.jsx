// The whole page lives in this one component.
// Layout: a FIXED left sidebar + a SCROLLING right content area.
import { useEffect, useState } from "react";
import { projects } from "./data/projects.js"; // your project list (data)
import { socials } from "./data/social.js"; // your social links (data)

// ------------------------------------------------------------
// The two sections of the page. Listing them here in one array
// keeps the nav links and the scroll-spy logic perfectly in sync.
//   id    -> matches the section's HTML id (used for jump links)
//   num   -> the "01", "02" shown in the monospace label
//   label -> the word shown in the comment-style label
// ------------------------------------------------------------
const sections = [
  { id: "about", num: "01", label: "about" },
  { id: "projects", num: "02", label: "projects" },
];

// ------------------------------------------------------------
// Tiny icon component. Given a name, it returns the matching SVG.
// Using inline SVG means no icon library to install.
// ------------------------------------------------------------
function Icon({ name }) {
  if (name === "github") {
    return (
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <path
          fill="currentColor"
          d="M12 .5A11.5 11.5 0 0 0 .5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.34-1.3-1.7-1.3-1.7-1.06-.72.08-.71.08-.71 1.17.08 1.79 1.2 1.79 1.2 1.04 1.78 2.73 1.27 3.4.97.1-.76.4-1.27.74-1.56-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.2-1.5 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.69 5.41-5.25 5.69.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5Z"
        />
      </svg>
    );
  }
  if (name === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <path
          fill="currentColor"
          d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"
        />
      </svg>
    );
  }
  if (name === "email") {
    return (
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <path
          fill="currentColor"
          d="M2 4h20a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Zm10 7L3.5 6h17L12 11Zm0 2.2L3 7.3V18h18V7.3l-9 5.9Z"
        />
      </svg>
    );
  }
  return null; // unknown icon name -> draw nothing
}

// ------------------------------------------------------------
// One project card. Receives a single project object and shows it.
// ------------------------------------------------------------
function ProjectCard({ project }) {
  return (
    <a
      className="card"
      href={project.github}
      target="_blank" // open the repo in a new tab
      rel="noreferrer" // security best-practice for new-tab links
    >
      <h3 className="card-title">{project.name}</h3>
      <p className="card-desc">{project.description}</p>

      {/* tech tags -> outlined monospace pills */}
      <ul className="tags">
        {project.tech.map((tag) => (
          <li className="tag" key={tag}>
            {tag}
          </li>
        ))}
      </ul>
    </a>
  );
}

// ------------------------------------------------------------
// The main component.
// ------------------------------------------------------------
export default function App() {
  // Which section is currently in view — drives the nav highlight.
  const [activeSection, setActiveSection] = useState("about");

  // Scroll-spy: watch each <section> and update `activeSection`
  // whenever a new one scrolls into the middle of the screen.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // When a section is intersecting the viewport, mark it active.
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        // "-45% 0px -45% 0px" shrinks the trigger zone to a thin band
        // across the middle of the screen, so the highlight changes
        // when a section reaches the center rather than the top.
        rootMargin: "-45% 0px -45% 0px",
      }
    );

    // Start observing every section element.
    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    // Clean up when the component unmounts.
    return () => observer.disconnect();
  }, []);

  return (
    <div className="layout">
      {/* ---------------- LEFT: fixed sidebar ---------------- */}
      <header className="sidebar">
        <div className="intro">
          <h1 className="name">Dillon</h1>
          <p className="role">Aspiring developer &amp; builder</p>
          <p className="tagline">
            Self-taught, project-driven, mildly obsessed with what&apos;s
            coming next.
          </p>
        </div>

        {/* Section navigation — comment-style monospace labels */}
        <nav className="nav">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              // add the "active" class only to the current section's link
              className={
                "nav-link" +
                (activeSection === section.id ? " active" : "")
              }
            >
              <span className="nav-num">// {section.num}</span>
              <span className="nav-dash">—</span>
              <span className="nav-label">{section.label}</span>
            </a>
          ))}
        </nav>

        {/* Social links (data comes from social.js) */}
        <ul className="socials">
          {socials.map((social) => (
            <li key={social.label}>
              <a
                className="social-link"
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
              >
                <Icon name={social.icon} />
                <span>{social.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </header>

      {/* ---------------- RIGHT: scrolling content ---------------- */}
      <main className="content">
        {/* 01 — About */}
        <section id="about" className="section">
          <p className="section-label">// 01 — about</p>
          <div className="prose">
            <p>
              I&apos;m Dillon — a self-taught developer who learns by building.
              I like turning rough ideas into working things and figuring out
              how the pieces fit together along the way.
            </p>
            <p>
              This site is a living archive of what I&apos;m working on. It will
              grow as I do; check the projects below for the latest.
            </p>
          </div>
        </section>

        {/* 02 — Projects */}
        <section id="projects" className="section">
          <p className="section-label">// 02 — projects</p>
          <div className="cards">
            {/* Build one card per project in the data file */}
            {projects.map((project) => (
              <ProjectCard key={project.name} project={project} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
