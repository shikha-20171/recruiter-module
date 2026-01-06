// src/components/Auth/Signup.jsx
import { saveData, getData, generateId, setSession, KEYS_CONST } from "../../utils/localStorageHelpers";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Signup() {
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const handleSignup = (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value.trim();
    const password = form.password.value.trim();
    const companyName = form.company.value.trim();
    const logo = form.logo.value.trim();
    const description = form.description.value.trim();
    const contact = form.contact.value.trim();

    // ✅ Validation
    if (!email || !password || !companyName) {
      setError("Company name, Email aur Password required hain.");
      return;
    }

    // ✅ Always default to empty array
    const recruiters = getData(KEYS_CONST.recruiters) || [];

    // ✅ Duplicate email check
    if (recruiters.find((r) => r.email === email)) {
      setError("Is email se recruiter already exist karta hai.");
      return;
    }

    // ✅ New recruiter object
    const newRecruiter = {
      id: generateId("rec"),
      email,
      password,
      companyName,   // 👈 direct field for easy access
      logo,
      description,
      contact,
      theme: "#1976d2", // LinkedIn blue theme
    };

    // ✅ Save recruiter
    recruiters.push(newRecruiter);
    saveData(KEYS_CONST.recruiters, recruiters);

    // ✅ Set session for login (store recruiter info too)
    setSession({
      id: newRecruiter.id,
      email: newRecruiter.email,
      companyName: newRecruiter.companyName,
      logo: newRecruiter.logo,
    });

    // ✅ Navigate to dashboard
    navigate("/dashboard");
  };

  return (
    <div style={{ maxWidth: 520, margin: "24px auto" }}>
      <h2>Recruiter Signup</h2>
      {error && <p style={{ color: "crimson" }}>{error}</p>}
      <form onSubmit={handleSignup} style={{ display: "grid", gap: 12 }}>
        <input name="company" placeholder="Company name" />
        <input name="logo" placeholder="Logo URL (optional)" />
        <textarea name="description" placeholder="Company description (optional)" />
        <input name="contact" placeholder="Contact info (email/phone)" />
        <input name="email" type="email" placeholder="Email" />
        <input name="password" type="password" placeholder="Password" />
        <button type="submit">Create account</button>
      </form>
    </div>
  );
}
