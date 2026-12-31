import { useEffect, useState } from "react";
import "./App.css";


// ========================================
// PERSONAL INFORMATION
// ========================================

const profile = {
  name: "Sanyami Naik",
  role: "Software Engineer",
  location: "Chicago, Illinois",
  github: "https://github.com/Sanyami-Naik",
  linkedin: "https://www.linkedin.com/in/sanyaminaik/",
  email: "nsanyami@gmail.com",
  resume: "/resume.pdf",
};

// ========================================
// SELECTED ACHIEVEMENTS
// ========================================

const achievements = [
  {
    value: "3+",
    label: "Years of Experience",
    detail: "Software engineering",
  },
  {
    value: "50%",
    label: "Faster Troubleshooting",
    detail: "AWS CloudWatch log analysis",
  },
  {
    value: "20%",
    label: "Faster Onboarding",
    detail: "FinTech lending workflows",
  },
  {
    value: "10K+",
    label: "Users Supported",
    detail: "Credit-score API integration",
  },
];

// ========================================
// EXPERIENCE
// ========================================

const experience = [
  {
    id: "idlexperts",
    company: "Idlexperts",
    role: "Product Design Engineer — AI Code Evaluation",
    date: "Sep 2026 — Present",
    location: "Remote",
    details: [
      "Design and validate Java, Spring Boot, and Python coding assessments for AI-based evaluation workflows.",
      "Review AI-generated code for correctness, reliability, edge cases, and task compliance.",
      "Perform debugging, sandbox testing, and root-cause analysis using Cursor, VS Code, and SSH-based environments.",
      "Document technical findings and improve assessment quality through structured code reviews.",
    ],
    stack: [
      "Java",
      "Python",
      "AI Evaluation",
      "Cursor",
      "Code Review",
    ],
  },
  {
    id: "bmo-ny",
    company: "BMO Financial Group",
    role: "Java Software Developer Intern",
    date: "Sep 2025 — Dec 2025",
    location: "New York, NY",
    details: [
      "Developed Java 17 and Spring Boot REST APIs across a 10+ microservice architecture, using Spring Security, JWT, and SQL.",
      "Built an AWS CloudWatch log analyzer with UUID-based request tracing for 10K+ log events, reducing troubleshooting time by approximately 50%.",
      "Enhanced financial blotter APIs supporting 500+ records with SQL joins, pagination, filtering, and DTOs.",
      "Developed GraphQL queries that reduced frontend API calls by 15%.",
      "Automated Maven builds and SQL deployments across AWS environments using Jenkins CI/CD pipelines.",
    ],
    stack: [
      "Java 17",
      "Spring Boot",
      "AWS",
      "Jenkins",
      "SQL",
      "GraphQL",
      "JWT",
    ],
  },
  {
    id: "bmo-chicago",
    company: "BMO Financial Group",
    role: "Cybersecurity Developer Intern",
    date: "Jun 2025 — Aug 2025",
    location: "Chicago, IL",
    details: [
      "Developed a Python and PyYAML scanner to validate GitHub Actions configurations, identifying 8+ security misconfiguration patterns.",
      "Automated CI/CD security checks with approximately 10-second scanning per YAML file.",
      "Built a Django, Streamlit, and Pandas reconciliation application for Excel/CSV matching and exception reporting.",
      "Containerized and deployed the reconciliation tool using Docker and Hugging Face Spaces.",
      "Applied STRIDE, OWASP Top 10, and SAST/DAST/SCA principles to security reviews.",
    ],
    stack: [
      "Python",
      "PyYAML",
      "Django",
      "Streamlit",
      "Docker",
      "Cybersecurity",
    ],
  },
  {
    id: "coditas",
    company: "Coditas Solutions LLP",
    role: "Software Engineer",
    date: "Jun 2022 — Aug 2024",
    location: "Pune, India",
    details: [
      "Developed Java and Spring Boot microservices and REST APIs for FinTech lending and healthcare applications.",
      "Integrated Signzy KYC and CIBIL credit-score APIs using Feign clients, reducing onboarding time by 20% and supporting 10K+ users.",
      "Automated PostgreSQL database migrations using Liquibase and Flyway, reducing setup time by 30%.",
      "Developed 200+ JUnit, Mockito, and Postman tests, maintaining over 80% test coverage.",
      "Implemented ELK-based production monitoring and resolved 60+ SonarLint issues to improve reliability and code quality.",
    ],
    stack: [
      "Java",
      "Spring Boot",
      "REST APIs",
      "Feign",
      "PostgreSQL",
      "JUnit",
      "Liquibase",
      "ELK",
    ],
  },
  {
    id: "omkar",
    company: "Omkar Labs",
    role: "Software Developer",
    date: "Jan 2022 — Aug 2022",
    location: "Mumbai, India",
    details: [
      "Built a Java Swing desktop application for chemical inventory and material management.",
      "Developed interactive interfaces using JFrame, JPanel, JTable, and NetBeans GUI Builder.",
      "Automated billing with dynamic pricing and PDF invoice generation.",
      "Packaged the application using Maven and executable JARs.",
    ],
    stack: [
      "Java",
      "Java Swing",
      "NetBeans",
      "Maven",
    ],
  },
];


// ========================================
// EDUCATION
// ========================================

const education = [
  {
    short: "UIUC",
    school: "University of Illinois Urbana-Champaign",
    degree: "Master of Science",
    field: "Information Management",
    date: "Aug 2024 — May 2026",
    location: "Champaign, Illinois, USA",
    gpa: "3.75 / 4.0",
  },
  {
    short: "SPPU",
    school: "Savitribai Phule Pune University",
    degree: "Bachelor of Engineering",
    field: "Computer Engineering",
    date: "Aug 2018 — May 2022",
    location: "Pune, Maharashtra, India",
    gpa: "3.92 / 4.0",
  },
];

// ========================================
// PROJECTS
// ========================================

const projects = [
  
{
  id: "01",
  name: "Maple Court Lost & Found",
  category: "Java Full Stack / Secure Web Application",
  description:
    "Developed a secure lost-and-found platform with resident reporting, staff-managed matching, ownership verification, and pickup notifications, using session authentication, role-based access control, and transactional approval workflows.",
  tech: [
    "Java 21",
    "Spring Boot",
    "Spring Security",
    "Next.js",
    "TypeScript",
    "PostgreSQL",
    "JPA",
  ],
  link: "https://github.com/Sanyami-Naik/maple-court-lost-found",
  demo: "https://maple-court-lost-found.vercel.app/",
},
  {
  id: "02",
  name: "Kestrel Bay Seafood Purchasing Dashboard",
  category: "Full Stack / Inventory Analytics",
  description:
    "Built a full-stack inventory purchasing dashboard with stockout risk projections, excess stock analysis, supplier lead-time calculations, and actionable recommendations using historical demand, purchase orders, and inventory data.",
  tech: [
    "Python",
    "FastAPI",
    "React",
    "PostgreSQL",
    "SQLAlchemy",
    "Pandas",
  ],
  link: "https://github.com/Sanyami-Naik/kestrel-bay-inventory",
  demo: "https://kestrel-bay-inventory-mocha.vercel.app/",
},

  {
    id: "03",
    name: "PriorAuthAI",
    category: "Agentic AI / Healthcare",
    description:
      "An agentic prior authorization platform combining policy retrieval, RAG, eligibility checks, evidence validation, and structured LLM workflows.",
    tech: [
      "Python",
      "FastAPI",
      "LangGraph",
      "RAG",
      "ChromaDB",
      "Pydantic",
      "React",
    ],
    link: "https://github.com/Sanyami-Naik/PriorAuthAI",
  },
  
 {
  id: "04",
  name: "FlightPulse",
  category: "Distributed Systems / Event Streaming",
  description:
    "Built a distributed flight-event processing platform using Spring Boot and Kafka, featuring partitioned event streaming, concurrent consumers, MongoDB persistence, webhook notifications, retry and dead-letter recovery, and real-time observability with Prometheus and Grafana.",
  tech: [
    "Java 17",
    "Spring Boot",
    "Apache Kafka",
    "MongoDB",
    "Docker",
    "Prometheus",
    "Grafana",
  ],
  link: "https://github.com/Sanyami-Naik/FlightPulse",
 },

  {
    id: "05",
    name: "Hangman Tournament Management",
    category: "Backend Engineering",
    description:
      "A Java Spring Boot backend for word-game tournaments, player accounts, authentication, leaderboards, and rewards.",
    tech: ["Java", "Spring Boot", "MySQL", "REST APIs"],
    link:
      "https://github.com/Sanyami-Naik/Hangman-Tournament-Management-System",
  },
  {
    id: "06",
    name: "Financial Order Management API",
    category: "FinTech / Backend",
    description:
      "A FastAPI REST service for creating and retrieving financial instrument orders using Python and SQLite.",
    tech: ["Python", "FastAPI", "SQLite"],
    link:
      "https://github.com/Sanyami-Naik/Financial-Order-Management-API",
  },
  {
    id: "07",
    name: "Cognitively Aware AI Nutrition Chatbot",
    category: "Generative AI / Conversational AI",
    description:
      "Built a context-aware nutrition assistant using Claude and Gradio, combining rule-based nutrient analysis with LLM insights, fuzzy matching across 107 food records, personalized recommendations, and interactive meal-trend visualizations.",
    tech: [
      "Python",
      "Claude API",
      "Gradio",
      "RapidFuzz",
      "Pydantic",
      "Plotly",
    ],
    link: "https://github.com/Sanyami-Naik/cognitive-ai-nutrition-chatbot",
  },
  {
    id: "08",
    name: "Book Recommendation System",
    category: "Machine Learning",
    description:
      "A Flask web application recommending similar books using collaborative filtering and precomputed similarity data.",
    tech: ["Python", "Flask", "NumPy", "Machine Learning"],
    link:
      "https://github.com/Sanyami-Naik/Book-Recommendation-System",
    demo: "https://bookrecommender-u5ji.onrender.com/",
  },
  {
    id: "09",
    name: "NYC Boroughs Data Visualization",
    category: "Data Visualization",
    description:
      "Exploratory analysis of 96,030 NYC location records using interactive borough-level visualizations.",
    tech: ["Python", "Pandas", "Altair", "Matplotlib"],
    link:
      "https://github.com/Sanyami-Naik/NYC_Boroughs_Data_Visualization",
  },
];

// ========================================
// SKILLS
// ========================================

const skills = [
  {
    name: "Programming Languages",
    value: "Java 17, Python, SQL, JavaScript, C++",
  },
  {
    name: "Backend Engineering",
    value:
      "Spring Boot, Spring Security, Spring MVC, Hibernate/JPA, REST APIs, GraphQL, Feign, FastAPI, Django, Flask",
  },
  {
    name: "AI & LLM Engineering",
    value:
      "LLMs, Retrieval-Augmented Generation (RAG), LangGraph, ChromaDB, Pydantic, Spring AI, Prompt Engineering, Human-in-the-Loop",
  },
  {
    name: "Databases & Distributed Systems",
    value:
      "PostgreSQL, MySQL, MongoDB, Redis, Apache Kafka, Microservices",
  },
  {
    name: "Cloud & DevOps",
    value:
      "AWS EC2, AWS CloudWatch, Docker, Jenkins, GitHub Actions, CI/CD, Liquibase, Flyway",
  },
  {
    name: "Testing & Observability",
    value:
      "JUnit, Mockito, Postman, Elasticsearch, Logstash, Kibana, Root-Cause Analysis",
  },
  {
    name: "AI-Assisted Development",
    value:
      "GitHub Copilot, Cursor, AI Code Evaluation, Code Review, Debugging",
  },
];

// ========================================
// REUSABLE COMPONENTS
// ========================================

function SectionTitle({ command, title, subtitle }) {
  return (
    <div className="section-title">
      <p className="terminal-command">
        <span>$</span> {command}
      </p>

      <h2>{title}</h2>

      {subtitle && (
        <p className="section-subtitle">{subtitle}</p>
      )}
    </div>
  );
}

function TechTags({ items }) {
  return (
    <div className="tech-list">
      {items.map((item) => (
        <span key={item}>{item}</span>
      ))}
    </div>
  );
}

// ========================================
// CONTACT FORM
// ========================================

function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  const formspreeId = import.meta.env.VITE_FORMSPREE_ID || "";

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus("");

    // Until Formspree is connected, compose an email.
    if (!formspreeId) {
      const subject = encodeURIComponent(
        `Portfolio inquiry from ${form.name}`
      );

      const body = encodeURIComponent(
        `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
      );

      window.location.href =
        `mailto:${profile.email}?subject=${subject}&body=${body}`;

      setStatus(
        "Your email application should open. Please send the prepared message there."
      );

      return;
    }

    // Direct submission when Formspree is configured.
    try {
      setSending(true);

      const response = await fetch(
        `https://formspree.io/f/${formspreeId}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(form),
        }
      );

      if (!response.ok) {
        throw new Error("Submission failed");
      }

      setForm({
        name: "",
        email: "",
        message: "",
      });

      setStatus("Your message was submitted successfully!");
    } catch {
      setStatus(
        "Unable to send the message. Please use the email link below."
      );
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label htmlFor="contact-name">NAME</label>

      <input
        id="contact-name"
        name="name"
        type="text"
        placeholder="Your name"
        required
        maxLength={100}
        value={form.name}
        onChange={handleChange}
      />

      <label htmlFor="contact-email">EMAIL</label>

      <input
        id="contact-email"
        name="email"
        type="email"
        placeholder="you@example.com"
        required
        maxLength={150}
        value={form.email}
        onChange={handleChange}
      />

      <label htmlFor="contact-message">MESSAGE</label>

      <textarea
        id="contact-message"
        name="message"
        rows={5}
        placeholder="What's on your mind?"
        required
        maxLength={5000}
        value={form.message}
        onChange={handleChange}
      />

      <button
        className="btn btn-primary submit-btn"
        type="submit"
        disabled={sending}
      >
        {sending
          ? "Sending..."
          : formspreeId
          ? "Send Message ↗"
          : "Compose Email ↗"}
      </button>

      {!formspreeId && (
        <p className="form-note">
          Opens your email application. Direct submissions
          can be enabled by connecting a form service.
        </p>
      )}

      {status && (
        <p className="form-status" role="status">
          {status}
        </p>
      )}
    </form>
  );
}

// ========================================
// MAIN APPLICATION
// ========================================


function App() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const elements = document.querySelectorAll(
      ".page-section, .timeline-entry, .education-card, .project-card, .skill-row, .achievement-item"
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -35px 0px",
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (

    <div className="portfolio" id="home">

      {/* NAVIGATION */}
      <header className="site-header">
        <a href="#home" className="brand">
          <span className="brand-symbol">&gt;_</span>
          sanyami.dev
        </a>

        <nav className="nav-links" aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#education">Education</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>

        {/* HOME */}
        <section className="hero">
          <div className="hero-content">
            <p className="terminal-command">
              <span>$</span> whoami
            </p>

            <p className="hero-intro">Hello, I'm</p>

            <h1>
              Sanyami <span>Naik.</span>
            </h1>

            <h2>Software Engineer | Backend & Cloud</h2>

            <p className="hero-description">
              I design and build reliable backend systems,
              scalable APIs, and cloud applications.
              With 3+ years of software engineering experience,
              I enjoy turning complex problems into practical solutions.
            </p>

            <p className="hero-location">
              <span>⌖</span> {profile.location} · Open to Relocation
            </p>

            <div className="hero-actions">
              <a href="#projects" className="btn btn-primary">
                View Projects ↗
              </a>

              <a href="#contact" className="btn btn-secondary">
                Contact Me
              </a>

               <a
                href="/Sanyami_Naik_Resume.pdf"
                download="Sanyami_Naik_Resume.pdf"
                className="btn btn-secondary">
                Download Resume ↓
              </a>
              
            </div>

            <div className="social-links">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub ↗
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn ↗
              </a>

              <a href={`mailto:${profile.email}`}>
                Email ↗
              </a>
            </div>
          </div>

          {/* ORIGINAL CODE EDITOR DESIGN */}
          <div className="console-window">
            <div className="console-header">
              <div className="window-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>

              <span>developer-profile.js</span>
              <span className="console-language">JS</span>
            </div>

            <div className="console-content">
              <div className="code-line">
                <span className="code-key">const</span>
                {" developer = {"}
              </div>

              <div className="code-line indent">
                <span className="code-property">name:</span>{" "}
                <span className="code-string">"Sanyami Naik"</span>,
              </div>

              <div className="code-line indent">
                <span className="code-property">role:</span>{" "}
                <span className="code-string">"Software Engineer"</span>,
              </div>

              <div className="code-line indent">
                <span className="code-property">focus:</span> [
              </div>

              <div className="code-line double-indent">
                <span className="code-string">
                  "Backend Engineering"
                </span>,
              </div>

              <div className="code-line double-indent">
                <span className="code-string">
                  "Cloud Applications"
                </span>,
              </div>

              <div className="code-line double-indent">
                <span className="code-string">
                  "AI & RAG Systems"
                </span>
              </div>

              <div className="code-line indent">],</div>

              <div className="code-line indent">
                <span className="code-property">location:</span>{" "}
                <span className="code-string">"Chicago, Illinois"</span>
              </div>

              <div className="code-line">{"}"};</div>

              <div className="console-status">
                <span className="status-indicator"></span>
                Open to software engineering opportunities
              </div>
            </div>
          </div>
        </section>

        {/* SMALL ACHIEVEMENTS — BELOW HERO */}
        <section
          className="achievements-section"
          aria-label="Selected engineering impact"
        >
          <div className="achievements-intro">
            <span>ENGINEERING IMPACT</span>
            <p>Selected results from my professional work.</p>
          </div>

          <div className="achievements-grid">
            {achievements.map((item, index) => (
              <article
                className={`achievement-item achievement-${index}`}
                key={item.label}
              >
                <strong>{item.value}</strong>
                <h3>{item.label}</h3>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <div className="content-container">

          {/* ABOUT */}
          <section id="about" className="page-section">
            <SectionTitle
              command="cat about.md"
              title="About Me"
            />

            <div className="about-layout">
              <div className="about-highlight">
                <span className="small-label">
                  PROFILE / 001
                </span>

                <h3>
                  Engineering solutions that are
                  <span> reliable by design.</span>
                </h3>
              </div>

              <div className="about-text">
                <p>
                  I'm a Software Engineer and Master of Science
                  in Information Management graduate from the
                  University of Illinois Urbana-Champaign.
                </p>

                <p>
                  My experience spans FinTech, banking,
                  healthcare, cybersecurity, backend engineering,
                  and cloud automation.
                </p>

                <p>
                  I enjoy designing reliable APIs, improving
                  application performance, building distributed
                  systems, and exploring practical AI technologies
                  including LLMs and retrieval-augmented generation.
                </p>
              </div>
            </div>
          </section>

          {/* EXPERIENCE — TIMELINE ONLY HERE */}
          <section id="experience" className="page-section">
            <SectionTitle
              command="cat experience.log"
              title="Experience"
              subtitle="Software engineering across enterprise applications, financial services, and cybersecurity."
            />

            <div className="experience-timeline">
              {experience.map((job, index) => (
                <article
                  className={`timeline-entry timeline-color-${index % 4}`}
                  key={job.id}
                >
                  <span
                    className="timeline-marker"
                    aria-hidden="true"
                  ></span>

                  <div className="timeline-card">
                    <div className="timeline-card-top">
                      <div>
                        <p className="timeline-company">
                          {job.company}
                        </p>

                        <h3>{job.role}</h3>
                      </div>

                      <span className="timeline-date">
                        {job.date}
                      </span>
                    </div>

                    <p className="timeline-location">
                      ⌖ {job.location}
                    </p>

                    <ul className="timeline-points">
                      {job.details.map((detail) => (
                        <li key={detail}>{detail}</li>
                      ))}
                    </ul>

                    <TechTags items={job.stack} />
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* EDUCATION — NORMAL CARDS */}
          <section id="education" className="page-section">
            <SectionTitle
              command="cat education.json"
              title="Education"
            />

            <div className="education-grid">
              {education.map((item, index) => (
                <article
                  className={`education-card education-${index}`}
                  key={item.school}
                >
                  <div className="education-top">
                    <span className="university-short">
                      {item.short}
                    </span>

                    <span className="education-date">
                      {item.date}
                    </span>
                  </div>

                  <h3>{item.degree}</h3>

                  <p className="education-field">
                    {item.field}
                  </p>

                  <p className="education-school">
                    {item.school}
                  </p>

                  <p className="education-location">
                    ⌖ {item.location}
                  </p>

                  <div className="education-footer">
                    <span className="education-gpa">
                      GPA {item.gpa}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* PROJECTS */}
          <section id="projects" className="page-section">
            <SectionTitle
              command="ls ./projects"
              title="Featured Projects"
              subtitle="Selected backend, AI, and data-focused projects."
            />

            <div className="projects-grid">
              {projects.map((project) => (
                <article
                  className="project-card"
                  key={project.id}
                >
                  <div className="project-top">
                    <span>PROJECT_{project.id}</span>
                    <span>{project.category}</span>
                  </div>

                  <h3>{project.name}</h3>

                  <p className="project-description">
                    {project.description}
                  </p>

                  <TechTags items={project.tech} />

                  <div className="project-links">
                    {project.demo && (
                      <a
                        href={project.demo}
                        className="demo-link"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Live Demo ↗
                      </a>
                    )}
                    <a
                      href={project.link}
                      className="repository-link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      GitHub ↗
                    </a>
                  </div>
                </article>
              ))}
            </div>

            <a
              className="view-all"
              href={`${profile.github}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
            >
              View all GitHub repositories ↗
            </a>
          </section>

          {/* SKILLS */}
          <section id="skills" className="page-section">
            <SectionTitle
              command="cat tech-stack.json"
              title="Technical Skills"
            />

            <div className="skills-list">
              {skills.map((skill) => (
                <div className="skill-row" key={skill.name}>
                  <h3>{skill.name}</h3>
                  <p>{skill.value}</p>
                </div>
              ))}
            </div>
          </section>

          {/* CONTACT */}
          <section
            id="contact"
            className="page-section contact-section"
          >
            <SectionTitle
              command="echo 'hello world'"
              title="Let's Connect"
              subtitle="Open to software engineering opportunities. Have a question or want to connect? Send me a message."
            />

            <ContactForm />

            <div className="contact-links">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn ↗
              </a>

              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub ↗
              </a>

              <a href={`mailto:${profile.email}`}>
                Email ↗
              </a>
            </div>
          </section>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <span>© {new Date().getFullYear()} Sanyami Naik</span>
        <span>Built with React</span>
        <a href="#home">Back to Top ↑</a>
      </footer>
    </div>
  );
}

export default App;
