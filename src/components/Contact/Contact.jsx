import React, { useState } from 'react';
import './Contact.css';

function Contact() {
    const [isOpen, setIsOpen] = useState(false);

    const toggleEnvelope = () => {
        setIsOpen(prev => !prev);
    };

    return (
        <section className="contact-section" id="contact">

            {/* SECTION HEADING */}
            <div className="contact-heading">
                <span className="contact-tag">A PERSONAL NOTE</span>

                <h2>A Little Note Goes a Long Way.</h2>

                <p>
                    Every connection begins with a simple hello.
                    Open this letter to connect with the author.
                </p>
            </div>

            {/* ENVELOPE */}
            <div className={`envelope-wrapper ${isOpen ? 'opened' : ''}`}>

                <div className="envelope">

                    {/* BACK OF ENVELOPE */}
                    <div className="envelope-back"></div>

                    {/* LETTER - KEEP INSIDE ENVELOPE */}
                    <div className="letter">

                        <span className="letter-small">
                            WITH WARMTH & GRATITUDE
                        </span>

                        <h3>Dear Friend,</h3>

                        <p className="letter-message">
                            Thank you for being a part of Krishna's Mirror.
                            I hope this journey inspires confidence,
                            kindness and strength in every child.
                        </p>

                        {/* AUTHOR INFORMATION */}
                        <div className="author-details">

                            <h4>Ar. Pooja Baraskar Pokale</h4>

                            <span className="author-role">
                                Author | Architect | Educator
                            </span>

                            <a href="tel:9689954445">
                                <span>✆</span>
                                9689954445
                            </a>

                            <a href="mailto:baraskarpooja@gmail.com">
                                <span>✉</span>
                                baraskarpooja@gmail.com
                            </a>

                            <a
                                href="https://www.instagram.com/krishnasmirror.book/"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <span>◎</span>
                                @krishnasmirror.book
                            </a>

                        </div>

                        <p className="letter-closing">
                            With love and gratitude,
                            <br />
                            <strong>Pooja Baraskar Pokale</strong>
                        </p>

                    </div>

                    {/* FRONT OF ENVELOPE */}
                    <div className="envelope-front"></div>

                    {/* OPENING FLAP */}
                    <div className="envelope-flap"></div>

                    {/* SEAL */}
                    <button
                        type="button"
                        className="envelope-seal"
                        onClick={toggleEnvelope}
                        aria-label={isOpen ? "Close envelope" : "Open envelope"}
                        aria-expanded={isOpen}
                    >
                        ✦
                    </button>

                </div>

                {/* OPEN BUTTON */}
                {!isOpen && (
                    <button
                        type="button"
                        className="open-letter-trigger"
                        onClick={toggleEnvelope}
                    >
                        <span className="arrow-down">↓</span>
                        <span>Open your letter</span>
                    </button>
                )}

                {/* CLOSE BUTTON */}
                {isOpen && (
                    <button
                        type="button"
                        className="close-letter-trigger"
                        onClick={toggleEnvelope}
                    >
                        Close letter ↑
                    </button>
                )}

            </div>

        </section>
    );
}

export default Contact;