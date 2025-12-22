import React from "react";
import { dashboardData } from "../api/api";

function Dashboard() {
  return (
    <div>
      <h2>Dashboard</h2>

      <div>
        <p>Total Items: {dashboardData.totalItems}</p>
        <p>Active: {dashboardData.activeItems}</p>
        <p>Pending: {dashboardData.pendingItems}</p>
      </div>
    </div>
  );
}

export default Dashboard;
