import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  BrainCircuit,
  Database,
  Download,
  ExternalLink,
  FileText,
  Flame,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Wrench,
} from "lucide-react";
import {
  awards,
  contact,
  education,
  experience,
  highlights,
  projects,
  skills,
} from "./content.js";

const iconMap = [Flame, BrainCircuit, Database];

function App() {
  const route = window.location.pathname.replace(/^\/+|\/+$/g, "") || "home";

  if (route === "resume" || route === "my-resume") {
    return (
      <SiteFrame>
        <ResumePage />
      </SiteFrame>
    );
  }

  const project = projects.find((item) => item.slug === route);
  if (project) {
    return (
      <SiteFrame>
        <ProjectPage project={project} />
      </SiteFrame>
    );
  }

  return (
    <SiteFrame>
      <HomePage />
    </SiteFrame>
  );
}

function SiteFrame({ children }) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}

function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="/" aria-label="Benjamin L. Cohen home">
        <span>Benjamin L. Cohen</span>
      </a>
      <nav aria-label="Primary navigation">
        <a href="/#research">Research</a>
        <a href="/#projects">Projects</a>
        <a href="/resume">Resume</a>
        <a href="/#contact">Contact</a>
      </nav>
    </header>
  );
}

function HomePage() {
  return (
    <main>
      <section className="hero section">
        <div className="hero-copy">
          <p className="eyebrow">USC Aerospace and Mechanical Engineering</p>
          <h1>Combustion research, propulsion systems, and physics-informed machine learning.</h1>
          <p className="hero-lede">
            I am a Ph.D. student studying confined flame dynamics and data-driven methods for turning high-speed combustion video into useful physical fields.
          </p>
          <div className="hero-actions">
            <ButtonLink href="#research" icon={BookOpen}>
              View research
            </ButtonLink>
            <ButtonLink href="/resume" icon={FileText} variant="secondary">
              Resume
            </ButtonLink>
            <ButtonLink href={contact.linkedin} icon={Linkedin} variant="secondary">
              LinkedIn
            </ButtonLink>
          </div>
        </div>
        <figure className="portrait-frame">
          <img
            src="/assets/benjamin-cohen-usc.webp"
            alt="Benjamin L. Cohen at USC"
          />
          <figcaption>
            Ph.D. student in combustion, propulsion, and physics-informed machine learning.
          </figcaption>
        </figure>
      </section>

      <section className="section compact" aria-labelledby="focus-title">
        <div className="section-heading">
          <p className="eyebrow">Focus</p>
          <h2 id="focus-title">Current work</h2>
        </div>
        <div className="highlight-grid">
          {highlights.map((item, index) => {
            const Icon = iconMap[index];
            return (
              <article className="card" key={item.title}>
                <div className="card-icon" aria-hidden="true">
                  <Icon size={22} />
                </div>
                <p className="eyebrow">{item.label}</p>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section" id="research" aria-labelledby="research-title">
        <div className="section-heading split">
          <div>
            <p className="eyebrow">Research</p>
            <h2 id="research-title">Graduate research portfolio</h2>
          </div>
          <p>
            The rebuilt site keeps the USC and graduate research material front and center: clean-fuel combustion, PINNs, research data infrastructure, and technical publications.
          </p>
        </div>
        <div className="feature-row">
          <figure className="media-panel">
            <img
              src="/assets/hele-shaw-apparatus.webp"
              alt="Hele-Shaw apparatus for combustion experiments"
            />
            <figcaption>
              Hele-Shaw apparatus used to observe confined flame behavior.
            </figcaption>
          </figure>
          <div className="research-list">
            <TextBlock
              title="Clean-fuel flame experiments"
              text="Ammonia-hydrogen and dilute hydrogen mixtures are studied in confined quasi-2D geometry to understand flame propagation, instabilities, and extinction thresholds."
            />
            <TextBlock
              title="Physics-informed reconstruction"
              text="PINNs turn sparse and noisy video observations into continuous estimates of temperature, concentration, velocity, and brightness fields."
            />
            <TextBlock
              title="Scalable experimental workflows"
              text="Database and processing workflows make large high-speed video collections searchable, reproducible, and useful for downstream combustion modeling."
            />
          </div>
        </div>
      </section>

      <section className="section" id="projects" aria-labelledby="projects-title">
        <div className="section-heading">
          <p className="eyebrow">Projects</p>
          <h2 id="projects-title">Selected technical work</h2>
        </div>
        <ProjectGrid />
      </section>

      <section className="section resume-band" aria-labelledby="resume-title">
        <div>
          <p className="eyebrow">Resume</p>
          <h2 id="resume-title">USC research, engineering, and selected awards.</h2>
          <p>
            The resume section now emphasizes college, graduate research, engineering work, and current technical skills.
          </p>
        </div>
        <ButtonLink href="/resume" icon={GraduationCap}>
          Open resume
        </ButtonLink>
      </section>

      <ContactSection />
    </main>
  );
}

function ProjectGrid() {
  return (
    <div className="project-grid">
      {projects.map((project) => (
        <article className="project-card" key={project.slug}>
          {project.image ? (
            <img src={project.image} alt={project.imageAlt} />
          ) : (
            <div className="project-placeholder" aria-hidden="true">
              <Wrench size={36} />
            </div>
          )}
          <div className="project-card-body">
            <p className="eyebrow">{project.eyebrow}</p>
            <h3>{project.title}</h3>
            <p>{project.summary}</p>
            <div className="tag-row" aria-label={`${project.title} tags`}>
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <div className="link-row">
              {project.links.slice(0, 2).map((link) => (
                <InlineLink key={link.href} href={link.href}>
                  {link.label}
                </InlineLink>
              ))}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

function ResumePage() {
  return (
    <main className="page-shell">
      <BackLink />
      <section className="page-hero">
        <p className="eyebrow">Resume</p>
        <h1>Research, engineering, and technical experience.</h1>
        <p>
          Current professional profile centered on USC graduate research, engineering work, technical skills, and selected college/graduate recognition.
        </p>
      </section>

      <section className="resume-section" aria-labelledby="education-title">
        <h2 id="education-title">Education</h2>
        <div className="timeline">
          {education.map((item) => (
            <article className="timeline-item" key={`${item.school}-${item.meta}`}>
              <p className="eyebrow">{item.meta}</p>
              <h3>{item.school}</h3>
              <p>{item.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="resume-section" aria-labelledby="experience-title">
        <h2 id="experience-title">Experience</h2>
        <div className="experience-list">
          {experience.map((item) => (
            <article className="experience-card" key={item.role}>
              <div>
                <p className="eyebrow">{item.dates}</p>
                <h3>{item.role}</h3>
                <p className="muted">{item.org}</p>
              </div>
              <ul>
                {item.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="resume-section" aria-labelledby="skills-title">
        <h2 id="skills-title">Technical Skills</h2>
        <div className="skills-grid">
          {skills.map((group) => (
            <article className="card compact-card" key={group.group}>
              <h3>{group.group}</h3>
              <div className="tag-row">
                {group.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="resume-section" aria-labelledby="awards-title">
        <h2 id="awards-title">Selected Awards</h2>
        <ul className="award-list">
          {awards.map((award) => (
            <li key={award}>{award}</li>
          ))}
        </ul>
      </section>
    </main>
  );
}

function ProjectPage({ project }) {
  return (
    <main className="page-shell">
      <BackLink />
      <section className="page-hero project-page-hero">
        <div>
          <p className="eyebrow">{project.eyebrow}</p>
          <h1>{project.title}</h1>
          <p>{project.summary}</p>
          <div className="tag-row">
            {project.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </div>
        {project.image ? (
          <figure className="detail-media">
            <img src={project.image} alt={project.imageAlt} />
          </figure>
        ) : null}
      </section>

      <section className="project-detail-grid">
        <div className="detail-copy">
          <h2>Overview</h2>
          {project.details.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <aside className="detail-links" aria-label="Project links">
          <h2>Project links</h2>
          {project.links.map((link) => (
            <ButtonLink key={link.href} href={link.href} icon={ExternalLink} variant="secondary">
              {link.label}
            </ButtonLink>
          ))}
        </aside>
      </section>
    </main>
  );
}

function ContactSection() {
  return (
    <section className="section contact-section" id="contact" aria-labelledby="contact-title">
      <div>
        <p className="eyebrow">Contact</p>
        <h2 id="contact-title">Research conversations, collaborations, and opportunities.</h2>
      </div>
      <div className="contact-grid">
        <ContactLink icon={Mail} href={`mailto:${contact.email}`} label={contact.email} />
        <ContactLink icon={Phone} href={`tel:${contact.phone.replace(/\D/g, "")}`} label={contact.phone} />
        <ContactLink icon={Linkedin} href={contact.linkedin} label="LinkedIn" />
        <div className="contact-item">
          <MapPin size={20} aria-hidden="true" />
          <span>Los Angeles, California</span>
        </div>
      </div>
    </section>
  );
}

function ButtonLink({ href, icon: Icon, children, variant = "primary" }) {
  const external = /^https?:\/\//.test(href);
  return (
    <a
      className={`button ${variant}`}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
    >
      <Icon size={18} aria-hidden="true" />
      <span>{children}</span>
      {external ? <ArrowUpRight size={16} aria-hidden="true" /> : null}
    </a>
  );
}

function InlineLink({ href, children }) {
  const external = /^https?:\/\//.test(href);
  const pdf = href.endsWith(".pdf");
  const Icon = pdf ? Download : external ? ArrowUpRight : ExternalLink;
  return (
    <a href={href} target={external || pdf ? "_blank" : undefined} rel={external || pdf ? "noreferrer" : undefined}>
      <Icon size={16} aria-hidden="true" />
      <span>{children}</span>
    </a>
  );
}

function ContactLink({ icon: Icon, href, label }) {
  const external = /^https?:\/\//.test(href);
  return (
    <a className="contact-item" href={href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined}>
      <Icon size={20} aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}

function TextBlock({ title, text }) {
  return (
    <article className="text-block">
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}

function BackLink() {
  return (
    <a className="back-link" href="/">
      <ArrowLeft size={18} aria-hidden="true" />
      <span>Back home</span>
    </a>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <p>Benjamin L. Cohen</p>
      <nav aria-label="Footer navigation">
        <a href="/#research">Research</a>
        <a href="/#projects">Projects</a>
        <a href="/resume">Resume</a>
        <a href={`mailto:${contact.email}`}>Email</a>
      </nav>
    </footer>
  );
}

export default App;
