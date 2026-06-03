import React from "react";
import { motion } from "framer-motion";
import photo from "./images/photo_2025-10-21_15-40-56 - kopia.jpg";

const stackGroups = [
  {
    title: "Backend & Architecture",
    badges: [".NET Core", "ASP.NET MVC", "Minimal APIs", "Blazor", "Clean Architecture", "CQRS", "MediatR", "FluentValidation", "Repository Pattern"],
  },
  {
    title: "Security & Identity",
    badges: ["ASP.NET Identity", "JWT", "RBAC", "2FA / TOTP", "OAuth 2.0", "Refresh Tokens"],
  },
  {
    title: "Databases & Data Access",
    badges: ["SQL Server", "EF Core", "LINQ", "SSMS", "ER Diagrams", "Migrations", "NoSQL Basics"],
  },
  {
    title: "Frontend & UX",
    badges: ["React", "TypeScript", "Tailwind CSS", "shadcn/ui", "TanStack Query", "Zustand", "React Hook Form", "Zod"],
  },
  {
    title: "DevOps & Cloud",
    badges: ["Git", "GitHub Actions", "Azure App Service", "Azure DevOps", "Vercel", "Netlify", "Docker"],
  },
  {
    title: "AI & Integrations",
    badges: ["OpenAI API", "Claude", "Supabase", "Prisma", "Cloudinary", "Resend", "Mailkit"],
  },
];

const projects = [
  {
    name: "CatFinder-FE",
    language: "JavaScript",
    href: "https://github.com/NazarOps/CatFinder-FE",
    featured: true,
    description:
      "Full-stack lost and found cat platform frontend connected to an ASP.NET Core and SQL Server backend. Includes listings, comments, saved ads, account flows, and JWT-based authentication.",
  },
  {
    name: "Catopedia",
    language: "C#",
    href: "https://github.com/NazarOps/The-Cat-API-Project",
    description:
      "Cat breed wiki where users can create accounts, log in, and add their own cats. The application is planned to be hosted on a Raspberry Pi.",
  },
  {
    name: "RMP",
    language: "C#",
    href: "https://github.com/NazarOps/RMP",
    description: "Runtime Media Player, a lightweight console application that plays songs directly in the terminal.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

function App() {
  return (
    <>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Nazar Kokovkin home">
          Nazar Kokovkin
        </a>
        <nav className="nav-links" aria-label="Primary navigation">
          <a href="#stack">Stack</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <motion.div className="hero-copy" initial="hidden" animate="visible" transition={{ staggerChildren: 0.12 }}>
            <motion.p className="eyebrow" variants={fadeUp}>
              Fullstack .NET & React Developer
            </motion.p>
            <motion.h1 variants={fadeUp}>Building secure, maintainable web apps with clean backend architecture and modern frontends.</motion.h1>
            <motion.p className="hero-text" variants={fadeUp}>
              I work across APIs, databases, authentication, React interfaces, deployment workflows, and AI-powered integrations.
            </motion.p>
            <motion.div className="hero-actions" variants={fadeUp}>
              <a className="button primary" href="mailto:nazarkokovkin@gmail.com">
                Email me
              </a>
              <a className="button secondary" href="https://github.com/NazarOps" target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a className="button secondary" href="https://www.linkedin.com/in/nazarkokovkin/" target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            className="portrait-wrap"
            aria-label="Portrait of Nazar Kokovkin"
            initial={{ opacity: 0, scale: 0.96, rotate: 1 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            <img src={photo} alt="Nazar Kokovkin" />
          </motion.div>
        </section>

        <motion.section className="section intro-band" aria-label="Profile summary" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-120px" }} variants={fadeUp}>
          <div>
            <span className="section-kicker">Focus</span>
            <h2>Practical fullstack delivery</h2>
          </div>
          <p>
            My stack covers the full application path: structured .NET services, secure identity flows, SQL data modeling, responsive React frontends, cloud deployment,
            and modern developer tooling.
          </p>
        </motion.section>

        <section id="stack" className="section">
          <motion.div className="section-heading" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-120px" }} variants={fadeUp}>
            <span className="section-kicker">Tech Stack</span>
            <h2>Everything from the source skills page</h2>
          </motion.div>

          <div className="stack-grid">
            {stackGroups.map((group, index) => (
              <motion.article
                className="stack-group"
                key={group.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                variants={fadeUp}
                transition={{ delay: index * 0.04, duration: 0.42 }}
              >
                <h3>{group.title}</h3>
                <div className="badge-list">
                  {group.badges.map((badge) => (
                    <span key={badge}>{badge}</span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="projects" className="section">
          <motion.div className="section-heading" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-120px" }} variants={fadeUp}>
            <span className="section-kicker">Highlighted Projects</span>
            <h2>Selected work from GitHub</h2>
          </motion.div>

          <div className="project-grid">
            {projects.map((project, index) => (
              <motion.article
                className={`project-card ${project.featured ? "featured" : ""}`}
                key={project.name}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                variants={fadeUp}
                transition={{ delay: index * 0.08, duration: 0.45 }}
                whileHover={{ y: -5 }}
              >
                <div className="project-meta">
                  <span>{project.language}</span>
                  <a href={project.href} target="_blank" rel="noreferrer">
                    Repository
                  </a>
                </div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <motion.section className="section contact-section" id="contact" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-120px" }} variants={fadeUp}>
          <div>
            <span className="section-kicker">Contact</span>
            <h2>Let's connect</h2>
          </div>
          <div className="contact-links">
            <a href="mailto:nazarkokovkin@gmail.com">nazarkokovkin@gmail.com</a>
            <a href="https://github.com/NazarOps" target="_blank" rel="noreferrer">
              github.com/NazarOps
            </a>
            <a href="https://www.linkedin.com/in/nazarkokovkin/" target="_blank" rel="noreferrer">
              linkedin.com/in/nazarkokovkin
            </a>
          </div>
        </motion.section>
      </main>
    </>
  );
}

export default App;
