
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
      "Analyze resumes with AI-powered insights to identify strengths, weaknesses, and opportunities for improvement.",
    color: "from-violet-500/20 to-purple-500/5",
  },
  {
    icon: "✧",
    title: "AI Resume Improvement",
    description:
      "Improve individual resume sections or generate enhanced resume content with intelligent AI assistance.",
    color: "from-cyan-500/20 to-blue-500/5",
  },
  {
    icon: "▤",
    title: "Resume Builder",
    description:
      "Create professional resumes with structured content and role-focused resume templates.",
    color: "from-fuchsia-500/20 to-pink-500/5",
  },
  {
    icon: "✉",
    title: "Cover Letter Generator",
    description:
      "Generate personalized cover letters using AI based on job descriptions and professional experience.",
    color: "from-emerald-500/20 to-teal-500/5",
  },
  {
    icon: "◈",
    title: "Secure Resume Workspace",
    description:
      "Manage uploaded resumes, authentication, saved documents, and resume history using Supabase.",
    color: "from-amber-500/20 to-orange-500/5",
  },
  {
    icon: "⌘",
    title: "AI Credit Management",
    description:
      "Implement a membership-based credit system with premium plans and controlled AI feature usage.",
    color: "from-indigo-500/20 to-violet-500/5",
  },
];

const workflow = [
  {
    number: "01",
    title: "Upload Your Resume",
    subtitle: "Start with your existing CV",
    icon: "↑",
  },
  {
    number: "02",
    title: "Analyze with AI",
    subtitle: "Discover improvement opportunities",
    icon: "✦",
  },
  {
    number: "03",
    title: "Improve Your Resume",
    subtitle: "Create stronger professional content",
    icon: "✧",
  },
  {
    number: "04",
    title: "Download & Apply",
    subtitle: "Get ready for your next opportunity",
    icon: "↓",
  },
];

const HammerCVSection = () => {
  return (
    <section
      id="hammercv"
      className="relative isolate w-full overflow-hidden bg-slate-950 px-4 py-24 text-white sm:px-6 md:px-10 lg:py-32"
    >
      {/* Animated background */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 animate-pulse rounded-full bg-violet-600/20 blur-[130px]" />

      <div className="pointer-events-none absolute -right-40 bottom-20 h-96 w-96 animate-pulse rounded-full bg-cyan-500/15 blur-[130px]" />

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(139,92,246,0.09),transparent_50%)]" />

      <div className="relative mx-auto w-full max-w-7xl">

        {/* Section heading */}
        <div className="mb-14 max-w-3xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-violet-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            Entrepreneurial Experience
          </div>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            From Idea to{" "}
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
              Live Product.
            </span>
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
            Building HammerCV — an AI-powered career workspace designed
            to help job seekers analyze, improve, and create professional
            resumes using modern web technologies and artificial intelligence.
          </p>
        </div>

        {/* Main project card */}
        <div className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.035] shadow-2xl shadow-violet-950/20 backdrop-blur-xl transition duration-500 hover:border-violet-400/30">

          <div className="grid gap-12 p-6 sm:p-10 lg:grid-cols-2 lg:gap-16 lg:p-14">

            {/* Project information */}
            <div className="flex flex-col justify-center">

              <div className="mb-7 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-2 text-xs font-semibold text-emerald-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  LIVE PRODUCT
                </span>

                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-400">
                  Independent Startup
                </span>
              </div>

              <div className="mb-5 flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-400/20 bg-gradient-to-br from-violet-500/30 to-cyan-500/10 text-3xl font-bold text-violet-300 shadow-lg shadow-violet-500/10">
                  H
                </div>

                <div>
                  <h3 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                    HammerCV
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Your AI Career Workspace
                  </p>
                </div>
              </div>

              <p className="text-lg font-semibold leading-8 text-violet-300">
                Founder & Developer | AI-Powered SaaS Platform
              </p>

              <p className="mt-6 leading-8 text-slate-300">
                HammerCV is an independently built SaaS platform that
                brings AI-powered resume analysis, resume improvement,
                resume creation, and cover letter generation into one
                convenient career workspace.
              </p>

              <p className="mt-4 leading-8 text-slate-400">
                I designed and developed the platform end-to-end,
                working across frontend engineering, backend integration,
                database architecture, authentication, AI integration,
                and product functionality.
              </p>

              {/* Project highlights */}
              <div className="mt-8 space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
                  Engineering Highlights
                </h4>

                {[
                  "Developed responsive interfaces using React and TypeScript.",
                  "Integrated Google Gemini API for AI-powered workflows.",
                  "Implemented Supabase authentication and PostgreSQL.",
                  "Built secure resume management and storage workflows.",
                  "Developed membership and AI credit management.",
                  "Implemented document generation and download functionality.",
                ].map((item) => (
                  <div key={item} className="flex gap-3 text-sm leading-6 text-slate-300">
                    <span className="mt-1 text-violet-400">✦</span>
                    {item}
                  </div>
                ))}
              </div>

              {/* CTA buttons */}
              <div className="mt-10 flex flex-wrap gap-4">

                <a
                  href="https://hammercv.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-6 py-4 text-sm font-bold text-white shadow-xl shadow-violet-900/30 transition duration-300 hover:-translate-y-1 hover:shadow-violet-500/30"
                >
                  Visit Live Website
                  <span className="transition-transform duration-300 group-hover/btn:translate-x-1">
                    ↗
                  </span>
                </a>

                <a
                  href="https://hammercv.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-xl border border-white/15 bg-white/5 px-6 py-4 text-sm font-semibold text-slate-200 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-cyan-400/10"
                >
                  Explore Features
                  <span>→</span>
                </a>

              </div>
            </div>

            {/* Animated product preview */}
            <div className="relative flex min-h-[440px] items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-violet-500/15 via-slate-900 to-cyan-500/10 p-5 sm:p-8">

              <div className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full bg-violet-500/15 blur-[90px]" />

              <div className="relative w-full max-w-md animate-[float_5s_ease-in-out_infinite]">

                {/* Floating badge */}
                <div className="absolute -right-2 -top-5 z-10 rounded-xl border border-emerald-400/20 bg-slate-900 px-4 py-3 shadow-xl sm:-right-6">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                    <span className="text-xs font-semibold text-emerald-300">
                      Product is Live
                    </span>
                  </div>
                </div>

                {/* Dashboard window */}
                <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-950/95 shadow-2xl shadow-violet-950/40">

                  {/* Window header */}
                  <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500 font-bold">
                        H
                      </div>
                      <div>
                        <p className="font-bold">HammerCV</p>
                        <p className="text-[10px] text-slate-500">
                          AI Career Workspace
                        </p>
                      </div>
                    </div>

                    <span className="rounded-lg border border-violet-400/20 bg-violet-500/10 px-3 py-2 text-xs font-semibold text-violet-300">
                      ✦ AI
                    </span>
                  </div>

                  {/* Dashboard content */}
                  <div className="p-5 sm:p-6">

                    <p className="text-xs font-medium uppercase tracking-widest text-slate-500">
                      YOUR CAREER WORKSPACE
                    </p>

                    <h4 className="mt-2 text-xl font-bold">
                      Build your next opportunity.
                    </h4>

                    <p className="mt-2 text-xs text-slate-400">
                      Everything you need to strengthen your career profile.
                    </p>

                    {/* Animated feature rows */}
                    <div className="mt-6 space-y-3">

                      {[
                        {
                          icon: "✦",
                          title: "Resume Analysis",
                          subtitle: "AI-powered insights",
                          color: "text-violet-300",
                          bg: "bg-violet-500/15",
                        },
                        {
                          icon: "✧",
                          title: "Improve Resume",
                          subtitle: "Enhance your content",
                          color: "text-cyan-300",
                          bg: "bg-cyan-500/15",
                        },
                        {
                          icon: "▤",
                          title: "Build Resume",
                          subtitle: "Create a professional CV",
                          color: "text-fuchsia-300",
                          bg: "bg-fuchsia-500/15",
                        },
                        {
                          icon: "✉",
                          title: "Cover Letter",
                          subtitle: "Generate tailored letters",
                          color: "text-emerald-300",
                          bg: "bg-emerald-500/15",
                        },
                      ].map((item, index) => (
                        <div
                          key={item.title}
                          style={{ animationDelay: `${index * 150}ms` }}
                          className="group/item flex animate-[fadeInUp_0.7s_ease-out_both] items-center gap-4 rounded-xl border border-white/10 bg-white/[0.035] p-3 transition duration-300 hover:translate-x-1 hover:border-violet-400/30 hover:bg-white/[0.07]"
                        >
                          <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${item.bg} text-xl ${item.color}`}>
                            {item.icon}
                          </div>

                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-semibold">
                              {item.title}
                            </p>
                            <p className="mt-1 text-xs text-slate-500">
                              {item.subtitle}
                            </p>
                          </div>

                          <span className="text-slate-500 transition group-hover/item:translate-x-1 group-hover/item:text-violet-300">
                            →
                          </span>
                        </div>
                      ))}

                    </div>

                    {/* Footer */}
                    <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
                      <span className="text-xs text-slate-500">
                        Powered by AI
                      </span>
                      <span className="text-xs font-semibold text-emerald-300">
                        ● Available Online
                      </span>
                    </div>

                  </div>
                </div>

                {/* Bottom floating label */}
                <div className="absolute -bottom-5 -left-2 rounded-xl border border-cyan-400/20 bg-slate-900 px-4 py-3 shadow-xl sm:-left-7">
                  <p className="text-[10px] uppercase tracking-wider text-slate-500">
                    Built with
                  </p>
                  <p className="mt-1 text-xs font-semibold text-cyan-300">
                    React + Gemini AI
                  </p>
                </div>

              </div>
            </div>
          </div>

          {/* Features section */}
          <div className="border-t border-white/10 p-6 sm:p-10 lg:p-14">

            <div className="mb-10">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-violet-400">
                Platform Capabilities
              </p>

              <h4 className="text-2xl font-bold sm:text-3xl">
                What makes HammerCV different?
              </h4>

              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
                A collection of practical career tools brought together
                through AI integration and full-stack engineering.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

              {features.map((feature, index) => (
                <article
                  key={feature.title}
                  className="group/card relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.025] p-6 transition duration-500 hover:-translate-y-2 hover:border-violet-400/40 hover:bg-white/[0.055] hover:shadow-xl hover:shadow-violet-950/20"
                >
                  <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 transition duration-500 group-hover/card:opacity-100`} />

                  <div className="relative">
                    <div className="mb-6 flex items-center justify-between">
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-500/10 text-2xl text-violet-300 transition duration-300 group-hover/card:scale-110 group-hover/card:rotate-6">
                        {feature.icon}
                      </span>

                      <span className="text-xs font-semibold tracking-widest text-slate-600">
                        0{index + 1}
                      </span>
                    </div>

                    <h5 className="text-lg font-bold text-white">
                      {feature.title}
                    </h5>

                    <p className="mt-3 text-sm leading-7 text-slate-400">
                      {feature.description}
                    </p>

                    <div className="mt-5 h-px w-10 bg-gradient-to-r from-violet-400 to-cyan-400 transition-all duration-500 group-hover/card:w-full" />
                  </div>
                </article>
              ))}

            </div>
          </div>

          {/* Workflow demonstration */}
          <div className="border-t border-white/10 bg-gradient-to-b from-violet-500/[0.04] to-transparent p-6 sm:p-10 lg:p-14">

            <div className="mb-10 text-center">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-cyan-400">
                How It Works
              </p>

              <h4 className="text-2xl font-bold sm:text-3xl">
                From Resume to Opportunity
              </h4>

              <p className="mt-3 text-sm text-slate-400">
                A simple AI-powered career improvement journey.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

              {workflow.map((item, index) => (
                <div
                  key={item.number}
                  className="group/work relative rounded-2xl border border-white/10 bg-slate-900/60 p-6 transition duration-500 hover:-translate-y-2 hover:border-cyan-400/40"
                >
                  <div className="mb-6 flex items-center justify-between">
                    <span className="text-xs font-bold tracking-widest text-violet-400">
                      STEP {item.number}
                    </span>

                    <span className="text-2xl font-bold text-slate-700 transition group-hover/work:text-cyan-300">
                      {item.icon}
                    </span>
                  </div>

                  <h5 className="font-bold">
                    {item.title}
                  </h5>

                  <p className="mt-3 text-sm leading-6 text-slate-500">
                    {item.subtitle}
                  </p>

                  {index !== workflow.length - 1 && (
                    <span className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 text-lg text-violet-400 lg:block">
                      →
                    </span>
                  )}
                </div>
              ))}

            </div>

            <div className="mt-10 text-center">
              <a
                href="https://hammercv.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-xl border border-violet-400/30 bg-violet-500/10 px-6 py-4 text-sm font-bold text-violet-200 transition duration-300 hover:-translate-y-1 hover:border-violet-400 hover:bg-violet-500/20"
              >
                Experience HammerCV Yourself
                <span>↗</span>
              </a>
            </div>
          </div>

          {/* Technology stack */}
          <div className="border-t border-white/10 p-6 sm:p-10 lg:p-14">

            <div className="mb-8">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-cyan-400">
                Under The Hood
              </p>

              <h4 className="text-2xl font-bold">
                Technology Stack
              </h4>

              <p className="mt-3 text-sm text-slate-400">
                Technologies and tools used to build and deploy the platform.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-xl border border-white/10 bg-white/[0.035] px-4 py-3 text-sm font-medium text-slate-300 transition duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:bg-violet-500/10 hover:text-violet-200"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* Closing statement */}
        <div className="mt-16 text-center">

          <div className="mx-auto mb-5 h-px w-24 bg-gradient-to-r from-transparent via-violet-400 to-transparent" />

          <h4 className="text-xl font-bold sm:text-2xl">
            Building products. Solving problems.
            <span className="block mt-2 bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              Turning ideas into reality.
            </span>
          </h4>

          <p className="mt-4 text-sm text-slate-500">
            An independent product journey started November 28, 2025.
          </p>

        </div>

      </div>

      {/* Component-specific animations */}
      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-12px);
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-pulse,
          .animate-\\[float_5s_ease-in-out_infinite\\],
          .animate-\\[fadeInUp_0\\.7s_ease-out_both\\] {
            animation: none !important;
          }
        }
      `}</style>

    </section>
  );
};

export default HammerCVSection;
