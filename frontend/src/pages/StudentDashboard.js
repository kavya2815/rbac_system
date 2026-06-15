import axios from "axios";
import { useEffect, useState } from "react";

export default function StudentDashboard() {
  const [profile, setProfile] = useState({});

  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem("token");

      const res = await axios.get("http://localhost:5000/api/users/profile", {
        headers: { Authorization: `Bearer ${token}` }
      });

      setProfile(res.data || {});
    };

    fetchProfile();
  }, []);

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Student Dashboard</h2>

      <div style={styles.card}>
        <p>👤 {profile.full_name}</p>
        <p>📧 {profile.email}</p>
        <p>🎓 {profile.role}</p>
        <p>📅 {profile.created_at}</p>
      </div>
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
    padding: "15px",
    borderRadius: "10px",
    marginTop: "15px"
  }
};