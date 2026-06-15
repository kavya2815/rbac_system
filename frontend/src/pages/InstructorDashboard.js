import axios from "axios";
import { useEffect, useState } from "react";

export default function InstructorDashboard() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem("token");

      const res = await axios.get("http://localhost:5000/api/users/stats", {
        headers: { Authorization: `Bearer ${token}` }
      });

      setUsers(res.data.recentUsers || []);
    };

    fetchData();
  }, []);

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Instructor Dashboard</h2>

      {users.map((u, i) => (
        <div key={i} style={styles.card}>
          👨‍🏫 {u.full_name} - {u.role}
        </div>
      ))}
    </div>
  );
}

const styles = {
  container: {
    padding: "20px",
    background: "#0f172a",
    minHeight: "100vh",
    color: "white",
    fontFamily: "Arial"
  },
  title: {
    color: "#38bdf8"
  },
  card: {
    background: "#1e293b",
    padding: "10px",
    margin: "10px 0",
    borderRadius: "8px"
  }
};