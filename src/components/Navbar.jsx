
import React, { useState } from "react";

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => {
        setMenuOpen(false);
    };

    return (
        <div className="navbar_container">

            <div className="navbar_content">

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
                        src="/basuri.png"
                        alt="Golden Basuri"
                        className="basuri-image"
                    />
                </div>

                {/* DESKTOP LINKS */}
                <ul className="nav-links">
                    <li><a href="#about-book">About Book</a></li>
                    <li><a href="#about-author">About Author</a></li>
                    <li><a href="#contact">Contact</a></li>
                </ul>

                {/* ORDER NOW + HAMBURGER */}
                <div className="auth-buttons">

                    <a href="#order" className="sign-up">
                        Order Now
                    </a>

                    <button
                        type="button"
                        className="hamburger"
                        onClick={() => setMenuOpen(true)}
                        aria-label="Open navigation menu"
                        aria-expanded={menuOpen}
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>

                </div>

            </div>

            {/* OVERLAY */}
            {menuOpen && (
                <div
                    className="sidebar-overlay"
                    onClick={closeMenu}
                ></div>
            )}

            {/* RIGHT SIDEBAR */}
            <div className={`mobile-sidebar ${menuOpen ? "active" : ""}`}>

                <div className="sidebar-header">
                    <h2>Krishna's Mirror</h2>

                    <button
                        type="button"
                        className="sidebar-close"
                        onClick={closeMenu}
                    >
                        &times;
                    </button>
                </div>

                <ul className="sidebar-links">
                    <li>
                        <a href="#about-book" onClick={closeMenu}>
                            About Book
                        </a>
                    </li>

                    <li>
                        <a href="#about-author" onClick={closeMenu}>
                            About Author
                        </a>
                    </li>

                    <li>
                        <a href="#contact" onClick={closeMenu}>
                            Contact
                        </a>
                    </li>
                </ul>

            </div>

        </div>
    );
};

export default Navbar;
