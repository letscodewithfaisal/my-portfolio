import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import HammerCVSection from "../components/HammerCVSection";
import Projects from "../components/Projects";
import Blog from "../components/Blog";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

import { useEffect } from "react";
import { GitHubCalendar } from "react-github-calendar";
import "react-github-calendar/tooltips.css";

const Home = () => {
  useEffect(() => {
    const id = location.hash.slice(1);

    if (id) {
      document.getElementById(id)?.scrollIntoView({
        behavior: "instant",
      });
    }
  }, []);

  return (
    <>
      <Navbar />

      <Hero />

      <HammerCVSection />

      <Projects />

      <About />

      <Skills />

      <Blog />

      {/* GitHub Contributions */}
      <section className="wrap block" id="github">
        <h2>
          GitHub activity<span>.</span>
        </h2>

        <div className="githubPanel">
          <GitHubCalendar
            username="letscodewithfaisal"
            colorScheme="dark"
            showWeekdayLabels
            blockSize={11}
            blockMargin={3}
            blockRadius={2}
            fontSize={12}
            theme={{
              dark: [
                "#161b22",
                "#0e4429",
                "#006d32",
                "#26a641",
                "#39d353",
              ],
            }}
            tooltips={{
              activity: {
                text: ({ count, date }) =>
                  `${count} contributions on ${date}`,
              },
            }}
          />
        </div>
      </section>

      <Contact />

      <Footer />
    </>
  );
};

export default Home;