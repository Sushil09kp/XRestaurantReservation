export default function RestaurantCard({ restaurant, onBook }) {
  return (
    <div style={{ background: "#fff", borderRadius: 12, padding: 20, boxShadow: "0 2px 8px rgba(0,0,0,.1)", marginBottom: 16 }}>
      <h3>{restaurant.restaurantName}</h3>
      <p>{restaurant.address}</p>
      <p>{restaurant.city}, {restaurant.state}</p>
      <p>Rating: {restaurant.rating}</p>
      <button onClick={() => onBook && onBook(restaurant)}>Book FREE Reservation</button>
    </div>
  );
}