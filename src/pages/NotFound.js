// src/pages/NotFound.js

import React from 'react';
import { Link } from 'react-router-dom';
import './NotFound.css'; // Assume a separate CSS file for styling

const NotFound = () => {
    return (
        <div className="not-found-container">
            <h1>404</h1>
            <h2>Page Not Found</h2>
            <p>Oops! The page you're looking for doesn't exist or has been moved.</p>
            <Link to="/" className="home-link-button">
                Go to Events Page
            </Link>
        </div>
    );
};

export default NotFound;