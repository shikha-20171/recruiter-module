import { getData, saveData, generateId, KEYS_CONST } from "../../utils/localStorageHelpers";
import { useState } from "react";

export default function JobForm({ recruiterId, onPosted }) {
  const [status, setStatus] = useState("");

  const handleJobPost = (e) => {
    e.preventDefault();
    const form = e.target;
    const title = form.title.value.trim();
    const description = form.description.value.trim();
    const skills = form.skills.value.split(",").map((s) => s.trim()).filter(Boolean);
    const salary = form.salary.value.trim();
    const location = form.location.value.trim();
    const statusVal = form.status.value;
    const jobTypeVal = form.jobType.value; // 👈 alag se job type nikal lo

    if (!title || !description) {
      setStatus("Title aur description required hain.");
      return;
    }

    const jobs = getData(KEYS_CONST.jobs);
    const newJob = {
      jobId: generateId("job"),
      recruiterId,
      title,
      description,
      skills,
      salary,
      location,
      status: statusVal || "Active",
      jobType: jobTypeVal || "Full time", // 👈 job type add karo
      createdAt: new Date().toISOString(),
    };
    jobs.push(newJob);
    saveData(KEYS_CONST.jobs, jobs);
    setStatus("Job posted!");
    form.reset();
    onPosted?.(newJob);
  };

  return (
    <div style={{ border: "1px solid #eee", padding: 16, borderRadius: 8 }}>
      <h3>Post a job</h3>
      {status && (
        <p style={{ color: status.includes("posted") ? "green" : "crimson" }}>{status}</p>
      )}
      <form onSubmit={handleJobPost} style={{ display: "grid", gap: 8 }}>
        <input name="companyName" placeholder="Company name" />
        <input name="title" placeholder="Job title" />
        <textarea name="description" placeholder="Job description" />
        <input name="skills" placeholder="Skills (comma separated)" />
        <input name="salary" placeholder="Salary range (e.g., 6-8 LPA)" />
        <input name="location" placeholder="Location" />

        {/* 👇 Status dropdown */}
        <select name="status" defaultValue="Active">
          <option value="Active">Active</option>
          <option value="Closed">Closed</option>
        </select>

        {/* 👇 Job type dropdown alag se */}
        <select name="jobType" defaultValue="Full time">
          <option value="Full time">Full time</option>
          <option value="Part time">Part time</option>
          <option value="Internship">Internship</option>
        </select>

        <button type="submit">Post job</button>
      </form>
    </div>
  );
}
