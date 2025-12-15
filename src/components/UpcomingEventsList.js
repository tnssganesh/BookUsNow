// src/components/UpcomingEventsList.js

import React, { useState, useEffect, useRef, useCallback } from 'react';
import EventCard from './EventCard'; 
import './UpcomingEventsList.css'; 
// --- REPLACE API CALL WITH LOCAL DATA IMPORT ---
import mockEventsData from '../data/eventsData.json'; 

// Constants for simulation
const EVENTS_PER_PAGE = 3; 

const UpcomingEventsList = () => {
    console.log(process.env.ha)
    const [events, setEvents] = useState([]);
    const [page, setPage] = useState(1);
    const [isLoading, setIsLoading] = useState(false);
    const [hasMore, setHasMore] = useState(true); 

    const observer = useRef();
    
    // The useCallback function for the Intersection Observer logic
    const lastEventElementRef = useCallback(node => {
        if (isLoading || !hasMore) return; 

        if (observer.current) {
            observer.current.disconnect(); 
        }
        
        observer.current = new IntersectionObserver(entries => {
            if (entries[0].isIntersecting && hasMore) {
                setPage(prevPage => prevPage + 1); 
            }
        }, { threshold: 0.5 });
        
        if (node) {
            observer.current.observe(node); 
        }
    }, [isLoading, hasMore]); 


    // Function to fetch events - NOW SIMULATING PAGINATION from LOCAL DATA
    const fetchEvents = useCallback(async (pageNumber) => {
        if (!hasMore) return;

        setIsLoading(true);
        
        // --- PAGINATION SIMULATION ---
        // 1. Calculate start and end index based on the requested page number
        const startIndex = (pageNumber - 1) * EVENTS_PER_PAGE;
        const endIndex = startIndex + EVENTS_PER_PAGE;
        
        // 2. Slice the global mock data array to get the "page" data
        const allUpcomingEvents = mockEventsData.upcoming;
        const newEvents = allUpcomingEvents.slice(startIndex, endIndex);
        
        // Simulate network delay before setting state
        await new Promise(resolve => setTimeout(resolve, 800)); 
        
        // 3. Determine if there are more pages
        const newHasMore = endIndex < allUpcomingEvents.length;

        try {
            if (newEvents.length > 0) {
                // Append new events to the existing list
                setEvents(prevEvents => [...prevEvents, ...newEvents]);
            }
            // Update hasMore state
            setHasMore(newHasMore);

        } catch (error) {
            console.error("Error simulating upcoming events fetch:", error);
        } finally {
            setIsLoading(false); 
        }
    }, [hasMore]); // Dependency on hasMore for the useCallback fix

    // useEffect hook to trigger fetch on page change (including initial load)
    useEffect(() => {
        fetchEvents(page);
    }, [page, fetchEvents]); // FIX: fetchEvents is now a dependency

    return (
        <section className="upcoming-events-section">
            <div className="section-header">
                <h2>Upcoming events <i className="fas fa-chevron-right"></i></h2>
            </div>
            
            <div className="events-grid upcoming-grid">
                {events.map((event, index) => {
                    const isLastElement = events.length === index + 1;
                    return (
                        <div 
                            // Attach ref to the last element ONLY if there is more data to load
                            ref={isLastElement && hasMore ? lastEventElementRef : null} 
                            key={`${event.eventName}-${index}`}
                        >
                            <EventCard event={event} />
                        </div>
                    );
                })}
            </div>

            {/* Loading Spinner */}
            {isLoading && (
                <div className="loading-spinner-container">
                    <i className="fas fa-spinner fa-spin loading-spinner"></i>
                    <p>Loading more events...</p>
                </div>
            )}
            
            {!hasMore && events.length > 0 && (
                <p className="end-of-list">That's all for the upcoming events!</p>
            )}
        </section>
    );
};

export default UpcomingEventsList;

