
// src/components/Recruiter/JobsSection.jsx
import JobForm from "./JobForm";
import JobList from "./JobList";

export default function JobsSection({ recruiterId, companyName }) {
  return (
    <div className="card">
      <h2>Manage Jobs</h2>
      {/* 👇 recruiterId + companyName dono pass karo */}
      <JobForm recruiterId={recruiterId} companyName={companyName} />
      <div style={{ marginTop: 20 }}>
        <JobList recruiterId={recruiterId} companyName={companyName} />
      </div>
    </div>
  );
}
