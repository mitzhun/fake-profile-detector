import React from "react";

function HowItWorks() {
  return (
    <section id="how" className="section how-it-works">
      <div className="container">
        <div className="how-box">
          <div className="steps-grid">
            <h2 className="section-title">How It Works</h2>
            <div className="step">
              <h4>Step 1: Data Collection</h4>
              <p>Our system gathers profile data, posts, and engagement metrics from Instagram’s public API.</p>
            </div>
            <div className="step">
              <h4>Step 2: AI Analysis</h4>
              <p>Machine learning algorithms analyze posting behavior, content similarity, and audience patterns.</p>
            </div>
            <div className="step">
              <h4>Step 3: Risk Scoring</h4>
              <p>Each profile receives a trust score indicating the likelihood of being fake.</p>
            </div>
            <div className="step">
              <h4>Step 4: Report Generation</h4>
              <p>A clear report highlights suspicious indicators and provides recommendations for action.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
