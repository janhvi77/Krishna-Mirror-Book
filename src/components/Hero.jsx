
import React from "react";

const Hero = () => {
    return (
        <section className="hero">

            {/* LEFT SIDE - CONTENT */}
            <div className="hero-content">

                <h1>
                    Discover the Wisdom
                    <br />
                    of Krishna's Mirror
                </h1>

                <p className="hero-description">
                    A beautiful journey of self-discovery, wisdom,
                    and spiritual reflection. Explore timeless
                    teachings and discover meaningful lessons
                    that inspire peace, positivity, and purpose
                    in your everyday life.
                </p>

                <div className="hero-buttons">
                    <a href="#preview" className="explore-btn">
                        Explore the Book
                        <span className="btn-arrow">→</span>
                    </a>
                </div>

            </div>

            {/* RIGHT SIDE - IMAGE */}
            <div className="hero-image">
                <img
                    
                />
            </div>

        </section>
    );
};

export default Hero;
