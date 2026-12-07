import React from "react";

export default function Header({ num }) {
  return (
    <div className="d-flex flex-row justify-content-center align-items-center gap-3">
      <h3 className="mb-0">TranDucMinh Cinema</h3>
      <p className="mb-0">Home</p>
      <p className="mb-0">Movie</p>
      <p className="mb-0">Now Showing</p>
      <p className="mb-0">My Ticket (0)</p>
    </div>
  );
}
