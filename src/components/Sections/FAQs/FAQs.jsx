import { useState } from "react";
import styles from "../Sections.module.css";
import faqImg from "../../../assets/diningfaq.jpeg";

const faqs = [
  { q: "How does the reservation system work?", a: "Choose a state and city, pick a restaurant, then select a date and time slot." },
  { q: "What is your cancellation policy?", a: "You can cancel any time before the reservation time." },
  { q: "Do you accommodate special dietary requirements?", a: "Yes, mention them with the restaurant when you arrive." },
  { q: "How to make group reservations?", a: "Book multiple slots or contact the restaurant directly." },
];

export default function FAQs() {
  const [open, setOpen] = useState(0);
  return (
    <section className={styles.section}>
      <h2 className={styles.center}>Frequently Asked <span className={styles.blue}>Questions</span></h2>
      <div className={styles.faqWrap}>
        <img src={faqImg} alt="Dining room" />
        <div className={styles.faqList}>
          {faqs.map((f, i) => (
            <div key={f.q}>
              <button type="button" className={styles.faqQ} onClick={() => setOpen(open === i ? -1 : i)}>
                {f.q} <span>{open === i ? "−" : "+"}</span>
              </button>
              {open === i && <p className={styles.faqA}>{f.a}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}