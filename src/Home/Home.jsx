import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import SearchBar from "../components/SearchBar/SearchBar";
import ReserveInfo from "../components/Sections/ReserveInfo";
import Blogs from "../components/Sections/Blogs/Blogs";
import TableBooking from "../components/Sections/TableBooking";
import FAQs from "../components/Sections/FAQs/FAQs";
import styles from "./Home.module.css";
import chef from "../assets/chef.png";
import offer1 from "../assets/restoffer1.png";
import offer2 from "../assets/restoffer2.png";

const offers = [offer1, offer2, offer1, offer2, offer1, offer2];

export default function Home() {
  return (
    <div>
      <section className={styles.hero}>
        <div className={styles.heroText}>
          <p className={styles.tag}>Skip the wait! Reserve Online</p>
          <h2>Table <span>Reservation</span></h2>
          <p className={styles.desc}>Book your favourite restaurant in a few clicks and enjoy a hassle-free dining experience.</p>
        </div>
        <div className={styles.chefWrap}>
          <div className={styles.ring}></div>
          <div className={styles.glow}></div>
          <img src={chef} alt="Chef" className={styles.chef} />
        </div>
      </section>

      <div className={styles.searchCard}>
        <SearchBar />
      </div>

      <section className={styles.offers}>
        <Swiper
          modules={[Pagination, Autoplay]}
          pagination={{ clickable: true }}
          autoplay={{ delay: 3000 }}
          loop
          spaceBetween={16}
          slidesPerView={1}
          breakpoints={{ 640: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
        >
          {offers.map((img, i) => (
            <SwiperSlide key={i}>
              <img src={img} alt="Offer" style={{ width: "100%", borderRadius: 12 }} />
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      <ReserveInfo />
      <Blogs />
      <TableBooking />
      <FAQs />
    </div>
  );
}