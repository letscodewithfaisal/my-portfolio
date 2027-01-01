import { useState } from "react";
import { GitHubCalendar } from "react-github-calendar";
import { FaGithub } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import { motion, useReducedMotion } from "framer-motion";
import "./GitHubActivity.css";

import "react-github-calendar/tooltips.css";
import "./GitHubActivity.css";

export default function GitHubActivity() {
  const reduced = useReducedMotion();

  const currentYear = new Date().getFullYear();

  const [selectedYear, setSelectedYear] =
    useState(currentYear);

  // Change this to your GitHub account creation year
  const startYear = 2023;

  const years = Array.from(
    { length: currentYear - startYear + 1 },
    (_, index) => currentYear - index
  );

  return (
    <section
      id="github"
      className="wrap block githubSection"
    >
      <motion.div
        initial={
          reduced ? false : { opacity: 0, y: 30 }
        }
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{
          duration: 0.65,
          ease: [0.2, 0.8, 0.25, 1],
        }}
      >
        {/* Heading */}

        <div className="githubHeader">
          <h2>
            GitHub activity<span>.</span>
          </h2>

          <a
            href="https://github.com/letscodewithfaisal"
            target="_blank"
            rel="noopener noreferrer"
            className="githubLink"
          >
            <FaGithub />
            View on GitHub
            <FiArrowUpRight />
          </a>
        </div>

        <div className="githubLayout">

          {/* Contribution calendar */}

          <div className="githubContent">
            <h3 className="githubYearHeading">
              Contributions in {selectedYear}
            </h3>

            <div className="githubCard">
              <div className="githubCalendar">
                <GitHubCalendar
                  key={selectedYear}
                  username="letscodewithfaisal"
                  year={selectedYear}
                  colorScheme="dark"
                  blockSize={12}
                  blockMargin={3}
                  blockRadius={2}
                  fontSize={13}
                  showWeekdayLabels
                  theme={{
                    dark: [
                      "#161b22",
                      "#0e4429",
                      "#006d32",
                      "#26a641",
                      "#39d353",
                    ],
                  }}
                  labels={{
                    totalCount:
                      `{{count}} contributions in ${selectedYear}`,
                    legend: {
                      less: "Less",
                      more: "More",
                    },
                  }}
                  tooltips={{
                    activity: {
                      text: ({ count, date }) => {
                        const formattedDate = new Date(
                          date + "T00:00:00"
                        ).toLocaleDateString("en-US", {
                          month: "long",
                          day: "numeric",
                          year: "numeric",
                        });

                        return `${
                          count === 0
                            ? "No contributions"
                            : `${count} contribution${
                                count === 1 ? "" : "s"
                              }`
                        } on ${formattedDate}`;
                      },
                    },
                  }}
                  errorMessage="Unable to load GitHub contributions."
                />
              </div>
            </div>
          </div>

          {/* Year selector */}

          <div
            className="githubYears"
            role="group"
            aria-label="Select contribution year"
          >
            {years.map((year) => (
              <button
                type="button"
                key={year}
                className={`githubYear ${
                  selectedYear === year ? "active" : ""
                }`}
                onClick={() => setSelectedYear(year)}
                aria-pressed={selectedYear === year}
              >
                {year}
              </button>
            ))}
          </div>

        </div>
      </motion.div>
    </section>
  );
}