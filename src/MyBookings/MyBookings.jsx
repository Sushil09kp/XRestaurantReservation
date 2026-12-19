import { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar/SearchBar";
import RestaurantCard from "../components/RestaurantCard/RestaurantCard";
import styles from "../Search/Search.module.css";
import offer from "../assets/restoffer2.png";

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
    <div>
      <div className={styles.band}>
        <div className={styles.bar}>
          <SearchBar />
        </div>
      </div>
      <div className={styles.wrap}>
        <div className={styles.list}>
          <h1 className={styles.title}>My Bookings</h1>
          {bookings.length === 0 && <p>No bookings yet.</p>}
          {bookings.map((b, i) => {
            const d = new Date(b.bookingDate || b.date);
            return (
              <RestaurantCard
                key={i}
                restaurant={b}
                chips={[isNaN(d) ? "" : d.toLocaleDateString(), b.bookingTime || b.time].filter(Boolean)}
              />
            );
          })}
        </div>
        <img src={offer} alt="Offer" className={styles.promo} />
      </div>
    </div>
  );
}