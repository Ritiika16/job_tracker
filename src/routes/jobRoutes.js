const express = require("express");

const router = express.Router();

const { body } = require("express-validator");

const validate =
  require("../middleware/validationMiddleware");

const { createJob , getAllJobs , applyToJob , getMyApplications, updateJob , deleteJob } = require("../controllers/jobController");

const { protect } = require("../middleware/authMiddleware");

const { adminOnly } = require("../middleware/adminMiddleware");
router.post(
  "/",

  protect,
  adminOnly,

  [
    body("title")
      .notEmpty()
      .withMessage("Title is required"),

    body("company")
      .notEmpty()
      .withMessage("Company is required"),

    body("salary")
      .notEmpty()
      .withMessage("Salary is required"),
  ],

  validate,

  createJob
);
router.get("/"  , getAllJobs);
router.get("/my-applications", protect, getMyApplications);
router.post("/:id/apply", protect, applyToJob);
router.put("/:id", protect, adminOnly, updateJob);
router.delete("/:id", protect, adminOnly, deleteJob);


module.exports = router;