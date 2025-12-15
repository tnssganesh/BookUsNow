// src/pages/EventsPage.js

import React from 'react';
import HeroBanner from '../components/HeroBanner';
import RecommendedShows from '../components/RecommendedShows';
import UpcomingEventsList from '../components/UpcomingEventsList'; 
import './EventsPage.css'; // Assume a separate CSS file for layout

const EventsPage = () => {
    // This component acts as the main container for the event dashboard
    return (
        <div className="events-page-container">
            
            {/* 1. Hero Section (Banner Image, Message) */}
            <HeroBanner />

            <div className="events-content">
                
                {/* 2. Recommended Shows (Horizontal Scroll, 8 events) */}
                <RecommendedShows />

                {/* 3. Upcoming Events (Vertical Scroll, Lazy Loading/Infinite Scroll) */}
                <UpcomingEventsList />
                
            </div>
        </div>
    );
};

export default EventsPage;