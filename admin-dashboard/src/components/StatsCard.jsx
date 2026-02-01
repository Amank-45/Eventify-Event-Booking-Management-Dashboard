import React from 'react';

const StatsCard = ({ title, value, change, isPositive }) => {
    return (
        <div className="stats-card">
            <h3 className="stats-card__title">{title}</h3>
            <p className="stats-card__value">{value}</p>
            <div className={`stats-card__change ${isPositive ? 'positive' : 'negative'}`}>
                {isPositive ? '↑' : '↓'} {change}
            </div>
        </div>
    );
};

export default StatsCard;
