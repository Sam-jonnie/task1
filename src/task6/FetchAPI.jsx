import React, { useState, useEffect } from 'react'
import './index.css'

export default function FetchAPI() {
    const [user, setUser] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/users')
        .then((res)=> res.json())
            .then((data) => {
            setUser(data);
            setLoading(false);
        }
        )

    }), [];
  return (
    <div>
          <h1 style={{ textAlign: 'center', color: 'purple', fontFamily: 'revert-layer', textDecoration: 'underline', fontWeight: 800, letterSpacing: '3px' }}>User Details</h1>
          { 
              loading ? <p>Loading...</p> : (
                  <ul className="table-container">
                      {user.map((u) => (
                          <li key={u.id}>
                              <h2 style={{ color: '#000000', fontFamily: 'revert-layer', fontWeight: 700, letterSpacing: '1px', backgroundColor: 'transparent' }}>{u.username}</h2>
                              
                              <table border="1" borderColor="#8b66c5">
                                  <thead>
                                      <tr>
                                          <th style={{ backgroundColor: '#d8ccec', color: '#3d009f' }}>Particulars</th>
                                          <th style={{ backgroundColor: '#d8ccec', color: '#3d009f' }}>Details</th>
                                        </tr>
                                  </thead>
                                  <tbody>
                                      <tr>
                                          <td>Name</td>
                                          <td>{u.name}</td>
                                      </tr>
                                      <tr>
                                          <td>Email</td>
                                          <td>{u.email}</td>
                                      </tr>
                                      <tr>
                                          <td>Phone</td>
                                          <td>{u.phone}</td>
                                      </tr>
                                      <tr>
                                          <td>Website</td>
                                          <td>{u.website}</td>
                                      </tr>
                                  </tbody>
                              </table>
                          </li>
                      ))}
                  </ul>
              )
          }
    </div>
  )
}
