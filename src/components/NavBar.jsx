export default function Navbar() {
  return (
    <div style={{
      display: "flex",
      justifyContent: "space-between",
      padding: "15px 30px",
      background: "#111",
      position: "sticky",
      top: 0
    }}>
      <h2 style={{ color: "red" }}>NETFLIX</h2>

      <div>
        <button style={{ margin: "0 10px" }}>Home</button>
        <button style={{ margin: "0 10px" }}>TV Shows</button>
        <button style={{ margin: "0 10px" }}>Movies</button>
        <button style={{ margin: "0 10px" }}>My List</button>
      </div>
    </div>
  );
}