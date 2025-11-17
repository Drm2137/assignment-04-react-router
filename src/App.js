// src/App.js
import React, { useContext, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";

import { UserSettingsContext } from "./context/UserSettingsContext";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Feedback from "./pages/Feedback";
import AccountLayout from "./pages/AccountLayout";
import AccountProfile from "./pages/AccountProfile";
import AccountSettings from "./pages/AccountSettings";
import ThankYou from "./pages/ThankYou";

function App() {
  const { theme } = useContext(UserSettingsContext);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <div className="app-shell">
      <NavBar />

      <main>
        <div className="page">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/feedback" element={<Feedback />} />

            <Route path="/account" element={<AccountLayout />}>
              <Route path="profile" element={<AccountProfile />} />
              <Route path="settings" element={<AccountSettings />} />
            </Route>

            <Route path="/thank-you" element={<ThankYou />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}

export default App;
