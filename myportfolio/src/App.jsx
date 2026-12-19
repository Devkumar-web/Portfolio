import React from "react";
import { Navbar } from "./components/Navbar/Navbar";
import { About } from "./components/About/About";
import { Work } from "./components/Projects/projects";
import { EngineeringHighlights } from "./components/EngineeringHighlights/EngineeringHighlights";
import { Skills } from "./components/Skills/Skills";
import { Education } from "./components/Education/Education";
import { Contact } from "./components/Contact/Contact";
import { Footer } from "./components/Footer/Footer";
import "./App.css";

function App() {
  return (
    <div className="site-shell">
      <div className="site-grid" aria-hidden="true" />
      <Navbar />
      <main>
        <About />
        <Work />
        <EngineeringHighlights />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
