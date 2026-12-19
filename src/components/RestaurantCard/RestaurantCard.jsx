import styles from "./RestaurantCard.module.css";
import icon from "../../assets/restaurant.png";
import thumb from "../../assets/thumbsup.png";

export default function RestaurantCard({ restaurant, onBook, chips = [] }) {
  return (
    <div className={styles.card}>
      <img src={icon} alt="" className={styles.icon} />
      <div className={styles.body}>
        <h3>{restaurant.restaurantName}</h3>
        <p>{restaurant.address}</p>
        <p>{restaurant.city}, {restaurant.state}</p>
        <span className={styles.rating}>
          <img src={thumb} alt="" /> {restaurant.rating}
        </span>
      </div>
      <div className={styles.actions}>
        {chips.map((c) => (
          <span key={c} className={styles.chip}>{c}</span>
        ))}
        {onBook && (
          <button className={styles.book} onClick={() => onBook(restaurant)}>
            Book FREE Reservation
          </button>
        )}
      </div>
    </div>
  );
}