
import React from "react";
// import "./Navbar.css";

const Navbar = () => {
    return (
        <nav className="navbar">

            {/* LOGO */}
            <a href="/" className="logo">
                <span>🦚</span>
                <h2>
                    Krishna's
                    <br />
                    Mirror
                </h2>
            </a>

            {/* BASURI IMAGE */}
            <div className="basuri-container">
                <img
                    src="public/basuri.png"
                    alt="Golden Basuri"
                    className="basuri-image"
                />
            </div>

            {/* NAVIGATION LINKS */}
            <ul className="nav-links">
                <li>
                    <a href="#about-book">About Book</a>
                </li>

                <li>
                    <a href="#about-author">About Author</a>
                </li>

                <li>
                    <a href="#shop">Shop</a>
                </li>

                <li>
                    <a href="#contact">Contact</a>
                </li>
            </ul>

            {/* ORDER NOW BUTTON */}
            <div className="auth-buttons">
                <a href="#shop" className="sign-up">
                    Order Now
                </a>
            </div>

        </nav>
    );
};

export default Navbar;
