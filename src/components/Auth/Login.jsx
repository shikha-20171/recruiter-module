// src/components/Auth/Login.jsx
import { getData, setSession, KEYS_CONST } from "../../utils/localStorageHelpers";
import { useNavigate, Link } from "react-router-dom";   // ✅ Link import karo
import { useState } from "react";

export default function Login() {
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    const email = e.target.email.value.trim();
    const password = e.target.password.value.trim();

    const recruiters = getData(KEYS_CONST.recruiters) || [];
    const user = recruiters.find((r) => r.email === email && r.password === password);

    if (!user) {
      setError("Invalid email or password.");
      return;
    }

    setSession({ id: user.id, email: user.email });
    navigate("/dashboard");
  };

  return (
    <div style={{ maxWidth: 400, margin: "24px auto" }}>
      <h2>Recruiter Login</h2>
      {error && <p style={{ color: "crimson" }}>{error}</p>}
      <form onSubmit={handleLogin} style={{ display: "grid", gap: 12 }}>
        <input name="email" type="email" placeholder="Email" />
        <input name="password" type="password" placeholder="Password" />
        <button type="submit">Login</button>
      </form>

      {/* ✅ Forgot Password link */}
      <p style={{ marginTop: 12, textAlign: "center" }}>
        <Link to="/forgot-password" style={{ color: "#1976d2", fontWeight: 500 }}>
          Forgot Password?
        </Link>
      </p>
    </div>
  );
}
