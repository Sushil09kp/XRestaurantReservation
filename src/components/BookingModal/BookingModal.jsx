import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

const SLOTS = {
  Morning: ["11:00 AM", "11:30 AM"],
  Afternoon: ["12:00 PM", "12:30 PM", "01:00 PM", "01:30 PM", "02:00 PM", "02:30 PM"],
  Evening: ["06:00 PM", "06:30 PM", "07:00 PM", "07:30 PM"],
};

const pad = (n) => String(n).padStart(2, "0");
const toKey = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

function slotToMinutes(slot) {
  const [time, ap] = slot.split(" ");
  let [h, m] = time.split(":").map(Number);
  if (ap === "PM" && h !== 12) h += 12;
  if (ap === "AM" && h === 12) h = 0;
  return h * 60 + m;
}

export default function BookingModal({ restaurant, onClose }) {
  const navigate = useNavigate();
  const [dateKey, setDateKey] = useState(toKey(new Date()));
  const [slot, setSlot] = useState("");
  const [error, setError] = useState("");

  // aaj se 7 din aage tak (inclusive) = 8 dates
  const days = useMemo(() => {
    const list = [];
    for (let i = 0; i <= 7; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      list.push({
        key: toKey(d),
        label: i === 0 ? "Today" : d.toLocaleDateString("en-US", { weekday: "short" }),
        sub: d.toLocaleDateString("en-US", { day: "numeric", month: "short" }),
      });
    }
    return list;
  }, []);

  const isToday = dateKey === days[0].key;
  const nowMinutes = new Date().getHours() * 60 + new Date().getMinutes();

  const confirmBooking = () => {
    if (!dateKey || !slot) {
      setError("Please select a date and a time slot");
      return;
    }
        const booking = {
      restaurantName: restaurant.restaurantName,
      address: restaurant.address,
      city: restaurant.city,
      state: restaurant.state,
      rating: restaurant.rating,
      bookingDate: new Date(`${dateKey}T00:00:00`).toISOString(),
      bookingTime: slot,
    };
    let existing = [];
    try {
      existing = JSON.parse(localStorage.getItem("bookings")) || [];
    } catch (e) {
      existing = [];
    }
    localStorage.setItem("bookings", JSON.stringify([...existing, booking]));
    onClose();
    navigate("/my-bookings");
  };

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 }}>
      <div style={{ background: "#fff", borderRadius: 12, padding: 24, width: "min(640px, 94vw)", maxHeight: "90vh", overflowY: "auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <h2>{restaurant.restaurantName}</h2>
          <button onClick={onClose} aria-label="Close">✕</button>
        </div>
        <p>{restaurant.address}</p>

        <div style={{ display: "flex", gap: 8, overflowX: "auto", margin: "16px 0" }}>
          {days.map((d) => (
            <button
              key={d.key}
              onClick={() => { setDateKey(d.key); setSlot(""); setError(""); }}
              style={{
                minWidth: 76, padding: 8, borderRadius: 8, cursor: "pointer",
                border: dateKey === d.key ? "2px solid #2AA7FF" : "1px solid #ccc",
                background: dateKey === d.key ? "#e8f5ff" : "#fff",
              }}
            >
              <p style={{ margin: 0, fontWeight: 600 }}>{d.label}</p>
              <span style={{ fontSize: 12 }}>{d.sub}</span>
            </button>
          ))}
        </div>

        {Object.entries(SLOTS).map(([period, times]) => (
          <div key={period} style={{ marginBottom: 12 }}>
            <p style={{ fontWeight: 600, margin: "8px 0" }}>{period}</p>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {times.map((t) => {
                const past = isToday && slotToMinutes(t) <= nowMinutes;
                return (
                  <button
                    key={t}
                    disabled={past}
                    onClick={() => { setSlot(t); setError(""); }}
                    style={{
                      padding: "8px 14px", borderRadius: 8, cursor: past ? "not-allowed" : "pointer",
                      border: slot === t ? "2px solid #2AA7FF" : "1px solid #ccc",
                      background: slot === t ? "#2AA7FF" : "#fff",
                      color: slot === t ? "#fff" : "#000",
                      opacity: past ? 0.4 : 1,
                    }}
                  >
                    {t}
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        {error && <p style={{ color: "red" }}>{error}</p>}
        <button onClick={confirmBooking} style={{ padding: "12px 28px", background: "#2AA7FF", color: "#fff", border: "none", borderRadius: 8, cursor: "pointer" }}>
          Confirm Booking
        </button>
      </div>
    </div>
  );
}