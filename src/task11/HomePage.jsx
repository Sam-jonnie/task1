import React, { useState, useEffect} from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom';
import './task11.css'

export default function HomePage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [userData, setUserData] = useState([]);

    useEffect(() => { 
        fetch('https://jsonplaceholder.typicode.com/users')
          .then(response => response.json())
          .then(data => setUserData(data));
    }, []);
  console.log(userData);
  
    return (
        <>
        <h2 className='homepage-title'>Select a User</h2>
        <div className='user-card1'>
            {userData.map(user=> (
            <div key={user.id} className='homepage-container' onClick={() => navigate(`/homepage/${user.id}`)}>
                <h3 className='home-page1'>{user.name}</h3>
            </div>
            ))}
        </div>
        </>

  )
}
