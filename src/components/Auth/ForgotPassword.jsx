// src/components/Auth/ForgotPassword.jsx
import { getData, saveData, KEYS_CONST } from "../../utils/localStorageHelpers";
import { useState } from "react";

export default function ForgotPassword() {
  const [msg, setMsg] = useState("");

  const handleReset = (e) => {
    e.preventDefault();
    const email = e.target.email.value.trim();
    const newPass = e.target.password.value.trim();

    const recruiters = getData(KEYS_CONST.recruiters) || [];
    const idx = recruiters.findIndex(r => r.email === email);

    if (idx === -1) {
      setMsg("Recruiter not found.");
      return;
    }

    recruiters[idx].password = newPass;
    saveData(KEYS_CONST.recruiters, recruiters);
    setMsg("Password updated successfully. Please login with new password.");
  };

  return (
    <div style={{ maxWidth: 400, margin: "24px auto" }}>
      <h2>Forgot Password</h2>
      {msg && <p>{msg}</p>}
      <form onSubmit={handleReset} style={{ display: "grid", gap: 12 }}>
        <input name="email" type="email" placeholder="Enter your email" />
        <input name="password" type="password" placeholder="New password" />
        <button type="submit">Reset Password</button>
      </form>
    </div>
  );
}
