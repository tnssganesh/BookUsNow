// src/components/EventCard.js

import React from 'react';
import './EventCard.css'
import moment from 'moment'; // Recommended library for date formatting

/**
 * Displays a single event card with details fetched from the API.
 * @param {object} event - The event data object.
 * @param {string} event.eventName
 * @param {string} event.cityName
 * @param {string} event.date
 * @param {string} event.weather
 * @param {string} event.distanceKm
 * @param {string} event.img_url
 */
const EventCard = ({ event }) => {
    // Format the date to a more readable string (e.g., "March 23, 2024")
    const formattedDate = event.date ? moment(event.date).format('MMMM DD, YYYY') : 'Date TBD';
    
    // Format the distance to a cleaner string (e.g., "42 km")
    const formattedDistance = event.distanceKm ? 
        `${parseFloat(event.distanceKm).toFixed(0)} km` : 
        'Distance N/A';

    return (
        <article className="event-card">
            {/* Event Thumbnail (Cover) [cite: 119, 102] */}
            <div 
                className="event-card-thumbnail"
                style={{ backgroundImage: `url(${event.img_url || 'placeholder.jpg'})` }}
                role="img"
                aria-label={`Thumbnail for ${event.eventName}`}
            >
                {/* Overlay text for Date and Weather */}
                <div className="thumbnail-info-overlay">
                    <p className="event-date">{formattedDate}</p>
                    <p className="event-weather">{event.weather || 'Weather N/A'}</p>
                </div>
            </div>

            {/* Event Details */}
            <div className="event-card-details">
                <h3 className="event-name">{event.eventName || 'Event Name TBD'}</h3>
                
                <div className="event-location-info">
                    {/* City and Distance */}
                    <p className="event-city">{event.cityName || 'Location TBD'}</p>
                    <p className="event-distance">
                        <i className="fas fa-map-marker-alt"></i> {formattedDistance}
                    </p>
                </div>
                
            </div>
        </article>
    );
};

export default EventCard;