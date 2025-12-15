// src/components/Footer.js

import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

// 
import React from 'react';
import './Footer.css'; // Assume a separate CSS file for styling

const Footer = () => {
    return (
        <footer className="main-footer">
            <div className="footer-content">
                <p>&copy; {new Date().getFullYear()} BookUsNow. All rights reserved.</p>
                <nav className="footer-nav">
                    <Link to="/about">About Us</Link>
                    <Link to="/contact">Contact</Link>
                    <Link to="/privacy">Privacy Policy</Link>
                </nav>
            </div>
        </footer>
    );
};

export default Footer;