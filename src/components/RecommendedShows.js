// src/components/RecommendedShows.js

import React, { useState, useEffect } from 'react';
import EventCard from './EventCard';
import './RecommendedShows.css'; 
// --- REPLACE API CALL WITH LOCAL DATA IMPORT ---
import mockEventsData from '../data/eventsData.json'; 

const RecommendedShows = () => {
    const [recommendedEvents, setRecommendedEvents] = useState([]);
    const [isLoading, setIsLoading] = useState(true); // Start loading true
    const [error, setError] = useState(null);
    
    useEffect(() => {
        // Simulate a network delay (like a real API call)
        const loadData = setTimeout(() => {
            try {
                // Fetch from local data instead of API
                const eventsArray = mockEventsData.recommended; 
                if (eventsArray && eventsArray.length > 0) {
                    setRecommendedEvents(eventsArray); 
                } else {
                    setError('Local recommended data is empty.');
                }
            } catch (err) {
                setError('Error loading local recommended data.');
            } finally {
                setIsLoading(false);
            }
        }, 500); // 500ms delay

        return () => clearTimeout(loadData);
    }, []);

    if (isLoading) return <div className="loading-message">Loading recommended shows...</div>;
    if (error) return <div className="error-message">{error}</div>;
    if (recommendedEvents.length === 0) return null;

    // Duplicate events for the continuous infinite horizontal scroll effect
    const scrollableEvents = [...recommendedEvents, ...recommendedEvents];

    return (
        <section className="recommended-shows-section">
            <div className="section-header">
                <h2>Recommended shows <i className="fas fa-chevron-right"></i></h2>
                <span className="see-all">See all</span>
            </div>
            
            <div className="horizontal-scroll-list">
                {scrollableEvents.map((event, index) => (
                    <EventCard 
                        key={`${event.eventName}-${index}`} 
                        event={event} 
                    />
                ))}
            </div>
        </section>
    );
};

export default RecommendedShows;
