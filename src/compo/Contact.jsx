import React from "react";
import "./styles/style.css";

const Contact = () => {
  return (
    <section className="contact">
      <h1 className="contact-title">Get In Touch</h1>
      <p className="contact-subtitle">
        Feel free to reach out for collaborations or opportunities
      </p>

      <div className="contact-container">

        {/* ===== Contact Form ===== */}
        <form
          className="contact-form"
          action="https://formspree.io/f/xwverrdn"
          method="POST"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
          />

          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            required
          ></textarea>

          {/* Spam protection */}
          <input type="text" name="_gotcha" style={{ display: "none" }} />

          <button type="submit" className="contact-btn">
            Send Message
          </button>
        </form>

        {/* ===== Contact Links ===== */}
        <div className="contact-links">
          <a
            href="mailto:sivamalai2006@gmail.com"
            className="contact-link"
          >
            Email
          </a>

          <a
            href="https://www.linkedin.com/in/sivasakthi-elumalai"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-link"
          >
            LinkedIn
          </a>

          <a
            href="https://github.com/sivasakthiek/"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-link"
          >
            GitHub
          </a>
        </div>

      </div>
    </section>
  );
};

export default Contact;
