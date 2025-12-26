export default function JobDashboard() {
  const jobs = [
    { title: "Frontend Developer", dept: "Engineering", selected: 1, total: 3 },
    { title: "HR Executive", dept: "HR", selected: 0, total: 2 },
    { title: "Data Analyst", dept: "Analytics", selected: 1, total: 2 }
  ];

  return (
    <div className="page-container">
      <div className="card">
        <h3>Available Internal Jobs</h3>

        {jobs.map((job, i) => (
          <div key={i} className="job-item">
            <h4>{job.title}</h4>
            <p>Department: {job.dept}</p>
            <p>Positions: {job.selected}/{job.total} filled</p>

            <button className="btn">Apply</button>
          </div>
        ))}
      </div>
    </div>
  );
}
