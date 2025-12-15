// src/pages/Signup.js

import React, { useState } from 'react';
// Assuming a CSS file for styling the forms
import './AuthForms.css'; 

const Signup = () => {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
    });
    const [error, setError] = useState(null);
    const [message, setMessage] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setError(null); // Clear errors on input change
        setMessage(null);
    };

    const validateForm = () => {
        const { username, email, password } = formData;
        if (!username || !email || !password) {
            return 'All fields are required.';
        }
        if (password.length < 6) {
            return 'Password must be at least 6 characters long.';
        }
        // Simple email validation
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return 'Please enter a valid email address.';
        }
        return null; // No errors
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const validationError = validateForm();

        if (validationError) {
            setError(validationError);
            return;
        }

        setIsLoading(true);
        setError(null);

        try {
            // Placeholder for actual Signup API call 
            // Replace with your actual authentication API endpoint
            const response = await new Promise(resolve => setTimeout(() => {
                // Simulate API success or failure
                if (formData.username === 'testfail') {
                    resolve({ ok: false, status: 409 });
                } else {
                    resolve({ ok: true, status: 201 });
                }
            }, 1000));
            
            if (response.ok) {
                setMessage('Signup successful! Redirecting to login...');
                // In a real app, you would redirect to the login page here.
                // Example: navigate('/login');
            } else if (response.status === 409) {
                setError('Username or email already exists.');
            } else {
                setError('Signup failed. Please try again.');
            }
        } catch (err) {
            setError('Network error. Could not connect to the server.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="auth-page-container">
            <div className="auth-form-card">
                <h2>Create Your BookUsNow Account</h2>
                
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="username">Username</label>
                        <input
                            type="text"
                            id="username"
                            name="username"
                            value={formData.username}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    
                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    
                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    
                    {error && <p className="error-message">{error}</p>}
                    {message && <p className="success-message">{message}</p>}

                    <button type="submit" disabled={isLoading} className="primary-button">
                        {isLoading ? 'Signing Up...' : 'Sign Up'}
                    </button>
                </form>

                <p className="auth-footer">
                    Already have an account? <a href="/login">Login here</a>
                </p>
            </div>
        </div>
    );
};

export default Signup;