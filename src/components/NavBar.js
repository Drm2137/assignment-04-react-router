// src/components/NavBar.js
import React from "react";
import { NavLink } from "react-router-dom";

function NavBar({ theme, onToggleTheme }) {
  const makeLinkClass = ({ isActive }) =>
    "nav-link" + (isActive ? " nav-link-active" : "");

  const isDark = theme === "dark";

  return (
    <header className="navbar">
      <div className="nav-inner">
        {/* Left: brand + main links */}
        <div className="nav-left">
          <span className="nav-brand-dot" />
          <span>CSCI 6333 · React SPA</span>

          <nav className="nav-links">
            <NavLink to="/" className={makeLinkClass} end>
              Home
            </NavLink>
            <NavLink to="/about" className={makeLinkClass}>
              About
            </NavLink>
            <NavLink to="/contact" className={makeLinkClass}>
              Contact
            </NavLink>
            <NavLink to="/feedback" className={makeLinkClass}>
              Feedback
            </NavLink>
            <NavLink to="/account/profile" className={makeLinkClass}>
              Account
            </NavLink>
          </nav>
        </div>

        {/* Right: your info + theme toggle */}
        <div className="nav-right">
          <div className="nav-student">
            <strong>Mohana Akhil Verma Kalidindi</strong>
            <div>B00123710 · Assignment 4</div>
          </div>

          <button
            type="button"
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label="Toggle color theme"
          >
            <div className="theme-toggle-pill">
              <div className="theme-toggle-thumb" />
            </div>
            <span>{isDark ? "Dark" : "Light"}</span>
            <span>{isDark ? "🌙" : "☀️"}</span>
          </button>
        </div>
      </div>
    </header>
  );
}

export default NavBar;
