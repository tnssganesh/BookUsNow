// src/components/UpcomingEventsList.js

import React, { useState, useEffect, useRef, useCallback } from 'react';
import EventCard from './EventCard'; // Import the EventCard component
import './EventsList.css'; // Assume a separate CSS file for styling

// API Base URL (adjust the page query parameter)
const UPCOMING_EVENTS_API_BASE = '';

const UpcomingEventsList = () => {
    const [events, setEvents] = useState([]);
    const [page, setPage] = useState(1);
    const [isLoading, setIsLoading] = useState(false);
    const [hasMore, setHasMore] = useState(true); // Assuming the API returns a signal for the last page

    // useRef for the element we want to observe (the "load more" sentinel)
    const observer = useRef();
    
    // ref for the last element in the list (the element the IntersectionObserver will target)
    const lastEventElementRef = useCallback(node => {
        if (isLoading) return; // Don't trigger new requests while one is pending

        if (observer.current) {
            observer.current.disconnect(); // Disconnect previous observer
        }
        
        // Setup new Intersection Observer
        observer.current = new IntersectionObserver(entries => {
            if (entries[0].isIntersecting && hasMore) {
                // When the observer target is visible and there's more data, load the next page
                setPage(prevPage => prevPage + 1); 
            }
        }, {
            threshold: 0.5 // Trigger when 50% of the target is visible
        });
        
        if (node) {
            observer.current.observe(node); // Start observing the last element
        }
    }, [isLoading, hasMore]); // Dependencies ensure the observer logic updates correctly

    // Function to fetch events
    const fetchEvents = async (pageNumber) => {
        if (isLoading || !hasMore) return;

        setIsLoading(true);
        const apiUrl = `${UPCOMING_EVENTS_API_BASE}&page=${pageNumber}`;

        try {
            const response = await fetch(apiUrl);
            if (!response.ok) {
                throw new Error('Failed to fetch events');
            }
            const data = await response.json();

            // IMPORTANT: Check the API response structure. 
            // Assuming the API returns an object with an 'events' array and a 'hasMore' boolean.
            const newEvents = data.events || []; 
            const newHasMore = data.hasMore || false; // Set to false if API response doesn't have this property

            setEvents(prevEvents => [...prevEvents, ...newEvents]);
            setHasMore(newHasMore);

        } catch (error) {
            console.error("Error fetching upcoming events:", error);
            // Optionally, show an error message to the user
        } finally {
            setIsLoading(false);
        }
    };

    // useEffect to trigger fetch when the page state changes
    useEffect(() => {
        fetchEvents(page);
    }, [page]); // Runs on initial load (page=1) and whenever page is incremented

    return (
        <section className="upcoming-events-section">
            <div className="section-header">
                <h2>Upcoming Events <i className="fas fa-chevron-right"></i></h2>
            </div>
            
            <div className="events-grid upcoming-grid">
                {events.map((event, index) => {
                    // Attach the ref to the *last* element to trigger the observer
                    if (events.length === index + 1) {
                        return (
                            <div ref={lastEventElementRef} key={event.eventName + index}>
                                <EventCard event={event} />
                            </div>
                        );
                    } else {
                        return <EventCard key={event.eventName + index} event={event} />;
                    }
                })}
            </div>

            {/* Loading Spinner */}
            {isLoading && (
                <div className="loading-spinner-container">
                    <i className="fas fa-spinner fa-spin loading-spinner"></i>
                    <p>Loading more events...</p>
                </div>
            )}
            
            {!hasMore && !isLoading && events.length > 0 && (
                <p className="end-of-list">You've reached the end of the upcoming events list.</p>
            )}

        </section>
    );
};

export default UpcomingEventsList;