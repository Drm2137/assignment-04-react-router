// src/pages/ThankYou.js
import React from "react";
import { useLocation, Link } from "react-router-dom";

function ThankYou() {
  const location = useLocation();
  const name = location.state?.name || "Friend";

  return (
    <section>
      <h1>Thank You!</h1>
      <p>
        Thank you for reaching out, <strong>{name}</strong>. We have received your
        message and will get back to you soon.
      </p>
      <p>
        <Link to="/">Go back to Home</Link>
      </p>
    </section>
  );
}

export default ThankYou;
