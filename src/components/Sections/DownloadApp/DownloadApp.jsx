import styles from "../Sections.module.css";
import phone from "../../../assets/dining-app.png";
import playstore from "../../../assets/playstore.png";
import apple from "../../../assets/apple-logo.png";

export default function DownloadApp() {
  return (
    <section className={styles.download}>
      <div className={styles.downloadInner}>
        <img src={phone} alt="Mobile app" className="phone" style={{ maxWidth: 260, width: "100%" }} />
        <div>
          <h2>Download the <span className={styles.blue}>Restaurant Booking App</span></h2>
          <p>Get the link to download the app</p>
          <div className={styles.row}>
            <input type="tel" placeholder="Enter phone number" />
            <button type="button">Send Link</button>
          </div>
          <div className={styles.stores}>
            <img src={playstore} alt="Google Play" />
            <img src={apple} alt="App Store" />
          </div>
        </div>
      </div>
    </section>
  );
}