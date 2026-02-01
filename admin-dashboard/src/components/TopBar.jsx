import React from 'react';

const TopBar = () => {
    return (
        <header className="topbar">
            <div className="search-bar">
                <span className="icon search-icon">search</span>
                <input type="text" placeholder="Search analytics..." />
            </div>

            <div className="user-actions">
                <button className="icon-btn">
                    <span className="icon">notifications</span>
                </button>
                <div className="user-profile">
                    <span className="username">Admin User</span>
                    <div className="avatar">A</div>
                </div>
            </div>
        </header>
    );
};

export default TopBar;
