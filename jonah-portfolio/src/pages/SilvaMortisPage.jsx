import { Link } from "react-router-dom";
import { projects } from "../projectData";
import "./ProjectPage.css";

const screenshots = [
  {
    src: "/SilvaMortis/coregamehandler-andfilestructure.png",
    alt: "Silva Mortis core game handler and file structure",
    caption:
      "Core Game Handler and File Structure — organizes the main gameplay loop, match flow, and system modules.",
  },
  {
    src: "/SilvaMortis/hero-abilities-and-stats-info.png",
    alt: "Silva Mortis hero abilities and stats info",
    caption:
      "Hero Abilities and Stats — stores character data, ability values, and gameplay balancing information.",
  },
  {
    src: "/SilvaMortis/match-automation.png",
    alt: "Silva Mortis match automation",
    caption:
      "Match Automation — supports automated match flow, difficulty adjustments, and AI-driven balancing concepts.",
  },
  {
    src: "/SilvaMortis/stats-in-action.png",
    alt: "Silva Mortis stats in action",
    caption:
      "Stats in Action — shows gameplay stat changes being applied during an active match.",
  },
  {
    src: "/SilvaMortis/in-game-screenshot.png",
    alt: "Silva Mortis in-game screenshot",
    caption:
      "In-Game Showcase — gameplay environment, player experience, and MOBA-inspired match flow.",
  },
];

export default function SilvaMortisPage() {
  const project = projects.find((p) => p.slug === "silva-mortis");

  return (
    <div className="site">
      <section className="projectHero">
        <h1>
          {project.title} ({project.year})
        </h1>
      </section>

      <section className="section projectDetail">
        <div className="projectIntroGrid">
          <div className="largeImage">
            <img
              src="/SilvaMortis/silva-mortis-hero.png"
              alt={project.title}
            />
          </div>

          <div className="projectFacts">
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

            <p>
              <strong>Link:</strong>{" "}
              <a
                className="projectLink"
                href={project.playLink}
                target="_blank"
                rel="noreferrer"
              >
                Play on Roblox
              </a>
            </p>
          </div>
        </div>

        <hr className="divider" />

        <h2>Summary of Contributions</h2>

        <p>
          I worked on core systems for Silva Mortis, including UI handling,
          hero ability touch-ups, stat systems, match automation, adaptive AI
          concepts, and the main MOBA-style gameplay loop. My focus was helping
          connect player-facing gameplay systems with scalable backend logic so
          the game could support hero combat, lane-based gameplay, and dynamic
          match balancing.
        </p>

        <div className="caseStudyGrid">
          {screenshots.map((shot) => (
            <figure className="caseStudyImage" key={shot.src}>
              <img src={shot.src} alt={shot.alt} />
              <figcaption>{shot.caption}</figcaption>
            </figure>
          ))}
        </div>

        <hr className="divider" />

        <h2>Core Game Handler and File Structure</h2>

        <p>
          The core game handler organized the main match flow and helped connect
          different gameplay systems together. This included setup logic,
          match state, hero systems, UI flow, automation logic, and reusable
          module structure for easier development across the team.
        </p>

        <div className="singleCaseImage">
          <figure className="caseStudyImage">
            <img
              src="/SilvaMortis/coregamehandler-andfilestructure.png"
              alt="Silva Mortis core game handler and file structure"
            />
            <figcaption>
              Main file structure and core game handler organization.
            </figcaption>
          </figure>
        </div>

        <h2>Hero Abilities and Stats</h2>

        <p>
          I worked on character ability touch-ups and stat handling for the hero
          systems. This included organizing ability values, balancing character
          behavior, and making sure hero-specific systems could be tuned without
          hardcoding every value directly into gameplay scripts.
        </p>

        <div className="caseStudyGrid">
          <figure className="caseStudyImage">
            <img
              src="/SilvaMortis/hero-abilities-and-stats-info.png"
              alt="Silva Mortis hero abilities and stats info"
            />
            <figcaption>
              Hero ability data, stat information, and balancing values.
            </figcaption>
          </figure>

          <figure className="caseStudyImage">
            <img
              src="/SilvaMortis/stats-in-action.png"
              alt="Silva Mortis stats in action"
            />
            <figcaption>
              Stat changes being applied during gameplay.
            </figcaption>
          </figure>
        </div>

        <h2>Match Automation and Adaptive AI</h2>

        <p>
          I helped design adaptive AI concepts that used match data to adjust
          gameplay balance during a match. The idea was to track match telemetry
          and use OpenAI-driven logic to recommend or apply stat adjustments for
          systems like minion pressure, tower strength, hero difficulty, and
          overall match pacing.
        </p>

        <div className="singleCaseImage">
          <figure className="caseStudyImage">
            <img
              src="/SilvaMortis/match-automation.png"
              alt="Silva Mortis match automation"
            />
            <figcaption>
              Match automation and adaptive balancing logic.
            </figcaption>
          </figure>
        </div>

        <h2>UI Handling and Player Flow</h2>

        <p>
          I also worked on UI handling for player-facing systems. This included
          helping connect interface elements to gameplay logic, making sure
          players could understand match state, hero information, stats, and
          in-game feedback during active gameplay.
        </p>

        <h2>In-Game Gameplay Showcase</h2>

        <p>
          Silva Mortis was designed as a MOBA-inspired Roblox experience with
          heroes, lane structure, jungle gameplay, combat flow, and adaptive AI
          ideas. The systems were built to support strategic multiplayer matches
          while keeping the project flexible for future heroes, abilities, and
          balance changes.
        </p>

        <div className="singleCaseImage">
          <figure className="caseStudyImage">
            <img
              src="/SilvaMortis/in-game-screenshot.png"
              alt="Silva Mortis in-game screenshot"
            />
            <figcaption>
              In-game screenshot showing the MOBA-inspired environment and
              gameplay direction.
            </figcaption>
          </figure>
        </div>

        <Link className="projectLink" to="/">
          ← Back Home
        </Link>
      </section>
    </div>
  );
}