// src/components/Shared/Navbar.jsx
import { Link, useNavigate } from "react-router-dom";
import { clearSession, getSession } from "../../utils/localStorageHelpers";

export default function Navbar() {
  const navigate = useNavigate();
  const session = getSession();

  const logout = () => {
    clearSession(); // ✅ sirf session clear hoga
    navigate("/login");
  };

  return (
    <nav
      style={{
        background: "rgba(255,255,255,0.05)",
        backdropFilter: "blur(12px)",
        padding: "12px 24px",
        display: "flex",
        alignItems: "center",
        borderBottom: "1px solid rgba(255,255,255,0.2)",
      }}
    >
      <div style={{ display: "flex", gap: "16px" }}>
        <Link to="/" style={{ color: "#fff", textDecoration: "none" }}>Home</Link>

        {!session && (
          <>
            <Link to="/signup" style={{ color: "#fff", textDecoration: "none" }}>Signup</Link>
            <Link to="/login" style={{ color: "#fff", textDecoration: "none" }}>Login</Link>
          </>
        )}

        {session && (
          <>
            <Link to="/dashboard" style={{ color: "#fff", textDecoration: "none" }}>Dashboard</Link>
          </>
        )}
      </div>

      {session && (
        <button
          onClick={logout}
          style={{
            marginLeft: "auto",
            background: "linear-gradient(135deg, #00e0ff, #0077ff)",
            border: "none",
            borderRadius: "8px",
            padding: "8px 16px",
            color: "#fff",
            fontWeight: "600",
            cursor: "pointer",
            transition: "all 0.3s ease",
          }}
        >
          Logout
        </button>
      )}
    </nav>
  );
}
