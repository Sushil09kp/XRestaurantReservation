import styles from "./Sections.module.css";
import logo from "../../assets/restaurant-logo.png";
import tick from "../../assets/tick-blue.png";

export default function ReserveInfo() {
  return (
    <section className={styles.section}>
      <div className={styles.info}>
        <img src={logo} alt="Restaurant" className="logo" style={{ maxWidth: 200 }} />
        <div style={{ flex: 1, minWidth: 240 }}>
          <h2>Table <span className={styles.blue}>Reservation</span></h2>
          <p>Reserve a table at your favourite restaurant in a few simple steps.</p>
          {["Easy Online Booking", "Special Occasion Planning", "Instant Confirmation"].map((t) => (
            <div key={t} className={styles.tick}>
              <img src={tick} alt="" /> <span>{t}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}