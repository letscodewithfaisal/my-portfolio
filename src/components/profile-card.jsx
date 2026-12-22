
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import profileImg from "../assets/profile.jpg";


const skills = [
  "Frontend · React",
  "Backend · Supabase",
  "AI Integration",
  "TypeScript",
  "JavaScript",
  "Tailwind CSS",
];

const ProfileCard = ({
  name = "Faisal Siddiqui",
  role = "Full Stack Developer",
  location = "New Delhi, India",
  avatar = profileImg,
}) => {
  const [saved, setSaved] = useState(false);
  const [showAllSkills, setShowAllSkills] = useState(false);
  const [isFollowing, setIsFollowing] = useState(false);

  const visibleSkills = showAllSkills
    ? skills
    : skills.slice(0, 3);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="relative w-full max-w-[114.5] rounded-[28px] bg-white p-3 text-[#242424] shadow-[0_20px_60px_rgba(0,0,0,0.22)] sm:p-10"
    >
      {/* Pastel gradient cover */}
      <div className="relative h-35 overflow-hidden rounded-[23px] bg-linear-to-br from-[#f8d9d1] via-[#e7d2f5] to-[#b8e4fa] sm:h-37.5">
        <motion.div
          animate={{ x: [0, 12, 0], y: [0, 8, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -left-12 -top-16 h-64 w-64 rounded-full bg-[#f8c6bd]/60 blur-[55px]"
        />

        <motion.div
          animate={{ x: [0, -14, 0], y: [0, 10, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -right-12 -top-20 h-64 w-64 rounded-full bg-[#9ed9fa]/70 blur-[55px]"
        />

        <motion.div
          animate={{ x: [0, 8, 0], y: [0, -10, 0] }}
          transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-25 left-[35%] h-56 w-56 rounded-full bg-[#d9b5f3]/60 blur-[55px]"
        />

        {/* Available badge */}
        <div className="absolute right-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/70 px-3 py-1.5 shadow-sm backdrop-blur-xl">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
          </span>
          <span className="text-xs font-semibold text-[#30343b]">
            Available
          </span>
        </div>
      </div>

      {/* Profile picture */}
      <div className="relative z-10 -mt-12.5 ml-5 h-25 w-25">
        <div className="h-full w-full rounded-full border-[5px] border-white bg-white p-0.5 shadow-md">
          <img
            src={avatar}
            alt={`${name} - Full Stack Developer`}
            className="h-full w-full rounded-full object-cover object-center"
          />
        </div>

        {/* Live availability indicator */}
        <span className="absolute bottom-1 right-1 flex h-6 w-6 items-center justify-center rounded-full border-[3px] border-white bg-white">
          <span className="relative flex h-3.5 w-3.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
            <span className="relative inline-flex h-3.5 w-3.5 rounded-full bg-emerald-500 shadow-[0_0_9px_rgba(16,185,129,0.8)]" />
          </span>
        </span>
      </div>

      {/* Name and role */}
      <div className="mt-4 px-1">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="text-[26px] font-bold tracking-tight text-[#202124]">
            {name}
          </h2>

          {/* Decorative verified-style badge */}
          <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0">
            <path
              fill="#2875e8"
              d="M12 1.5 14.5 3l3-.2 1.2 2.7 2.7 1.2-.2 3 1.5 2.3-1.5 2.5.2 3-2.7 1.2-1.2 2.7-3-.2-2.5 1.5-2.3-1.5-3 .2-1.2-2.7-2.7-1.2.2-3L1.5 12l1.5-2.3-.2-3 2.7-1.2 1.2-2.7 3 .2L12 1.5Z"
            />
            <path
              d="m8 12 2.5 2.5L16 9"
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[#777b80]">
          <span>{role}</span>
          <span className="text-gray-300">|</span>
          <span className="inline-flex items-center gap-1">
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
            {location}
          </span>
        </div>
      </div>

      {/* Bio */}
      <p className="mt-3 px-1 text-[14px] leading-[1.6] text-[#65686d] sm:text-[15px]">
        I build modern web experiences and AI-powered products,
        turning ideas into useful digital solutions with React
        and thoughtful design.
      </p>

      {/* Skills */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <AnimatePresence initial={false}>
          {visibleSkills.map((skill) => (
            <motion.span
              key={skill}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.2 }}
              className="rounded-full bg-[#f2f2f2] px-3 py-1.5 text-xs font-semibold text-[#343434]"
            >
              {skill}
            </motion.span>
          ))}
        </AnimatePresence>

        <motion.button
          type="button"
          whileTap={{ scale: 0.92 }}
          onClick={() => setShowAllSkills((value) => !value)}
          className="rounded-full bg-[#f2f2f2] px-3 py-1.5 text-xs font-semibold text-[#555]"
          aria-expanded={showAllSkills}
        >
          {showAllSkills ? "Less" : "+3"}
        </motion.button>
      </div>

      {/* Statistics */}
      <div className="mt-5 grid grid-cols-3 gap-2.5">
        {[
          { value: "65+", label: "Articles" },
          { value: "20+", label: "Projects" },
          { value: "01", label: "AI SaaS" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="flex min-w-0 flex-col items-center justify-center rounded-[18px] bg-[#f6f6f6] px-2 py-3"
          >
            <span className="text-xl font-bold tracking-tight text-[#252525] sm:text-2xl">
              {stat.value}
            </span>
            <span className="mt-0.5 text-xs text-[#858585]">
              {stat.label}
            </span>
          </div>
        ))}
      </div>

      {/* Action buttons */}
      <div className="mt-4 flex items-center gap-2.5">
       
{/* Follow on LinkedIn */}
<motion.button
  type="button"
  onClick={() => {
    window.open(
      "https://www.linkedin.com/in/faisal-siddiqui-b42980228",
      "_blank",
      "noopener,noreferrer"
    );
    setIsFollowing(true);
  }}
  whileHover={{ scale: 1.04 }}
  whileTap={{ scale: 0.95 }}
  className={`flex flex-1 items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-semibold transition-all duration-300 ${
    isFollowing
      ? "bg-blue-50 text-blue-600"
      : "bg-[#242424] text-white hover:bg-[#383838]"
  }`}
>
  {isFollowing ? (
    <>
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m5 12 4 4L19 6" />
      </svg>
      Following
    </>
  ) : (
    <>
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-5v-7h2.5l.5-3H14V9c0-.9.3-1.5 1.6-1.5H17V4.8c-.3 0-1.2-.1-2.3-.1-2.3 0-3.7 1.4-3.7 3.9V11H8.5v3H11v7H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14Z" />
      </svg>
      Follow on LinkedIn
    </>
  )}
</motion.button>


        {/* Gmail */}
        <motion.a
          href="https://mail.google.com/mail/?view=cm&fs=1&to=faisalkhan843331@gmail.com"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.92 }}
          aria-label="Send an email using Gmail"
          title="Message me on Gmail"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#f3f3f3] text-[#303030] transition-colors hover:bg-[#e8e8e8]"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z" />
          </svg>
        </motion.a>

        {/* Bookmark */}
        <motion.button
          type="button"
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.92 }}
          onClick={() => setSaved((value) => !value)}
          aria-label={saved ? "Remove bookmark" : "Bookmark profile"}
          aria-pressed={saved}
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full transition-colors ${
            saved
              ? "bg-violet-100 text-violet-700"
              : "bg-[#f3f3f3] text-[#303030] hover:bg-[#e8e8e8]"
          }`}
        >
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill={saved ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21l-6-4-6 4V4.5Z" />
          </svg>
        </motion.button>
      </div>

      {/* HammerCV link */}
      <a
        href="https://hammercv.vercel.app/"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 flex items-center justify-center gap-1 text-xs font-semibold text-[#777] transition-colors hover:text-[#2875e8]"
      >
        Building HammerCV · My AI SaaS Project
        <span>↗</span>
      </a>
    </motion.div>
  );
};

export default ProfileCard;
