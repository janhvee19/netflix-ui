import { useState } from "react";
import { debounce } from "../utils/debounce";

export default function SearchBar({ movies }) {
  const [results, setResults] = useState([]);

  const handleSearch = debounce((value) => {
    const filtered = movies.filter((movie) =>
  movie.primaryTitle.toLowerCase().includes(value.toLowerCase())
);
    setResults(filtered);
  }, 400);

  return (
    <div style={{ margin: "20px" }}>
      <input
  placeholder="Search movies..."
  style={{
    padding: "10px",
    width: "300px",
    borderRadius: "5px",
    border: "none"
  }}
  onChange={(e) => handleSearch(e.target.value)}
/>

      <div>
        {results.slice(0, 5).map((m) => (
          <p key={m.id}>{m.title}</p>
        ))}
      </div>
    </div>
  );
}