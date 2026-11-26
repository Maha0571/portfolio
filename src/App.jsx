import React, { useState } from "react";
import "./style.css";

// Portfolio navigation items
const navItems = [
  ["Home", "#home"], ["About", "#about"], ["Skills", "#skills"],
  ["Experience", "#experience"], ["Projects", "#projects"], ["Journey", "#journey"], ["Contact", "#contact"]
];

// Skills are grouped so they are easy to edit.
const skillGroups = [
  { title: "Programming", skills: ["Python", "SQL", "Git"] },
  { title: "Data Science", skills: ["Pandas", "NumPy", "Scikit-learn", "Power BI"] },
  { title: "Machine Learning", skills: ["Regression", "Classification", "Random Forest", "XGBoost"] },
  { title: "Artificial Intelligence", skills: ["TensorFlow", "PyTorch", "CNN", "NLP", "Transformers", "Generative AI", "LLMs", "RAG"] },
  { title: "Frontend Development", skills: ["HTML", "CSS", "Bootstrap", "JavaScript", "React.js"] },
  { title: "Backend & Tools", skills: ["FastAPI", "REST APIs", "Ollama", "Streamlit", "VS Code", "GitHub"] },
  { title: "Analytics", skills: ["Statistics", "Econometrics", "Business Intelligence"] }
];

// Project details. Change image names only if you replace the files in public/.
const projects = [
  {
    title: "Economic Recovery Intelligence Platform",
    image: "/Economic intelligence.png",
    problem: "Policymakers and investors struggle to gauge how quickly an economy will rebound after a shock.",
    solution: "A predictive platform that forecasts economic recovery using GDP, inflation and unemployment signals.",
    impact: "Surfaces early recovery indicators, helping stakeholders time decisions with greater confidence.",
    tech: ["Python", "Pandas", "Scikit-learn", "XGBoost", "SHAP", "Streamlit"],
    github: "https://github.com/Maha0571/Economy_recovery_intelligence_system",
    demo: "https://youtu.be/J7jyHHFt4JA",
    demoLabel: "Recorded Video"
  },
  {
    title: "Mental Health Detection chatbot using Deep Learning",
    image: "/mental health.png",
    problem: "Mental health conditions can be difficult to identify early.",
    solution: "A deep learning NLP platform that analyzes text input and provides a real-time assessment.",
    impact: "Supports early mental health awareness through an interactive web application.",
    tech: ["Python", "TensorFlow", "Keras", "NLP", "Streamlit"],
    github: "https://github.com/Maha0571/Mental_health_Detection",
    demo: "https://mentalhealthdetection-whpkfsvfzkgf5zsdduappav.streamlit.app/",
    demoLabel: "Live Demo"
  },
  {
    title: "Customer Retention Intelligence System",
    image: "/customer retension.png",
    problem: "Businesses lose revenue when customers leave without warning.",
    solution: "A churn prediction system that scores customers by risk.",
    impact: "Helps businesses identify at-risk customers and plan retention actions.",
    tech: ["Python", "SQL", "Scikit-learn", "XGBoost", "Streamlit"],
    github: "https://github.com/Maha0571/customer_retention_intelligence_system",
    demo: "https://customerretentionintelligencesystem-jsptxuf4pcfrcnjlqqbk4r.streamlit.app/",
    demoLabel: "Live Demo"
  },
  {
    title: "Business Revenue Forecasting Engine",
    image: "/business revenue.png",
    problem: "Teams may plan budgets and inventory using guesswork.",
    solution: "A forecasting engine that predicts future revenue using time-series and predictive analytics.",
    impact: "Provides revenue projections to support planning and budgeting.",
    tech: ["Python", "Pandas", "Time Series", "Scikit-learn", "Streamlit"],
    github: "https://github.com/Maha0571/Business_Revenue_Forecasting_system",
    demo: "https://businessrevenueforecastingsystem-diiuymura36hkntq8mxr5y.streamlit.app/",
    demoLabel: "Live Demo"
  }
];

const journey = [
  ["Economics", "A foundation in markets, incentives and how decisions shape outcomes."],
  ["Business Analytics", "Translating raw numbers into clear, actionable business intelligence."],
  ["Data Science", "Turning data into insight with statistics, programming and visualization."],
  ["Machine Learning", "Building predictive models that learn patterns and forecast outcomes."],
  ["Artificial Intelligence", "Exploring intelligent systems that automate tasks and create value."]
];

function SectionTitle({ eyebrow, title, description }) {
  return (
    <div className="section-title">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {/* Decorative background lights. The background theme is kept from the original design. */}
      <div className="ambient-background" aria-hidden="true">
        <span className="light light-blue"></span>
        <span className="light light-purple"></span>
        <span className="light light-gold"></span>
        <div className="grid-overlay"></div>
      </div>

      <header className="site-header">
        <nav className="navbar container">
          <a className="brand" href="#home"><span className="brand-mark">M</span><span>Mahalakshmi</span></a>
          <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
            {menuOpen ? "✕" : "☰"}
          </button>
          <ul className={`nav-links ${menuOpen ? "show-menu" : ""}`}>
            {navItems.map(([label, href]) => (
              <li key={href}><a href={href} onClick={() => setMenuOpen(false)}>{label}</a></li>
            ))}
          </ul>

        </nav>
      </header>

      <main>
        {/* HOME */}
        <section className="hero container" id="home">
          <div className="hero-copy">
            <p className="hero-kicker">PORTFOLIO / 2026</p>
            <h1>MAHALAKSHMI</h1>
            <div className="role-line">
              <span>Economics Graduate</span><i>/</i><span>Aspiring Data Scientist</span><i>/</i><span>AI Enthusiast</span>
            </div>
            <h2>Turning Economic Knowledge <span className="gradient-text">Into Business Impact</span></h2>
            <p className="hero-description">
              I combine Economics, Data Science and Artificial Intelligence to build intelligent solutions that solve real business problems using analytics and machine learning.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore Projects <span>↗</span></a>

            </div>
            <div className="tag-list">
              {["Economics", "Data Science", "Artificial Intelligence", "Business Analytics"].map(tag => <span key={tag}>{tag}</span>)}
            </div>
          </div>
          <aside className="profile-card glass-card">
            <img className="profile-photo" src="/M@H@.jpeg" alt="Mahalakshmi portrait" />
            <p className="card-eyebrow">ABOUT ME</p>
            <div className="info-row"><span className="info-icon blue">▣</span><div><small>Education</small><strong>B.A Economics</strong></div></div>
            <div className="info-row"><span className="info-icon gold">⌖</span><div><small>University</small><strong>Bharathidasan University · Tamil Nadu, India</strong></div></div>
            <div className="info-row"><span className="info-icon purple">✦</span><div><small>Career Focus</small><strong>Data Science · AI · Business Analytics</strong></div></div>
            <div className="social-links">
              <a href="https://github.com/Maha0571" target="_blank" rel="noreferrer" aria-label="GitHub">GitHub</a>
              <a href="https://linkedin.com/in/mahalakshmi-s-4917233ba" target="_blank" rel="noreferrer" aria-label="LinkedIn">LinkedIn</a>
              <a href="mailto:mahalalitha06@gmail.com" aria-label="Email">Email</a>
            </div>
          </aside>
        </section>

        {/* ABOUT */}
        <section className="section container" id="about">
          <SectionTitle eyebrow="ABOUT" title="An evolving path of thinking" description="Each discipline builds on the last — from understanding economies to engineering intelligence." />
          <div className="strength-grid">
            {[
              ["Business Thinking", "I frame problems around the decision they inform and the value they create.", "◇"],
              ["Economics Background", "A grounding in how markets, incentives and behavior drive outcomes.", "Σ"],
              ["Data Analytics", "Exploring and visualizing data to surface meaningful insights.", "▥"],
              ["Artificial Intelligence", "Using machine learning and modern AI to build intelligent solutions.", "✧"],
              ["Problem Solving", "Breaking challenges into structured, testable and solvable parts.", "⌘"],
              ["Continuous Learning", "Continuously improving skills across data, AI and business.", "↗"]
            ].map(([title, desc, icon]) => (
              <article className="glass-card strength-card" key={title}><span className="feature-icon">{icon}</span><h3>{title}</h3><p>{desc}</p></article>
            ))}
          </div>
        </section>

        {/* SKILLS */}
        <section className="section container" id="skills">
          <SectionTitle eyebrow="SKILLS" title="The toolkit I build with" description="A practical stack spanning programming, data, machine learning, AI and frontend development." />
          <div className="skills-grid">
            {skillGroups.map(group => (
              <article className="glass-card skill-card" key={group.title}>
                <h3>{group.title}</h3>
                <div className="skill-tags">{group.skills.map(skill => <span key={skill}>{skill}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        {/* INTERNSHIP EXPERIENCE */}
        <section className="section container" id="experience">
          <SectionTitle eyebrow="PROFESSIONAL EXPERIENCE" title="Internship Experience" description="Practical experience building and connecting frontend interfaces, backend APIs and machine learning functionality." />
          <article className="glass-card internship-card">
            <div className="internship-heading">
              <div>
                <p className="internship-company">Vebbox Software Solution Pvt. Limited</p>
                <h3>Data Science &amp; Machine Learning Intern</h3>
                <p className="internship-duration">4 Months · Currently Ongoing</p>
              </div>
              <span className="internship-status">Ongoing</span>
            </div>
            <p className="internship-intro">Working on practical Data Science and Machine Learning applications with a focus on connecting user interfaces, backend services and model predictions.</p>
            <div className="internship-work-grid">
              <div>
                <h4>Key Responsibilities</h4>
                <ul>
                  <li>Developing frontend interfaces using HTML, CSS and JavaScript.</li>
                  <li>Building backend services and REST API endpoints using Python and FastAPI.</li>
                  <li>Integrating machine learning models with application workflows.</li>
                  <li>Connecting frontend and backend components to send inputs and display prediction results.</li>
                </ul>
              </div>
              <div>
                <h4>Technologies</h4>
                <div className="skill-tags">
                  {["Python", "FastAPI", "REST APIs", "Machine Learning", "HTML", "CSS", "JavaScript"].map(item => <span key={item}>{item}</span>)}
                </div>
              </div>
            </div>
            <p className="internship-note">Internship in progress — responsibilities and experience will be updated as the work continues.</p>
          </article>
        </section>

        {/* PROJECTS */}
        <section className="section container" id="projects">
          <SectionTitle eyebrow="FEATURED PROJECTS" title="Where data meets business value" description="Projects that turn analytics and machine learning into practical outcomes." />
          <div className="project-list">
            {projects.map((project, index) => (
              <article className={`glass-card project-card ${index % 2 ? "reverse" : ""}`} key={project.title}>
                <div className="project-image-wrap"><img src={project.image} alt={`${project.title} preview`} /></div>
                <div className="project-content">
                  <h3>{project.title}</h3>
                  <div className="project-detail"><small>BUSINESS PROBLEM</small><p>{project.problem}</p></div>
                  <div className="project-detail"><small>SOLUTION</small><p>{project.solution}</p></div>
                  <div className="project-detail"><small>BUSINESS IMPACT</small><p>{project.impact}</p></div>
                  <div className="project-detail"><small>TECHNOLOGIES USED</small><div className="skill-tags">{project.tech.map(item => <span key={item}>{item}</span>)}</div></div>
                  <div className="project-actions">
                    <a className="button button-primary" href={project.demo} target="_blank" rel="noreferrer">{project.demoLabel} ↗</a>
                    <a className="button button-outline" href={project.github} target="_blank" rel="noreferrer">GitHub ↗</a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* JOURNEY */}
        <section className="section container" id="journey">
          <SectionTitle eyebrow="MY JOURNEY" title="From Economics to Data Science" description="How my academic foundation grew into an interest in data and intelligent applications." />
          <div className="timeline">
            {journey.map(([title, desc], index) => (
              <article className="timeline-item" key={title}>
                <span className="timeline-number">0{index + 1}</span>
                <div className="glass-card timeline-card"><h3>{title}</h3><p>{desc}</p></div>
              </article>
            ))}
          </div>
          <div className="journey-note glass-card">
            <p>My journey started with <strong>Economics</strong>, where I learned to understand markets, business decisions and data. As I explored technology, I became interested in <strong>Data Science</strong> and <strong>Artificial Intelligence</strong>.</p>
            <p>Today, I build practical projects in Data Science and Machine Learning to solve real-world business problems. My goal is to turn data into meaningful insights and keep growing as an AI and Data Science professional.</p>
            <blockquote>“Economics gave me the questions. Data science gave me the tools to answer them — and AI lets me act on the answers.”</blockquote>
          </div>
        </section>

        {/* CONTACT */}
        <section className="section container" id="contact">
          <div className="contact-panel glass-card">
            <SectionTitle eyebrow="CONTACT" title="Let’s Build Something Meaningful Together" description="Open to opportunities and collaborations in data science, AI and business analytics. Let’s talk." />
            <div className="contact-grid">
              <a className="glass-card contact-item" href="mailto:mahalalitha06@gmail.com"><span>✉</span><strong>Email</strong><small>mahalalitha06@gmail.com</small></a>
              <a className="glass-card contact-item" href="https://github.com/Maha0571" target="_blank" rel="noreferrer"><span>⌘</span><strong>GitHub</strong><small>@Maha0571</small></a>
              <a className="glass-card contact-item" href="https://linkedin.com/in/mahalakshmi-s-4917233ba" target="_blank" rel="noreferrer"><span>in</span><strong>LinkedIn</strong><small>mahalakshmi-s</small></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer container">
        <a className="brand" href="#home"><span className="brand-mark">M</span><span>Mahalakshmi</span></a>
        <h3>Transforming Data Into Decisions.</h3>
        <p>Building AI Solutions That Create Business Value.</p>
        <small>© {new Date().getFullYear()} Mahalakshmi. All rights reserved.</small>
      </footer>
    </>
  );
}

export default App;
