import React from 'react'
import useApi from './useApi'
import './UserCardDetails.css';

export default function UserCardDetails() {
    const { userData, loading, error } = useApi("https://jsonplaceholder.typicode.com/usrs");

    const success = () => (
        <ul className="user-grid-list">
            {userData.map((user) => (
                <li key={user.id} className="user-card-item">
                    <h1 className="user-card-name">{user.name}</h1>
                    <p className="user-data-email">{user.email}</p>
                    <p className="user-data-phone">{user.phone}</p>
                    <p className="user-data-website">{user.website}</p>
                    <p className="user-data-company">{user.company.name}</p>
                    <p className="user-data-street">{user.address.street}</p>
                    <p className="user-data-city">{user.address.city}</p>
                    <p className="user-data-zip">{user.address.zipcode}</p>
                    <p className="user-data-username">@{user.username}</p>
                </li>
            ))}
        </ul>
    )

    const failure = () => (
        <div className="error-container">
            <div className="error-card">
                <span className="error-icon">⚠️</span>
                <p className="error-text">{error || "Failed to fetch user data. Please try again."}</p>
            </div>
        </div>
    )

    const loadingView = () => (
        <div className="loading-container">
            <div className="spinner"></div>
            <p className="loading-text">Loading user details...</p>
        </div>
    )

    if (loading) return loadingView();
    if (error) return failure();
    return userData && userData.length > 0 ? success() : null;
}
