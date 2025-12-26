import { Link } from "react-router-dom";

export default function HRDashboard() {
  return (
    <div className="page-container">
      <div className="card">
        <h2>HR Dashboard</h2>

        <div className="info-box">
          <p><strong>Total Jobs Posted:</strong> 6</p>
          <p><strong>Total Applications:</strong> 24</p>
          <p><strong>Internal Transfers:</strong> 8</p>
        </div>

        <Link to="/manage-jobs" className="btn">Manage Jobs</Link>
        <Link to="/interviews" className="btn btn-secondary">Schedule Interviews</Link>
        <Link to="/reports" className="btn">View Reports</Link>
      </div>
    </div>
  );
}
