// src/pages/AccountLayout.js
import React from "react";
import { NavLink, Outlet } from "react-router-dom";

function AccountLayout() {
  const subLinkStyle = {
    marginRight: "1rem",
    textDecoration: "none",
  };

  const activeSubStyle = {
    fontWeight: "bold",
    textDecoration: "underline",
  };

  return (
    <section>
      <h1>Account</h1>
      <p>Manage your account details and settings.</p>

      <nav style={{ marginBottom: "1rem" }}>
        <NavLink
          to="profile"
          style={({ isActive }) =>
            isActive ? { ...subLinkStyle, ...activeSubStyle } : subLinkStyle
          }
        >
          Profile
        </NavLink>
        <NavLink
          to="settings"
          style={({ isActive }) =>
            isActive ? { ...subLinkStyle, ...activeSubStyle } : subLinkStyle
          }
        >
          Settings
        </NavLink>
      </nav>

      {/* Nested routes render here */}
      <Outlet />
    </section>
  );
}

export default AccountLayout;
