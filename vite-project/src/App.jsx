
import { Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Login";
import EmployeeDashboard from "./pages/EmployeeDashboard";
import HRDashboard from "./pages/HRDashboard";
import ProfileView from "./pages/employee/ProfileView";
import ApplicationStatus from "./pages/employee/ApplicationStatus";
import JobPostingManager from "./pages/hr/JobPostingManager";
import Reports from "./pages/hr/Reports";

import bgImage from "./assets/background.jpg"; // ✅ ADD THIS
function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Overlay */}
      <div className="app-overlay">
        <NavBar />

        <Routes>
          <Route path="/" element={<Login />} />

          <Route
            path="/employee/dashboard"
            element={
              <ProtectedRoute role="Employee">
                <EmployeeDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/employee/profile"
            element={
              <ProtectedRoute role="Employee">
                <ProfileView />
              </ProtectedRoute>
            }
          />

          <Route
            path="/employee/applications"
            element={
              <ProtectedRoute role="Employee">
                <ApplicationStatus />
              </ProtectedRoute>
            }
          />

          <Route
            path="/hr/dashboard"
            element={
              <ProtectedRoute role="HR">
                <HRDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/hr/jobs"
            element={
              <ProtectedRoute role="HR">
                <JobPostingManager />
              </ProtectedRoute>
            }
          />

          <Route
            path="/hr/reports"
            element={
              <ProtectedRoute role="HR">
                <Reports />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>
    </div>
  );
}

export default App;
