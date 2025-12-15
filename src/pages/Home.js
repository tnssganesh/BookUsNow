// src/pages/Home.js

import React from 'react';
// Import the section components created in previous steps
import HeroBanner from '../components/HeroBanner'; 
import RecommendedShows from '../components/RecommendedShows'; // Needs to be built next
import UpcomingEventsList from '../components/UpcomingEventsList'; // Built previously
import './EventsPage.css'; // Reuse or rename the CSS file for layout

const Home = () => {
    // This component serves as the main protected events page, displaying all primary content.
    return (
        <div className="home-page-container">
            
            {/* 1. Hero Section (Banner Image, Message) */}
            {/* Contains the hero message: "Discover Exciting Events Happening Near You - Stay Tuned for Updates!" */}
            <HeroBanner />

            <div className="events-content">
                
                {/* 2. Recommended Shows (8 events, Horizontal Scroll) */}
                <RecommendedShows />

                {/* 3. Upcoming Events (Vertical Scroll, Lazy Loading/Infinite Scroll) */}
                <UpcomingEventsList />
                
            </div>
        </div>
    );
};

export default Home;