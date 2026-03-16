import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div
      style={{
        width: "220px",
        background: "#111",
        color: "white",
        padding: "20px",
        minHeight: "100vh"
      }}
    >
      <h2>VerboAI</h2>

      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <Link to="/workspace">Workspace</Link>
        <Link to="/clusters">Clusters</Link>
        <Link to="/insights">Insights</Link>
        <Link to="/map">2D Map</Link>
        <Link to="/languages">Languages</Link>
        <Link to="/docchat">Doc Chat</Link>
      </div>
    </div>
  );
}