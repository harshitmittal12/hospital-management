const express = require("express");
const router = express.Router();
const { register, login } = require("../controllers/authController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

router.post("/register", register);
router.post("/login", login); 


// Admin only
router.get("/admin", authMiddleware, roleMiddleware("admin"), (req, res) => {
  res.json({ message: "Welcome Admin" });
});


// Doctor route
router.get("/doctor", authMiddleware, roleMiddleware("doctor"), (req, res) => {
  res.json({ message: "Welcome Doctor" });
});


module.exports = router;