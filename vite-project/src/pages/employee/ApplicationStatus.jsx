
const ApplicationStatus = () => {
  return (
    <div className="dashboard">
      <h2>Application Status</h2>

      <table className="status-table">
        <thead>
          <tr>
            <th>Job Title</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Frontend Developer</td>
            <td>Interview Scheduled</td>
          </tr>
          <tr>
            <td>Backend Developer</td>
            <td>Applied</td>
          </tr>
        </tbody>
      </table>
    </div> 
  );
};

export default ApplicationStatus;
