import { useState } from "react";
import photo from "./assets/photo.jpg";
import {
  profile,
  projects,
  skillGroups,
  softSkills,
  freelance,
  certification,
  education,
} from "./data.js";

const nav = [
  ["projects", "Projects"],
  ["skills", "Skills"],
  ["experience", "Design work"],
  ["education", "Education"],
  ["contact", "Contact"],
];

function Tags({ items }) {
  return (
    <ul className="tags">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

function Section({ id, title, className, children }) {
  return (
    <section id={id} className={className}>
      <h2>{title}</h2>
      <div className="body">{children}</div>
    </section>
  );
}

function Item({ title, when, children }) {
  return (
    <article className="item">
      <header>
        <h3>{title}</h3>
        <span className="when">{when}</span>
      </header>
      {children}
    </article>
  );
}

function TopBar() {
  return (
    <div className="bar">
      
      <nav aria-label="Sections">
        {nav.map(([id, label]) => (
          <a key={id} href={`#${id}`}>
            {label}
          </a>
        ))}
      </nav>
    </div>
  );
}

function Hero() {
  return (
    <header className="hero">
      <div>
        <div className="eyebrow">{profile.eyebrow}</div>
        <h1>
          {profile.firstNames} <em>{profile.lastName}</em>
        </h1>
        <p className="lead">{profile.lead}</p>
        <div className="actions">
          <a className="btn" href="#projects">
            See my projects
          </a>
          <a className="btn ghost" href="#contact">
            Get in touch
          </a>
        </div>
      </div>
      <figure className="portrait">
        <img src={photo} alt={profile.photoAlt} width="320" height="400" />
      </figure>
    </header>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard blocked: the email is visible and selectable above */
    }
  }

  return (
    <Section id="contact" title="Contact" className="contact">
      <p>{profile.contactNote}</p>
      <a className="big" href={`mailto:${profile.email}`}>
        {profile.email}
      </a>
      <div className="row">
        <span>{profile.phone}</span>
        <span>{profile.location}</span>
      </div>
      <div>
        <button className="btn ghost" type="button" onClick={copy}>
          {copied ? "Copied" : "Copy email"}
        </button>
      </div>
    </Section>
  );
}

export default function App() {
  return (
    <div className="page">
      <TopBar />
      <Hero />

      <Section id="about" title="About">
        <p>{profile.about}</p>
      </Section>

      <Section id="projects" title="Projects">
        {projects.map((p) => (
          <Item key={p.title} title={p.title} when={p.when}>
            {p.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
            {(p.link || p.repo) && (
              <p>
                {p.link && (
                  <a href={p.link} target="_blank" rel="noreferrer">
                    Live site
                  </a>
                )}{" "}
                {p.repo && (
                  <a href={p.repo} target="_blank" rel="noreferrer">
                    Code
                  </a>
                )}
              </p>
            )}
          </Item>
        ))}
      </Section>

      <Section id="skills" title="Skills">
        <div className="skillgrid">
          {skillGroups.map((g) => (
            <div className="group" key={g.group}>
              <h3>{g.group}</h3>
              <Tags items={g.items} />
            </div>
          ))}
        </div>
        <div className="group">
          <h3>Soft skills</h3>
          <Tags items={softSkills} />
        </div>
      </Section>

      <Section id="experience" title="Freelance design">
        <ul className="plain">
          {freelance.map((f) => (
            <li key={f.text}>
              <span>{f.text}</span>
              <span>{f.when}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="certification" title="Certification">
        <Item title={certification.title} when={certification.when}>
          <p>{certification.text}</p>
        </Item>
      </Section>

      <Section id="education" title="Education">
        <Item title={education.school} when={education.when}>
          <p>{education.text}</p>
        </Item>
      </Section>

      <Contact />

      <footer>
        {profile.name} · {new Date().getFullYear()}
      </footer>
    </div>
  );
}
