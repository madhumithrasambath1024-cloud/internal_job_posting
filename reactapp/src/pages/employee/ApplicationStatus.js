export default function ApplicationStatus() {
  const applications = [
    { job: "Frontend Developer", status: "Interview Scheduled" },
    { job: "HR Executive", status: "Applied" }
  ];

  const getBadge = (status) => {
    if (status === "Applied") return "badge badge-applied";
    if (status === "Interview Scheduled") return "badge badge-interview";
    if (status === "Selected") return "badge badge-selected";
    return "badge badge-rejected";
  };

  return (
    <div className="page-container">
      <div className="card">
        <h3>Application Status</h3>

        {applications.map((app, i) => (
          <div key={i} className="job-item">
            <h4>{app.job}</h4>
            <span className={getBadge(app.status)}>{app.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
