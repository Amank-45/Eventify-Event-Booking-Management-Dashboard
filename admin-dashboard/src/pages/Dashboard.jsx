import React from 'react';
import StatsCard from '../components/StatsCard';
import RecentBookings from '../components/RecentBookings';

const Dashboard = () => {
    return (
        <div className="dashboard-page">
            <div className="dashboard-header">
                <h1>Dashboard Overview</h1>
                <button className="btn btn--primary">+ Create New Event</button>
            </div>

            <div className="stats-grid">
                <StatsCard title="Total Events" value="24" change="12% vs last month" isPositive={true} />
                <StatsCard title="Total Attendees" value="1,240" change="8% vs last month" isPositive={true} />
                <StatsCard title="Revenue" value="$45,200" change="3% vs last month" isPositive={false} />
            </div>

            <div className="content-grid">
                <RecentBookings />
            </div>
        </div>
    );
};

export default Dashboard;
