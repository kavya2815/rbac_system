import axios from "axios";
import { useEffect, useState } from "react";
import LogoutButton from "../components/LogoutButton";

export default function Dashboard() {
  const [data, setData] = useState({
    totalUsers: 0,
    byRole: [],
    recentUsers: []
  });

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem("token");

      const res = await axios.get("http://localhost:5000/api/users/stats", {
        headers: { Authorization: `Bearer ${token}` }
      });

      setData(res.data);
    };

    fetchData();
  }, []);

  return (
    <div style={styles.container}>
      <LogoutButton />

      <h2 style={styles.title}>Admin Dashboard</h2>

      {/* CARDS */}
      <div style={styles.cardRow}>
        <div style={{ ...styles.card, background: "#1e3a8a" }}>
          <h3>Total Users</h3>
          <p>{data.totalUsers}</p>
        </div>

        {data.byRole.map((r, i) => (
          <div
            key={i}
            style={{
              ...styles.card,
              background:
                r.role === "Admin"
                  ? "#dc2626"
                  : r.role === "Instructor"
                  ? "#16a34a"
                  : "#7c3aed"
            }}
          >
            <h3>{r.role}</h3>
            <p>{r.count}</p>
          </div>
        ))}
      </div>

      {/* ACTIVE SESSIONS */}
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Active Sessions</h3>
        {data.recentUsers.map((u, i) => (
          <p key={i} style={styles.session}>
            🟢 {u.full_name} ({u.role})
          </p>
        ))}
      </div>

      {/* RECENT USERS */}
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Recent Users</h3>
        {data.recentUsers.map((u, i) => (
          <p key={i} style={styles.user}>
            👤 {u.full_name} - {u.role}
          </p>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "20px",
    fontFamily: "Arial",
    background: "#0f172a",
    minHeight: "100vh",
    color: "white"
  },
  title: {
    marginBottom: "20px",
    color: "#38bdf8"
  },
  cardRow: {
    display: "flex",
    gap: "15px",
    flexWrap: "wrap"
  },
  card: {
    padding: "15px",
    borderRadius: "12px",
    minWidth: "150px",
    color: "white",
    boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
    textAlign: "center"
  },
  section: {
    marginTop: "25px",
    padding: "15px",
    background: "#1e293b",
    borderRadius: "10px"
  },
  sectionTitle: {
    color: "#38bdf8"
  },
  session: {
    margin: "5px 0",
    color: "#22c55e"
  },
  user: {
    margin: "5px 0",
    color: "#e2e8f0"
  }
};