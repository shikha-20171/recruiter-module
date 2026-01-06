// src/components/Recruiter/AnalyticsSection.jsx
import { getData, KEYS_CONST } from "../../utils/localStorageHelpers";

export default function AnalyticsSection({ recruiterId }) {
  const jobs = getData(KEYS_CONST.jobs).filter(j => j.recruiterId === recruiterId);
  const applications = getData(KEYS_CONST.applications) || [];

  const totalJobs = jobs.length;
  const totalApplicants = applications.filter(a => jobs.map(j => j.jobId).includes(a.jobId)).length;
  const shortlisted = applications.filter(a => a.status === "Shortlisted").length;
  const hired = applications.filter(a => a.status === "Hired").length;
  const rejected = applications.filter(a => a.status === "Rejected").length;

  return (
    <div className="card">
      <h2>Analytics</h2>
      <div className="analytics-col">
        <p>Total Jobs: <b>{totalJobs}</b></p>
        <p>Total Applicants: <b>{totalApplicants}</b></p>
        <p>Shortlisted: <b>{shortlisted}</b></p>
        <p>Hired: <b>{hired}</b></p>
        <p>Rejected: <b>{rejected}</b></p>
      </div>
    </div>
  );
}
