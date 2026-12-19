import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { MenuItem, Select } from "@mui/material";

const API = "https://restaurantdata.onrender.com";

export default function SearchBar({ initialState = "", initialCity = "" }) {
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [state, setState] = useState(initialState);
  const [city, setCity] = useState(initialCity);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`${API}/states`).then((r) => setStates(r.data)).catch(console.error);
  }, []);

  useEffect(() => {
    if (!state) {
      setCities([]);
      return;
    }
    axios.get(`${API}/cities/${state}`).then((r) => setCities(r.data)).catch(console.error);
  }, [state]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!state || !city) return;
    navigate(`/search?state=${encodeURIComponent(state)}&city=${encodeURIComponent(city)}`);
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <div id="state" style={{ minWidth: 220 }}>
        <Select
          fullWidth
          displayEmpty
          value={state}
          onChange={(e) => { setState(e.target.value); setCity(""); }}
          renderValue={(v) => v || "State"}
        >
          {states.map((s) => (
            <MenuItem key={s} value={s}>{s}</MenuItem>
          ))}
        </Select>
      </div>

      <div id="city" style={{ minWidth: 220 }}>
        <Select
          fullWidth
          displayEmpty
          disabled={!state}
          value={city}
          onChange={(e) => setCity(e.target.value)}
          renderValue={(v) => v || "City"}
        >
          {cities.map((c) => (
            <MenuItem key={c} value={c}>{c}</MenuItem>
          ))}
        </Select>
      </div>

      <button type="submit" id="searchBtn" style={{ padding: "14px 32px", background: "#2AA7FF", color: "#fff", border: "none", borderRadius: 8, cursor: "pointer" }}>
        Search
      </button>
    </form>
  );
}