import React, { useEffect, useState } from 'react';
import axios from 'axios';

function CustomUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Add user modal state
  const [showAddModal, setShowAddModal] = useState(false);
  const [newUser, setNewUser] = useState({ Name: '', Email: '' });

  // Edit user modal state
  const [showEditModal, setShowEditModal] = useState(false);
  const [editUser, setEditUser] = useState({ documentId: '', Name: '', Email: '' });

  // Delete confirmation modal
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await axios.get('http://localhost:1337/api/custom-users');
      setUsers(res.data.data);
    } catch (err) {
      setError('Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  const validateEmail = (email) => {
    return /\S+@\S+\.\S+/.test(email);
  };

  const handleAddUser = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!validateEmail(newUser.Email)) {
      setError('Invalid email format');
      return;
    }

    try {
      await axios.post('http://localhost:1337/api/custom-users', {
        data: newUser,
      });
      setSuccess('User added successfully');
      setShowAddModal(false);
      setNewUser({ Name: '', Email: '' });
      fetchUsers();
    } catch (err) {
      setError('Failed to add user');
    }
  };

  const openEditModal = (user) => {
    setEditUser({ documentId: user.documentId, Name: user.Name, Email: user.Email });
    setShowEditModal(true);
  };

  const handleEditUser = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!validateEmail(editUser.Email)) {
      setError('Invalid email format');
      return;
    }

    try {
      await axios.put(`http://localhost:1337/api/custom-users/${editUser.documentId}`, {
        data: { Name: editUser.Name, Email: editUser.Email },
      });
      setSuccess('User updated successfully');
      setShowEditModal(false);
      fetchUsers();
    } catch (err) {
      setError('Failed to update user');
    }
  };

  const confirmDelete = (user) => {
    setUserToDelete(user);
    setShowDeleteModal(true);
  };

  const handleDelete = async () => {
    if (!userToDelete) return;

    try {
      await axios.delete(`http://localhost:1337/api/custom-users/${userToDelete.documentId}`);
      setUsers(users.filter(u => u.documentId !== userToDelete.documentId));
      setSuccess('User deleted successfully');
    } catch (err) {
      setError('Failed to delete user');
    } finally {
      setShowDeleteModal(false);
      setUserToDelete(null);
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '200px' }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <h2>Custom Users</h2>

      {/* Success & Error Messages */}
      {error && <div className="alert alert-danger">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <button className="btn btn-primary mb-3" onClick={() => setShowAddModal(true)}>
        Add User
      </button>

      <ul className="list-group">
        {users.map(user => (
          <li key={user.documentId} className="list-group-item d-flex justify-content-between align-items-center">
            <span>{user.Name} - {user.Email}</span>
            <div>
              <button
                className="btn btn-warning btn-sm me-2"
                onClick={() => openEditModal(user)}
              >
                Edit
              </button>
              <button
                className="btn btn-danger btn-sm"
                onClick={() => confirmDelete(user)}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>

      {/* Add User Modal */}
      {showAddModal && (
        <div className="modal d-block" tabIndex="-1" style={{ background: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <form onSubmit={handleAddUser}>
                <div className="modal-header">
                  <h5 className="modal-title">Add User</h5>
                  <button type="button" className="btn-close" onClick={() => setShowAddModal(false)}></button>
                </div>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label">Name</label>
                    <input
                      type="text"
                      className="form-control"
                      value={newUser.Name}
                      onChange={(e) => setNewUser({ ...newUser, Name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input
                      type="email"
                      className="form-control"
                      value={newUser.Email}
                      onChange={(e) => setNewUser({ ...newUser, Email: e.target.value })}
                      required
                    />
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={() => setShowAddModal(false)}>Close</button>
                  <button type="submit" className="btn btn-primary">Add User</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Edit User Modal */}
      {showEditModal && (
        <div className="modal d-block" tabIndex="-1" style={{ background: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <form onSubmit={handleEditUser}>
                <div className="modal-header">
                  <h5 className="modal-title">Edit User</h5>
                  <button type="button" className="btn-close" onClick={() => setShowEditModal(false)}></button>
                </div>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label">Name</label>
                    <input
                      type="text"
                      className="form-control"
                      value={editUser.Name}
                      onChange={(e) => setEditUser({ ...editUser, Name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input
                      type="email"
                      className="form-control"
                      value={editUser.Email}
                      onChange={(e) => setEditUser({ ...editUser, Email: e.target.value })}
                      required
                    />
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={() => setShowEditModal(false)}>Close</button>
                  <button type="submit" className="btn btn-warning">Update User</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="modal d-block" tabIndex="-1" style={{ background: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Confirm Delete</h5>
                <button type="button" className="btn-close" onClick={() => setShowDeleteModal(false)}></button>
              </div>
              <div className="modal-body">
                Are you sure you want to delete <strong>{userToDelete?.Name}</strong>?
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setShowDeleteModal(false)}>Cancel</button>
                <button type="button" className="btn btn-danger" onClick={handleDelete}>Yes, Delete</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CustomUsers;
