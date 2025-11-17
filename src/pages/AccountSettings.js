// src/pages/AccountSettings.js
import React, { useContext } from "react";
import { UserSettingsContext } from "../context/UserSettingsContext";

function AccountSettings() {
  const {
    theme,
    setTheme,
    notificationsEnabled,
    setNotificationsEnabled,
  } = useContext(UserSettingsContext);

  return (
    <div>
      <h2>Settings</h2>

      <div className="settings-card">

        {/* Theme Mode */}
        <div className="settings-section">
          <h3>Appearance</h3>

          <div className="settings-row">
            <label>Theme Mode</label>
            <select
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              style={{ maxWidth: "180px" }}
            >
              <option value="light">🌞 Light</option>
              <option value="dark">🌙 Dark</option>
            </select>
          </div>
        </div>

        {/* Notifications */}
        <div className="settings-section">
          <h3>Notifications</h3>

          <div className="checkbox-row">
            <input
              type="checkbox"
              checked={notificationsEnabled}
              onChange={() => setNotificationsEnabled((p) => !p)}
            />
            <label>Enable notifications</label>
          </div>
        </div>

      </div>
    </div>
  );
}

export default AccountSettings;
