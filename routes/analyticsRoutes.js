const express = require("express");

const router = express.Router();

const {
  getRecommendations
} = require("../controllers/analyticsController");

const {
    protect,
    authorize
  } = require("../middleware/authMiddleware");
  
router.get(
  "/recommendations",
  protect,
  getRecommendations
);

module.exports = router;