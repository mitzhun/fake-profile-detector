import React from "react";

function Features() {
  return (
    <section id="features" className="section features">
      <div className="container">
        <div className="features-box">
          <h2 className="section-title">Features</h2>
          <div className="feature-card">
            <h3>AI-Powered Detection</h3>
            <p>Advanced algorithms analyze patterns in posting behavior, engagement, and network activity to identify suspicious accounts.</p>
          </div>
          <div className="feature-card">
            <h3>Engagement Pattern Analysis</h3>
            <p>Detect unusual spikes or drops in likes, comments, and follows that may indicate automation or bot activity.</p>
          </div>
          <div className="feature-card">
            <h3>Profile Verification Insights</h3>
            <p>Identify incomplete or misleading profile details, duplicated images, and fake profile pictures using image analysis.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Features;
