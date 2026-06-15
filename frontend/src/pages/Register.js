import axios from "axios";
import { useState } from "react";

export default function Register() {
  const [data, setData] = useState({});

  const submit = async () => {
    await axios.post("http://localhost:5000/api/auth/register", data);
    alert("User Registered Successfully");
  };

  return (
    <div className="container" style={{ maxWidth: "400px", margin: "auto" }}>
      <h2>Create Account</h2>

      <input placeholder="Full Name" onChange={e => setData({ ...data, full_name: e.target.value })} style={inputStyle} />
      <input placeholder="Email" onChange={e => setData({ ...data, email: e.target.value })} style={inputStyle} />
      <input placeholder="Password" type="password" onChange={e => setData({ ...data, password: e.target.value })} style={inputStyle} />

      <select onChange={e => setData({ ...data, role: e.target.value })} style={inputStyle}>
        <option>Admin</option>
        <option>Instructor</option>
        <option>Student</option>
      </select>

      <button onClick={submit} style={btnStyle}>
        Register
      </button>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px",
  margin: "10px 0"
};

const btnStyle = {
  width: "100%",
  padding: "10px",
  background: "#2ecc71",
  color: "white",
  border: "none",
  borderRadius: "5px"
};