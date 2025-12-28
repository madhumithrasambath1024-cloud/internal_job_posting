
import { Link } from "react-router-dom";

const EmployeeDashboard = () => {
  return (
    <div className="dashboard">
      <h2>Employee Dashboard</h2>

      <div className="card-grid">
        <div className="card">
          <h3>Available Jobs</h3>
          <p>View and apply for internal job openings</p>
          <Link to="/employee/dashboard">View Jobs</Link>
        </div>

        <div className="card">
          <h3>Application Status</h3>
          <p>Track your applied jobs</p>
          <Link to="/employee/applications">View Status</Link>
        </div>

        <div className="card">
          <h3>Interviews</h3>
          <p>Upcoming interview schedules</p>
          <span>2 Interviews Scheduled</span>
        </div>

        <div className="card">
          <h3>My Profile</h3>
          <p>View & update profile</p>
          <Link to="/employee/profile">Open Profile</Link>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDashboard;
