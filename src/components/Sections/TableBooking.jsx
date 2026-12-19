import styles from "./Sections.module.css";
import team from "../../assets/restaurant-team.png";

export default function TableBooking() {
  return (
    <section className={styles.section}>
      <div className={styles.team}>
        <div style={{ maxWidth: 480 }}>
          <h2>Table <span className={styles.blue}>Booking</span></h2>
          <p>Our restaurant partners and their teams make sure every reservation turns into a great evening.</p>
        </div>
        <img src={team} alt="Restaurant team" />
      </div>
    </section>
  );
}