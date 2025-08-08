import React, { useState } from "react";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container nav-row">
        <div className="logo">
          Verify<span className="brand-accent">Gram</span>.com
        </div>
        <button
          id="nav-toggle"
          aria-label="Open menu"
          className="nav-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="hamburger"></span>
        </button>
        <nav id="nav" className={`nav ${menuOpen ? "open" : ""}`}>
          <a href="#home" className="nav-link">Home</a>
          <a href="#about" className="nav-link">About</a>
          <a href="#how" className="nav-link">How It Works</a>
          <a href="#contact" className="nav-link cta">Contact</a>
        </nav>
      </div>
    </header>
  );
}

export default Header;
