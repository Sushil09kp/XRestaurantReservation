import logo from "../../assets/restaurant-logo.png";
import fb from "../../assets/fb.png";
import twitter from "../../assets/twitter.png";
import pinterest from "../../assets/pinterest.png";
import yt from "../../assets/yt.png";

const columns = [
  { title: "Company", items: ["About Us", "Careers", "Blog"] },
  { title: "Restaurants", items: ["Find Restaurants", "Locations", "Special Offers"] },
  { title: "Support", items: ["FAQs", "Contact Us", "Privacy Policy"] },
];

export default function Footer() {
  return (
    <footer style={{ background: "#2aa7ff", color: "#fff", padding: "40px 5% 20px", marginTop: 48 }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 40, justifyContent: "space-between" }}>
        <div>
          <img src={logo} alt="Restaurant logo" height="40" />
          <div style={{ display: "flex", gap: 12, marginTop: 16 }}>
            {[fb, twitter, pinterest, yt].map((icon, i) => (
              <img key={i} src={icon} alt="social" height="22" />
            ))}
          </div>
        </div>
        {columns.map((c) => (
          <div key={c.title}>
            <h4 style={{ margin: "0 0 12px" }}>{c.title}</h4>
            {c.items.map((it) => (
              <div key={it} style={{ fontSize: 14, marginBottom: 8 }}>{it}</div>
            ))}
          </div>
        ))}
      </div>
      <p style={{ textAlign: "center", fontSize: 12, marginTop: 32 }}>© 2026 Restaurant Booking. All rights reserved.</p>
    </footer>
  );
}