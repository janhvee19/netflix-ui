import { useEffect, useState } from "react";
import { fetchMovies } from "../utils/api";
import MovieCard from "../components/MovieCard";
import SearchBar from "../components/SearchBar";
import Navbar from "../components/NavBar";

export default function Home({ user }) {
  const [movies, setMovies] = useState([]);
  const [visible, setVisible] = useState(20);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [watchlist, setWatchlist] = useState([]);
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  // ✅ Fetch Movies
  useEffect(() => {
    fetchMovies()
      .then((data) => {
        setMovies(data);
      })
      .catch((err) => console.log(err));
  }, []);

  // ✅ Online / Offline Detection
  useEffect(() => {
    const goOnline = () => setIsOnline(true);
    const goOffline = () => setIsOnline(false);

    window.addEventListener("online", goOnline);
    window.addEventListener("offline", goOffline);

    return () => {
      window.removeEventListener("online", goOnline);
      window.removeEventListener("offline", goOffline);
    };
  }, []);

  return (
    <div>
        <Navbar />
      <p style={{ color: isOnline ? "lightgreen" : "red" }}>
        {isOnline ? "🟢 Online" : "🔴 Offline"}
      </p>

      
      <h1>Welcome {user} 👋</h1>

      <h2>⭐ My Watchlist</h2>
      <div className="grid">
        {watchlist.map((movie, index) => (
          <MovieCard key={index} movie={movie} />
        ))}
      </div>

      {/* 🔍 SEARCH */}
      <SearchBar movies={movies} />

      {/* 🎬 MOVIES */}
      {movies.length === 0 ? (
        <p>Loading movies...</p>
      ) : (
        <div className="grid">
          {movies.slice(0, visible).map((movie, index) => (
            <MovieCard
              key={index}
              movie={movie}
              onClick={() => setSelectedMovie(movie)}
            />
          ))}
        </div>
      )}

        <button 
    style={{
        margin: "20px",
        padding: "10px 20px",
        background: "red",
        color: "white",
        border: "none",
        borderRadius: "5px"
    }}
    onClick={() => setVisible((prev) => prev + 20)}
    >
    Load More
    </button>

      {/* 🎥 MODAL */}
      {selectedMovie && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.8)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            style={{
              background: "#222",
              padding: 20,
              borderRadius: 10,
              textAlign: "center",
            }}
          >
            <h2>{selectedMovie.primaryTitle}</h2>

            <img
            src={selectedMovie.primaryImage}
            width="300"
            />

            <p>Year: {selectedMovie.startYear}</p>
            <br /><br />

            <button onClick={() => setSelectedMovie(null)}>
              Close
            </button>

            <button
              onClick={() => {
                if (!watchlist.find(m => m.id === selectedMovie.id)) {
                  setWatchlist([...watchlist, selectedMovie]);
                }
              }}
            >
              Add to Watchlist ⭐
            </button>
          </div>
        </div>
      )}
    </div>
  );
}