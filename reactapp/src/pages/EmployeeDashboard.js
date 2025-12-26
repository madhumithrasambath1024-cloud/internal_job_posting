import { Link } from "react-router-dom";

export default function EmployeeDashboard() {
  return (
    <div className="page-container">
      <div className="card">
        <h2>Employee Dashboard</h2>

        <div className="info-box">
          <p><strong>Available Jobs:</strong> 5</p>
          <p><strong>Applied Jobs:</strong> 2</p>
          <p><strong>Interviews Scheduled:</strong> 1</p>
        </div>

        <Link to="/jobs" className="btn">View Available Jobs</Link>
        <Link to="/applications" className="btn btn-secondary">Application Status</Link>
        <Link to="/profile" className="btn">My Profile</Link>
      </div>
    </div>
  );
}
