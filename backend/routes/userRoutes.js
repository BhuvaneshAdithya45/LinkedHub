// routes/userRoutes.js
const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const User = require("../models/User");

// GET /api/users/profile
router.get("/profile", protect, async (req, res) => {
  try {
    res.json(req.user);
  } catch (err) {
    res.status(500).json({ message: "Error fetching profile" });
  }
});

// ✅ PUT /api/users/update-bio
router.put("/update-bio", protect, async (req, res) => {
  try {
    const { bio } = req.body;

    if (!bio) {
      return res.status(400).json({ message: "Bio cannot be empty" });
    }

    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.bio = bio;
    await user.save();

    res.json({ message: "Bio updated", user });
  } catch (err) {
    res.status(500).json({ message: "Error updating bio" });
  }
});

module.exports = router;
