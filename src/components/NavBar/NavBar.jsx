import { Link } from "react-router-dom";

export default function NavBar() {
  return (
    <nav style={{ display: "flex", gap: 24, padding: "16px 32px", background: "#fff", boxShadow: "0 1px 4px rgba(0,0,0,.1)" }}>
      <Link to="/">Find Restaurants</Link>
      <Link to="/">Locations</Link>
      <Link to="/my-bookings">Reservations</Link>
    </nav>
  );
}