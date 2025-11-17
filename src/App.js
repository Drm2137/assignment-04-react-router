// src/App.js
import React, { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Feedback from "./pages/Feedback";
import AccountLayout from "./pages/AccountLayout";
import AccountProfile from "./pages/AccountProfile";
import AccountSettings from "./pages/AccountSettings";
import ThankYou from "./pages/ThankYou";

function App() {
  const [theme, setTheme] = useState("light");

  // Apply theme to <html data-theme="...">
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <div className="app-shell">
      {/* Global nav visible on every page (outside <Routes>) */}
      <NavBar theme={theme} onToggleTheme={toggleTheme} />

      <main>
        <div className="page">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />

            <Route path="/contact" element={<Contact />} />
            <Route path="/feedback" element={<Feedback />} />

            {/* Nested /account routes */}
            <Route path="/account" element={<AccountLayout />}>
              <Route path="profile" element={<AccountProfile />} />
              <Route path="settings" element={<AccountSettings />} />
            </Route>

            {/* Thank-you page after successful contact form submit */}
            <Route path="/thank-you" element={<ThankYou />} />

            {/* Fallback for unknown routes */}
            <Route path="*" element={<h2>404 - Page not found</h2>} />
          </Routes>
        </div>
      </main>
    </div>
  );
}

export default App;
