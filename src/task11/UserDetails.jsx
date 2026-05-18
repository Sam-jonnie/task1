import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

export default function UserDetails () {
  const { id } = useParams(); 
    const [user, setUser] = useState("");

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then(res => res.json())
      .then(data => setUser(data));
  }, [id]);

  if (!user) return <p>Loading details...</p>;

  return (
    <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px', maxWidth: '500px' }}>
      <Link to="/homepage">← Back to List</Link>
          <h2 style={{color: '#103356', backgroundColor: 'lightGrey', fontWeight: 700}}>{user.name}</h2>
      <p><strong>Username:</strong> {user.username}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Phone:</strong> {user.phone}</p>
      <p><strong>Website:</strong> {user.website}</p>
      
      <h4>Company</h4>
      <p>{user.company.name}</p>

      <h4>Address</h4>
      <p>{user.address.street}, {user.address.suite}, {user.address.city}</p>
    </div>
  );
};
