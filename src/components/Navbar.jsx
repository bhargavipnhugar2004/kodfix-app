import React, { useState, useEffect } from 'react';
import { Search, Bell, User } from 'lucide-react';

const Navbar = () => {
    const [show, handleShow] = useState(false);

    useEffect(() => {
        const scrollListener = () => {
            if (window.scrollY > 100) {
                handleShow(true);
            } else {
                handleShow(false);
            }
        };

        window.addEventListener('scroll', scrollListener);
        return () => {
            window.removeEventListener('scroll', scrollListener);
        };
    }, []);

    return (
        <div className={`nav ${show && 'nav__black'}`}>
            <div className="nav__logo">KODFIX</div>

            <div className="nav__links">
                <span className="nav__link">Home</span>
                <span className="nav__link">TV Shows</span>
                <span className="nav__link">Movies</span>
                <span className="nav__link">New & Popular</span>
                <span className="nav__link">My List</span>
            </div>

            <div className="nav__icons">
                <Search className="nav__icon" size={20} />
                <Bell className="nav__icon" size={20} />
                <div className="nav__avatar">
                    <User className="nav__icon" size={24} />
                </div>
            </div>
        </div>
    );
};

export default Navbar;
