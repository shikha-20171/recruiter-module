import { getData, saveData, KEYS_CONST } from "../../utils/localStorageHelpers";
import { useEffect, useState } from "react";

export default function JobList({ recruiterId, onSelectJob }) {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const all = getData(KEYS_CONST.jobs).filter((j) => j.recruiterId === recruiterId);
    setJobs(all);
  }, [recruiterId]);

  const deleteJob = (jobId) => {
    const all = getData(KEYS_CONST.jobs).filter((j) => j.jobId !== jobId);
    saveData(KEYS_CONST.jobs, all);
    setJobs(all.filter((j) => j.recruiterId === recruiterId));
  };

  const toggleStatus = (jobId) => {
    const all = getData(KEYS_CONST.jobs).map((j) =>
      j.jobId === jobId ? { ...j, status: j.status === "Active" ? "Closed" : "Active" } : j
    );
    saveData(KEYS_CONST.jobs, all);
    setJobs(all.filter((j) => j.recruiterId === recruiterId));
  };

  const updateJob = (jobId, patch) => {
    const all = getData(KEYS_CONST.jobs).map((j) =>
      j.jobId === jobId ? { ...j, ...patch } : j
    );
    saveData(KEYS_CONST.jobs, all);
    setJobs(all.filter((j) => j.recruiterId === recruiterId));
  };

  return (
    <div style={{ border: "1px solid #eee", padding: 16, borderRadius: 8 }}>
      <h3>Your jobs</h3>
      <div style={{ display: "grid", gap: 12 }}>
        {jobs.map((j) => (
          <div key={j.jobId} style={{ border: "1px solid #ddd", padding: 12, borderRadius: 6 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <strong>{j.title}</strong>
              <span
                style={{
                  marginLeft: "auto",
                  fontSize: 12,
                  padding: "2px 8px",
                  border: "1px solid #ccc",
                  borderRadius: 12,
                }}
              >
                {j.status}
              </span>
            </div>
            <p style={{ margin: "6px 0" }}>{j.description}</p>
            {/* 👇 Company name show karo */}
            {j.companyName && (
              <p>
                <strong>Company:</strong> {j.companyName}
              </p>
            )}
            <p>
              <strong>Skills:</strong> {j.skills.join(", ")}
            </p>
            <p>
              <strong>Salary:</strong> {j.salary} • <strong>Location:</strong> {j.location}
            </p>
            <div style={{ display: "flex", gap: 8 }}>
              <button onClick={() => onSelectJob(j.jobId)}>View applicants</button>
              <button onClick={() => toggleStatus(j.jobId)}>Toggle status</button>
              <button onClick={() => deleteJob(j.jobId)} style={{ color: "crimson" }}>
                Delete
              </button>
            </div>
            <details style={{ marginTop: 8 }}>
              <summary>Edit job</summary>
              <EditInline job={j} onSave={(patch) => updateJob(j.jobId, patch)} />
            </details>
          </div>
        ))}
        {jobs.length === 0 && <p>No jobs yet. Post your first job above.</p>}
      </div>
    </div>
  );
}

function EditInline({ job, onSave }) {
  const [form, setForm] = useState({
    title: job.title,
    description: job.description,
    skills: job.skills.join(", "),
    salary: job.salary,
    location: job.location,
  });

  const save = () => {
    onSave({
      title: form.title.trim(),
      description: form.description.trim(),
      skills: form.skills.split(",").map((s) => s.trim()).filter(Boolean),
      salary: form.salary.trim(),
      location: form.location.trim(),
    });
  };

  return (
    <div style={{ display: "grid", gap: 6, marginTop: 8 }}>
      <input
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
      />
      <textarea
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
      />
      <input
        value={form.skills}
        onChange={(e) => setForm({ ...form, skills: e.target.value })}
      />
      <input
        value={form.salary}
        onChange={(e) => setForm({ ...form, salary: e.target.value })}
      />
      <input
        value={form.location}
        onChange={(e) => setForm({ ...form, location: e.target.value })}
      />
      <button onClick={save}>Save changes</button>
    </div>
  );
}
