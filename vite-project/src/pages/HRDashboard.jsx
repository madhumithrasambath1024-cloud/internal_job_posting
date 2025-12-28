
import { Link } from "react-router-dom";

const HRDashboard = () => {
  return (
    <div className="dashboard">
      <h2>HR Dashboard</h2>

      <div className="card-grid">
        <div className="card">
          <h3>Manage Job Postings</h3>
          <p>Create, update & close jobs</p>
          <Link to="/hr/jobs">Manage Jobs</Link>
        </div>

        <div className="card">
          <h3>Scheduled Interviews</h3>
          <p>View upcoming interviews</p>
          <span>5 Interviews</span>
        </div>

        <div className="card">
          <h3>Reports</h3>
          <p>Internal hiring analytics</p>
          <span>View Reports</span>
        </div>
      </div>
    </div>
  );
};

export default HRDashboard;

