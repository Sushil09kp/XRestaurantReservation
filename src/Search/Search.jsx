import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import axios from "axios";
import SearchBar from "../components/SearchBar/SearchBar";
import RestaurantCard from "../components/RestaurantCard/RestaurantCard";
import BookingModal from "../components/BookingModal/BookingModal";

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
      <SearchBar initialState={state} initialCity={city} />
      <div style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
        {loading ? (
          <p>Loading restaurants... (first load can take up to a minute)</p>
        ) : (
          <>
            <h1>{`${restaurants.length} restaurants available in ${city}`}</h1>
            {restaurants.map((r, i) => (
              <RestaurantCard key={i} restaurant={r} onBook={setSelected} />
            ))}
          </>
        )}
      </div>
      {selected && <BookingModal restaurant={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}