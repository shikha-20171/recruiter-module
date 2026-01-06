
// src/components/JobSeeker/JobSeekerDashboard.jsx
import { getData, KEYS_CONST } from "../../utils/localStorageHelpers";

export default function JobSeekerDashboard({ seekerId }) {
  // Get all applications of this seeker
  const applications = getData(KEYS_CONST.applications).filter(
    (a) => a.applicantId === seekerId
  );

  if (applications.length === 0) {
    return <p>You have not applied to any jobs yet.</p>;
  }

  return (
    <div className="card">
      <h2>My Applications</h2>
      {applications.map((app) => (
        <div key={app.appId} className="candidate-card">
          <h4>{app.jobTitle}</h4>
          <p><strong>Status:</strong> 
            <span className="status-badge">{app.status}</span>
          </p>
          {app.notes && <p><strong>Recruiter Notes:</strong> {app.notes}</p>}
          {app.interviewAt && (
            <p><strong>Interview Scheduled:</strong> {new Date(app.interviewAt).toLocaleString()}</p>
          )}
        </div>
      ))}
    </div>
  );
}
