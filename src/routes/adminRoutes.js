const express = require("express");

const router = express.Router();

const {
  getJobApplicants,
  updateApplicationStatus,
} = require("../controllers/adminController");

const {
  protect,
} = require("../middleware/authMiddleware");

const {
  adminOnly, 
} = require("../middleware/adminMiddleware");

router.get(
  "/jobs/:id/applications",
  protect,
  adminOnly,
  getJobApplicants
);

router.put(
  "/applications/:id/status",
  protect,
  adminOnly,
  updateApplicationStatus
);

module.exports = router;