// src/pages/CategoryPage.js

import React, { useMemo } from 'react';
import EventCard from '../components/EventCard';
// Import the local data file
import mockEventsData from '../data/eventsData.json'; 
import './CategoryPage.css'; // For styling the page

const CategoryPage = ({ categoryName }) => {
    
    // Combine and filter all events using useMemo for performance
    const filteredEvents = useMemo(() => {
        // 1. Combine recommended and upcoming events
        const allEvents = [
            ...(mockEventsData.recommended || []),
            ...(mockEventsData.upcoming || [])
        ];

        // 2. Filter events by the given categoryName
        return allEvents.filter(event => 
            event.category && event.category.toLowerCase() === categoryName.toLowerCase()
        );
    }, [categoryName]);

    return (
        <div className="category-page-container">
            <h1>{categoryName}</h1>
            
            {filteredEvents.length === 0 ? (
                <p className="no-events-message">
                    No upcoming or recommended events found in the **{categoryName}** category right now.
                </p>
            ) : (
                <>
                    <p className="event-count-message">Showing {filteredEvents.length} events.</p>
                    <div className="category-events-grid">
                        {filteredEvents.map((event, index) => (
                            // Reuse the EventCard component to display filtered results
                            <EventCard key={index} event={event} />
                        ))}
                    </div>
                </>
            )}
        </div>
    );
};

export default CategoryPage;