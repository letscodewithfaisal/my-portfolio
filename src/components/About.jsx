
import { motion } from "framer-motion";
import {
  FaCode,
  FaLaptopCode,
  FaLightbulb,
  FaRocket,
  FaLayerGroup,
  FaGraduationCap,
} from "react-icons/fa";

const highlights = [
  {
    icon: FaCode,
    title: "Frontend Development",
    description:
      "Building responsive, interactive, and visually engaging web experiences using React, JavaScript, and modern CSS.",
  },
  {
    icon: FaLaptopCode,
    title: "Full-Stack Exploration",
    description:
      "Working with Supabase, PostgreSQL, APIs, authentication, and backend integrations to understand complete applications.",
  },
  {
    icon: FaRocket,
    title: "Building Real Products",
    description:
      "Turning ideas into practical applications, including HammerCV, my AI-powered resume analysis and improvement platform.",
  },
  {
    icon: FaLightbulb,
    title: "Creative Problem-Solving",
    description:
      "Breaking down challenges, exploring solutions, and creating digital experiences that are useful and easy to navigate.",
  },
];

const technologies = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "React.js",
  "TypeScript",
  "Tailwind CSS",
  "Supabase",
  "PostgreSQL",
  "Git & GitHub",
  "REST APIs",
];

const About = () => {
  return (
    <section
      id="about"
      className="relative isolate w-full overflow-hidden bg-[#080711] px-4 py-20 text-white sm:px-6 md:px-8 lg:px-10 md:py-24"
    >
      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-purple-600/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-blue-600/10 blur-[130px]" />

      <div className="relative z-10 w-full">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-14 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-purple-400">
            A Little About Me
          </p>

          <h2 className="text-3xl font-bold sm:text-4xl md:text-5xl">
            More Than Just{" "}
            <span className="bg-linear-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
              Writing Code
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-400 md:text-base">
            A developer driven by curiosity, creativity, and the excitement
            of turning ideas into meaningful digital experiences.
          </p>
        </motion.div>

        {/* Main Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl border border-purple-500/20 bg-linear-to-br from-purple-500/10 via-[#11101d] to-blue-500/5 p-6 sm:p-9 lg:p-12"
        >
          {/* Decorative Element */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-purple-500/10 blur-[100px]" />

          <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.4fr_0.6fr] lg:gap-16">

            {/* Introduction Text */}
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-purple-400/20 bg-purple-500/10 px-4 py-2">
                <span className="h-2 w-2 rounded-full bg-green-400 shadow-[0_0_10px_#4ade80]" />
                <span className="text-xs font-medium text-purple-200 sm:text-sm">
                  Passionate About Building for the Web
                </span>
              </div>

              <h3 className="text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl">
                Hello, I'm Faisal Siddiqui.
                <span className="mt-2 block text-purple-400">
                  I turn ideas into digital experiences.
                </span>
              </h3>

              <p className="mt-6 text-sm leading-8 text-gray-300 sm:text-base">
                I'm a frontend developer who enjoys creating modern,
                responsive, and user-friendly web applications. My journey
                started with curiosity about how websites work and gradually
                grew into a passion for designing and building things for the web.
              </p>

              <p className="mt-4 text-sm leading-8 text-gray-400 sm:text-base">
                I work with technologies like React, JavaScript, TypeScript,
                and Tailwind CSS, while continuously exploring backend
                development, databases, and AI integrations. I enjoy taking
                an idea from its early concept to a working product and
                learning something new with every challenge.
              </p>

              <p className="mt-4 text-sm leading-8 text-gray-400 sm:text-base">
                One of my most exciting projects is HammerCV, an AI-powered
                resume platform that I'm independently developing. It gives
                me the opportunity to work across frontend engineering,
                backend integration, and AI-powered features.
              </p>
            </div>

            {/* Highlight Panel */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">

              <div className="rounded-2xl border border-purple-400/20 bg-purple-500/10 p-6 transition duration-300 hover:border-purple-400/50">
                <FaGraduationCap className="mb-4 text-3xl text-purple-400" />
                <h4 className="text-lg font-semibold">
                  Always Learning
                </h4>
                <p className="mt-2 text-sm leading-6 text-gray-400">
                  Exploring new technologies and improving my development skills.
                </p>
              </div>

              <div className="rounded-2xl border border-blue-400/20 bg-blue-500/10 p-6 transition duration-300 hover:border-blue-400/50">
                <FaLayerGroup className="mb-4 text-3xl text-blue-400" />
                <h4 className="text-lg font-semibold">
                  Product Mindset
                </h4>
                <p className="mt-2 text-sm leading-6 text-gray-400">
                  Focusing on practical solutions, usability, and meaningful features.
                </p>
              </div>

            </div>
          </div>
        </motion.div>

        {/* What I Bring */}
        <div className="mt-16">
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-purple-400">
              What Drives Me
            </p>

            <h3 className="mt-2 text-2xl font-bold sm:text-3xl">
              How I Approach Development
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.article
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                  }}
                  viewport={{ once: true, amount: 0.2 }}
                  className="group rounded-2xl border border-white/10 bg-white/3 p-6 transition-all duration-300 hover:-translate-y-2 hover:border-purple-500/40 hover:bg-purple-500/5"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-purple-500/20 bg-purple-500/10 text-xl text-purple-400 transition duration-300 group-hover:bg-purple-500 group-hover:text-white">
                    <Icon />
                  </div>

                  <h4 className="text-lg font-semibold text-white">
                    {item.title}
                  </h4>

                  <p className="mt-3 text-sm leading-7 text-gray-400">
                    {item.description}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Technology Stack */}
        <div className="mt-16 rounded-2xl border border-white/10 bg-white/2 p-6 sm:p-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-purple-400">
                My Toolkit
              </p>

              <h3 className="mt-2 text-2xl font-bold">
                Technologies I Work With
              </h3>
            </div>

            <p className="max-w-md text-sm leading-6 text-gray-400">
              Tools and technologies I use while building and exploring
              modern web applications.
            </p>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            {technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-lg border border-white/10 bg-white/4 px-4 py-2.5 text-sm font-medium text-gray-300 transition-all duration-300 hover:border-purple-400/50 hover:bg-purple-500/10 hover:text-purple-300"
              >
                {technology}
              </span>
            ))}
          </div>
        </div>

        {/* Closing Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-14 text-center"
        >
          <p className="text-lg font-semibold text-gray-200 sm:text-xl">
            "Curious by nature. Creative by choice. Always building."
          </p>

          <p className="mt-3 text-sm text-gray-500">
            Every project is another opportunity to learn, create, and grow.
          </p>
        </motion.div>

      </div>
    </section>
  );
};

export default About;
