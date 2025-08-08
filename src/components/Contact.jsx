import React, { useState } from "react";

function Contact() {
  const [status, setStatus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("Message sent! (This is just a demo)");
  };

  return (
    <section id="contact" className="section contact">
      <div className="container contact-grid">
        <div>
          <h2>Contact Us</h2>
          <p className="muted">
            Have questions, a demo request, or want to try a free scan? Send us a message and we'll respond within 2 business days.
          </p>

          <ul className="contact-info">
            <li>📧 support@verifygram.com</li>
          </ul>
        </div>

        <form id="contact-form" className="contact-form" onSubmit={handleSubmit}>
          <label htmlFor="name">Name</label>
          <input type="text" id="name" name="name" required />

          <label htmlFor="email">Email</label>
          <input type="email" id="email" name="email" required />

          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" rows="5" required></textarea>

          <div className="form-row">
            <button type="submit" className="btn primary">Send Message</button>
            <div id="form-status" className="form-status">{status}</div>
          </div>
        </form>
      </div>
    </section>
  );
}

export default Contact;
