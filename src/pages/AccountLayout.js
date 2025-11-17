// src/pages/AccountLayout.js
import React from "react";
import { NavLink, Outlet } from "react-router-dom";

function AccountLayout() {
  const tabStyle = ({ isActive }) => ({
    marginRight: "1.5rem",
    textDecoration: isActive ? "underline" : "none",
    color: isActive ? "var(--accent)" : "var(--text-muted)",
    fontWeight: isActive ? "bold" : "normal",
    fontSize: "1rem",
    cursor: "pointer",
  });

  return (
    <section>
      <h1>Account</h1>
      <p>Manage your account details and settings.</p>

      <div style={{ marginBottom: "1rem" }}>
        <NavLink to="profile" style={tabStyle}>
          Profile
        </NavLink>

        <NavLink to="settings" style={tabStyle}>
          Settings
        </NavLink>
      </div>

      {/* This renders Profile or Settings depending on the tab */}
      <Outlet />
    </section>
  );
}

export default AccountLayout;
