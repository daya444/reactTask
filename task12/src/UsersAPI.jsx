import { useState, useEffect } from "react";
import "./UsersAPI.css";

const API_URL = "https://jsonplaceholder.typicode.com/users";

export default function UsersAPI() {
  const [users, setUsers]     = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  async function fetchUsers() {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error(`Server responded with ${response.status} — ${response.statusText}`);
      }

      const data = await response.json();

      if (!Array.isArray(data) || data.length === 0) {
        throw new Error("No users returned from the API.");
      }

      setUsers(data);

    } catch (err) {
      if (err instanceof TypeError) {
        setError("Network error. Check your internet connection and try again.");
      } else {
        setError(err.message);
      }

    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="state-wrapper">
        <div className="loading-box">
          <div className="spinner" />
          <p>Fetching users from API...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="state-wrapper">
        <div className="error-box">
          <span className="error-icon">!</span>
          <h3>Request Failed</h3>
          <p>{error}</p>
          <button onClick={fetchUsers}>Try Again</button>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="page-header">
        <h2>Users</h2>
        <span className="badge">{users.length} records</span>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Username</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Website</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => (
              <tr key={user.id} className={index % 2 === 0 ? "row-even" : "row-odd"}>
                <td className="id-cell">{user.id}</td>
                <td className="name-cell">{user.name}</td>
                <td className="username-cell">@{user.username}</td>
                <td>{user.email}</td>
                <td>{user.phone}</td>
                <td>
                    <a
                        href={`https://${user.website}`}
                        target="_blank"
                        rel="noreferrer"
                        className="site-link"
                    >
                        {user.website}
                    </a>
                    </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}