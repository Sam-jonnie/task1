import React, { useState, useEffect } from 'react';
import './task16.css';

function Crud() {
  const [users, setUsers] = useState([]);
  const [formData, setFormData] = useState({ id: null, name: '', email: '', phone: '' });
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://typicode.com')
      .then((response) => response.json())
      .then((data) => {
        const formattedData = data.map(user => ({
          id: user.id,
          name: user.name,
          email: user.email,
          phone: user.phone
        }));
        setUsers(formattedData);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Error fetching data:', error);
        setLoading(false);
      });
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) {
      alert('Please fill in all fields');
      return;
    }

    if (isEditing) {
      setUsers(users.map((user) => (user.id === formData.id ? formData : user)));
      setIsEditing(false);
    } else {
      const newUser = { ...formData, id: Date.now() };
      setUsers([...users, newUser]);
    }

    setFormData({ id: null, name: '', email: '', phone: '' });
  };

  const handleEdit = (user) => {
    setIsEditing(true);
    setFormData(user);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      setUsers(users.filter((user) => user.id !== id));
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    setFormData({ id: null, name: '', email: '', phone: '' });
  };

  return (
    <div className="app-container">
      <h2>User Management Dashboard</h2>

      <div className="form-container">
        <h3>{isEditing ? 'Update User Information' : 'Add New User'}</h3>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleInputChange}
            />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleInputChange}
            />
            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleInputChange}
            />
          </div>
          <div className="form-buttons">
            <button type="submit" className="btn btn-submit">
              {isEditing ? 'Update User' : 'Add User'}
            </button>
            {isEditing && (
              <button type="button" className="btn btn-cancel" onClick={handleCancel}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="table-container">
        {loading ? (
          <div className="loading">Loading user records...</div>
        ) : (
          <table className="user-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone Number</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.length > 0 ? (
                users.map((user) => (
                  <tr key={user.id}>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.phone}</td>
                    <td>
                      <button className="btn btn-edit" onClick={() => handleEdit(user)}>
                        Edit
                      </button>
                      <button className="btn btn-delete" onClick={() => handleDelete(user.id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="no-data">No user records available.</td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default Crud;
