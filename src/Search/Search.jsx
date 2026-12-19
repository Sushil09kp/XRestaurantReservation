import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import axios from "axios";
import SearchBar from "../components/SearchBar/SearchBar";
import RestaurantCard from "../components/RestaurantCard/RestaurantCard";
import BookingModal from "../components/BookingModal/BookingModal";
import styles from "./Search.module.css";
import offer from "../assets/restoffer1.png";

export default function Search() {
  const [params] = useSearchParams();
  const state = params.get("state") || "";
  const city = params.get("city") || "";
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (!state || !city) return;
    setLoading(true);
    axios
      .get("https://restaurantdata.onrender.com/restaurants", { params: { state, city } })
      .then((r) => setRestaurants(r.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [state, city]);

   return (
    <div>
      <div className={styles.band}>
        <div className={styles.bar}>
          <SearchBar initialState={state} initialCity={city} />
        </div>
      </div>
      <div className={styles.wrap}>
        <div className={styles.list}>
          {loading ? (
            <p>Loading restaurants... (first load can take up to a minute)</p>
          ) : (
            <>
              <h1 className={styles.title}>{`${restaurants.length} restaurants available in ${city}`}</h1>
              <p className={styles.sub}>Book a table with no waiting and verified restaurant details.</p>
              {restaurants.map((r, i) => (
                <RestaurantCard key={i} restaurant={r} onBook={setSelected} />
              ))}
            </>
          )}
        </div>
        <img src={offer} alt="Offer" className={styles.promo} />
      </div>
      {selected && <BookingModal restaurant={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}