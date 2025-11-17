// src/pages/About.js
import React from "react";

function About() {
  return (
    <section>
      <h1>About This App</h1>

      <section>
        <h2>Who We Are</h2>
        <p>
          We are a fictional support team building a demo app for CSCI 6333 to practice React
          Router and form handling.
        </p>
      </section>

      <section>
        <h2>Our Mission</h2>
        <p>
          Our goal is to provide a clean, simple example that shows how to navigate between
          pages, handle form inputs, and validate data on the client side.
        </p>
      </section>

      <section>
        <h2>Tech Stack</h2>
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg"
          alt="React Logo"
          style={{ width: "120px", display: "block", marginBottom: "1rem" }}
        />
        <ul>
          <li>React + React Router</li>
          <li>Controlled and uncontrolled components</li>
          <li>Client-side validation</li>
          <li>Deployment via GitHub Pages</li>
        </ul>
      </section>
    </section>
  );
}

export default About;
