import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "./index.css";

import RVZPage from "./pages/RVZPage";
import SipAndDrivePage from "./pages/SipAndDrivePage";
import PillarsPage from "./pages/PillarsPage";
import SilvaMortisPage from "./pages/SilvaMortisPage";
import { projects } from "./projectData";

function Layout({ children }) {
  return (
    <div className="site">
      <header className="header">
        <Link to="/" className="logo">
          Jonah Ching [Nctnrl Studios] - GAME DEVELOPER PORTFOLIO
        </Link>

        <nav className="nav">
          {projects.map((project) => (
            <Link key={project.slug} to={`/projects/${project.slug}`}>
              {project.title}
            </Link>
          ))}

          <a href="/#about">About</a>
          <a href="/#experience">Resume</a>
          <a href="/#contact">Contact</a>
          <Link to="/">Home</Link>
        </nav>
      </header>

      {children}
    </div>
  );
}

function Home() {
  return (
    <Layout>
      <section id="about" className="section aboutGrid">
        <div className="portraitBox">
          <img
            src="/Profile.jpeg"
            alt="Nctnrl Studios"
            className="aboutImage"
          />
        </div>

        <div>
          <h2>About</h2>

          <p className="boldIntro">
            I’m a game systems developer and software engineer focused on
            multiplayer gameplay, scalable backend systems, and immersive player
            experiences.
          </p>

          <p>
            My work primarily centers around Roblox game development, gameplay
            architecture, AI systems, combat mechanics, networking, and
            full-stack web technologies.
          </p>

          <p>
            I enjoy building systems that feel responsive, polished, and
            scalable — from multiplayer combat and progression systems to UI
            flows and backend infrastructure.
          </p>

          <p>
            Outside of gameplay programming, I also work on creative direction,
            systems balancing, player experience design, and collaborative
            studio development.
          </p>

          <div className="studioLogos">
            <img src="/NctnrlSecond.webp" alt="Nctnrl Studios" />
            <img src="/Mickaj.png" alt="Mickaj Studios" />
          </div>
        </div>
      </section>

      <hr className="divider" />

      <section id="projects" className="section">
        <h2>Projects</h2>

        <div className="projectGrid">
          {projects.map((project) => (
            <article className="projectCard" key={project.slug}>
              <h3>
                {project.title} ({project.year})
              </h3>

              <Link to={`/projects/${project.slug}`}>
                <div className="projectImage">
                  <img src={project.image} alt={project.title} />
                </div>
              </Link>

              <p>
                <strong>Role:</strong> {project.role}
              </p>

              <p>
                <strong>Contributions:</strong> {project.short}
              </p>

              <p>
                <strong>Studio:</strong> {project.studio}
              </p>

              <p>
                <strong>Platforms:</strong> {project.platforms}
              </p>

              <p>
                <strong>Team Size:</strong> {project.teamSize}
              </p>

              <p>
                <strong>Project Length:</strong> {project.projectLength}
              </p>

              <p>
                <strong>Engine and Tools:</strong> {project.engineTools}
              </p>

              <div className="projectActions">
                <Link className="projectLink" to={`/projects/${project.slug}`}>
                  Portfolio Page
                </Link>

                <a
                  className="projectLink"
                  href={project.playLink}
                  target="_blank"
                  rel="noreferrer"
                >
                  Play on Roblox
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="experience" className="section resumeSection">
        <h2>Resume</h2>

        <p>
          For a full breakdown of my professional experience, internships,
          technical skills, and education, view or download my resume below.
        </p>

        <div className="projectActions">
          <a
            className="projectLink"
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
          >
            View Resume
          </a>

          <a className="projectLink" href="/resume.pdf" download>
            Download Resume
          </a>
        </div>
      </section>

     <section id="contact" className="section contact">
          <h2>Contact</h2>

          <div className="contactLinks">
            <a href="mailto:jonahiching@gmail.com">
              jonahiching@gmail.com
            </a>

            <a
              href="https://www.linkedin.com/in/jonah-ching-98183322b/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>

            <a
              href="https://github.com/jboino3"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>

            <a
              href="https://iokepa.itch.io"
              target="_blank"
              rel="noreferrer"
            >
              itch.io
            </a>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
            >
              Resume
            </a>
          </div>
        </section>
    </Layout>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/projects/rvz" element={<RVZPage />} />
        <Route path="/projects/sip-and-drive" element={<SipAndDrivePage />} />
        <Route path="/projects/pillars" element={<PillarsPage />} />
        <Route path="/projects/silva-mortis" element={<SilvaMortisPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;