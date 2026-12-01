import { useState } from "react";
import { education, profile, project, stackGroups } from "./data";

const Icon = ({ name, className = "" }) => (
  <i className={`bi ${name} ${className}`} aria-hidden="true" />
);

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    ["about", "About"],
    ["stack", "Tech Stack"],
    ["project", "Project"],
    ["education", "Education"],
    ["contact", "Contact"],
  ];

  return (
    <header className="site-header">
      <nav className="nav-container container" aria-label="Main navigation">
        <a className="brand" href="#home" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark">TA</span>
          <span>Tufail<span className="brand-dot">.</span></span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <Icon name={menuOpen ? "bi-x-lg" : "bi-list"} />
        </button>

        <div className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
          <a className="nav-contact" href={`mailto:${profile.email}`} onClick={() => setMenuOpen(false)}>
            Let's talk <Icon name="bi-arrow-up-right" />
          </a>
        </div>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero section" id="home">
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="availability">
            <span className="availability-dot" />
            Software Engineering Student · Developer
          </div>

          <p className="eyebrow">HELLO, I'M TUFAIL ANJUM</p>
          <h1>
            Building useful
            <span className="accent-text"> digital experiences.</span>
          </h1>
          <p className="hero-description">
            I'm a Full-Stack Developer focused on building modern web
            applications with React, Python, FastAPI and PostgreSQL.
            I enjoy turning ideas into practical software.
          </p>

          <div className="hero-actions">
            <a className="button button-primary" href="#project">
              Explore my project <Icon name="bi-arrow-down-right" />
            </a>
            <a className="button button-secondary" href={profile.github} target="_blank" rel="noreferrer">
              <Icon name="bi-github" /> GitHub
            </a>
          </div>

          <div className="hero-links">
            <a href={`mailto:${profile.email}`}>
              <Icon name="bi-envelope" /> {profile.email}
            </a>
            <span><Icon name="bi-geo-alt" /> {profile.location}</span>
          </div>
        </div>

        <div className="hero-visual" aria-label="Developer profile">
          <div className="visual-glow" />
          <div className="profile-frame">
            <img
              src="/profile.jfif"
              alt="Portrait of Tufail Anjum"
              onError={(event) => {
                event.currentTarget.style.display = "none";
                event.currentTarget.nextElementSibling.style.display = "grid";
              }}
            />
            <div className="profile-fallback">TA</div>
          </div>
          <div className="floating-card floating-card-top">
            <Icon name="bi-code-slash" />
            <span>Full-Stack Development</span>
          </div>
          <div className="floating-card floating-card-bottom">
            <span className="mini-dot" />
            <span>Building & learning</span>
          </div>
          <div className="visual-caption">
            <span>BASED IN</span>
            <strong>Pakistan</strong>
          </div>
        </div>
      </div>
      <div className="hero-bottom container">
        <span>SCROLL TO EXPLORE</span>
        <span className="scroll-line" />
      </div>
    </section>
  );
}

function SectionTitle({ number, label, title, description }) {
  return (
    <div className="section-title">
      <p className="eyebrow"><span>{number}</span> / {label}</p>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

function About() {
  return (
    <section className="section section-muted" id="about">
      <div className="container">
        <SectionTitle
          number="01"
          label="ABOUT ME"
          title="Focused on building software that matters."
          description="A little about my background, interests and approach to software development."
        />

        <div className="about-grid">
          <div className="about-copy">
            <p>
              I'm <strong>{profile.name}</strong>, a Software Engineering
              student at {profile.university}. My work is centered on
              full-stack application development, from frontend interfaces
              to backend APIs and databases.
            </p>
            <p>
              I enjoy learning by building real applications, solving
              engineering problems and improving software through testing,
              iteration and practical experience.
            </p>
            <p>
              My current focus is strengthening my skills across the
              React and Python ecosystem while continuing to develop
              reliable, maintainable applications.
            </p>
            <a className="text-link" href={profile.linkedin} target="_blank" rel="noreferrer">
              Connect on LinkedIn <Icon name="bi-arrow-up-right" />
            </a>
          </div>

          <aside className="about-card">
            <div className="about-card-icon"><Icon name="bi-mortarboard" /></div>
            <span className="card-label">CURRENTLY STUDYING</span>
            <h3>{profile.degree}</h3>
            <p>{profile.university}</p>
            <div className="about-card-divider" />
            <span className="card-label">PROFESSIONAL FOCUS</span>
            <strong>Full-Stack Application Development</strong>
          </aside>
        </div>
      </div>
    </section>
  );
}

function TechStack() {
  return (
    <section className="section" id="stack">
      <div className="container">
        <SectionTitle
          number="02"
          label="TECH STACK"
          title="Tools I use to build."
          description="The technologies I work with across frontend, backend, databases, infrastructure and testing."
        />

        <div className="stack-grid">
          {stackGroups.map((group, index) => (
            <article className="stack-card" key={group.title}>
              <div className="stack-card-top">
                <span className="stack-icon"><Icon name={group.icon} /></span>
                <span className="stack-index">0{index + 1}</span>
              </div>
              <h3>{group.title}</h3>
              <p>{group.description}</p>
              <div className="technology-list">
                {group.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Project() {
  const desktopScreenshots = [
    { file: "desktop-02.png", label: "Desktop view 02" },
    { file: "desktop-03.png", label: "Desktop view 03" },
    { file: "desktop-04.png", label: "Desktop view 04" },
  ];

  const mobileScreenshots = [
    { file: "mobile-01.png", label: "Mobile view 01" },
    { file: "mobile-02.png", label: "Mobile view 02" },
    { file: "mobile-03.png", label: "Mobile view 03" },
    { file: "mobile-04.png", label: "Mobile view 04" },
  ];

  const screenshotPath = (file) =>
    `/WipeMovie_Screenshots/${file}`;

  return (
    <section className="section section-muted" id="project">
      <div className="container">
        <SectionTitle
          number="03"
          label="FEATURED PROJECT"
          title="One project. Built with purpose."
          description="A real application that brings together the technologies and engineering skills I have been developing."
        />

        <article className="project-card">
          <div className="project-gallery">
            <div className="gallery-heading">
              <div>
                <span className="gallery-eyebrow">PROJECT PREVIEW</span>
                <h3>WipeMovie in action</h3>
              </div>
              <span className="gallery-live"><span /> Live application</span>
            </div>

            <a
              className="desktop-featured"
              href={screenshotPath("desktop-01.png")}
              target="_blank"
              rel="noreferrer"
              aria-label="Open full-size WipeMovie desktop screenshot"
            >
              <img
                src={screenshotPath("desktop-01.png")}
                alt="WipeMovie desktop interface screenshot"
                loading="lazy"
              />
              <span className="image-open-hint">
                <Icon name="bi-arrows-fullscreen" /> View full size
              </span>
            </a>

            <div className="gallery-label">DESKTOP EXPERIENCE</div>

            <div className="desktop-gallery">
              {desktopScreenshots.map((screenshot) => (
                <a
                  className="desktop-thumbnail"
                  href={screenshotPath(screenshot.file)}
                  target="_blank"
                  rel="noreferrer"
                  key={screenshot.file}
                  aria-label={`Open full-size ${screenshot.label}`}
                >
                  <img
                    src={screenshotPath(screenshot.file)}
                    alt={`WipeMovie ${screenshot.label}`}
                    loading="lazy"
                  />
                </a>
              ))}
            </div>

            <div className="gallery-label mobile-gallery-label">
              MOBILE EXPERIENCE
            </div>

            <div className="mobile-gallery">
              {mobileScreenshots.map((screenshot) => (
                <a
                  className="mobile-thumbnail"
                  href={screenshotPath(screenshot.file)}
                  target="_blank"
                  rel="noreferrer"
                  key={screenshot.file}
                  aria-label={`Open full-size ${screenshot.label}`}
                >
                  <img
                    src={screenshotPath(screenshot.file)}
                    alt={`WipeMovie ${screenshot.label}`}
                    loading="lazy"
                  />
                </a>
              ))}
            </div>
          </div>

          <div className="project-details">
            <div className="project-meta">
              <span>01 / PERSONAL PROJECT</span>
              <span className="live-label"><span /> Live project</span>
            </div>
            <h3>{project.name}</h3>
            <p className="project-category">{project.category}</p>
            <p className="project-description">{project.description}</p>

            <h4>Key features</h4>
            <ul className="feature-list">
              {project.features.map((feature) => (
                <li key={feature}><Icon name="bi-check2" /> {feature}</li>
              ))}
            </ul>

            <h4>Technology</h4>
            <div className="technology-list project-technologies">
              {project.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>

            <div className="project-actions">
              <a className="button button-primary" href={project.liveUrl} target="_blank" rel="noreferrer">
                Live project <Icon name="bi-arrow-up-right" />
              </a>
              <a className="button button-secondary" href={project.showcaseUrl} target="_blank" rel="noreferrer">
                <Icon name="bi-github" /> GitHub showcase
              </a>
            </div>
          </div>
        </article>

        <p className="project-note">
          The public GitHub showcase contains selected project materials.
          The complete application source code is maintained separately.
        </p>
      </div>
    </section>
  );
}
function Education() {
  return (
    <section className="section" id="education">
      <div className="container">
        <SectionTitle
          number="04"
          label="EDUCATION"
          title="Learning the foundations."
          description="My academic background in software engineering."
        />
        <div className="education-card">
          <div className="education-icon"><Icon name="bi-mortarboard" /></div>
          <div>
            <span className="card-label">UNDERGRADUATE DEGREE</span>
            <h3>{education.degree}</h3>
            <p>{education.institution}</p>
            <span className="education-location"><Icon name="bi-geo-alt" /> {education.location}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <div className="container contact-inner">
        <div>
          <p className="eyebrow">05 / GET IN TOUCH</p>
          <h2>Have an idea?<br /><span className="accent-text">Let's connect.</span></h2>
          <p className="contact-description">
            I'm open to meaningful conversations, collaboration and
            opportunities to grow as a software developer.
          </p>
          <a className="button button-primary" href={`mailto:${profile.email}`}>
            Get in touch <Icon name="bi-arrow-up-right" />
          </a>
        </div>
        <div className="contact-links">
          <a href={`mailto:${profile.email}`}>
            <span><Icon name="bi-envelope" /> Email</span>
            <strong>{profile.email}</strong>
            <Icon name="bi-arrow-up-right" />
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer">
            <span><Icon name="bi-github" /> GitHub</span>
            <strong>Tufaianjum12</strong>
            <Icon name="bi-arrow-up-right" />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            <span><Icon name="bi-linkedin" /> LinkedIn</span>
            <strong>Connect with me</strong>
            <Icon name="bi-arrow-up-right" />
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <a className="brand" href="#home">
          <span className="brand-mark">TA</span>
          <span>Tufail<span className="brand-dot">.</span></span>
        </a>
        <span>Designed & built by {profile.name}</span>
        <span>© {new Date().getFullYear()} All rights reserved.</span>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <TechStack />
        <Project />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
