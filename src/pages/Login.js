// src/pages/Login.js

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate for redirection
import './AuthForms.css'; 
// import { useAuth } from '../context/AuthContext'; // Import your Auth Context

const Login = () => {
    // const { login } = useAuth(); // Destructure login function from your context
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        emailOrUsername: '', // For simplicity, accepting either email or username
        password: '',
    });
    const [error, setError] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setError(null); // Clear errors on input change
    };

    const validateForm = () => {
        const { emailOrUsername, password } = formData;
        if (!emailOrUsername || !password) {
            return 'Both credentials are required.';
        }
        return null; 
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
            // Placeholder for actual Login API call
            // Replace with your actual authentication API endpoint
            const response = await new Promise(resolve => setTimeout(() => {
                // Simulate API success (user: 'user@example.com', pass: 'password') or failure
                if (formData.emailOrUsername === 'user@example.com' && formData.password === 'password') {
                    resolve({ ok: true, status: 200, token: 'fake-jwt-token-123' });
                } else {
                    resolve({ ok: false, status: 401 }); // Unauthorized
                }
            }, 1000));
            
            if (response.ok) {
                // 1. Session Management: Store the token/session data (e.g., localStorage, context)
                localStorage.setItem('userToken', response.token); 
                // 2. Update global state: login(response.token); 
                
                // 3. Redirection: Upon successful login, redirect to the events page
                navigate('/'); // Navigate to the root/events page
            } else if (response.status === 401) {
                setError('Invalid username/email or password.');
            } else {
                setError('Login failed. Please try again.');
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
                <h2>Sign In to BookUsNow</h2>
                
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="emailOrUsername">Email or Username</label>
                        <input
                            type="text"
                            id="emailOrUsername"
                            name="emailOrUsername"
                            value={formData.emailOrUsername}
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
                    
                    {/* Proper validation and error handling display */}
                    {error && <p className="error-message">{error}</p>}

                    <button type="submit" disabled={isLoading} className="primary-button">
                        {isLoading ? 'Signing In...' : 'Login'}
                    </button>
                </form>

                <p className="auth-footer">
                    Don't have an account? <a href="/signup">Sign Up here</a>
                </p>
            </div>
        </div>
    );
};

export default Login;