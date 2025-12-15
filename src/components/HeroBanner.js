// src/components/HeroBanner.js
import imag from './FrontScreen.svg'
import React from 'react';
import './HeroBanner.css'; 
// NOTE: You must download and use the banner image from the provided link
// For this code, we'll use a local placeholder path.
const BANNER_IMAGE_URL = imag; // Placeholder path

const HeroBanner = () => {
    return (
        <section 
            className="hero-banner"
            style={{ backgroundImage: `url(${BANNER_IMAGE_URL})` , height:'80vh' }}
            role="banner"
            aria-label="Discover exciting events near you"
        >
            <div className="hero-content">
                {/* Hero section message */}
                <h1 className="hero-title">
                    Discover Exciting Events Happening Near You — Stay Tuned for Updates!
                </h1>
                
                {/* Descriptive text */}
                <p className="hero-subtitle">
                    Dorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora...
                </p>
            </div>
        </section>
    );
};

export default HeroBanner;