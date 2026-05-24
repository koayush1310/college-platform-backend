const express = require("express");

const router = express.Router();

const {
  getColleges,
  getCollegeById,
  predictColleges
} = require("../controllers/collegeController");

router.get("/", getColleges);

router.get("/predict/rank", predictColleges);

router.get("/:id", getCollegeById);

module.exports = router;