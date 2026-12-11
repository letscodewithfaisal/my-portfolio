
const technologies = [
  "React.js",
  "TypeScript",
  "JavaScript",
  "Tailwind CSS",
  "Supabase",
  "PostgreSQL",
  "Google Gemini API",
  "Edge Functions",
  "REST APIs",
  "Vite",
  "Git",
  "GitHub",
];

const features = [
  {
    icon: "✦",
    title: "AI Resume Analysis",
    description:
      "Developing AI-powered resume analysis workflows to help job seekers understand their resumes and identify areas for improvement.",
  },
  {
    icon: "✧",
    title: "Intelligent Resume Improvement",
    description:
      "Building section-wise and full-resume improvement workflows to generate clearer and more relevant resume content.",
  },
  {
    icon: "▤",
    title: "Resume Management",
    description:
      "Implementing resume uploads, resume history, authentication, and secure file storage using Supabase.",
  },
  {
    icon: "◈",
    title: "Credit-Based System",
    description:
      "Developing credit management workflows to control improvement requests and track user usage.",
  },
  {
    icon: "↓",
    title: "PDF & DOCX Generation",
    description:
      "Building document export functionality to let users download their improved resumes.",
  },
  {
    icon: "⌘",
    title: "Backend Integration",
    description:
      "Connecting frontend workflows with PostgreSQL, Supabase authentication, storage, and serverless Edge Functions.",
  },
];

const HammerCVSection = () => {
  return (
    <section
      id="hammercv"
className="relative w-full overflow-hidden bg-slate-950 px-4 py-20 text-white sm:px-6 md:px-8 lg:px-10 md:py-24"    >

      {/* Background effects */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-violet-600/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[130px]" />

<div className="relative w-full">
        {/* Heading */}
        <div className="mb-14 max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-violet-400">
            Entrepreneurial Experience
          </p>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Building{" "}
            <span className="bg-linear-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              HammerCV
            </span>
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-300">
            Turning an idea into an AI-powered SaaS product through
            frontend engineering, backend development, and AI integration.
          </p>
        </div>

        {/* Main Card */}
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/4 shadow-2xl backdrop-blur">

          <div className="grid gap-10 p-6 sm:p-9 lg:grid-cols-[1.15fr_0.85fr] lg:p-12">

            {/* Left Content */}
            <div>
              <div className="mb-6 flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1.5 text-xs font-semibold text-emerald-300">
                  Independent Startup Venture
                </span>

                <span className="text-sm text-slate-400">
                  November 28, 2025 – Present
                </span>
              </div>

              <h3 className="text-3xl font-bold sm:text-4xl">
                Founder & AI SaaS Developer
              </h3>

              <p className="mt-3 text-lg font-medium text-violet-300">
                AI-Powered Resume Analysis & Improvement Platform
              </p>

              <p className="mt-6 leading-8 text-slate-300">
                HammerCV is an AI-powered SaaS platform I initiated
                and am developing to help job seekers analyze their
                resumes, identify improvement opportunities, and
                generate more effective, job-focused resume content.
              </p>

              <p className="mt-4 leading-8 text-slate-400">
                I work across frontend development, backend
                integration, database management, AI-powered
                workflows, and document generation — turning
                product requirements into practical application features.
              </p>

              {/* Responsibilities */}
              <div className="mt-8 space-y-4">
                <h4 className="text-sm font-semibold uppercase tracking-widest text-slate-400">
                  What I am building
                </h4>

                <ul className="space-y-3">
                  {[
                    "Responsive user interfaces using React.js and TypeScript.",
                    "Resume upload, analysis, and improvement workflows.",
                    "AI integration using Google Gemini API.",
                    "Supabase authentication, PostgreSQL, and file storage.",
                    "Credit-based usage management and improvement history.",
                    "PDF and DOCX resume export functionality.",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-sm leading-6 text-slate-300"
                    >
                      <span className="mt-1 text-violet-400">✦</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Product Preview */}
            <div className="flex min-h-80 items-center justify-center rounded-2xl border border-white/10 bg-linear-to-br from-violet-500/15 via-slate-900 to-cyan-500/10 p-6">

<div className="w-full max-w-md">
                  <div className="rounded-2xl border border-white/10 bg-slate-900/90 p-5 shadow-2xl">

                  <div className="mb-6 flex items-center justify-between">
                    <div>
                      <p className="text-xs text-slate-400">PRODUCT</p>
                      <h4 className="mt-1 text-xl font-bold">
                        HammerCV
                      </h4>
                    </div>

                    <span className="rounded-lg bg-violet-500/20 px-3 py-2 text-xl text-violet-300">
                      ✦
                    </span>
                  </div>

                  {[
                    {
                      number: "01 / ANALYSIS",
                      title: "Resume Insights",
                      description: "AI-powered resume feedback",
                    },
                    {
                      number: "02 / IMPROVEMENT",
                      title: "Resume Enhancement",
                      description: "Section-wise and full resume workflows",
                    },
                    {
                      number: "03 / EXPORT",
                      title: "Document Generation",
                      description: "PDF and DOCX downloads",
                    },
                  ].map((item, index) => (
                    <div
                      key={item.number}
                      className={`mb-3 rounded-xl border p-4 ${
                        index === 1
                          ? "border-violet-400/20 bg-violet-500/10"
                          : "border-white/10 bg-white/4"
                      }`}
                    >
                      <p className="text-xs text-violet-300">
                        {item.number}
                      </p>

                      <p className="mt-2 font-semibold">
                        {item.title}
                      </p>

                      <p className="mt-1 text-xs text-slate-400">
                        {item.description}
                      </p>
                    </div>
                  ))}

                  <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                    <span className="text-xs text-slate-400">
                      Product development
                    </span>

                    <span className="text-xs font-semibold text-emerald-300">
                      In progress
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="border-t border-white/10 p-6 sm:p-9 lg:p-12">
            <div className="mb-8">
              <h4 className="text-2xl font-bold">
                Product Development Highlights
              </h4>

              <p className="mt-2 text-sm text-slate-400">
                Core workflows and engineering areas behind HammerCV.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature, index) => (
                <article
                  key={feature.title}
                  className="rounded-2xl border border-white/10 bg-white/3 p-5 transition duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:bg-white/6"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <span className="text-2xl text-violet-300">
                      {feature.icon}
                    </span>

                    <span className="text-xs font-medium text-slate-500">
                      0{index + 1}
                    </span>
                  </div>

                  <h5 className="font-semibold text-white">
                    {feature.title}
                  </h5>

                  <p className="mt-3 text-sm leading-7 text-slate-400">
                    {feature.description}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Technologies */}
          <div className="border-t border-white/10 p-6 sm:p-9 lg:p-12">
            <h4 className="text-xl font-bold">
              Technology Stack
            </h4>

            <p className="mt-2 text-sm text-slate-400">
              Technologies used in developing the platform.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-sm text-slate-300 transition hover:border-violet-400/40 hover:text-violet-300"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Closing */}
        <div className="mt-10 text-center">
          <p className="text-lg font-medium text-slate-200">
            Building products, solving problems, and learning by shipping.
          </p>

          <p className="mt-2 text-sm text-slate-500">
            Independent product development journey started November 28, 2025.
          </p>
        </div>
      </div>
    </section>
  );
};

export default HammerCVSection;
