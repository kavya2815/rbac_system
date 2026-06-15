const router = require("express").Router();
const db = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// REGISTER (PASSWORD VALIDATION ADDED)
router.post("/register", async (req, res) => {
  const { full_name, email, password, role } = req.body;

  const passwordRegex =
    /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;

  if (!passwordRegex.test(password)) {
    return res.status(400).json({
      message:
        "Password must be 8+ chars, 1 uppercase, 1 number, 1 special char"
    });
  }

  const hash = await bcrypt.hash(password, 10);

  db.query(
    "INSERT INTO users (full_name,email,password,role) VALUES (?,?,?,?)",
    [full_name, email, hash, role],
    (err) => {
      if (err) return res.json(err);
      res.json({ message: "User registered successfully" });
    }
  );
});

// LOGIN (SESSION TRACKING ADDED)
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  db.query("SELECT * FROM users WHERE email=?", [email], async (err, result) => {
    if (err || result.length === 0)
      return res.status(400).json({ message: "User not found" });

    const user = result[0];

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ message: "Wrong password" });

    const token = jwt.sign(
      { id: user.id, role: user.role },
      "secretkey",
      { expiresIn: "1h" }
    );

    // ACTIVE SESSION STORE
    db.query(
      "INSERT INTO user_sessions (user_id, token) VALUES (?,?)",
      [user.id, token]
    );

    res.json({ token, user });
  });
});

module.exports = router;