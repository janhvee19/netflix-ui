export default function MovieCard({ movie, onClick }) {
  return (
    <div className="card" onClick={onClick}>
      <img
        src={movie.primaryImage || "https://via.placeholder.com/150"}
        width="180"
        alt={movie.primaryTitle}
      />
      <p>{movie.primaryTitle}</p>
      <small>{movie.startYear}</small>
    </div>
  );
}