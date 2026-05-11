import { Link } from "react-router-dom";
import { projects } from "../projectData";
import "./ProjectPage.css";

const screenshots = [
  {
    src: "/sip-and-drive/core-script.png",
    alt: "Sip and Drive core script",
    caption: "Core Script — organizes major gameplay systems and shared setup logic.",
  },
  {
    src: "/sip-and-drive/game-handler.png",
    alt: "Sip and Drive game handler",
    caption: "Game Handler — manages gameplay flow, events, and system communication.",
  },
  {
    src: "/sip-and-drive/networking-handler.png",
    alt: "Sip and Drive networking handler",
    caption: "Networking Handler — handles multiplayer communication between client and server.",
  },
  {
    src: "/sip-and-drive/ai-handler.png",
    alt: "Sip and Drive AI handler",
    caption: "AI Handler — controls NPC behavior, movement, and event responses.",
  },
  {
    src: "/sip-and-drive/ai-moving.png",
    alt: "Sip and Drive AI movement",
    caption: "AI Movement — waypoint/pathfinding logic for NPC navigation.",
  },
  {
    src: "/sip-and-drive/heist-handler.png",
    alt: "Sip and Drive heist handler",
    caption: "Heist Handler — manages robbery events, objectives, triggers, and reward flow.",
  },
  {
    src: "/sip-and-drive/bar.png",
    alt: "Sip and Drive bar system",
    caption: "Bar System — handles drink interaction, ordering, and bar gameplay logic.",
  },
  {
    src: "/sip-and-drive/gun-handler.png",
    alt: "Sip and Drive gun handler",
    caption: "Gun Handler — controls weapon logic, hit detection, damage, and replication.",
  },
];

export default function SipAndDrivePage() {
  const project = projects.find((p) => p.slug === "sip-and-drive");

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
            <img src="/sip-and-drive/sip-and-drive-hero.png" alt={project.title} />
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
          I worked on gameplay systems for Sip and Drive including AI navigation,
          heist events, bar interactions, drink mixing, blackout effects, gun
          handling, multiplayer networking, and overall gameplay scripting. My
          focus was building reusable systems that supported social gameplay,
          driving-focused interactions, and multiplayer event flow.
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

        <h2>Core Gameplay Architecture</h2>

        <p>
          The core script and game handler acted as the foundation for the
          experience. These systems organized major gameplay features, connected
          multiplayer events, and helped separate different pieces of logic so
          systems like heists, weapons, AI, and bar interactions could run
          cleanly without being tightly coupled together.
        </p>

        <div className="caseStudyGrid">
          <figure className="caseStudyImage">
            <img src="/sip-and-drive/core-script.png" alt="Core script" />
            <figcaption>Core script structure and shared setup logic.</figcaption>
          </figure>

          <figure className="caseStudyImage">
            <img src="/sip-and-drive/game-handler.png" alt="Game handler" />
            <figcaption>Gameplay flow and system coordination.</figcaption>
          </figure>
        </div>

        <h2>AI Pathfinding and NPC Movement</h2>

        <p>
          I helped implement AI logic for NPC navigation and event behavior.
          The AI systems used movement/pathing logic to control how characters
          moved through the world, responded to gameplay events, and interacted
          with heist or combat scenarios.
        </p>

        <div className="caseStudyGrid">
          <figure className="caseStudyImage">
            <img src="/sip-and-drive/ai-handler.png" alt="AI handler" />
            <figcaption>AI behavior handling and event response logic.</figcaption>
          </figure>

          <figure className="caseStudyImage">
            <img src="/sip-and-drive/ai-moving.png" alt="AI moving" />
            <figcaption>NPC movement and navigation logic.</figcaption>
          </figure>
        </div>

        <h2>Heist Systems</h2>

        <p>
          I worked on scripted heist events that gave players cooperative
          objectives and structured gameplay moments. The heist handler managed
          event setup, triggers, mission flow, active states, and reward
          handling so the system could support multiple robbery-style scenarios.
        </p>

        <div className="caseStudyGrid">
          <figure className="caseStudyImage">
            <img src="/sip-and-drive/heist-handler.png" alt="Heist handler" />
            <figcaption>Heist event setup, state handling, and objective flow.</figcaption>
          </figure>

          <figure className="caseStudyImage">
            <img src="/sip-and-drive/heist-in-action.png" alt="Heist in action" />
            <figcaption>Heist gameplay running in the live experience.</figcaption>
          </figure>
        </div>

        <h2>Bar, Drinking, and Blackout Systems</h2>

        <p>
          I implemented interactive bar and drinking systems where player
          choices could trigger drink mixing, intoxication states, and blackout
          effects. These mechanics added social gameplay while also changing the
          player experience through visual effects, state changes, and scripted
          consequences.
        </p>

        <div className="caseStudyGrid">
          <figure className="caseStudyImage">
            <img src="/sip-and-drive/bar.png" alt="Bar system" />
            <figcaption>Bar interaction and drink selection logic.</figcaption>
          </figure>

          <figure className="caseStudyImage">
            <img src="/sip-and-drive/drunk.png" alt="Drunk system" />
            <figcaption>Drink state handling and intoxication effects.</figcaption>
          </figure>

          <figure className="caseStudyImage">
            <img src="/sip-and-drive/blackout.png" alt="Blackout system" />
            <figcaption>Blackout feature and player state transition logic.</figcaption>
          </figure>
        </div>

        <h2>Gun and Combat Handling</h2>

        <p>
          I worked on the gun handler system responsible for weapon logic,
          firing behavior, hit detection, damage handling, and multiplayer
          replication. This helped keep combat interactions responsive while
          still organizing the logic through reusable handlers.
        </p>

        <div className="caseStudyGrid">
          <figure className="caseStudyImage">
            <img src="/sip-and-drive/gun-handler.png" alt="Gun handler" />
            <figcaption>Weapon handling, hit detection, and damage logic.</figcaption>
          </figure>

          <figure className="caseStudyImage">
            <img src="/sip-and-drive/gun-in-action.png" alt="Gun in action" />
            <figcaption>Weapon system shown during gameplay.</figcaption>
          </figure>
        </div>

        <h2>Networking and Multiplayer Flow</h2>

        <p>
          Multiplayer systems connected gameplay actions between players and the
          server. The networking handler helped coordinate remote communication
          for gameplay events, interactions, weapons, and other shared systems
          so players experienced the same world state during active gameplay.
        </p>

        <div className="singleCaseImage">
          <figure className="caseStudyImage">
            <img
              src="/sip-and-drive/networking-handler.png"
              alt="Networking handler"
            />
            <figcaption>Client/server communication and multiplayer event handling.</figcaption>
          </figure>
        </div>

        <Link className="projectLink" to="/">
          ← Back Home
        </Link>
      </section>
    </div>
  );
}