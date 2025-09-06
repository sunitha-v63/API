import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

export default function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        if (!res.ok) throw new Error("Network response was not ok");
        return res.json();
      })
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load users. Please try again later.");
        setLoading(false);
      });
  }, []);

  return (
    <div className="app-container">
      <div className="card shadow-lg p-4 rounded-4">
        <h2 className="text-center mb-4 text-secondary fst-italic">User List</h2>
        {loading && (
          <div className="d-flex justify-content-center">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        )}

        {error && <div className="alert alert-danger mt-3">{error}</div>}

        {!loading && !error && (
          <ul className="list-group custom-list">
            {users.map((user) => (
              <li key={user.id} className="list-group-item custom-item">
                {user.name}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
