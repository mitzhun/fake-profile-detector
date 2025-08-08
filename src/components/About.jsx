import React from "react";

function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="about-box">
          <div className="about-grid">
            <h2 style={{ color: "#0b76ff" }}>About Fake Profile Detection</h2>
            <p className="muted">
              Fake and automated accounts on Instagram skew engagement metrics, spread misinformation, and can damage reputation. Detecting them early helps protect businesses, influencers, and communities.
            </p>

            <div>
              <h3 style={{ color: "#0b76ff" }}>Why It Matters</h3>
              <p>Brands rely on authentic engagement to make decisions...</p>
            </div>
            <div>
              <h3 style={{ color: "#0b76ff" }}>Detection Methods</h3>
              <ul>
                <li><strong>Behavioral analysis:</strong> Posting cadence...</li><br />
                <li><strong>Content signals:</strong> Reused captions...</li><br />
                <li><strong>Network analysis:</strong> Clusters of accounts...</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
