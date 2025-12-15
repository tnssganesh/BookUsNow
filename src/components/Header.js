// src/components/Header.js

import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; // Import the Auth Context hook
import './Header.css'; // Assume a separate CSS file for styling

const Header = () => {
    const { isAuthenticated, logout } = useAuth();

    // Event category list items
    const categories = ['Live shows', 'Streams', 'Movies', 'Plays', 'Events', 'Sports', 'Activities'];

    return (
        <header className="main-header">
            <div className="header-top">
                {/* Logo */}
                <Link to="/" className="logo">
                    BookUsNow
                </Link>

                {/* Location */}
                <div className="location-selector">
                    <i className="fas fa-map-marker-alt"></i>
                    <span>Mumbai, India</span>
                    <i className="fas fa-chevron-down location-icon"></i>
                </div>

                {/* Authentication/User Links */}
                <div className="auth-links">
                    <Link to="/favorites" className="nav-link">
                        <i className="far fa-heart"></i> Favorites
                    </Link>
                    
                    
                </div>
            </div>

            {/* Main Category Navigation Bar */}
            <nav className="category-nav">
                <ul className="category-list">
                    {categories.map(category => (
                        <li key={category}>
                            <Link to={`/category/${category.toLowerCase().replace(' ', '-')}`}>{category}</Link>
                        </li>
                    ))}
                </ul>
            </nav>
        </header>
    );
};

export default Header;
