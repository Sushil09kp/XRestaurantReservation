import { useEffect, useState } from "react";

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    try {
      setBookings(JSON.parse(localStorage.getItem("bookings")) || []);
    } catch (e) {
      setBookings([]);
    }
  }, []);

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h1>My Bookings</h1>
      {bookings.length === 0 && <p>No bookings yet.</p>}
      {bookings.map((b) => (
        <div key={b.id} style={{ background: "#fff", borderRadius: 12, padding: 20, boxShadow: "0 2px 8px rgba(0,0,0,.1)", marginBottom: 16 }}>
          <h3>{b.restaurantName}</h3>
          <p>{b.address}</p>
          <p>Date: {b.date}</p>
          <p>Time: {b.time}</p>
        </div>
      ))}
    </div>
  );
}