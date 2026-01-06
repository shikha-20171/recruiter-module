// src/components/Recruiter/CandidateList.jsx
import { useEffect, useMemo, useState } from "react";
import { getData, saveData, generateId, KEYS_CONST } from "../../utils/localStorageHelpers";

const PIPELINE = ["Applied", "Shortlisted", "Interview", "Hired", "Rejected"];

export default function CandidateList({ jobIds }) {
  const [applications, setApplications] = useState([]);
  const [filter, setFilter] = useState({ q: "", skill: "", location: "", stage: "" });

  // Load applications for all recruiter jobs
  useEffect(() => {
    const all = getData(KEYS_CONST.applications) || [];
    setApplications(all.filter((a) => jobIds.includes(a.jobId)));
  }, [jobIds]);

  // ---- Actions ----
  const syncAndSet = (updatedAll) => {
    saveData(KEYS_CONST.applications, updatedAll);
    setApplications(updatedAll.filter((a) => jobIds.includes(a.jobId)));
  };

  const updateStatus = (appId, status) => {
    const all = (getData(KEYS_CONST.applications) || []).map((a) =>
      a.appId === appId ? { ...a, status } : a
    );
    syncAndSet(all);
  };

  const updateNotes = (appId, notes) => {
    const all = (getData(KEYS_CONST.applications) || []).map((a) =>
      a.appId === appId ? { ...a, notes } : a
    );
    syncAndSet(all);
  };

  const scheduleInterview = (appId, dateTime) => {
    const all = (getData(KEYS_CONST.applications) || []).map((a) =>
      a.appId === appId
        ? { ...a, interviewAt: dateTime, status: "Interview" }
        : a
    );
    syncAndSet(all);
  };

  const sendMessage = (appId, message) => {
    const messages = getData(KEYS_CONST.messages) || [];
    messages.push({
      id: generateId("msg"),
      appId,
      message,
      createdAt: new Date().toISOString(),
    });
    saveData(KEYS_CONST.messages, messages);
    alert("Message saved in localStorage");
  };

  // ---- Filtering ----
  const filtered = useMemo(() => {
    return applications.filter((a) => {
      const q = filter.q.toLowerCase();
      const matchQ =
        !q ||
        a.candidateName.toLowerCase().includes(q) ||
        a.skills.join(", ").toLowerCase().includes(q);

      const matchSkill =
        !filter.skill ||
        a.skills.map((s) => s.toLowerCase()).includes(filter.skill.toLowerCase());

      const matchLoc =
        !filter.location ||
        (a.location || "").toLowerCase().includes(filter.location.toLowerCase());

      const matchStage = !filter.stage || a.status === filter.stage;

      return matchQ && matchSkill && matchLoc && matchStage;
    });
  }, [applications, filter]);

  // ---- Stats ----
  const stats = useMemo(() => {
    const counts = PIPELINE.reduce((acc, s) => ({ ...acc, [s]: 0 }), {});
    applications.forEach((a) => {
      counts[a.status] = (counts[a.status] || 0) + 1;
    });
    return counts;
  }, [applications]);

  return (
    <div className="card">
      {/* Filters */}
      <div className="filters">
        <input
          placeholder="Search name / skills"
          value={filter.q}
          onChange={(e) => setFilter({ ...filter, q: e.target.value })}
        />
        <input
          placeholder="Skill"
          value={filter.skill}
          onChange={(e) => setFilter({ ...filter, skill: e.target.value })}
        />
        <input
          placeholder="Location"
          value={filter.location}
          onChange={(e) => setFilter({ ...filter, location: e.target.value })}
        />
        <select
          value={filter.stage}
          onChange={(e) => setFilter({ ...filter, stage: e.target.value })}
        >
          <option value="">All stages</option>
          {PIPELINE.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      {/* Pipeline stats */}
      <div className="stats">
        {PIPELINE.map((s) => (
          <span key={s} className="badge">{s}: {stats[s] || 0}</span>
        ))}
      </div>

      {/* Applicants */}
      <div className="list">
        {filtered.map((a) => (
          <div key={a.appId} className="item">
            <div className="row">
              <strong>{a.candidateName}</strong>
              <span className="badge">{a.status}</span>
            </div>
            <p><b>Skills:</b> {a.skills.join(", ")}</p>
            <p><b>Experience:</b> {a.experience} | <b>Location:</b> {a.location || "NA"}</p>

            {a.resume && (
              <p><a href={a.resume} download target="_blank" rel="noopener noreferrer">📄 Download Resume</a></p>
            )}
            {a.interviewAt && (
              <p><b>Interview:</b> {new Date(a.interviewAt).toLocaleString()}</p>
            )}

            {/* Recruiter Actions */}
            <div className="actions">
              <button onClick={() => updateStatus(a.appId, "Shortlisted")}>⭐ Shortlist</button>
              <button onClick={() => updateStatus(a.appId, "Interview")}>📅 Interview</button>
              <button className="success" onClick={() => updateStatus(a.appId, "Hired")}>✅ Hire</button>
              <button className="danger" onClick={() => updateStatus(a.appId, "Rejected")}>❌ Reject</button>
            </div>

            {/* Extra recruiter tools */}
            

            <details>
              <summary>💬 Message candidate</summary>
              <MessageForm onSend={(msg) => sendMessage(a.appId, msg)} />
            </details>

            <details>
              <summary>📅 Schedule interview</summary>
              <ScheduleForm onSchedule={(dt) => scheduleInterview(a.appId, dt)} />
            </details>
          </div>
        ))}
        {filtered.length === 0 && <p>No applicants found.</p>}
      </div>
    </div>
  );
}

// -------- Helper components --------
function NotesEditor({ notes, onSave }) {
  const [val, setVal] = useState(notes);
  return (
    <div className="stack">
      <textarea value={val} onChange={(e) => setVal(e.target.value)} />
      <button onClick={() => onSave(val)}>Save notes</button>
    </div>
  );
}

function MessageForm({ onSend }) {
  const [msg, setMsg] = useState("");
  return (
    <div className="stack">
      <textarea value={msg} onChange={(e) => setMsg(e.target.value)} />
      <button onClick={() => {
        if (msg.trim()) {
          onSend(msg.trim());
          setMsg("");
        }
      }}>Send</button>
    </div>
  );
}

function ScheduleForm({ onSchedule }) {
  const [dt, setDt] = useState("");
  return (
    <div className="row">
      <input type="datetime-local" value={dt} onChange={(e) => setDt(e.target.value)} />
      <button onClick={() => dt && onSchedule(dt)}>Schedule</button>
    </div>
  );
}
