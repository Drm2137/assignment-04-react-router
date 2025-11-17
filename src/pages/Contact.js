// src/pages/Contact.js
import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

function Contact() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("Support");
  const [message, setMessage] = useState("");
  const [contactMethod, setContactMethod] = useState("Email");
  const [bestTime, setBestTime] = useState("");
  const [agree, setAgree] = useState(false);

  const [showSuccess, setShowSuccess] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState(false);

  // Refs for focusing first invalid field
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const phoneRef = useRef(null);
  const messageRef = useRef(null);
  const termsRef = useRef(null);

  const navigate = useNavigate();

  const validate = () => {
    const errors = {};

    if (!fullName.trim()) {
      errors.fullName = "Full name is required.";
    } else if (fullName.trim().length < 2) {
      errors.fullName = "Full name must be at least 2 characters.";
    } else if (fullName.trim().length > 50) {
      errors.fullName = "Full name must be at most 50 characters.";
    }

    if (!email.trim()) {
      errors.email = "Email is required.";
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.trim())) {
        errors.email = "Please enter a valid email address.";
      }
    }

    if (phone.trim()) {
      const phoneRegex = /^\d{10}$/;
      if (!phoneRegex.test(phone.trim())) {
        errors.phone = "Phone must be exactly 10 digits if provided.";
      }
    }

    if (!message.trim()) {
      errors.message = "Message is required.";
    } else if (message.trim().length < 20) {
      errors.message = "Message must be at least 20 characters.";
    }

    if (!agree) {
      errors.agree = "You must agree to the terms.";
    }

    return errors;
  };

  const errors = validate();
  const isFormValid = Object.keys(errors).length === 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    setHasSubmitted(true);

    const currentErrors = validate();

    if (Object.keys(currentErrors).length > 0) {
      // Focus first invalid field in a fixed order
      if (currentErrors.fullName && nameRef.current) {
        nameRef.current.focus();
      } else if (currentErrors.email && emailRef.current) {
        emailRef.current.focus();
      } else if (currentErrors.phone && phoneRef.current) {
        phoneRef.current.focus();
      } else if (currentErrors.message && messageRef.current) {
        messageRef.current.focus();
      } else if (currentErrors.agree && termsRef.current) {
        termsRef.current.focus();
      }
      setShowSuccess(false);
      return;
    }

    // If valid: show success, reset, navigate
    setShowSuccess(true);

    const nameForThankYou = fullName;

    // Reset form
    setFullName("");
    setEmail("");
    setPhone("");
    setSubject("Support");
    setMessage("");
    setContactMethod("Email");
    setBestTime("");
    setAgree(false);
    setHasSubmitted(false);

    // Programmatic navigation with state (from PPT useNavigate example) 
    navigate("/thank-you", { state: { name: nameForThankYou } });
  };

  return (
    <section>
      <h1>Contact Us</h1>
      <p>Please fill out the form below and we will get back to you.</p>

      {showSuccess && (
        <div
          style={{
            backgroundColor: "#d4edda",
            color: "#155724",
            padding: "0.75rem",
            borderRadius: "4px",
            marginBottom: "1rem",
          }}
        >
          Your message has been submitted successfully!
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        {/* Full Name */}
        <div style={{ marginBottom: "1rem" }}>
          <label>
            Full Name* <br />
            <input
              ref={nameRef}
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Enter your full name"
              style={{ width: "100%", padding: "0.5rem" }}
            />
          </label>
          {hasSubmitted && errors.fullName && (
            <p style={{ color: "red" }}>{errors.fullName}</p>
          )}
        </div>

        {/* Email */}
        <div style={{ marginBottom: "1rem" }}>
          <label>
            Email* <br />
            <input
              ref={emailRef}
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              style={{ width: "100%", padding: "0.5rem" }}
            />
          </label>
          {hasSubmitted && errors.email && (
            <p style={{ color: "red" }}>{errors.email}</p>
          )}
        </div>

        {/* Phone */}
        <div style={{ marginBottom: "1rem" }}>
          <label>
            Phone (optional, 10 digits) <br />
            <input
              ref={phoneRef}
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="1234567890"
              style={{ width: "100%", padding: "0.5rem" }}
            />
          </label>
          {hasSubmitted && errors.phone && (
            <p style={{ color: "red" }}>{errors.phone}</p>
          )}
        </div>

        {/* Subject */}
        <div style={{ marginBottom: "1rem" }}>
          <label>
            Subject <br />
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              style={{ width: "100%", padding: "0.5rem" }}
            >
              <option value="Support">Support</option>
              <option value="Sales">Sales</option>
              <option value="Feedback">Feedback</option>
              <option value="Other">Other</option>
            </select>
          </label>
        </div>

        {/* Message */}
        <div style={{ marginBottom: "1rem" }}>
          <label>
            Message* <br />
            <textarea
              ref={messageRef}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Please describe your issue in at least 20 characters."
              rows={5}
              style={{ width: "100%", padding: "0.5rem" }}
            />
          </label>
          {hasSubmitted && errors.message && (
            <p style={{ color: "red" }}>{errors.message}</p>
          )}
        </div>

        {/* Preferred Contact Method */}
        <div style={{ marginBottom: "1rem" }}>
          <span>Preferred Contact Method:</span>
          <div>
            <label>
              <input
                type="radio"
                name="contactMethod"
                value="Email"
                checked={contactMethod === "Email"}
                onChange={(e) => setContactMethod(e.target.value)}
              />{" "}
              Email
            </label>
          </div>
          <div>
            <label>
              <input
                type="radio"
                name="contactMethod"
                value="Phone"
                checked={contactMethod === "Phone"}
                onChange={(e) => setContactMethod(e.target.value)}
              />{" "}
              Phone
            </label>
          </div>
        </div>

        {/* Best Time to Reach */}
        <div style={{ marginBottom: "1rem" }}>
          <label>
            Best Time to Reach (optional) <br />
            <input
              type="time"
              value={bestTime}
              onChange={(e) => setBestTime(e.target.value)}
            />
          </label>
        </div>

        {/* Terms */}
        <div style={{ marginBottom: "1rem" }}>
          <label>
            <input
              ref={termsRef}
              type="checkbox"
              checked={agree}
              onChange={(e) => setAgree(e.target.checked)}
            />{" "}
            I agree to the terms and conditions*
          </label>
          {hasSubmitted && errors.agree && (
            <p style={{ color: "red" }}>{errors.agree}</p>
          )}
        </div>

        <button type="submit" disabled={!isFormValid}>
          Submit
        </button>
      </form>
    </section>
  );
}

export default Contact;
