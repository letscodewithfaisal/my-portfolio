
import { motion } from "framer-motion";
import ProfileCard from "../components/profile-card";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

const Hero = () => {
  return (
    <section
      id="home"
      className="relative flex min-h-svh w-full flex-col justify-center overflow-hidden bg-[#090b0a] px-4 pb-8 pt-24 text-white sm:px-6 lg:h-svh lg:min-h-175 lg:px-8 lg:pb-8 lg:pt-24 2xl:px-10"
    >
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-20 h-80 w-80 rounded-full bg-lime-400/5 blur-[110px]" />
        <div className="absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-emerald-400/5 blur-[110px]" />

        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
            backgroundSize: "55px 55px",
          }}
        />
      </div>

      {/* Full-width content */}
      <div className="relative z-10 flex w-full flex-1 flex-col justify-center">

        {/* Top status line */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4 sm:mb-7"
        >
          <div className="flex items-center gap-3">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute h-full w-full animate-ping rounded-full bg-lime-400 opacity-50" />
              <span className="relative h-2.5 w-2.5 rounded-full bg-lime-400" />
            </span>

            <span className="text-[10px] font-semibold tracking-[0.2em] text-gray-300 sm:text-xs">
              AVAILABLE FOR OPPORTUNITIES
            </span>
          </div>

          <span className="text-[10px] tracking-[0.2em] text-gray-500 sm:text-xs">
            PORTFOLIO / 2026
          </span>
        </motion.div>

        {/* Main content */}
        <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-8 xl:gap-12 2xl:gap-16">

          {/* Left introduction */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="order-2 min-w-0 lg:order-1"
          >
            <motion.p
              variants={itemVariants}
              className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-lime-400 sm:text-sm"
            >
              Hello, I'm Faisal Siddiqui
            </motion.p>

            <motion.h1
              variants={itemVariants}
              className="text-[clamp(2.8rem,6.3vw,5.8rem)] font-bold leading-[0.98] tracking-[-0.06em]"
            >
              I BUILD
              <br />
              DIGITAL
              <br />
              <span className="text-lime-400">EXPERIENCES.</span>
            </motion.h1>

            <motion.div
              variants={itemVariants}
              className="mt-5 flex flex-wrap items-center gap-2"
            >
              <span className="h-px w-8 bg-lime-400" />

              <h2 className="text-sm font-medium text-white sm:text-base lg:text-lg">
                Frontend Developer
                <span className="mx-2 text-gray-600">/</span>
                <span className="text-gray-400">AI SaaS Builder</span>
              </h2>
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="mt-5 w-full text-sm leading-7 text-gray-400 sm:text-base sm:leading-7"
            >
              I turn ideas into engaging, responsive and user-friendly
              digital products. I enjoy building modern web applications
              with React and creating experiences that combine thoughtful
              design with practical functionality.
            </motion.p>

            {/* Buttons */}
            <motion.div
              variants={itemVariants}
              className="mt-7 flex flex-wrap gap-3"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-3 rounded-full bg-lime-400 px-6 py-3.5 text-xs font-bold text-[#10130b] transition-all duration-300 hover:-translate-y-1 hover:bg-lime-300 hover:shadow-[0_10px_30px_rgba(163,230,53,0.2)] sm:text-sm"
              >
                Explore My Work
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  ↗
                </span>
              </a>

              <a
                href="/resume.pdf"
                download="Faisal-Siddiqui-Resume.pdf"
                className="inline-flex items-center gap-3 rounded-full border border-white/20 px-6 py-3.5 text-xs font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:border-lime-400/60 hover:text-lime-300 sm:text-sm"
              >
                Download Resume
                <span>↓</span>
              </a>
            </motion.div>

            {/* HammerCV */}
            <motion.div
              variants={itemVariants}
              className="mt-7 flex flex-wrap items-center gap-4 border-t border-white/10 pt-5"
            >
              <div className="shrink-0">
                <p className="text-[10px] uppercase tracking-[0.18em] text-gray-500">
                  Also building
                </p>

                <a
                  href="https://hammercv.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-lime-400"
                >
                  HammerCV
                  <span className="text-lime-400">↗</span>
                </a>
              </div>

              <div className="h-8 w-px bg-white/10" />

              <p className="max-w-112.5 text-xs leading-5 text-gray-500">
                An AI-powered career workspace built to help job seekers
                improve their resumes and create professional documents.
              </p>
            </motion.div>
          </motion.div>

          {/* Right profile card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, x: 18 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
            className="order-1 flex w-full min-w-0 justify-center lg:order-2 lg:justify-end"
          >
            <div className="w-full max-w-135">
              <ProfileCard />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-3 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-[9px] uppercase tracking-[0.2em] text-gray-600 transition-colors hover:text-lime-400 lg:flex"
      >
        Scroll to explore
        <span className="animate-bounce">↓</span>
      </a>
    </section>
  );
};

export default Hero;
