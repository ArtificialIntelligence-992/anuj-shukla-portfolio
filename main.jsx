import React from "react";
import { createRoot } from "react-dom/client";
import { motion } from "framer-motion";
import {
  ArrowUpRight, Github, Linkedin, Mail, Download, Sparkles,
  Code2, BrainCircuit, Database, Cloud, Menu, X, ExternalLink
} from "lucide-react";
import "./styles.css";

const profile = {
  name: "Anuj Shukla",
  role: "AI / Generative AI Engineer",
  intro:
    "I build intelligent, practical software with Python, LLMs, RAG and modern cloud technologies.",
  email: "YOUR_EMAIL@example.com",
  linkedin: "https://www.linkedin.com/",
  github: "https://github.com/",
  resume: "/Anuj_Shukla_Resume.pdf"
};

const skills = [
  "Python", "Generative AI", "LLMs", "RAG", "LangChain", "LangGraph",
  "FastAPI", "React.js", "JavaScript", "SQL", "Docker", "Git",
  "Azure OpenAI", "AWS", "CI/CD", "Prompt Engineering", "LLMOps"
];

const projects = [
  {
    number: "01",
    title: "GenAI Knowledge Assistant",
    tag: "RAG • LLM • Python",
    description:
      "A production-oriented knowledge assistant concept using retrieval-augmented generation to ground LLM responses in trusted documents.",
    stack: ["Python", "FastAPI", "LangChain", "RAG"],
    link: "#contact"
  },
  {
    number: "02",
    title: "LLM Workflow Automation",
    tag: "Agents • LangGraph",
    description:
      "A modular AI workflow architecture for routing tasks, calling tools and maintaining reliable multi-step execution.",
    stack: ["Python", "LangGraph", "LLMs", "APIs"],
    link: "#contact"
  },
  {
    number: "03",
    title: "Full-Stack AI Application",
    tag: "React • API • Cloud",
    description:
      "A modern web application pattern connecting a responsive React interface with scalable APIs and AI capabilities.",
    stack: ["React", "FastAPI", "Docker", "Cloud"],
    link: "#contact"
  }
];

const experience = [
  {
    company: "Wipro",
    role: "Associate — Google Project",
    period: "Professional Experience",
    text:
      "Worked in a fast-paced global environment involving high-volume data operations, analysis, reporting, quality assurance, risk analysis and process optimization."
  }
];

function Section({ id, eyebrow, title, children }) {
  return (
    <section id={id} className="section">
      <div className="section-head">
        <span>{eyebrow}</span>
        <h2>{title}</h2>
      </div>
      {children}
    </section>
  );
}

function App() {
  const [open, setOpen] = React.useState(false);

  const go = (id) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="app">
      <div className="noise" />
      <nav className="nav">
        <button className="brand" onClick={() => go("home")}>
          AS<span>.</span>
        </button>
        <div className={`nav-links ${open ? "open" : ""}`}>
          {["about", "skills", "work", "experience", "contact"].map((id) => (
            <button key={id} onClick={() => go(id)}>{id}</button>
          ))}
          <a href={profile.resume} download className="nav-resume">
            Resume <Download size={14} />
          </a>
        </div>
        <button className="menu" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      <main>
        <section id="home" className="hero">
          <div className="hero-grid" />
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .7 }}
          >
            <div className="availability"><i /> Available for opportunities</div>
            <p className="kicker">Hello, I'm</p>
            <h1>{profile.name}</h1>
            <h2>{profile.role}</h2>
            <p className="lead">{profile.intro}</p>
            <div className="hero-actions">
              <button className="primary" onClick={() => go("work")}>
                Explore my work <ArrowUpRight size={18} />
              </button>
              <a className="secondary" href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn <ExternalLink size={16} />
              </a>
            </div>
          </motion.div>

          <motion.div
            className="orb-wrap"
            initial={{ opacity: 0, scale: .85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: .15 }}
          >
            <div className="orb">
              <div className="orb-core"><BrainCircuit size={58} /></div>
              <span className="orbit orbit-a" />
              <span className="orbit orbit-b" />
              <span className="orbit orbit-c" />
            </div>
          </motion.div>
        </section>

        <Section id="about" eyebrow="01 / ABOUT" title="Building with intelligence in mind.">
          <div className="about-grid">
            <p className="big-copy">
              I'm an AI-focused software professional with an MCA background in
              AI & Data Analytics. I enjoy turning complex ideas into useful,
              maintainable applications.
            </p>
            <div className="about-card">
              <Sparkles size={22} />
              <p>
                My focus sits at the intersection of software engineering,
                Generative AI and data-driven problem solving.
              </p>
            </div>
          </div>
        </Section>

        <Section id="skills" eyebrow="02 / TOOLKIT" title="Technologies I work with.">
          <div className="skill-grid">
            {skills.map((skill, i) => (
              <motion.div
                className="skill"
                key={skill}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * .025 }}
              >
                <span>{String(i + 1).padStart(2, "0")}</span>
                <b>{skill}</b>
              </motion.div>
            ))}
          </div>
        </Section>

        <Section id="work" eyebrow="03 / SELECTED WORK" title="Projects with a purpose.">
          <div className="projects">
            {projects.map((p) => (
              <motion.article
                className="project"
                key={p.number}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
              >
                <div className="project-top">
                  <span>{p.number}</span>
                  <ArrowUpRight size={20} />
                </div>
                <p className="project-tag">{p.tag}</p>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <div className="chips">{p.stack.map(s => <span key={s}>{s}</span>)}</div>
              </motion.article>
            ))}
          </div>
        </Section>

        <Section id="experience" eyebrow="04 / EXPERIENCE" title="Where I've contributed.">
          <div className="timeline">
            {experience.map((e) => (
              <article className="timeline-item" key={e.company}>
                <div className="timeline-dot" />
                <div>
                  <p className="muted">{e.period}</p>
                  <h3>{e.role}</h3>
                  <h4>{e.company}</h4>
                  <p>{e.text}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="education">
            <div><span>Education</span><b>MCA — AI & Data Analytics</b><small>RGPV / LNCT Bhopal • 2025</small></div>
            <div><span>Education</span><b>BCA — AI & ML</b><small>LNCT University, Bhopal • 2023</small></div>
            <div><span>Certification</span><b>Oracle Certified Generative AI Professional</b><small>Oracle</small></div>
          </div>
        </Section>

        <section id="contact" className="contact">
          <div>
            <p className="kicker">05 / CONTACT</p>
            <h2>Let's build something<br /><em>intelligent.</em></h2>
            <p className="contact-copy">
              Open to AI, GenAI and software engineering opportunities across India.
            </p>
          </div>
          <div className="contact-actions">
            <a className="primary" href={`mailto:${profile.email}`}>
              <Mail size={18} /> Email me
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer"><Github /> GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin /> LinkedIn</a>
          </div>
        </section>
      </main>

      <footer>
        <span>© {new Date().getFullYear()} Anuj Shukla</span>
        <span>Designed & built with React.</span>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
