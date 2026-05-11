import { Link } from "react-router-dom";
import { projects } from "../projectData";
import "./ProjectPage.css";

const screenshots = [
  {
    src: "/rvz/wave-handler.png",
    alt: "RVZ wave handler code",
    caption: "Wave Handler — controls wave flow, spawning, timing, and wave completion.",
  },
  {
    src: "/rvz/wave-config.png",
    alt: "RVZ wave config code",
    caption: "Wave Config — defines enemy types, wave structure, scaling, and boss wave setup.",
  },
  {
    src: "/rvz/tower-combat.png",
    alt: "RVZ tower combat code",
    caption: "Tower Combat — handles targeting, cooldowns, damage, attacks, and combat flow.",
  },
  {
    src: "/rvz/tower-grid.png",
    alt: "RVZ tower grid code",
    caption: "Tower Grid — manages placement logic, tile validation, and grid-based tower setup.",
  },
  {
    src: "/rvz/zombie-traits.png",
    alt: "RVZ zombie traits code",
    caption: "Zombie Traits — stores unique enemy behavior such as hidden, armored, summoner, and special modifiers.",
  },
  {
    src: "/rvz/special-zombie-handler.png",
    alt: "RVZ special zombie handler code",
    caption: "Special Zombie Handler — runs trait-based enemy logic and special zombie behaviors.",
  },
  {
    src: "/rvz/boss-handler.png",
    alt: "RVZ boss handler code",
    caption: "Boss Handler — controls boss abilities, summoning, lane behavior, and special attacks.",
  },
  {
    src: "/rvz/rvz-lobby.png",
    alt: "RVZ lobby code",
    caption: "Lobby Flow — handles map selection, difficulty selection, queue data, and cross-place transfer.",
  },
];

export default function RVZPage() {
  const project = projects.find((p) => p.slug === "rvz");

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
            <img src={project.image} alt={project.title} />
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
          I worked on the core gameplay architecture for Roblox vs Zombies,
          including wave handling, tower combat, zombie pathing, special enemy
          traits, boss systems, VFX handling, lobby flow, and cross-place data
          transfer. My focus was building reusable systems so new towers,
          enemies, bosses, and wave types could be added without rewriting the
          core game loop.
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

        <h2>Wave Handling System</h2>

        <p>
          The wave system controlled enemy spawning, wave timing, difficulty
          scaling, and wave completion. I separated wave configuration from wave
          execution, which made it easier to adjust enemy counts, enemy types,
          boss waves, and difficulty pacing.
        </p>

        <div className="caseStudyGrid">
          <figure className="caseStudyImage">
            <img src="/rvz/wave-handler.png" alt="RVZ wave handler" />
            <figcaption>Wave execution and progression logic.</figcaption>
          </figure>

          <figure className="caseStudyImage">
            <img src="/rvz/wave-config.png" alt="RVZ wave config" />
            <figcaption>Wave data, enemy setup, and scaling values.</figcaption>
          </figure>
        </div>

        <h2>Tower Combat and Grid Placement</h2>

        <p>
          I implemented tower systems for targeting, cooldown handling, damage
          calculation, attack timing, and VFX syncing. The tower grid handled
          placement validation and made sure towers interacted correctly with
          the lane and tile-based map structure.
        </p>

        <div className="caseStudyGrid">
          <figure className="caseStudyImage">
            <img src="/rvz/tower-combat.png" alt="RVZ tower combat" />
            <figcaption>Tower attack, targeting, and combat logic.</figcaption>
          </figure>

          <figure className="caseStudyImage">
            <img src="/rvz/tower-grid.png" alt="RVZ tower grid" />
            <figcaption>Grid-based placement and tile validation.</figcaption>
          </figure>
        </div>

        <h2>Zombie Traits and Special Enemies</h2>

        <p>
          I built modular enemy trait handling so zombies could gain special
          behaviors such as hidden status, armor reduction, summoning,
          reflection damage, and other stat-based modifiers. This helped keep
          enemy logic scalable instead of hardcoding every zombie as a separate
          one-off script.
        </p>

        <div className="caseStudyGrid">
          <figure className="caseStudyImage">
            <img src="/rvz/zombie-traits.png" alt="RVZ zombie traits" />
            <figcaption>Trait data for unique zombie behavior.</figcaption>
          </figure>

          <figure className="caseStudyImage">
            <img
              src="/rvz/special-zombie-handler.png"
              alt="RVZ special zombie handler"
            />
            <figcaption>Trait execution and special enemy handling.</figcaption>
          </figure>
        </div>

        <h2>Boss Systems</h2>

        <p>
          Bosses used separate handlers from normal zombies because they needed
          unique ability logic, movement behavior, summoning, lane control, and
          map pressure mechanics. This made it easier to create bosses that felt
          different from standard enemies.
        </p>

        <div className="singleCaseImage">
          <figure className="caseStudyImage">
            <img src="/rvz/boss-handler.png" alt="RVZ boss handler" />
            <figcaption>Boss ability and special behavior handling.</figcaption>
          </figure>
        </div>

        <h2>Lobby and Data Transfer</h2>

        <p>
          I helped build the lobby flow where players selected maps, difficulty,
          levels, and tower loadouts before being sent into the game. Match data
          was packaged and transferred into the active game space so the server
          could initialize the correct map, mode, difficulty, and player setup.
        </p>

        <div className="singleCaseImage">
          <figure className="caseStudyImage">
            <img src="/rvz/rvz-lobby.png" alt="RVZ lobby flow" />
            <figcaption>Lobby selection and cross-place game data flow.</figcaption>
          </figure>
        </div>

        <Link className="projectLink" to="/">
          ← Back Home
        </Link>
      </section>
    </div>
  );
}