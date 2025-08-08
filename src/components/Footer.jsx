import React from "react";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <div className="logo small">
            Insta<span className="brand-accent">Guard</span>
          </div>
          <p className="muted">Protecting authenticity across social platforms.</p>
        </div>

        <div className="footer-links">
          <a href="#about">About</a>
          <a href="#how">How It Works</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="socials">
          <a href="#" aria-label="Twitter">🐦</a>
          <a href="#" aria-label="LinkedIn">🔗</a>
          <a href="#" aria-label="GitHub">💻</a>
        </div>
      </div>

      <div className="container copyright">
        <small>© {new Date().getFullYear()} VerifyGram — All rights reserved.</small>
      </div>
    </footer>
  );
}

export default Footer;
