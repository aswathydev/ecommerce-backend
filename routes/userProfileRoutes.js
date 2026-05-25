const express = require("express");
const router = express.Router();

const {
  getProfile,
  updateProfile,
  deleteProfile
} = require("../controllers/userProfileController");

const {
    protect,
    authorize
  } = require("../middleware/authMiddleware");
  
// Get User Profile
router.get("/profile", protect, getProfile);

// Update User Profile
router.put("/profile", protect, updateProfile);

// Delete User Profile
router.delete("/profile", protect, deleteProfile);

module.exports = router;