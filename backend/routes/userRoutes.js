const express = require("express");
const router = express.Router();

const db = require("../config/db");
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

// DASHBOARD STATS
router.get("/stats", auth, role(["Admin"]), (req, res) => {
  const data = {
    totalUsers: 0,
    byRole: [],
    recentUsers: []
  };

  db.query("SELECT COUNT(*) AS total FROM users", (err, total) => {
    data.totalUsers = total[0].total;

    db.query(
      "SELECT role, COUNT(*) AS count FROM users GROUP BY role",
      (err, roles) => {
        data.byRole = roles || [];

        db.query(
          "SELECT full_name, role FROM users ORDER BY created_at DESC LIMIT 5",
          (err, recent) => {
            data.recentUsers = recent || [];
            res.json(data);
          }
        );
      }
    );
  });
});

// PROFILE
router.get("/profile", auth, (req, res) => {
  db.query(
    "SELECT id, full_name, email, role, created_at FROM users WHERE id=?",
    [req.user.id],
    (err, result) => {
      res.json(result[0]);
    }
  );
});

module.exports = router;