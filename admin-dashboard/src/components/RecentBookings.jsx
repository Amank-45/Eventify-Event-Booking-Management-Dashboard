import React from 'react';

const RecentBookings = () => {
    const bookings = [
        { id: 1, event: "Tech Conf 2026", customer: "Alex Johnson", status: "Paid", amount: "$199.00" },
        { id: 2, event: "Jazz Fest", customer: "Sarah Smith", status: "Paid", amount: "$50.00" },
        { id: 3, event: "Art Workshop", customer: "Mike Brown", status: "Pending", amount: "$75.00" },
    ];

    return (
        <div className="recent-bookings card">
            <div className="card-header">
                <h3>Recent Bookings</h3>
            </div>
            <div className="card-body">
                <table className="table">
                    <thead>
                        <tr>
                            <th>Event</th>
                            <th>Customer</th>
                            <th>Status</th>
                            <th>Amount</th>
                        </tr>
                    </thead>
                    <tbody>
                        {bookings.map(booking => (
                            <tr key={booking.id}>
                                <td>{booking.event}</td>
                                <td>{booking.customer}</td>
                                <td>
                                    <span className={`badge badge--${booking.status.toLowerCase()}`}>
                                        {booking.status}
                                    </span>
                                </td>
                                <td>{booking.amount}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default RecentBookings;
