import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Checker from "./components/Checker";
import About from "./components/About";
import HowItWorks from "./components/HowItWorks";
import Features from "./components/Features";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import "./App.css";
function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Checker />
        <About />
        <HowItWorks />
        <Features />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
