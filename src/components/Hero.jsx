import Opening from "./Opening";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

import {
  FiDownload,
  FiGrid,
  FiMapPin,
  FiRotateCcw,
} from "react-icons/fi";

import {
  FaReact,
  FaGithub,
  FaLinkedinIn,
} from "react-icons/fa";

import {
  SiTypescript,
  SiSupabase,
  SiJavascript,
  SiTailwindcss,
  SiX,
} from "react-icons/si";

import { assets } from "../assets/assets";

export default function Hero() {
  const reduced = useReducedMotion();

  const [playing, play] = useState(
    () => !reduced && !location.hash && window.scrollY === 0
  );

  useEffect(() => {
    if (!playing) return;

    const end = (e) => {
      if (e.type === "scroll" && window.scrollY < 3) return;
      if (e.type === "keydown" && e.key !== "Escape") return;

      play(false);
    };

    const timer = setTimeout(() => play(false), 7210);

    window.addEventListener("keydown", end);
    window.addEventListener("scroll", end);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", end);
      window.removeEventListener("scroll", end);
    };
  }, [playing]);

  const rise = (d) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 32 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.65,
            delay: d,
            ease: [0.2, 0.8, 0.25, 1],
          },
        };

  return (
    <section id="home">
      {playing && <Opening close={() => play(false)} />}

      <div
        key={String(playing)}
        className="wrap hero"
        inert={playing}
      >
        {/* PROFILE VIEWS */}

      <motion.div
  className="heroViews"
  {...rise(0.45)}
>
  <span
    className="visitorPulse"
    aria-hidden="true"
  />

  <img
    src="https://komarev.com/ghpvc/?username=faisalsiddiqui-vercel-portfolio&label=&color=15151f&style=flat-square&base=212"
    alt="Profile visit count"
    referrerPolicy="no-referrer"
  />

  <span className="visitorText">
    visits
  </span>
</motion.div>

        {/* HERO INTRO */}

        <div className="intro">
          <motion.div
            {...rise(0)}
            className="status"
          >
            <i />
            Available for work
          </motion.div>

      <h1
  style={{
    fontSize: "clamp(2.8rem, 5.5vw, 5.5rem)",
    fontWeight: 800,
    lineHeight: 1.05,
    letterSpacing: "-0.05em",
    color: "#ffffff",
    margin: 0,
  }}
>
  <motion.span {...rise(0.08)}>
    Faisal
  </motion.span>

  <motion.span {...rise(0.19)}>
    Siddiqui<span style={{ color: "#bb9bff" }}>.</span>
  </motion.span>
</h1>

          <motion.div {...rise(0.32)}>
            <h2>Frontend Developer</h2>

            <p>
              I build responsive interfaces with React and
              TypeScript. My latest project,{" "}
              <a href="#projects">HammerCV</a>, helps job
              seekers tailor their résumés with AI.
            </p>

            <div className="actions">
              <a
                className="btn fill"
                href="#projects"
              >
                <FiGrid />
                View projects
              </a>

              <a
                className="btn"
                href="/resume.pdf"
                download="Faisal-Siddiqui-Resume.pdf"
              >
                <FiDownload />
                Résumé
              </a>
            </div>
          </motion.div>
        </div>

        {/* PROFILE IMAGE */}

        <motion.div
          className="art"
          aria-hidden="true"
          initial={
            reduced
              ? false
              : {
                  opacity: 0,
                  scale: 0.72,
                  rotate: -8,
                }
          }
          animate={{
            opacity: 1,
            scale: 1,
            rotate: 0,
          }}
          transition={{
            duration: 1,
            ease: [0.16, 0.9, 0.28, 1],
          }}
        >
          <div className="orbit outer" />
          <div className="orbit inner" />

          <div className="disc">
            <img
              alt=""
              src={assets.profileImg}
            />
          </div>

          <div className="track">
            {[
              FaReact,
              SiTypescript,
              SiSupabase,
              SiTailwindcss,
              SiJavascript,
            ].map((Icon, i) => (
              <div
                className={"tile t" + i}
                key={i}
              >
                <Icon />
              </div>
            ))}
          </div>
        </motion.div>

        {/* SOCIAL LINKS */}

        <motion.div
          className="base"
          {...rise(0.52)}
        >
          <div className="social">
            <a
              aria-label="GitHub"
              href="https://github.com/letscodewithfaisal"
            >
              <FaGithub />
            </a>

            <a
              aria-label="LinkedIn"
              href="https://www.linkedin.com/in/faisal-siddiqui-b42980228"
            >
              <FaLinkedinIn />
            </a>

            <a
              aria-label="X"
              href="https://x.com/faisal4Sidd"
            >
              <SiX />
            </a>

            {!reduced && (
              <button
                aria-label="Replay intro"
                title="Replay intro"
                onClick={() => {
                  window.scrollTo({
                    top: 0,
                    behavior: "instant",
                  });

                  requestAnimationFrame(() =>
                    play(true)
                  );
                }}
              >
                <FiRotateCcw />
              </button>
            )}
          </div>

          <a
            className="scroll"
            href="#projects"
          >
            <i />
            Scroll to explore
          </a>

          <span>
            <FiMapPin />
            New Delhi, India
          </span>
        </motion.div>
      </div>
    </section>
  );
}

