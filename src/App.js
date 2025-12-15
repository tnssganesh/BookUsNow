// src/App.js

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

// Import Context and Components
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import Login from './pages/Login';
import Signup from './pages/Signup';
import EventsPage from './pages/EventsPage'; // This will contain Hero, Recommended, and Upcoming
import NotFound from './pages/NotFound'; // Good practice for 404
import Header from './components/Header'; // Top navigation/header (Logo, Categories, Sign In)
import Footer from './components/Footer';
import Home from './pages/Home';
import CategoryPage from './pages/CategoryPage';


function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="App">
        <Header />{/* ... Header and other structure ... */}
          <Routes>
            {/* ... Auth Routes ... */}
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            {/* Update the Protected Route */}
            <Route path="/" element={<PrivateRoute> <Home /> </PrivateRoute>}  />
            <Route path="/category/live-shows" element={<CategoryPage categoryName="Live shows" />} />
            <Route path="/category/streams" element={<CategoryPage categoryName="Streams" />} />
            <Route path="/category/movies" element={<CategoryPage categoryName="Movies" />} />
            <Route path="/category/plays" element={<CategoryPage categoryName="Plays" />} />
            <Route path="/category/events" element={<CategoryPage categoryName="Events" />} />
            <Route path="/category/sports" element={<CategoryPage categoryName="Sports" />} />
            <Route path="/category/activities" element={<CategoryPage categoryName="Activities" />} />
           <Route path="*" element={<NotFound />} /> {/* ... 404 Route ... */}
          </Routes>
        <Footer/>
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;