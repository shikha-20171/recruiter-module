import { useEffect } from "react";
import CandidateList from "./CandidateList";
import { getData, saveData, generateId, KEYS_CONST } from "../../utils/localStorageHelpers";

export default function ApplicantsSection({ recruiterId }) {
  const jobs = getData(KEYS_CONST.jobs).filter((j) => j.recruiterId === recruiterId);
  const jobIds = jobs.map((job) => job.jobId);

  useEffect(() => {
    if (jobIds.length > 0) {
      const existing = getData(KEYS_CONST.applications) || [];
      if (existing.length === 0) {
        const dummy = [
          {
            appId: generateId("app"),
            jobId: jobIds[0],
            candidateName: "Aman Verma",
            skills: ["React", "CSS"],
            experience: "1.5 years",
            location: "Mumbai",
            resume: "https://example.com/resume.pdf",
            status: "Applied"
          },
          {
            appId: generateId("app"),
            jobId: jobIds[0],
            candidateName: "Neha Singh",
            skills: ["Node.js", "MongoDB"],
            experience: "2 years",
            location: "Indore",
            resume: "https://example.com/resume2.pdf",
            status: "Applied"
          }
        ];
        saveData(KEYS_CONST.applications, dummy);
      }
    }
  }, [jobIds]);

  return (
    <div className="card">
      <h2>Applicants</h2>
      {jobs.length === 0 && <p>No jobs posted yet.</p>}
      <CandidateList jobIds={jobIds} />
    </div>
  );
}
