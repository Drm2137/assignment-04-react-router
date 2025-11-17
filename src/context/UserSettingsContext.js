// src/context/UserSettingsContext.js
import React, { createContext, useState, useEffect } from "react";

export const UserSettingsContext = createContext();

export function UserSettingsProvider({ children }) {
  // Persistent theme
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "light"
  );

  // Persistent notification toggle
  const [notificationsEnabled, setNotificationsEnabled] = useState(
    localStorage.getItem("notifications") === "true"
  );

  // Persistent profile
  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem("profile");
    return saved
      ? JSON.parse(saved)
      : {
          name: "Demo User",
          email: "demo.user@example.com",
          role: "Student",
        };
  });

  // Save everything to localStorage
  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("notifications", notificationsEnabled);
  }, [notificationsEnabled]);

  useEffect(() => {
    localStorage.setItem("profile", JSON.stringify(profile));
  }, [profile]);

  return (
    <UserSettingsContext.Provider
      value={{
        theme,
        setTheme,
        notificationsEnabled,
        setNotificationsEnabled,
        profile,
        setProfile,
      }}
    >
      {children}
    </UserSettingsContext.Provider>
  );
}
