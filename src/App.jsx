import { useEffect } from "react";

import Hero from "./components/Hero";
import Projects from "./components/Projects";
import ServicesContainer from "./components/ServiceContainer";
import Process from "./components/Process";
import InfiniteMovingCardsComponent from "./components/InfiniteMovingCardsComponents";
import About from "./components/About";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import SiteLayout from "./components/SiteLayout";

const App = () => {
  useEffect(() => {
    const hash = window.location.hash;

    if (!hash) {
      return;
    }

    let id;

    try {
      id = decodeURIComponent(hash.slice(1));
    } catch {
      return;
    }

    const target = document.getElementById(id);

    if (!target) {
      return;
    }

    const frame = window.requestAnimationFrame(() => {
      target.scrollIntoView({
        behavior: "instant",
        block: "start",
      });
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <SiteLayout>
      <Hero />
      <Projects />
      <ServicesContainer />
      <Process />
      <InfiniteMovingCardsComponent />
      <About />
      <Skills />
      <Contact />
    </SiteLayout>
  );
};

export default App;
