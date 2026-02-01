import React from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
    return (
        <aside className="sidebar">
            <div className="sidebar__logo">
                <h2>Eventify.</h2>
            </div>

            <nav className="sidebar__nav">
                <ul>
                    <li>
                        <NavLink to="/dashboard" className={({ isActive }) => isActive ? 'active' : ''}>
                            <span className="icon">dashboard</span>
                            Overview
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/events" className={({ isActive }) => isActive ? 'active' : ''}>
                            <span className="icon">event</span>
                            Events
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/attendees" className={({ isActive }) => isActive ? 'active' : ''}>
                            <span className="icon">people</span>
                            Attendees
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/settings" className={({ isActive }) => isActive ? 'active' : ''}>
                            <span className="icon">settings</span>
                            Settings
                        </NavLink>
                    </li>
                </ul>
            </nav>

            <div className="sidebar__footer">
                <a href="#" className="logout-btn">
                    <span className="icon">logout</span>
                    Logout
                </a>
            </div>
        </aside>
    );
};

export default Sidebar;
