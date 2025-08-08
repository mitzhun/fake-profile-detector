import React from "react";

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div className="hero-content">
          <h1 style={{ color: "#0b76ff" }}>Detect Fake Instagram Profiles</h1>
          <p className="lead">
            VerifyGram combines behavioral analysis, AI-powered risk scoring, and profile verification to identify suspicious accounts and protect your brand and community.
          </p>
          <div className="hero-actions">
            <a href="#how" className="btn primary">See How It Works</a>
            <a href="#contact" className="btn ghost">Get In Touch</a>
          </div>

          <ul className="key-stats">
            <li>
              <strong>AI Scoring</strong>
              <span>Behavior + Content</span>
            </li>
            <li>
              <strong>Real-time</strong>
              <span>Fast Analysis</span>
            </li>
            <li>
              <strong>Actionable</strong>
              <span>Reports & Insights</span>
            </li>
          </ul>
        </div>

        <div className="hero-visual" aria-hidden="true">
          {/* SVG kept as-is for simplicity */}
          <svg viewBox="0 0 600 400" xmlns="http://www.w3.org/2000/svg" role="img" className="illustration">
            <defs>
              <linearGradient id="g1" x1="0" x2="1">
                <stop offset="0" stopColor="#0b76ff" stopOpacity="0.95" />
                <stop offset="1" stopColor="#3ac3ff" />
              </linearGradient>
            </defs>
            <rect x="0" y="0" width="100%" height="100%" rx="16" fill="#f6f9ff" />
            <g transform="translate(40,40)">
              <rect x="0" y="0" width="320" height="220" rx="12" fill="url(#g1)" opacity="0.12" />
              <g transform="translate(16,16)">
                <rect x="0" y="0" width="120" height="120" rx="8" fill="#fff" stroke="#e6eefc" />
                <rect x="136" y="0" width="160" height="34" rx="6" fill="#fff" stroke="#e6eefc" />
                <rect x="136" y="46" width="160" height="14" rx="6" fill="#fff" stroke="#e6eefc" />
                <rect x="136" y="70" width="160" height="14" rx="6" fill="#fff" stroke="#e6eefc" />
                <circle cx="60" cy="60" r="28" fill="#0b76ff" opacity="0.14" />
                <g transform="translate(40,160)">
                  <circle cx="24" cy="24" r="24" fill="#fff" stroke="#e6eefc" />
                  <path d="M38 38 L60 60" stroke="#bcd9ff" strokeWidth="4" strokeLinecap="round" />
                </g>
              </g>
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}

export default Hero;
