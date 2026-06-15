import axios from "axios";
import { useEffect, useState } from "react";

export default function Profile() {
  const [user, setUser] = useState({});

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem("token");

      const res = await axios.get("http://localhost:5000/api/users/profile", {
        headers: { Authorization: `Bearer ${token}` }
      });

      setUser(res.data);
    };

    fetchUser();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>User Profile</h2>

      <p><b>Name:</b> {user.full_name}</p>
      <p><b>Email:</b> {user.email}</p>
      <p><b>Role:</b> {user.role}</p>
      <p><b>Joined:</b> {user.created_at}</p>
    </div>
  );
}