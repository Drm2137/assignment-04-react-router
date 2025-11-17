// src/index.js
import React from "react";
import ReactDOM from "react-dom/client";
import { HashRouter } from "react-router-dom";
import "./index.css";
import App from "./App";
import { UserSettingsProvider } from "./context/UserSettingsContext";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <UserSettingsProvider>
      <HashRouter>
        <App />
      </HashRouter>
    </UserSettingsProvider>
  </React.StrictMode>
);
