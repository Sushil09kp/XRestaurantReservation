import { Link } from "react-router-dom";
import styles from "./NavBar.module.css";
import logo from "../../assets/restaurant-logo.png";

export default function NavBar() {
  return (
    <header className={styles.header}>
      <div className={styles.promo}>Skip the wait! Reserve your table online today.</div>
      <nav className={styles.nav}>
        <Link to="/">
          <img src={logo} alt="Restaurant logo" className={styles.logo} />
        </Link>
        <div className={styles.links}>
          <Link to="/">Find Restaurants</Link>
          <Link to="/">Locations</Link>
          <Link to="/my-bookings">Reservations</Link>
          <Link to="/">Special Offers</Link>
          <Link to="/">Services</Link>
        </div>
        <Link to="/my-bookings" className={styles.cta}>My Bookings</Link>
      </nav>
    </header>
  );
}