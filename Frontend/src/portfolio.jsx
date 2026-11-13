
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "./api.js";
import "./portfolio.css";

export default function Portfolio() {
  const { id } = useParams();
  const [portfolio, setPortfolio] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");

    api
      .get(`/portfolio/public/${id}`)
      .then((response) => setPortfolio(response.data))
      .catch((err) => {
        console.error(err);
        setError(
          err.response?.data?.message ||
            "Unable to load this portfolio."
        );
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <main className="home-page"><p>Loading portfolio...</p></main>;
  }

  if (error || !portfolio) {
    return (
      <main className="home-page">
        <p>{error || "Portfolio not found."}</p>
        <Link to="/">← Back to team</Link>
      </main>
    );
  }

  const skills = portfolio.skills || [];
  const projects = portfolio.projects || [];
  const education = portfolio.education || [];

  return (
    <div className="home-page">
      <header className="site-header">
        <Link className="brand" to="/">D<span>.</span></Link>
        <nav className="site-nav">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
          <Link className="nav-cta" to="/">← Our Team</Link>
        </nav>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-copy">
            <div className="availability">
              <span className="status-dot" />
              PORTFOLIO PROFILE
            </div>

            <p className="hero-intro">HELLO, I'M</p>

            <h1>
              {portfolio.name?.split(" ").slice(0, -1).join(" ") || portfolio.name}
              {portfolio.name?.includes(" ") && (
                <>
                  <br />
                  <span>{portfolio.name.split(" ").slice(-1)[0]}.</span>
                </>
              )}
            </h1>

            <h2>{portfolio.headline || "Software Developer"}</h2>

            <p className="hero-description">
              {portfolio.about || "Welcome to my professional portfolio."}
            </p>

            <div className="hero-actions">
              <a className="button-primary" href="#projects">
                Explore my work <span>↗</span>
              </a>
              <a className="button-outline" href="#contact">
                Let's connect
              </a>
            </div>

            <div className="hero-socials">
              <Link to="/">← Back to team</Link>
              <span>Developer Portfolio</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-glow" />
            <div className="code-window">
              <div className="window-bar">
                <div><i /><i /><i /></div>
                <span>developer.js</span>
                <span>✦</span>
              </div>

              <div className="code-content">
                <p><span className="code-muted">01</span> <span className="code-purple">const</span> developer = {"{"}</p>
                <p><span className="code-muted">02</span> &nbsp; name: <span className="code-green">"{portfolio.name}"</span>,</p>
                <p><span className="code-muted">03</span> &nbsp; role: <span className="code-green">"{portfolio.headline || "Developer"}"</span>,</p>
                <p><span className="code-muted">04</span> &nbsp; skills: [</p>
                {skills.slice(0, 3).map((skill, index) => (
                  <p key={skill}>
                    <span className="code-muted">0{index + 5}</span>
                    &nbsp;&nbsp; <span className="code-green">"{skill}"</span>
                    {index < Math.min(skills.length, 3) - 1 ? "," : ""}
                  </p>
                ))}
                <p><span className="code-muted">09</span> &nbsp; ]</p>
                <p><span className="code-muted">10</span> {"}"}</p>
              </div>

              <div className="code-footer">
                <span><i className="status-dot" /> Always learning</span>
                <span>{skills.length} skills</span>
              </div>
            </div>
          </div>
        </section>

        <section className="portfolio-section about-section" id="about">
          <div className="section-heading">
            <span className="section-index">01 / ABOUT</span>
            <h2>A little about <span>me.</span></h2>
          </div>

          <div className="about-grid">
            <div className="about-lead">
              <p>{portfolio.about || "No introduction added yet."}</p>
            </div>

            <div className="about-details">
              <div><span>01</span><p>{portfolio.headline || "Software Developer"}</p></div>
              <div><span>02</span><p>Skills and technologies</p></div>
              <div><span>03</span><p>Projects and learning</p></div>
            </div>
          </div>
        </section>

        <section className="portfolio-section skills-section" id="skills">
          <div className="section-heading">
            <span className="section-index">02 / TOOLKIT</span>
            <h2>Technologies I <span>use.</span></h2>
            <p>Skills added to this member's portfolio.</p>
          </div>

          <div className="skills-grid">
            {skills.length ? (
              skills.map((skill, index) => (
                <article className="skill-card" key={skill}>
                  <span className="skill-number">0{index + 1}</span>
                  <h3>{skill}</h3>
                  <div className="skill-tags"><span>{skill}</span></div>
                </article>
              ))
            ) : (
              <p>No skills added yet.</p>
            )}
          </div>
        </section>

        <section className="portfolio-section projects-section" id="projects">
          <div className="section-heading">
            <span className="section-index">03 / SELECTED WORK</span>
            <h2>Things I've <span>built.</span></h2>
            <p>Projects added by this portfolio owner.</p>
          </div>

          <div className="projects-grid">
            {projects.length ? (
              projects.map((project, index) => (
                <article className="work-card" key={project._id || index}>
                  <div className="work-top">
                    <span className="work-number">0{index + 1}</span>
                    <span className="work-symbol">↗</span>
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="work-stack">
                    {(project.techStack || []).map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                  <div className="work-links">
                    {project.githubUrl && (
                      <a href={project.githubUrl} target="_blank" rel="noreferrer">GitHub ↗</a>
                    )}
                    {project.projectUrl && (
                      <a href={project.projectUrl} target="_blank" rel="noreferrer">Live demo ↗</a>
                    )}
                  </div>
                </article>
              ))
            ) : (
              <p>No projects added yet.</p>
            )}
          </div>
        </section>

        <section className="portfolio-section education-section" id="education">
          <div className="section-heading">
            <span className="section-index">04 / BACKGROUND</span>
            <h2>Education & <span>learning.</span></h2>
          </div>

          <div className="timeline">
            {education.length ? (
              education.map((item, index) => (
                <div className="timeline-item" key={item._id || index}>
                  <span className="timeline-dot" />
                  <div className="timeline-meta">
                    <span>EDUCATION</span>
                    <span>{item.year}</span>
                  </div>
                  <h3>{item.institution}</h3>
                  <p>{item.degree}</p>
                </div>
              ))
            ) : (
              <p>No education details added yet.</p>
            )}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <span className="section-index">05 / GET IN TOUCH</span>
          <h2>Let's build something<br /><span>meaningful.</span></h2>
          <p>Interested in working together? Get in touch.</p>
          <Link className="button-primary" to="/login">
            Contact / Dashboard <span>↗</span>
          </Link>
        </section>
      </main>

      <footer className="site-footer">
        <Link className="brand" to="/">D<span>.</span></Link>
        <p>{portfolio.name}'s Portfolio</p>
        <Link to="/">Back to team ↑</Link>
        <span>© {new Date().getFullYear()} {portfolio.name}</span>
      </footer>
    </div>
  );
}
