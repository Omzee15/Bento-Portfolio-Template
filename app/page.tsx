"use client";

import Image from "next/image";
import {
  CSSProperties,
  ReactNode,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

type LoaderStage = "setup" | "fill" | "reveal" | "move" | "done";

const portraitSrc = "/assets/om-portrait.png";

export default function Home() {
  const portraitSlotRef = useRef<HTMLDivElement | null>(null);
  const [stage, setStage] = useState<LoaderStage>("setup");
  const [flightStyle, setFlightStyle] = useState<CSSProperties | undefined>();

  useLayoutEffect(() => {
    const setTargetPosition = () => {
      const target = portraitSlotRef.current?.getBoundingClientRect();

      if (!target) {
        return;
      }

      setFlightStyle({
        left: `${target.left}px`,
        top: `${target.top}px`,
        width: `${target.width}px`,
        height: `${target.height}px`,
      });
    };

    const measureFrame = window.requestAnimationFrame(() => {
      setTargetPosition();
      setStage("fill");
    });

    window.addEventListener("resize", setTargetPosition);

    return () => {
      window.cancelAnimationFrame(measureFrame);
      window.removeEventListener("resize", setTargetPosition);
    };
  }, []);

  useEffect(() => {
    if (stage !== "fill") {
      return;
    }

    const revealTimer = window.setTimeout(() => {
      setStage("reveal");
    }, 2300);

    return () => {
      window.clearTimeout(revealTimer);
    };
  }, [stage]);

  useEffect(() => {
    const setTargetPosition = () => {
      const target = portraitSlotRef.current?.getBoundingClientRect();

      if (!target) {
        return;
      }

      setFlightStyle({
        left: `${target.left}px`,
        top: `${target.top}px`,
        width: `${target.width}px`,
        height: `${target.height}px`,
      });
    };

    if (stage === "reveal") {
      const firstFrame = window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          setTargetPosition();
          setStage("move");
        });
      });

      return () => {
        window.cancelAnimationFrame(firstFrame);
      };
    }

    if (stage === "move") {
      const doneTimer = window.setTimeout(() => {
        setStage("done");
      }, 980);

      window.addEventListener("resize", setTargetPosition);

      return () => {
        window.clearTimeout(doneTimer);
        window.removeEventListener("resize", setTargetPosition);
      };
    }
  }, [stage]);

  const isContentVisible = stage !== "setup" && stage !== "fill";
  const portraitMotionStyle =
    stage === "move"
      ? flightStyle
      : flightStyle
        ? { width: flightStyle.width, height: flightStyle.height }
        : undefined;

  return (
    <main className={`portfolio-page ${isContentVisible ? "portfolio-page--visible" : ""}`}>
      <section className="portfolio-stage" aria-label="Om Gupta portfolio">
        <nav className="nav-card" aria-label="Main navigation">
          <a className="brand" href="#top">
            Om Gupta
          </a>
          <div className="header-socials">
            <a href="https://instagram.com/om_gupta915" target="_blank" rel="noreferrer" aria-label="Instagram">
              <InstagramIcon />
            </a>
            <a href="https://www.linkedin.com/in/om-gupta915/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <LinkedInIcon />
            </a>
            <a href="https://github.com/Omzee15" target="_blank" rel="noreferrer" aria-label="GitHub">
              <GitHubIcon />
            </a>
          </div>
        </nav>

        <div className="bento-grid" id="top">
          <article className="card hero-card">
            <SectionTitle>Everything I Built</SectionTitle>
            <div className="project-showcase">
              <ProjectItem
                title="Explainable AI"
                meta="Python, Scikit-Learn, SHAP, LIME"
                detail="Random Forest Titanic model with feature dependencies, SHAP values, feature importance, and decision-boundary interpretation."
              />
              <ProjectItem
                title="HireScout"
                meta="Gemini Audio API, LangChain, Python, JavaScript"
                detail="Mock interview platform with resume parsing, real-time voice interviews, and personalized AI feedback, scaled to 1,200 daily users."
              />
              <ProjectItem
                title="BillBot"
                meta="Python, FastAPI, PostgreSQL, Gemini, Telegram"
                detail="Telegram bill-management bot that parses bill images with Gemini, stores structured OCR data, and serves live bill tracking."
              />
              <ProjectItem
                title="EchoDcrypt"
                meta="JavaScript, Canvas API, Electron, Netlify"
                detail="Client-side LSB steganography tool for hiding and extracting messages in images and videos without data leaving the device."
              />
              <ProjectItem
                title="NeuroDB"
                meta="Electron, PostgreSQL, LangChain, Gemini"
                detail="AI-powered PostgreSQL desktop manager with natural-language SQL, schema context, DBML diagrams, snippets, exports, and 25,000+ active users."
              />
              <ProjectItem
                title="ProjectNest"
                meta="React, TypeScript, Go, PostgreSQL"
                detail="AI-enhanced project management platform with JWT auth, visual collaboration, and a DevSprint-AI assistant."
              />
            </div>
          </article>

          <figure
            className="card portrait-card"
          >
            <div className="portrait-photo-frame" ref={portraitSlotRef}>
              {stage === "done" && (
                <Image
                  className="portrait-image portrait-image-final"
                  src={portraitSrc}
                  alt="Om Gupta holding sunglasses"
                  fill
                  sizes="(max-width: 760px) 100vw, 240px"
                  priority
                />
              )}
            </div>
          </figure>

          <article className="card bio-card" id="about">
            <SectionTitle>About Me</SectionTitle>
            <p className="body-copy">
              I build AI-first products that turn messy real-world problems into
              useful, working systems - from intelligent web apps to robotics that
              can listen, reason, and respond.
            </p>
            <div className="mini-stack">
              <span>B.Tech CSE AIML - SMIT</span>
              <span>Diploma in Robotics - VES Polytechnic</span>
            </div>
          </article>

          <article className="card reach-card">
            <SectionTitle>My Experiences</SectionTitle>
            <div className="timeline-list">
              <ExperienceItem
                role="Software Engineering Intern"
                place="Pi-Labs"
                detail="Go microservices, PostgreSQL schemas, Docker deployment, JWT authentication, RBAC, and AI/audio intelligence workflows."
              />
              <ExperienceItem
                role="Software Engineering Job Simulation"
                place="J.P. Morgan Chase & Co."
                detail="Spring Boot transaction processing with Kafka, Spring Data JPA, H2, REST APIs, and integration testing."
              />
              <ExperienceItem
                role="GenAI Job Simulation"
                place="Boston Consulting Group"
                detail="AI financial chatbot using Python, pandas, SEC 10-K/10-Q data extraction, and rule-based financial insight logic."
              />
              <ExperienceItem
                role="Independent Researcher"
                place="Self-Initiated Research"
                detail="Hugging Face research across fine-tuning, preprocessing, deployment strategies, and transformer-model optimization."
              />
              <ExperienceItem
                role="AI & Robotics Developer"
                place="iHub SMIT"
                detail="Built SmitBot on Raspberry Pi 5 with fine-tuned LLaMA, Piper TTS, real-STT, servo gestures, and local speech-to-speech."
              />
              <ExperienceItem
                role="Intern"
                place="Parallax Labs"
                detail="Python Blender add-on for shared 3D asset access, improving collaboration with secure version-controlled asset sharing."
              />
            </div>
          </article>

          <article className="card portfolio-card">
            <SectionTitle>Achievements</SectionTitle>
            <div className="compact-list achievement-list">
              <p>Devopia&apos;24 - 1st Position for an autonomous Drone Delivery System.</p>
              <p>Techno-Innova&apos;23 - 1st Position for AI predictive maintenance research.</p>
              <p>Technothon&apos;21 - 1st Position for an AI-powered Stock Management System.</p>
              <p>Protech 2023 - 1st Position for an IoT agriculture soil examining system.</p>
            </div>
          </article>

          <article className="card skills-card">
            <SectionTitle>My Skills</SectionTitle>
            <div className="skill-cloud">
              <span>Go</span>
              <span>React</span>
              <span>TypeScript</span>
              <span>Python</span>
              <span>PostgreSQL</span>
              <span>LangChain</span>
              <span>Gemini</span>
              <span>Docker</span>
              <span>Electron</span>
              <span>Robotics</span>
              <span>FastAPI</span>
              <span>TensorFlow</span>
              <span>KiCad</span>
              <span>Kafka</span>
            </div>
          </article>

          <div className="card stats-card" id="testimonials">
            <div>
              <strong>10+</strong>
              <span>Projects</span>
            </div>
            <div>
              <strong>40k+</strong>
              <span>Users</span>
            </div>
            <div>
              <strong>10+</strong>
              <span>
                National
                <br />
                Awards
              </span>
            </div>
          </div>
        </div>
      </section>

      {(stage === "setup" || stage === "fill") && (
        <div className="intro-loader" aria-hidden="true" />
      )}
      {stage !== "setup" && stage !== "done" && (
        <div
          className={`portrait-motion portrait-motion--${stage}`}
          style={portraitMotionStyle}
        >
          <Image
            className="portrait-image"
            src={portraitSrc}
            alt="Om Gupta holding sunglasses"
            fill
            sizes="(max-width: 760px) 100vw, 240px"
            priority
          />
        </div>
      )}
    </main>
  );
}

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <header className="section-title">
      <h2>{children}</h2>
      <span />
    </header>
  );
}

function ProjectItem({
  title,
  meta,
  detail,
}: {
  title: string;
  meta: string;
  detail: string;
}) {
  return (
    <article className="project-item">
      <h3>{title}</h3>
      <p className="item-meta">{meta}</p>
      <p>{detail}</p>
    </article>
  );
}

function ExperienceItem({
  role,
  place,
  detail,
}: {
  role: string;
  place: string;
  detail: string;
}) {
  return (
    <article className="experience-item">
      <div>
        <h3>{role}</h3>
        <p>{place}</p>
      </div>
      <p>{detail}</p>
    </article>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" role="img" aria-hidden="true">
      <path d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm0 2A3.8 3.8 0 0 0 4 7.8v8.4A3.8 3.8 0 0 0 7.8 20h8.4a3.8 3.8 0 0 0 3.8-3.8V7.8A3.8 3.8 0 0 0 16.2 4H7.8Zm4.2 3.2A4.8 4.8 0 1 1 12 16.8a4.8 4.8 0 0 1 0-9.6Zm0 2A2.8 2.8 0 1 0 12 14.8a2.8 2.8 0 0 0 0-5.6Zm5.05-2.45a1.2 1.2 0 1 1 0 2.4a1.2 1.2 0 0 1 0-2.4Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" role="img" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.58c0-1.33-.03-3.04-1.85-3.04c-1.85 0-2.14 1.45-2.14 2.94v5.68H9.35V9h3.41v1.56h.05a3.74 3.74 0 0 1 3.36-1.85c3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13a2.06 2.06 0 0 1 0 4.13Zm1.78 13.02H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" role="img" aria-hidden="true">
      <path d="M12 .5A12 12 0 0 0 8.2 23.9c.6.1.82-.26.82-.58v-2.05c-3.34.73-4.04-1.42-4.04-1.42c-.55-1.38-1.34-1.75-1.34-1.75c-1.09-.75.08-.73.08-.73c1.2.08 1.84 1.24 1.84 1.24c1.08 1.84 2.82 1.31 3.5 1c.11-.78.42-1.31.76-1.61c-2.66-.3-5.46-1.33-5.46-5.93c0-1.31.47-2.38 1.24-3.22c-.12-.3-.54-1.53.12-3.18c0 0 1.01-.32 3.3 1.23a11.47 11.47 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23c.66 1.65.24 2.88.12 3.18c.77.84 1.24 1.91 1.24 3.22c0 4.61-2.8 5.62-5.48 5.92c.43.37.82 1.1.82 2.23v3.31c0 .32.21.69.83.57A12 12 0 0 0 12 .5Z" />
    </svg>
  );
}
