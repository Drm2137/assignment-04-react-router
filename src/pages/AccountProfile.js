// src/pages/AccountProfile.js
import React, { useContext, useState } from "react";
import { UserSettingsContext } from "../context/UserSettingsContext";

function AccountProfile() {
  const { profile, setProfile } = useContext(UserSettingsContext);

  const [name, setName] = useState(profile.name);
  const [email, setEmail] = useState(profile.email);

  const saveProfile = () => {
    setProfile({ ...profile, name, email });
    alert("Profile updated successfully!");
  };

  return (
    <div>
      <h2>Profile</h2>

      <div className="settings-card">
        <div className="settings-section">
          <h3>Edit Profile</h3>

          <div className="settings-row">
            <label>Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="settings-row">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="save-btn-container">
            <button onClick={saveProfile}>Save Changes</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AccountProfile;
