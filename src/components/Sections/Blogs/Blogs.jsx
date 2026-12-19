import styles from "../Sections.module.css";
import blog from "../../../assets/dining-blog.jpg";

const posts = [
  "Top 5 Fine Dining Experiences You Must Try",
  "How to Plan the Perfect Dinner Reservation",
  "Chef's Special: Dishes Loved by Diners",
];

export default function Blogs() {
  return (
    <section className={`${styles.section} ${styles.center}`}>
      <h2>Read Our <span className={styles.blue}>Latest News</span></h2>
      <div className={styles.grid3} style={{ textAlign: "left" }}>
        {posts.map((p) => (
          <article key={p} className={styles.card}>
            <img src={blog} alt={p} />
            <div>
              <small>Dec 2026</small>
              <h4>{p}</h4>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}