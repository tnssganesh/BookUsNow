// src/context/AuthContext.js

import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    // Check local storage for a token on initial load for session management
    const [token, setToken] = useState(localStorage.getItem('userToken') || null);
    const isAuthenticated = !!token;

    useEffect(() => {
        // Synchronize token state with local storage
        if (token) {
            localStorage.setItem('userToken', token);
        } else {
            localStorage.removeItem('userToken');
        }
    }, [token]);

    const login = (newToken) => {
        setToken(newToken);
    };

    const logout = () => {
        setToken(null);
    };

    const value = {
        isAuthenticated,
        token,
        login,
        logout,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Custom hook to use the auth context easily
export const useAuth = () => {
    return useContext(AuthContext);
};