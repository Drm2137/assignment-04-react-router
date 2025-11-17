// src/pages/AccountProfile.js
import React from "react";

function AccountProfile() {
  return (
    <div>
      <h2>Profile</h2>
      <div
        style={{
          border: "1px solid #ddd",
          padding: "1rem",
          borderRadius: "4px",
          maxWidth: "400px",
        }}
      >
        <p>
          <strong>Name:</strong> Demo User
        </p>
        <p>
          <strong>Email:</strong> demo.user@example.com
        </p>
        <p>
          <strong>Role:</strong> Student
        </p>
      </div>
    </div>
  );
}

export default AccountProfile;
