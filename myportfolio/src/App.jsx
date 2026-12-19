import React from "react";
import { Navbar } from "./components/Navbar/Navbar";
import { About } from "./components/About/About";
import { Work } from "./components/Projects/projects";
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
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
