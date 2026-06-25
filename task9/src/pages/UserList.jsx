import React, { useState } from "react";
import { Link } from "react-router-dom";
import users from "../data/users";

function getInitials(fullName) {
  const parts = fullName.split(" ");
  const first = parts[0] ? parts[0][0] : "";
  const last = parts[1] ? parts[1][0] : "";
  return (first + last).toUpperCase();
}

function UserList() {
  const [searchText, setSearchText] = useState("");

  const filteredUsers = users.filter(function (user) {
    return user.name.toLowerCase().includes(searchText.toLowerCase());
  });

  return (
    <div className="list-page">
      <div className="list-header">
        <h1>Team Directory</h1>
        <p>Click on any team member to view their full profile.</p>
      </div>

      <input
        type="text"
        className="search-box"
        placeholder="Search by name..."
        value={searchText}
        onChange={function (e) {
          setSearchText(e.target.value);
        }}
      />

      <div className="user-grid">
        {filteredUsers.length === 0 && (
          <p className="no-results">No users match "{searchText}"</p>
        )}

        {filteredUsers.map(function (user) {
          return (
            <Link to={"/user/" + user.id} key={user.id} className="user-card">
              <div
                className="user-avatar"
                style={{ backgroundColor: user.color }}
              >
                {getInitials(user.name)}
              </div>
              <div className="user-card-info">
                <span className="user-card-name">{user.name}</span>
                <span className="user-card-role">{user.role}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export default UserList;