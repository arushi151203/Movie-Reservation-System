const express = require("express");

const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

const router = express.Router();

// ================= MEMBER =================

router.get(
  "/member",
  protect,
  authorize("member"),
  (req, res) => {
    res.status(200).json({
      success: true,
      message: "Welcome Member",
      user: req.user,
    });
  }
);

// ================= ADMIN =================

router.get(
  "/admin",
  protect,
  authorize("admin"),
  (req, res) => {
    res.status(200).json({
      success: true,
      message: "Welcome Admin",
      user: req.user,
    });
  }
);

module.exports = router;