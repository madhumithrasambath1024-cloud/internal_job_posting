
const Reports = () => {
  return (
    <div className="page-container">
      <h2>HR Reports</h2>

      {/* SUMMARY CARDS */}
      <div className="card-grid">
        <div className="card">
          <h4>Total Jobs</h4>
          <div className="big-number">12</div>
        </div>

        <div className="card">
          <h4>Total Applications</h4>
          <div className="big-number">48</div>
        </div>

        <div className="card">
          <h4>Interviews Scheduled</h4>
          <div className="big-number">9</div>
        </div>
      </div>

      {/* REPORT TABLE */}
      <h3>Hiring Summary</h3>
      <table className="report-table">
        <thead>
          <tr>
            <th>Job Title</th>
            <th>Applications</th>
            <th>Interviews</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Frontend Developer</td>
            <td>15</td>
            <td>4</td>
            <td>Open</td>
          </tr>
          <tr>
            <td>Backend Developer</td>
            <td>20</td>
            <td>3</td>
            <td>Open</td>
          </tr>
          <tr>
            <td>HR Executive</td>
            <td>13</td>
            <td>2</td>
            <td>Closed</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default Reports;
