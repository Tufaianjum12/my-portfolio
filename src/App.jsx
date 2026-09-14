import { useEffect, useMemo, useState } from "react";
import { profile, roles, skillGroups, projects, journey, services } from "./data";

function useTyping(words) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex];
    const speed = deleting ? 45 : 90;

    const timer = setTimeout(() => {
      if (!deleting) {
        const next = current.slice(0, text.length + 1);
        setText(next);
        if (next === current) setDeleting(true);
      } else {
        const next = current.slice(0, Math.max(0, text.length - 1));
        setText(next);
        if (!next) {
          setDeleting(false);
          setWordIndex((index) => (index + 1) % words.length);
        }
      }
    }, text === current && !deleting ? 1300 : speed);

    return () => clearTimeout(timer);
  }, [deleting, text, wordIndex, words]);

  return text;
}

function Reveal({ children, className = "", delay = 0 }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    const element = document.getElementById(`reveal-${delay}-${Math.random().toString(36).slice(2)}`);
    // Fallback: observe the wrapper created below.
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div
      className={`reveal ${visible ? "is-visible" : ""} ${className}`}
      style={{ "--reveal-delay": `${delay}ms` }}
      ref={(node) => {
        if (!node) return;
        const observer = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) {
              setVisible(true);
              observer.disconnect();
            }
          },
          { threshold: 0.1 }
        );
        observer.observe(node);
      }}
    >
      {children}
    </div>
  );
}

function SectionHeading({ eyebrow, title, text, align = "left" }) {
  return (
    <div className={`section-heading ${align === "center" ? "text-center mx-auto" : ""}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

function SocialLinks() {
  return (
    <div className="social-links">
      <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
        <i className="bi bi-github" />
      </a>
      <a href={profile.facebook} target="_blank" rel="noreferrer" aria-label="Facebook">
        <i className="bi bi-facebook" />
      </a>
      <a href={profile.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp">
        <i className="bi bi-whatsapp" />
      </a>
      <a href={`mailto:${profile.email}`} aria-label="Email">
        <i className="bi bi-envelope" />
      </a>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [showTop, setShowTop] = useState(false);
  const [formStatus, setFormStatus] = useState("");
  const typedRole = useTyping(roles);

  const navItems = useMemo(
    () => [
      ["home", "Home"],
      ["about", "About"],
      ["skills", "Skills"],
      ["projects", "Projects"],
      ["journey", "Journey"],
      ["contact", "Contact"]
    ],
    []
  );

  useEffect(() => {
    const sections = navItems.map(([id]) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.05, 0.2, 0.5] }
    );

    sections.forEach((section) => observer.observe(section));

    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [navItems]);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = form.get("name");
    const subject = encodeURIComponent(`Portfolio contact from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${form.get("email")}\n\n${form.get("message")}`
    );
    setFormStatus("Opening your email app…");
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="site-shell">
      <div className="noise" />
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="grid-bg" />

      <header className="navbar-wrap">
        <nav className="container navbar navbar-expand-lg">
          <button className="brand" onClick={() => scrollTo("home")} aria-label="Go to home">
            <span className="brand-mark">TA</span>
            <span>
              <strong>Tufail</strong>
              <small>Anjum</small>
            </span>
          </button>

          <button
            className={`mobile-toggle ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen((value) => !value)}
            aria-label="Toggle navigation"
          >
            <i className={`bi ${menuOpen ? "bi-x-lg" : "bi-list"}`} />
          </button>

          <div className={`nav-panel ${menuOpen ? "show" : ""}`}>
            <div className="nav-links">
              {navItems.map(([id, label]) => (
                <button
                  key={id}
                  className={active === id ? "active" : ""}
                  onClick={() => scrollTo(id)}
                >
                  {label}
                </button>
              ))}
            </div>
            <a className="btn btn-glow nav-cta" href={`mailto:${profile.email}`}>
              Let's Talk <i className="bi bi-arrow-up-right" />
            </a>
          </div>
        </nav>
      </header>

      <main>
        <section id="home" className="hero-section section-pad">
          <div className="container">
            <div className="row align-items-center g-5">
              <div className="col-lg-7">
                <Reveal>
                  <div className="availability">
                    <span className="pulse-dot" />
                    Open to learning, collaboration & future opportunities
                  </div>
                </Reveal>

                <Reveal delay={80}>
                  <p className="hero-kicker">SOFTWARE ENGINEERING • WEB • AI</p>
                  <h1 className="hero-title">
                    I build <span>digital products</span> with purpose.
                  </h1>
                </Reveal>

                <Reveal delay={150}>
                  <div className="typing-line">
                    <span>I'm Tufail Anjum — </span>
                    <strong>{typedRole}</strong><span className="cursor">|</span>
                  </div>
                  <p className="hero-copy">
                    Software Engineering student focused on modern frontend development,
                    full-stack applications and a long-term path into practical AI integration.
                    I learn by building, improving and shipping real projects.
                  </p>
                </Reveal>

                <Reveal delay={220}>
                  <div className="hero-actions">
                    <button className="btn btn-glow btn-lg" onClick={() => scrollTo("projects")}>
                      Explore My Work <i className="bi bi-arrow-down-right" />
                    </button>
                    <a
                      className="btn btn-outline-light-soft btn-lg"
                      href={profile.github}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <i className="bi bi-github" /> GitHub
                    </a>
                  </div>
                  <div className="hero-contact">
                    <a href={`mailto:${profile.email}`}><i className="bi bi-envelope" /> {profile.email}</a>
                    <a href={profile.whatsapp} target="_blank" rel="noreferrer">
                      <i className="bi bi-whatsapp" /> {profile.phoneDisplay}
                    </a>
                  </div>
                </Reveal>
              </div>

              <div className="col-lg-5">
                <Reveal delay={160} className="hero-visual-wrap">
                  <div className="hero-orbit">
                    <div className="orbit orbit-a" />
                    <div className="orbit orbit-b" />
                    <div className="orbit orbit-c" />
                    <div className="orbit-core">
                      <div className="hero-photo-frame">
                        <img
                          src={profile.image}
                          alt={`${profile.name} — Full Stack Developer`}
                          onError={(event) => {
                            event.currentTarget.style.display = "none";
                            event.currentTarget.nextElementSibling.style.display = "grid";
                          }}
                        />
                        <div className="hero-photo-fallback">TA</div>
                      </div>
                      <span className="core-role">FULL STACK<br />+ AI</span>
                    </div>
                    <div className="float-chip chip-react"><i className="bi bi-braces" /> React</div>
                    <div className="float-chip chip-js"><i className="bi bi-filetype-js" /> JavaScript</div>
                    <div className="float-chip chip-api"><i className="bi bi-diagram-3" /> API</div>
                    <div className="float-chip chip-ai"><i className="bi bi-stars" /> AI</div>
                  </div>
                </Reveal>
              </div>
            </div>

            <Reveal delay={300}>
              <div className="hero-stats row g-3">
                <div className="col-6 col-md-3">
                  <div className="stat-card"><strong>01</strong><span>Developer<br />Portfolio</span></div>
                </div>
                <div className="col-6 col-md-3">
                  <div className="stat-card"><strong>∞</strong><span>Learning &<br />Building</span></div>
                </div>
                <div className="col-6 col-md-3">
                  <div className="stat-card"><strong>5+</strong><span>Core<br />Directions</span></div>
                </div>
                <div className="col-6 col-md-3">
                  <div className="stat-card"><strong>AI</strong><span>Long-Term<br />Focus</span></div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="about" className="section-pad section-dark">
          <div className="container">
            <SectionHeading
              eyebrow="01 — ABOUT"
              title="A developer in progress, building toward something bigger."
              text="This portfolio is designed to grow with my career. The information is centralized so I can update projects, skills and experience without rebuilding the entire site."
            />

            <div className="row g-4 align-items-stretch">
              <div className="col-lg-7">
                <Reveal>
                  <div className="glass-card about-card h-100">
                    <div className="about-badge"><i className="bi bi-code-slash" /> Software Engineering</div>
                    <h3>From frontend foundations to full-stack + AI.</h3>
                    <p>
                      I'm <strong>{profile.name}</strong>, a Software Engineering student at{" "}
                      <strong>{profile.university}</strong>. My current focus is becoming genuinely
                      strong at JavaScript, React, Bootstrap and modern frontend development before
                      moving deeper into backend engineering and databases.
                    </p>
                    <p>
                      My long-term direction is a full-stack engineering path that connects
                      React-based products with Node.js/Express or Python/FastAPI backends,
                      PostgreSQL/MongoDB databases and practical AI features such as LLMs, RAG,
                      embeddings and tool calling.
                    </p>
                    <div className="about-points">
                      <span><i className="bi bi-check2-circle" /> Build before claiming</span>
                      <span><i className="bi bi-check2-circle" /> Learn deeply</span>
                      <span><i className="bi bi-check2-circle" /> Ship real projects</span>
                    </div>
                  </div>
                </Reveal>
              </div>

              <div className="col-lg-5">
                <Reveal delay={100}>
                  <div className="glass-card profile-card h-100">
                    <div className="profile-top">
                      <div className="profile-photo-small">
                        <img
                          src={profile.image}
                          alt={profile.name}
                          onError={(event) => {
                            event.currentTarget.style.display = "none";
                            event.currentTarget.nextElementSibling.style.display = "grid";
                          }}
                        />
                        <span>TA</span>
                      </div>
                      <div>
                        <h4>{profile.name}</h4>
                        <span>{profile.headline}</span>
                      </div>
                    </div>
                    <div className="photo-note">
                      <i className="bi bi-camera" />
                      <div>
                        <span>Developer-Profile</span>
                      </div>
                    </div>
                    <div className="profile-list">
                      <div><i className="bi bi-mortarboard" /><span>{profile.degree}<small>{profile.university}</small></span></div>
                      <div><i className="bi bi-geo-alt" /><span>Based in<small>{profile.location}</small></span></div>
                      <div><i className="bi bi-envelope" /><span>Email<small>{profile.email}</small></span></div>
                      <div><i className="bi bi-whatsapp" /><span>WhatsApp<small>{profile.phoneDisplay}</small></span></div>
                    </div>
                    <SocialLinks />
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="section-pad">
          <div className="container">
            <SectionHeading
              eyebrow="02 — SKILLS"
              title="A stack I can keep growing for years."
              text="I intentionally separate current foundations from the technologies I am moving toward. The goal is real competence, not a long list of buzzwords."
            />
            <div className="row g-4">
              {skillGroups.map((group, index) => (
                <div className="col-md-6 col-xl-4" key={group.title}>
                  <Reveal delay={index * 60}>
                    <div className="glass-card skill-card h-100">
                      <div className="icon-box"><i className={`bi ${group.icon}`} /></div>
                      <h3>{group.title}</h3>
                      <p>{group.description}</p>
                      <div className="skill-tags">
                        {group.skills.map((skill) => <span key={skill}>{skill}</span>)}
                      </div>
                    </div>
                  </Reveal>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-pad section-dark services-section">
          <div className="container">
            <SectionHeading
              eyebrow="03 — WHAT I BUILD"
              title="Practical software, not just tutorials."
              text="My portfolio is being shaped around projects that demonstrate how frontend, backend, databases and AI can work together."
            />
            <div className="row g-4">
              {services.map((service, index) => (
                <div className="col-md-4" key={service.title}>
                  <Reveal delay={index * 80}>
                    <div className="service-card h-100">
                      <div className="service-number">0{index + 1}</div>
                      <i className={`bi ${service.icon}`} />
                      <h3>{service.title}</h3>
                      <p>{service.text}</p>
                    </div>
                  </Reveal>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="section-pad">
          <div className="container">
            <SectionHeading
              eyebrow="04 — PROJECTS"
              title="The projects that will define my portfolio."
              text="Some are build targets rather than completed products. That distinction is intentional: I would rather show an honest roadmap than pretend a project is finished."
            />
            <div className="row g-4">
              {projects.map((project, index) => (
                <div className={`${project.featured ? "col-lg-6" : "col-lg-6"}`} key={project.title}>
                  <Reveal delay={index * 70}>
                    <article className={`project-card ${project.featured ? "featured" : ""}`}>
                      <div className="project-top">
                        <span className="project-number">{project.number}</span>
                        <span className="project-status">{project.status}</span>
                      </div>
                      <div className="project-icon"><i className={`bi ${project.icon}`} /></div>
                      <div className="project-category">{project.category}</div>
                      <h3>{project.title}</h3>
                      <p>{project.description}</p>
                      <div className="project-stack">
                        {project.stack.map((item) => <span key={item}>{item}</span>)}
                      </div>
                      <div className="project-arrow"><i className="bi bi-arrow-up-right" /></div>
                    </article>
                  </Reveal>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="journey" className="section-pad section-dark">
          <div className="container">
            <SectionHeading
              eyebrow="05 — JOURNEY"
              title="The roadmap behind the portfolio."
              text="The sequence is deliberate: master the frontend, understand how APIs and databases work, then use Python/FastAPI to build a bridge into AI."
            />
            <div className="journey">
              {journey.map((item, index) => (
                <Reveal key={item.step} delay={index * 50}>
                  <div className="journey-item">
                    <div className="journey-step">{item.step}</div>
                    <div className="journey-line" />
                    <div className="journey-content">
                      <span>STAGE {item.step}</span>
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section-pad education-section">
          <div className="container">
            <div className="education-banner">
              <div className="education-icon"><i className="bi bi-mortarboard-fill" /></div>
              <div>
                <span className="eyebrow">EDUCATION</span>
                <h2>{profile.degree}</h2>
                <p>{profile.university} • Pakistan</p>
              </div>
              <div className="education-mark">SE</div>
            </div>
          </div>
        </section>

        <section id="contact" className="section-pad section-dark contact-section">
          <div className="container">
            <div className="row g-5">
              <div className="col-lg-5">
                <SectionHeading
                  eyebrow="06 — CONTACT"
                  title="Let's build something meaningful."
                  text="For collaboration, freelance opportunities, internships or simply a developer-to-developer conversation, you can reach me directly."
                />
                <div className="contact-list">
                  <a href={`mailto:${profile.email}`} className="contact-item">
                    <span className="contact-icon"><i className="bi bi-envelope" /></span>
                    <span><small>Email</small>{profile.email}</span>
                    <i className="bi bi-arrow-up-right" />
                  </a>
                  <a href={profile.whatsapp} target="_blank" rel="noreferrer" className="contact-item">
                    <span className="contact-icon"><i className="bi bi-whatsapp" /></span>
                    <span><small>WhatsApp / Phone</small>{profile.phoneDisplay}</span>
                    <i className="bi bi-arrow-up-right" />
                  </a>
                  <a href={profile.github} target="_blank" rel="noreferrer" className="contact-item">
                    <span className="contact-icon"><i className="bi bi-github" /></span>
                    <span><small>GitHub</small>Tufaianjum12</span>
                    <i className="bi bi-arrow-up-right" />
                  </a>
                  <a href={profile.facebook} target="_blank" rel="noreferrer" className="contact-item">
                    <span className="contact-icon"><i className="bi bi-facebook" /></span>
                    <span><small>Facebook</small>Connect with me</span>
                    <i className="bi bi-arrow-up-right" />
                  </a>
                </div>
              </div>

              <div className="col-lg-7">
                <Reveal>
                  <form className="contact-form glass-card" onSubmit={handleSubmit}>
                    <div className="row g-3">
                      <div className="col-md-6">
                        <label>Your name</label>
                        <input name="name" required placeholder="Enter your name" />
                      </div>
                      <div className="col-md-6">
                        <label>Your email</label>
                        <input name="email" type="email" required placeholder="you@example.com" />
                      </div>
                      <div className="col-12">
                        <label>Message</label>
                        <textarea name="message" rows="6" required placeholder="Tell me what you'd like to build..." />
                      </div>
                      <div className="col-12 d-flex flex-wrap align-items-center gap-3">
                        <button className="btn btn-glow btn-lg" type="submit">
                          Send Message <i className="bi bi-send" />
                        </button>
                        {formStatus && <span className="form-status">{formStatus}</span>}
                      </div>
                    </div>
                  </form>
                </Reveal>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
          <div>
            <strong>Tufail Anjum</strong>
            <span> • Full Stack Developer in progress</span>
          </div>
          <div className="footer-social"><SocialLinks /></div>
          <span>© {new Date().getFullYear()} Tufail Anjum</span>
        </div>
      </footer>

      <button
        className={`back-top ${showTop ? "show" : ""}`}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
      >
        <i className="bi bi-arrow-up" />
      </button>
    </div>
  );
}

export default App;
