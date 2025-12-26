import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import NavBar from "./components/NavBar";
import PrivateRoute from "./components/PrivateRoute";

import LoginPage from "./pages/LoginPage";
import EmployeeDashboard from "./pages/EmployeeDashboard";
import HRDashboard from "./pages/HRDashboard";
import JobDashboard from "./pages/employee/JobDashboard";
import ApplicationStatus from "./pages/employee/ApplicationStatus";
import ProfileView from "./pages/employee/ProfileView";
import JobPostingManager from "./pages/hr/JobPostingManager";
import InterviewScheduler from "./pages/hr/InterviewScheduler";
import ReportsDashboard from "./pages/hr/ReportsDashboard";

import "./styles/global.css";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <NavBar />
        <Routes>
          <Route path="/" element={<LoginPage />} />

         

          {/* EMPLOYEE */}
          <Route
            path="/employee"
            element={
              <PrivateRoute role="EMPLOYEE">
                <EmployeeDashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/jobs"
            element={
              <PrivateRoute role="EMPLOYEE">
                <JobDashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/applications"
            element={
              <PrivateRoute role="EMPLOYEE">
                <ApplicationStatus />
              </PrivateRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <PrivateRoute role="EMPLOYEE">
                <ProfileView />
              </PrivateRoute>
            }
          />

          {/* HR */}
          <Route
            path="/hr"
            element={
              <PrivateRoute role="HR">
                <HRDashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/manage-jobs"
            element={
              <PrivateRoute role="HR">
                <JobPostingManager />
              </PrivateRoute>
            }
          />
          <Route
            path="/interviews"
            element={
              <PrivateRoute role="HR">
                <InterviewScheduler />
              </PrivateRoute>
            }
          />
          <Route
            path="/reports"
            element={
              <PrivateRoute role="HR">
                <ReportsDashboard />
              </PrivateRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
