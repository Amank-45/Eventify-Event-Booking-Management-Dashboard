import React, { useState } from 'react';
import Modal from '../components/Modal';

const Events = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const events = [
        { id: 1, name: "Summer Jazz Festival", date: "Aug 15, 2026", location: "Central Park", status: "Active" },
        { id: 2, name: "Global Tech Summit", date: "Sep 20, 2026", location: "San Francisco", status: "Upcoming" },
        { id: 3, name: "Modern Art Expo", date: "Oct 05, 2026", location: "London", status: "Draft" },
    ];

    return (
        <div className="events-page">
            <div className="dashboard-header">
                <h1>Events Management</h1>
                <button className="btn btn--primary" onClick={() => setIsModalOpen(true)}>+ Add Event</button>
            </div>

            <div className="card">
                <table className="table">
                    <thead>
                        <tr>
                            <th>Event Name</th>
                            <th>Date</th>
                            <th>Location</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {events.map(event => (
                            <tr key={event.id}>
                                <td>{event.name}</td>
                                <td>{event.date}</td>
                                <td>{event.location}</td>
                                <td>
                                    <span className={`badge badge--${event.status.toLowerCase() === 'active' ? 'paid' : 'pending'}`}>
                                        {event.status}
                                    </span>
                                </td>
                                <td>
                                    <button className="btn-text" style={{ marginRight: '10px' }}>Edit</button>
                                    <button className="btn-text" style={{ color: '#ef4444' }}>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Create New Event"
            >
                {/* Simple Form for Demo */}
                <form onSubmit={(e) => { e.preventDefault(); setIsModalOpen(false); }}>
                    <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Event Name</label>
                        <input type="text" className="form-control" placeholder="Enter event name" required
                            style={{ width: '100%', padding: '0.5rem', border: '1px solid #e2e8f0', borderRadius: '0.375rem' }} />
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1.5rem' }}>
                        <button type="button" className="btn btn--secondary" onClick={() => setIsModalOpen(false)}>Cancel</button>
                        <button type="submit" className="btn btn--primary">Save Event</button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default Events;
