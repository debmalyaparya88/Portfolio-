
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "./api.js";
import "./Home.css";

function Home() {
  const [portfolios, setPortfolios] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/portfolio/public")
      .then((response) => setPortfolios(response.data))
      .catch((err) => {
        console.error("Failed to load portfolios:", err);
        setError("Unable to load team members. Please try again.");
      })
      .finally(() => setLoading(false));
  }, []);

  const filteredPortfolios = portfolios.filter((person) => {
    const query = search.toLowerCase();

    return (
      (person.name || "").toLowerCase().includes(query) ||
      (person.headline || "").toLowerCase().includes(query) ||
      (person.skills || []).some((skill) =>
        skill.toLowerCase().includes(query)
      )
    );
  });

  return (
    <div className="home-page team-home">
      <header className="site-header">
        <Link className="brand" to="/">
          T<span>.</span>
        </Link>

        <nav className="site-nav">
          <a href="#team">Our Team</a>
          <a href="#about-team">About Us</a>
          <Link className="nav-cta" to="/login">
            Member Login ↗
          </Link>
        </nav>
      </header>

      <main>
        {/* TEAM HERO */}
        <section className="team-hero" id="home">
          <div className="team-hero-content">
            <div className="availability">
              <span className="status-dot" />
              ONE TEAM. DIFFERENT IDEAS.
            </div>

            <p className="hero-intro">WELCOME TO OUR SPACE</p>

            <h1>
              Meet the
              <br />
              <span>people behind the code.</span>
            </h1>

            <p className="team-hero-description">
              We're a team of developers with different skills,
              ideas, and ambitions. Explore our portfolios,
              discover our projects, and get to know each member.
            </p>

            <div className="hero-actions">
              <a className="button-primary" href="#team">
                Explore the team <span>↓</span>
              </a>

              <Link className="button-outline" to="/signup">
                Join the platform ↗
              </Link>
            </div>

            <div className="team-hero-stats">
              <div>
                <strong>{portfolios.length.toString().padStart(2, "0")}</strong>
                <span>Public portfolios</span>
              </div>
              <div>
                <strong>01</strong>
                <span>Shared platform</span>
              </div>
              <div>
                <strong>∞</strong>
                <span>Ideas to build</span>
              </div>
            </div>
          </div>

          <div className="team-hero-art">
            <div className="team-orbit orbit-one" />
            <div className="team-orbit orbit-two" />

            <div className="team-art-center">
              <span>{"</>"}</span>
              <strong>OUR TEAM</strong>
              <small>Building together</small>
            </div>

            <div className="team-art-tag tag-one">Java</div>
            <div className="team-art-tag tag-two">React</div>
            <div className="team-art-tag tag-three">Node.js</div>
            <div className="team-art-tag tag-four">MongoDB</div>
          </div>
        </section>

        {/* TEAM DIRECTORY */}
        <section className="team-directory" id="team">
          <div className="team-directory-heading">
            <div className="section-heading">
              <span className="section-index">01 / THE PEOPLE</span>
              <h2>
                Meet our <span>developers.</span>
              </h2>
              <p>
                Every developer has a story. Find out what each
                member is learning, building, and creating.
              </p>
            </div>

            <div className="team-search">
              <span aria-hidden="true">⌕</span>
              <input
                type="search"
                placeholder="Search name, role or skill..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                aria-label="Search team members"
              />
            </div>
          </div>

          {loading ? (
            <p className="team-status">Loading our developers...</p>
          ) : error ? (
            <p className="team-status" role="alert">{error}</p>
          ) : filteredPortfolios.length === 0 ? (
            <div className="team-empty">
              <span>⌕</span>
              <h3>No members found</h3>
              <p>Try another name, role, or skill.</p>
            </div>
          ) : (
            <div className="team-directory-grid">
              {filteredPortfolios.map((person, index) => (
                <article className="member-card" key={person.id}>
                  <div className="member-card-top">
                    <span className="member-number">
                      MEMBER / {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="member-arrow">↗</span>
                  </div>

                  <div className="member-avatar">
                    {person.profileImage ? (
                      <img
                        src={person.profileImage}
                        alt={person.name}
                      />
                    ) : (
                      (person.name || "U")
                        .trim()
                        .charAt(0)
                        .toUpperCase()
                    )}
                  </div>

                  <h3>{person.name}</h3>

                  <p className="member-role">
                    {person.headline || "Developer"}
                  </p>

                  <p className="member-about">
                    {person.about || "This member hasn't added an introduction yet."}
                  </p>

                  <div className="member-skills">
                    {(person.skills || []).slice(0, 4).map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}

                    {(person.skills || []).length > 4 && (
                      <span>+{person.skills.length - 4}</span>
                    )}

                    {(!person.skills || person.skills.length === 0) && (
                      <span>Skills coming soon</span>
                    )}
                  </div>

                  <div className="member-card-footer">
                    <span>
                      {person.projects?.length || 0} projects
                    </span>

                    <Link
                      className="member-view-button"
                      to={`/portfolio/${person.id}`}
                    >
                      View Portfolio <span>↗</span>
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* ABOUT THE PLATFORM */}
        <section className="team-about-section" id="about-team">
          <span className="section-index">02 / WHY WE BUILD</span>

          <h2>
            Different journeys.
            <br />
            <span>One place to showcase them.</span>
          </h2>

          <p>
            This platform brings our team's portfolios together.
            Each member manages their own skills, projects, and
            education, while visitors can explore everyone's work
            from one place.
          </p>

          <Link className="button-primary" to="/signup">
            Create your portfolio <span>↗</span>
          </Link>
        </section>
      </main>

      <footer className="site-footer">
        <Link className="brand" to="/">
          T<span>.</span>
        </Link>
        <p>A shared space for individual talent.</p>
        <a href="#home">Back to top ↑</a>
        <span>© {new Date().getFullYear()} Our Team</span>
      </footer>
    </div>
  );
}

export default Home;
