// src/pages/Users.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";

function Users() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get("http://localhost:1337/api/users");
        setUsers(res.data);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch users. Please try again.");
      }
    };
    fetchUsers();
  }, []);

  return (
    <div className="container mt-4">
      <h2>All Users</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="list-group">
        {users.length > 0 ? (
          users.map((user) => (
            <div key={user.id} className="list-group-item">
              <h5>{user.username}</h5>
              <p>Email: {user.email}</p>
              <small className="text-muted">
                Joined: {new Date(user.createdAt).toLocaleDateString()}
              </small>
            </div>
          ))
        ) : (
          <p>No users found</p>
        )}
      </div>
    </div>
  );
}

export default Users;
