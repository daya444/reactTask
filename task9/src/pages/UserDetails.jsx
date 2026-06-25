import React from "react";
import { useParams, Link } from "react-router-dom";
import users from "../data/users";

function getInitials(fullName) {
  const parts = fullName.split(" ");
  const first = parts[0] ? parts[0][0] : "";
  const last = parts[1] ? parts[1][0] : "";
  return (first + last).toUpperCase();
}

function UserDetails() {
  const { id } = useParams();

  const matchedUser = users.find(function (user) {
    return user.id === Number(id);
  });

  if (!matchedUser) {
    return (
      <div className="details-page">
        <div className="not-found-box">
          <h2>User not found</h2>
          <p>There is no user with id "{id}".</p>
          <Link to="/" className="back-link">
            ← Back to Team Directory
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="details-page">
      <Link to="/" className="back-link">
        ← Back to Team Directory
      </Link>

      <div className="details-card">
        <div
          className="details-avatar"
          style={{ backgroundColor: matchedUser.color }}
        >
          {getInitials(matchedUser.name)}
        </div>

        <h2>{matchedUser.name}</h2>
        <p className="details-role">{matchedUser.role}</p>

        <div className="details-grid">
          <div className="details-row">
            <span className="details-label">Email</span>
            <span className="details-value">{matchedUser.email}</span>
          </div>
          <div className="details-row">
            <span className="details-label">Phone</span>
            <span className="details-value">{matchedUser.phone}</span>
          </div>
          <div className="details-row">
            <span className="details-label">Address</span>
            <span className="details-value">{matchedUser.address}</span>
          </div>
          <div className="details-row">
            <span className="details-label">City</span>
            <span className="details-value">{matchedUser.city}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserDetails;