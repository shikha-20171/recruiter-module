// src/App.jsx
import { BrowserRouter, Routes, Route, Navigate, useParams } from "react-router-dom";
import Navbar from "./components/Shared/Navbar";
import Signup from "./components/Auth/Signup";
import Login from "./components/Auth/Login";
import ForgotPassword from "./components/Auth/ForgotPassword";
import Dashboard from "./components/Recruiter/Dashboard";
import { getSession } from "./utils/localStorageHelpers";
import JobSeekerDashboard from "./components/Recruiter/JobSeekerDashboard"; // ✅ path check karo
import "./App.css";

function Protected({ children }) {
  const session = getSession();
  if (!session) return <Navigate to="/login" replace />;
  return children;
}

// Wrapper for seeker route to read :id param
function SeekerRouteWrapper() {
  const { id } = useParams();
  return <JobSeekerDashboard seekerId={id} />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* Recruiter protected dashboard */}
        <Route
          path="/dashboard"
          element={
            <Protected>
              <Dashboard />
            </Protected>
          }
        />

        {/* Job seeker dashboard */}
        <Route path="/seeker/:id" element={<SeekerRouteWrapper />} />

        {/* Redirects */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
