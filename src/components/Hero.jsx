
import React from "react";
// import "./Hero.css";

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

                <p>
                    A beautiful journey of self-discovery,
                    wisdom, and spiritual reflection.
                    Explore timeless lessons and find
                    inspiration for your everyday life.
                </p>

                <div className="hero-buttons">
                    <a href="#shop" className="explore-btn">
                        Explore the Book
                    </a>
                </div>
            </div>

            {/* RIGHT SIDE - IMAGE */}
            <div className="hero-image">
                <img
                    // src="/hero-background.jpg"
                    // alt="A boy looking into a mirror with Lord Krishna reflected"
                />
            </div>

        </section>
    );
};

export default Hero;
