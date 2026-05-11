import { Link } from "react-router-dom";
import { projects } from "../projectData";
import "./ProjectPage.css";

const screenshots = [
  {
    src: "/pillars/core-game-handler.png",
    alt: "Pillars core game handler",
    caption: "Core Game Handler — manages round flow, match state, win conditions, and main gameplay logic.",
  },
  {
    src: "/pillars/block-placement.png",
    alt: "Pillars block placement system",
    caption: "Block Placement — handles player building, placement validation, and in-game construction flow.",
  },
  {
    src: "/pillars/weapon.png",
    alt: "Pillars weapon system",
    caption: "Weapon System — handles attack flow, weapon interactions, combat states, and server-side validation.",
  },
  {
    src: "/pillars/damage-and-knockback.png",
    alt: "Pillars damage and knockback system",
    caption: "Damage and Knockback — calculates damage, applies force, and creates physics-based combat reactions.",
  },
  {
    src: "/pillars/tool-tracker.png",
    alt: "Pillars tool tracker",
    caption: "Tool Tracker — tracks equipped tools, player actions, and active combat/building states.",
  },
  {
    src: "/pillars/weapon-info.png",
    alt: "Pillars weapon info configuration",
    caption: "Weapon Info — stores configurable weapon values such as damage, range, cooldown, and knockback.",
  },
];

export default function PillarsPage() {
  const project = projects.find((p) => p.slug === "pillars");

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
            <img src="/pillars/pillar-hero.png" alt={project.title} />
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
          I worked on core gameplay systems for Pillars, including the main game
          handler, block placement logic, weapon interactions, tool tracking,
          damage handling, knockback physics, and multiplayer combat flow. My
          focus was building responsive systems that supported fast-paced
          physics-based gameplay while keeping combat and building interactions
          organized through reusable handlers.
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

        <h2>Core Game Handler</h2>

        <p>
          The core game handler managed the main gameplay loop, including round
          state, player setup, match progression, win conditions, and game flow.
          This system acted as the foundation that coordinated combat, building,
          player tools, and end-of-match behavior.
        </p>

        <div className="caseStudyGrid">
          <figure className="caseStudyImage">
            <img
              src="/pillars/core-game-handler.png"
              alt="Pillars core game handler"
            />
            <figcaption>Main round flow, player state, and match handling.</figcaption>
          </figure>

          <figure className="caseStudyImage">
            <img
              src="/pillars/game-win-showcase.png"
              alt="Pillars win showcase"
            />
            <figcaption>Win condition handling and end-of-round showcase.</figcaption>
          </figure>
        </div>

        <h2>Block Placement System</h2>

        <p>
          I helped implement the block placement logic that allowed players to
          build during gameplay. The system handled placement validation, active
          player tools, grid/position checks, and server-side interaction rules
          so players could place blocks consistently during live matches.
        </p>

        <div className="singleCaseImage">
          <figure className="caseStudyImage">
            <img
              src="/pillars/block-placement.png"
              alt="Pillars block placement"
            />
            <figcaption>Block placement and build interaction logic.</figcaption>
          </figure>
        </div>

        <h2>Weapon Interactions</h2>

        <p>
          I worked on weapon systems that handled attack timing, equipped tool
          state, hit validation, damage calculation, and combat interactions.
          Weapon data was separated into configurable values so different tools
          could have their own damage, range, cooldown, and knockback behavior.
        </p>

        <div className="caseStudyGrid">
          <figure className="caseStudyImage">
            <img src="/pillars/weapon.png" alt="Pillars weapon system" />
            <figcaption>Weapon attack flow and combat handling.</figcaption>
          </figure>

          <figure className="caseStudyImage">
            <img src="/pillars/weapon-info.png" alt="Pillars weapon info" />
            <figcaption>Configurable weapon stats and tuning values.</figcaption>
          </figure>
        </div>

        <h2>Damage and Knockback</h2>

        <p>
          The damage and knockback systems handled the result of successful
          attacks. When a player was hit, the system calculated damage, applied
          knockback force, and triggered the correct combat response. This helped
          make hits feel physical instead of just subtracting health.
        </p>

        <div className="singleCaseImage">
          <figure className="caseStudyImage">
            <img
              src="/pillars/damage-and-knockback.png"
              alt="Pillars damage and knockback"
            />
            <figcaption>Damage calculation and physics-based knockback logic.</figcaption>
          </figure>
        </div>

        <h2>Tool Tracking and Player State</h2>

        <p>
          I implemented tool tracking logic to monitor which tools players had
          equipped and what actions they were currently performing. This helped
          coordinate building, attacking, cooldowns, and combat states without
          mixing all player interaction logic into one large script.
        </p>

        <div className="singleCaseImage">
          <figure className="caseStudyImage">
            <img src="/pillars/tool-tracker.png" alt="Pillars tool tracker" />
            <figcaption>Equipped tool and player action state tracking.</figcaption>
          </figure>
        </div>

        <h2>Lobby and Match Flow</h2>

        <p>
          I also worked on gameplay flow around the lobby and match setup,
          helping connect the pre-game state to active gameplay. This supported
          the transition from player entry into the actual round systems,
          including setup, tools, and match initialization.
        </p>

        <div className="singleCaseImage">
          <figure className="caseStudyImage">
            <img src="/pillars/lobby.png" alt="Pillars lobby" />
            <figcaption>Lobby flow and pre-match setup.</figcaption>
          </figure>
        </div>

        <Link className="projectLink" to="/">
          ← Back Home
        </Link>
      </section>
    </div>
  );
}