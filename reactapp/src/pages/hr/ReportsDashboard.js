export default function ReportsDashboard() {
  return (
    <div className="page-container">
      <div className="card">
        <h3>Hiring Reports</h3>

        <div className="info-box">
          <p>✔ Fastest Filled Role: Data Analyst</p>
          <p>✔ Most Applied Role: Frontend Developer</p>
          <p>✔ Average Hiring Time: 18 Days</p>
        </div>

        <button className="btn">Download Report</button>
      </div>
    </div>
  );
}
