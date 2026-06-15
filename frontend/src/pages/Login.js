import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [data, setData] = useState({});
  const navigate = useNavigate();

  const login = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        data
      );

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      // AUTO SESSION EXPIRY (PDF SECURITY REQUIREMENT)
      setTimeout(() => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        alert("Session expired");
        window.location.href = "/";
      }, 3600000); // 1 hour

      if (res.data.user.role === "Admin") navigate("/dashboard");
      else if (res.data.user.role === "Instructor") navigate("/instructor");
      else navigate("/student");

    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Login</h2>

      <input
        placeholder="Email"
        onChange={(e) => setData({ ...data, email: e.target.value })}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setData({ ...data, password: e.target.value })}
      />

      <button onClick={login}>Login</button>
    </div>
  );
}