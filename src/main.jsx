import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Download, Github, Linkedin, Mail, Menu, X, ExternalLink } from "lucide-react";
import "./styles.css";

const BASE = "/anuj-shukla-portfolio";
const profile = {
  name: "Anuj Shukla",
  role: "AI / GenAI Engineer",
  location: "Bhopal, India",
  email: "anuj.shukla.bpl1@gmail.com",
  linkedin: "https://www.linkedin.com/in/anuj-shukla-988842196/",
  github: "https://github.com/ArtificialIntelligence-992",
  resume: `${BASE}/Anuj_Shukla_Resume.pdf`,
};

const skills = [
  ["01", "Python", "Backend / AI"], ["02", "Generative AI", "LLMs / Agents"], ["03", "RAG", "Retrieval"],
  ["04", "LangChain", "AI Framework"], ["05", "LangGraph", "Agentic AI"], ["06", "Azure OpenAI", "Cloud AI"],
  ["07", "FastAPI", "APIs"], ["08", "React.js", "Frontend"], ["09", "Node.js", "Backend"],
  ["10", "MongoDB", "Database"], ["11", "SQL", "Database"], ["12", "Docker", "DevOps"],
  ["13", "Git / GitHub", "Version Control"], ["14", "LLMOps", "AI Operations"], ["15", "Hugging Face", "ML"],
];

const projects = [
  { no: "01", title: "ResearchMind AI", type: "Agentic Research Platform", text: "A multi-agent research system built with LangGraph, combining planning, web search, RAG, analysis and writing into one automated workflow.", stack: "LangGraph · LangChain · ChromaDB · FastAPI · Ragas" },
  { no: "02", title: "Document AI Agent", type: "RAG / LLMOps", text: "A production-focused document assistant using hybrid retrieval, semantic search, re-ranking, observability and evaluation for reliable answers.", stack: "Python · BM25 · ChromaDB · LangSmith · CrossEncoder" },
  { no: "03", title: "MERN Applications", type: "Full-Stack Development", text: "A collection of full-stack applications with responsive React interfaces, REST APIs, authentication, MongoDB and reusable backend services.", stack: "React · Node.js · Express · MongoDB" },
];

const experience = {
  company: "Wipro",
  role: "Associate — Generative AI / LLMOps",
  period: "2025 — 2026",
  text: "Worked with production-oriented AI workflows, cloud-based RAG pipelines, FastAPI services and modern LLM tooling, collaborating across teams to build and maintain scalable solutions.",
};

function App() {
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const ids = ["home", "about", "skills", "projects", "experience", "contact"];
    const onScroll = () => {
      const current = ids.find((id) => {
        const el = document.getElementById(id);
        return el && window.scrollY >= el.offsetTop - 180 && window.scrollY < el.offsetTop + el.offsetHeight - 180;
      });
      if (current) setActive(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id) => {
    setMenu(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="site">
      <header className="topbar">
        <button className="wordmark" onClick={() => go("home")}>ANUJ<span>.</span></button>
        <nav className={menu ? "nav open" : "nav"}>
          {["home", "about", "skills", "projects", "experience", "contact"].map((id) => (
            <button className={active === id ? "active" : ""} key={id} onClick={() => go(id)}>{id}</button>
          ))}
          <a href={profile.resume} download className="resume-link">Resume <Download size={14} /></a>
        </nav>
        <button className="menu-button" onClick={() => setMenu(!menu)} aria-label="Toggle navigation">{menu ? <X /> : <Menu />}</button>
      </header>

      <main>
        <section id="home" className="hero section-shell">
          <div className="hero-meta"><span>PORTFOLIO / 2026</span><span>{profile.location}</span></div>
          <div className="hero-title-wrap">
            <motion.p className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>HELLO, I'M</motion.p>
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>{profile.name}</motion.h1>
            <motion.div className="hero-role" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .15 }}>
              <span>AI / GENAI ENGINEER</span><span className="slash">/</span><span>FULL-STACK DEVELOPER</span>
            </motion.div>
          </div>
          <div className="hero-bottom">
            <p>Building intelligent products at the intersection of <b>software engineering</b>, <b>Generative AI</b> and <b>cloud</b>.</p>
            <button className="circle-arrow" onClick={() => go("about")} aria-label="Scroll to about"><ArrowDownRight /></button>
            <a className="availability" href={`mailto:${profile.email}`}><i /> OPEN TO WORK <ArrowUpRight size={13} /></a>
          </div>
          <div className="hero-stamp">AS<br /><small>AI</small></div>
        </section>

        <section id="about" className="section-shell section-block">
          <div className="section-label"><span>01</span><span>ABOUT</span></div>
          <div className="about-layout">
            <h2>I turn ideas into <em>useful systems.</em></h2>
            <div className="about-copy"><p>I'm Anuj, an AI/ML and full-stack engineer focused on Generative AI, RAG, Agentic AI and production-ready web applications.</p><p>My work combines Python, modern LLM frameworks, cloud services and frontend engineering to build products that are practical, scalable and easy to use.</p><div className="facts"><a href={profile.resume} download>MCA / 2025 <ExternalLink size={12} /></a><a href={profile.resume} download>BCA AI & ML / 2023 <ExternalLink size={12} /></a><a href={profile.resume} download>ORACLE GENAI CERTIFIED <ExternalLink size={12} /></a></div></div>
          </div>
        </section>

        <section id="skills" className="section-shell section-block">
          <div className="section-label"><span>02</span><span>SKILLS</span></div>
          <div className="section-heading-row"><h2>My <em>toolbox.</em></h2><p>Technologies I use to design, build, ship and improve digital products.</p></div>
          <div className="skill-list">{skills.map(([no, name, type], i) => <a className="skill-row" href={profile.github} target="_blank" rel="noreferrer" key={name}><span>{no}</span><strong>{name}</strong><small>{type}</small><ArrowUpRight size={17} /></a>)}</div>
        </section>

        <section id="projects" className="section-shell section-block">
          <div className="section-label"><span>03</span><span>SELECTED WORK</span></div>
          <div className="section-heading-row"><h2>Things I've <em>built.</em></h2><span className="project-count">03 PROJECTS</span></div>
          <div className="project-grid">{projects.map((project, i) => <motion.a className="project-card" href={profile.github} target="_blank" rel="noreferrer" key={project.no} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .1 }}><div className="project-top"><span>{project.no}</span><ArrowUpRight /></div><p className="project-type">{project.type}</p><h3>{project.title}</h3><p className="project-text">{project.text}</p><div className="project-stack"><span>{project.stack}</span><span className="view-project">View on GitHub <ExternalLink size={14} /></span></div></motion.a>)}</div>
        </section>

        <section id="experience" className="section-shell section-block">
          <div className="section-label"><span>04</span><span>EXPERIENCE</span></div>
          <a className="experience-card" href={profile.linkedin} target="_blank" rel="noreferrer"><div><p className="eyebrow">{experience.period}</p><h2>{experience.role}</h2><h3>{experience.company}</h3></div><p>{experience.text}</p><div className="experience-mark">W.</div></a>
        </section>

        <section id="contact" className="contact section-shell">
          <div className="section-label"><span>05</span><span>CONTACT</span></div>
          <div className="contact-inner"><h2>Let's make<br /><em>something smart.</em></h2><div><p>Have an opportunity, project or idea? I'd love to hear about it.</p><a className="email" href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight /></a><div className="socials"><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a><a href={profile.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a><a href={profile.resume} download><Download size={17} /> Download CV</a></div></div></div>
        </section>
      </main>

      <footer className="footer section-shell"><a href={profile.linkedin} target="_blank" rel="noreferrer">© {new Date().getFullYear()} ANUJ SHUKLA</a><a href={profile.github} target="_blank" rel="noreferrer">AI / GENAI / SOFTWARE</a><a href={`mailto:${profile.email}`}>BHOPAL · INDIA</a></footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
