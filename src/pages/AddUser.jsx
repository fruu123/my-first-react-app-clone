// src/pages/AddUser.jsx
import React, { useState } from 'react';
import axios from 'axios';

function AddUser() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post('http://localhost:1337/api/custom-users', {
        data: {
          Name: name,
          Email: email
        }
      });
      setMessage('User added successfully!');
      setName('');
      setEmail('');
      console.log(response.data);
    } catch (error) {
      console.error(error);
      // Show Strapi error if available
      if (error.response && error.response.data) {
        setMessage(`Error: ${JSON.stringify(error.response.data)}`);
      } else {
        setMessage('Failed to add user.');
      }
    }
  };

  return (
    <div className="container mt-4">
      <h2>Add New User</h2>
      {message && <p>{message}</p>}
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Name</label>
          <input
            type="text"
            className="form-control"
            value={name}
            onChange={e => setName(e.target.value)}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="btn btn-primary">Add User</button>
      </form>
    </div>
  );
}

export default AddUser;
