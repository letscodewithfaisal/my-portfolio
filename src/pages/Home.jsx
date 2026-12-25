import Navbar from "../components/Navbar";

import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import HammerCVSection from "../components/HammerCVSection";
import Projects from "../components/Projects";
import Blog from "../components/Blog";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

import {useEffect} from "react"
const Home = () => {
  useEffect(()=>{const id=location.hash.slice(1);if(id)document.getElementById(id)?.scrollIntoView({behavior:"instant"})},[])
  return (
    <>
      <Navbar />
      <Hero />
      <HammerCVSection />
      <Projects />
      <About />
      <Skills />
      <Blog />
      <Contact />
      <Footer />
    </>
  );
};

export default Home;
