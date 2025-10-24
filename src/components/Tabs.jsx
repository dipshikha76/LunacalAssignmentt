import React, { useState } from "react";
import "../styles/tabs.css";

const Tabs = () => {
  const [activeTab, setActiveTab] = useState("about");

  return (
    <div className="tabs">
      <div className="tab-buttons">
        <button
          className={activeTab === "about" ? "active" : ""}
          onClick={() => setActiveTab("about")}
        >
          About Me
        </button>
        <button
          className={activeTab === "experience" ? "active" : ""}
          onClick={() => setActiveTab("experience")}
        >
          Experiences
        </button>
        <button
          className={activeTab === "recommended" ? "active" : ""}
          onClick={() => setActiveTab("recommended")}
        >
          Recommended
        </button>
      </div>

      <div className="tab-content">
        {activeTab === "about" && (
          <p>
            Hello! I’m Dipshikha Gupta, your sales rep here from Salesforce. I’ve been
            working here for 3 years now.
          </p>
        )}
        {activeTab === "experience" && (
          <p>
            🌟 Worked as a Senior Sales Associate at Salesforce with 10+ years of
            CRM expertise. Passionate about connecting clients and creating
            value.
          </p>
        )}
        {activeTab === "recommended" && (
          <p>
            💬 “Strive is an exceptional communicator and always delivers quality
            work.” – Team Lead
          </p>
        )}
      </div>
    </div>
  );
};

export default Tabs;
