// src/components/NavBar.js
import React, { useContext } from "react";
import { NavLink } from "react-router-dom";
import { UserSettingsContext } from "../context/UserSettingsContext";

function NavBar() {
  const { theme, setTheme } = useContext(UserSettingsContext);

  const isDark = theme === "dark";
  const toggleTheme = () => setTheme(isDark ? "light" : "dark");

  const makeLinkClass = ({ isActive }) =>
    "nav-link" + (isActive ? " nav-link-active" : "");

  return (
    <header className="navbar">
      <div className="nav-inner">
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

        <div className="nav-right">
          <div className="nav-student">
            <strong>Mohana Akhil Verma Kalidindi</strong>
            <div>B00123710 · Assignment 4</div>
          </div>

          <button className="theme-toggle" onClick={toggleTheme}>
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
