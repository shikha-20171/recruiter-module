// src/components/Recruiter/Dashboard.jsx
import { useState } from "react";
import { getSession } from "../../utils/localStorageHelpers";
import JobsSection from "./JobsSection";
import ApplicantsSection from "./ApplicantsSection";
import AnalyticsSection from "./AnalyticsSection";

export default function Dashboard() {
  const session = getSession();
  const recruiterId = session?.id;
  const companyName = session?.companyName; // 👈 recruiter ki company name nikal lo
  const [activeTab, setActiveTab] = useState("jobs");

  if (!recruiterId) {
    return <p className="info-msg">Please login to access dashboard.</p>;
  }

  return (
    <div className="dashboard">
      {/* Header with company name */}
      <header className="dashboard-header">
        <h2>Recruiter Dashboard</h2>
        {companyName && <p className="company-info">Company: {companyName}</p>}
      </header>

      {/* Navigation Tabs */}
      <nav className="nav-tabs">
        <button
          className={`tab-btn ${activeTab === "jobs" ? "active-tab" : ""}`}
          onClick={() => setActiveTab("jobs")}
        >
          Jobs
        </button>
        <button
          className={`tab-btn ${activeTab === "applicants" ? "active-tab" : ""}`}
          onClick={() => setActiveTab("applicants")}
        >
          Applicants
        </button>
        <button
          className={`tab-btn ${activeTab === "analytics" ? "active-tab" : ""}`}
          onClick={() => setActiveTab("analytics")}
        >
          Analytics
        </button>
      </nav>

      {/* Content Area */}
      <div className="tab-content">
        {activeTab === "jobs" && (
          <JobsSection recruiterId={recruiterId} companyName={companyName} />
        )}
        {activeTab === "applicants" && (
          <ApplicantsSection recruiterId={recruiterId} companyName={companyName} />
        )}
        {activeTab === "analytics" && (
          <AnalyticsSection recruiterId={recruiterId} companyName={companyName} />
        )}
      </div>
    </div>
  );
}
