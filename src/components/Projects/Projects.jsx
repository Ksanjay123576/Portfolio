import "./Projects.scss";

// To add a new project, add an object to this list — a card is rendered
// automatically. Set featured: true to make it span the full row in black.
const projects = [
  {
    title: "Crestline - AI Career Platform",
    description:
      "An AI-assisted job search and career-preparation platform for freshers in India. It gathers live jobs from Adzuna, Jooble and Jobicy, scores them against your resume, shows the skills you are missing, and tracks every application from saved to selected. It also includes ATS resume reviews, timed practice tests and role-based mock interviews.",
    tech: ["Python", "Django", "DRF", "React", "MySQL", "TiDB"],
    links: [
      {
        label: "Live Demo",
        href: "https://crestline-web.onrender.com/",
        external: true,
      },
      {
        label: "GitHub",
        href: "https://github.com/Ksanjay123576/Crestline-Ai-carrer_platform",
        external: true,
      },
    ],
    featured: true,
  },
  {
    title: "AI voice Assistant",
    description:
      "Ai voice assistant is the assistant where you can ask anything about that",
    tech: ["Python", "Django", "Api"],
    links: [
      { label: "GitHub", href: "#" },
      { label: "Live Demo", href: "#" },
    ],
  },
  {
    title: "portfolio website",
    description:
      "A strong portfolio where you can get all details and tech stack about me",
    tech: ["HTML", "CSS", "JavaScript", "Reactjs"],
    links: [
      { label: "GitHub", href: "#" },
      { label: "Live Demo", href: "#" },
    ],
  },
];

function Projects() {
  return (
    <section className="projects" id="projects">
      <div className="projects-container">
        <h1 className="section-subtitle">my work</h1>

        <h2>Projects</h2>

        <div className="projects-grid">
          {projects.map((project) => (
            <div
              className={`project-card ${project.featured ? "featured" : ""}`}
              key={project.title}
            >
              {project.featured && (
                <span className="featured-tag">Featured</span>
              )}

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="project-tech">
                {project.tech.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>

              <div className="project-links">
                {project.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noreferrer" : undefined}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
