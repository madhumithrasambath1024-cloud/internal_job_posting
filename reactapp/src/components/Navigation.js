import React from "react";

function Navigation({ setPage }) {
  return (
    <nav>
      <button onClick={() => setPage("items")}>Items</button>
      <button onClick={() => setPage("records")}>Records</button>
    </nav>
  );
}

export default Navigation;
