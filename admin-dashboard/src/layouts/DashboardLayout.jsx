import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import TopBar from '../components/TopBar';

const DashboardLayout = () => {
    return (
        <div className="app-container">
            <Sidebar />
            <div className="main-content">
                <TopBar />
                <main className="dashboard-view">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
