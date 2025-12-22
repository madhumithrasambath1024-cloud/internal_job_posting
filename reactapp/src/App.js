import React, { useState } from "react";
import Navigation from "./components/Navigation";
import Dashboard from "./components/Dashboard";
import JobList from "./components/JobList";
import CandidateList from "./components/CandidateList";

function App() {
  const [page, setPage] = useState("dashboard");

  const renderPage = () => {
    if (page === "items") return <JobList />;
    if (page === "records") return <CandidateList />;
    return <Dashboard />;
  };

  return (
    <div>
      {/* Header */}
      <h1>Management System</h1>

      {/* Navigation */}
      <Navigation setPage={setPage} />

      {/* Content */}
      {renderPage()}
    </div>
  );
}

export default App;
