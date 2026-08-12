import React from "react";
import { createRoot } from "react-dom/client";
import { motion } from "framer-motion";
import { ArrowUpRight, Github, Linkedin, Mail, Download, Sparkles, BrainCircuit, Menu, X, ExternalLink } from "lucide-react";
import "./styles.css";

const profile = {
  name: "Anuj Shukla",
  role: "AI/ML & Full-Stack Engineer",
  intro: "I build production-ready AI systems, RAG pipelines, full-stack applications, and cloud-native solutions with Python, LLMs, and modern DevOps practices.",
  email: "anuj.shukla.bpl1@gmail.com",
  linkedin: "https://www.linkedin.com/in/anuj-shukla-988842196/",
  github: "https://github.com/ArtificialIntelligence-992",
  resume: "/Anuj_Shukla_Resume.pdf"
};

const skills = ["Python", "Generative AI", "LLMs", "RAG", "LangChain", "LangGraph", "Azure OpenAI", "Azure AI Search", "FastAPI", "React.js", "Node.js", "Express", "MongoDB", "SQL", "Docker", "Git", "GitHub", "CI/CD", "Hugging Face", "ChromaDB", "FAISS", "BM25", "Ragas", "LangSmith", "Langfuse", "Prompt Engineering", "LLMOps", "AWS"];

const projects = [
  { number: "01", title: "ResearchMind AI", tag: "LangGraph • RAG • Agentic AI", description: "A 5-agent LangGraph research system using Planner, parallel WebSearch + RAG, Analyst and Writer stages, reducing end-to-end research time from hours to under 60 seconds.", stack: ["LangGraph", "LangChain", "ChromaDB", "FastAPI", "Ragas"] },
  { number: "02", title: "Document AI Agent", tag: "RAG • Hybrid Search • LLMOps", description: "A production-grade document agent using BM25 + semantic retrieval, CrossEncoder re-ranking, ChromaDB and LangSmith tracing for observable AI workflows.", stack: ["Python", "LangGraph", "BM25", "ChromaDB"] },
  { number: "03", title: "MERN Applications", tag: "React • Node • MongoDB", description: "Full-stack applications including an e-commerce platform, Airbnb clone, Food and Quote apps, with secure authentication, REST APIs and dynamic React interfaces.", stack: ["React", "Node.js", "Express", "MongoDB"] }
];

const experience = [{ company: "Wipro", role: "Associate — Generative AI & LLMOps Engineer", period: "Sep 2025 — Feb 2026", text: "Deployed and maintained cloud-based RAG pipelines on Azure, hardened LLM inference APIs with FastAPI security controls, and built production-grade Agentic AI systems with LangGraph, hybrid retrieval, ChromaDB, LangSmith, and Ragas." }];

function Section({ id, eyebrow, title, children }) { return <section id={id} className="section"><div className="section-head"><span>{eyebrow}</span><h2>{title}</h2></div>{children}</section>; }

function App() {
  const [open, setOpen] = React.useState(false);
  const go = (id) => { setOpen(false); document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); };
  return <div className="app"><div className="noise" />
    <nav className="nav"><button className="brand" onClick={() => go("home")}>AS<span>.</span></button>
      <div className={`nav-links ${open ? "open" : ""}`}>{["about", "skills", "work", "experience", "contact"].map(id => <button key={id} onClick={() => go(id)}>{id}</button>)}<a href={profile.resume} download className="nav-resume">Resume <Download size={14} /></a></div>
      <button className="menu" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X /> : <Menu />}</button>
    </nav>
    <main>
      <section id="home" className="hero"><div className="hero-grid" />
        <motion.div className="hero-copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
          <div className="availability"><i /> Available for opportunities</div><p className="kicker">Hello, I'm</p><h1>{profile.name}</h1><h2>{profile.role}</h2><p className="lead">{profile.intro}</p>
          <div className="hero-actions"><button className="primary" onClick={() => go("work")}>Explore my work <ArrowUpRight size={18} /></button><a className="secondary" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ExternalLink size={16} /></a></div>
        </motion.div>
        <motion.div className="orb-wrap" initial={{ opacity: 0, scale: .85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: .15 }}><div className="orb"><div className="orb-core"><BrainCircuit size={58} /></div><span className="orbit orbit-a" /><span className="orbit orbit-b" /><span className="orbit orbit-c" /></div></motion.div>
      </section>
      <Section id="about" eyebrow="01 / ABOUT" title="Building with intelligence in mind."><div className="about-grid"><p className="big-copy">I'm an AI/ML and full-stack engineer with production experience in Generative AI, RAG, cloud deployment and modern web development.</p><div className="about-card"><Sparkles size={22} /><p>My focus sits at the intersection of software engineering, Agentic AI, LLMOps and cloud-native application development.</p></div></div></Section>
      <Section id="skills" eyebrow="02 / TOOLKIT" title="Technologies I work with."><div className="skill-grid">{skills.map((skill, i) => <motion.div className="skill" key={skill} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .025 }}><span>{String(i + 1).padStart(2, "0")}</span><b>{skill}</b></motion.div>)}</div></Section>
      <Section id="work" eyebrow="03 / SELECTED WORK" title="Projects with a purpose."><div className="projects">{projects.map(p => <motion.article className="project" key={p.number} whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 260, damping: 20 }}><div className="project-top"><span>{p.number}</span><ArrowUpRight size={20} /></div><p className="project-tag">{p.tag}</p><h3>{p.title}</h3><p>{p.description}</p><div className="chips">{p.stack.map(s => <span key={s}>{s}</span>)}</div></motion.article>)}</div></Section>
      <Section id="experience" eyebrow="04 / EXPERIENCE" title="Where I've contributed."><div className="timeline">{experience.map(e => <article className="timeline-item" key={e.company}><div className="timeline-dot" /><div><p className="muted">{e.period}</p><h3>{e.role}</h3><h4>{e.company}</h4><p>{e.text}</p></div></article>)}</div><div className="education"><div><span>Education</span><b>MCA — 79.20%</b><small>Rajiv Gandhi Proudyogiki Vishwavidyalaya • 2025</small></div><div><span>Education</span><b>BCA — AI & Data Analytics • 85%</b><small>LNCT University, Bhopal • 2023</small></div><div><span>Certification</span><b>Oracle Cloud Infrastructure 2025 Generative AI Professional</b><small>Oracle • Jul 2025</small></div></div></Section>
      <section id="contact" className="contact"><div><p className="kicker">05 / CONTACT</p><h2>Let's build something<br /><em>intelligent.</em></h2><p className="contact-copy">Open to AI, GenAI and software engineering opportunities across India.</p></div><div className="contact-actions"><a className="primary" href={`mailto:${profile.email}`}><Mail size={18} /> Email me</a><a href={profile.github} target="_blank" rel="noreferrer"><Github /> GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin /> LinkedIn</a></div></section>
    </main><footer><span>© {new Date().getFullYear()} Anuj Shukla</span><span>Designed & built with React.</span></footer>
  </div>;
}
createRoot(document.getElementById("root")).render(<App />);
