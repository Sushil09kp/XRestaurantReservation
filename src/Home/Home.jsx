import SearchBar from "../components/SearchBar/SearchBar";

export default function Home() {
  return (
    <div>
      <h2 style={{ textAlign: "center", marginTop: 40 }}>Find and book a table at the best restaurants</h2>
      <SearchBar />
    </div>
  );
}