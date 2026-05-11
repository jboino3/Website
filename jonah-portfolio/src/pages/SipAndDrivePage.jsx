import { Link } from "react-router-dom";
import { projects } from "../projectData";

export default function RVZPage() {
  const project = projects.find((p) => p.slug === "sip-and-drive");

  return (
    <div className="site">
      <section className="projectHero">
        <h1>
          {project.title} ({project.year})
        </h1>
      </section>

      <section className="section projectDetail">
        <div className="largeImage">
          <img src={project.image} alt={project.title} />
        </div>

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

        <hr className="divider" />

        <h2>Wave Handling System</h2>

        <p>
          Put your deeper RVZ explanations, screenshots, code snippets,
          architecture diagrams, and system breakdowns here.
        </p>

        <Link className="projectLink" to="/">
          ← Back Home
        </Link>
      </section>
    </div>
  );
}