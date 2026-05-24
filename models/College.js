const mongoose = require("mongoose");

const collegeSchema = new mongoose.Schema({
  name: String,
  location: String,
  fees: Number,
  rating: Number,
  courses: [String],
  placements: Number,
  minRank: Number,
  maxRank: Number
});

module.exports = mongoose.model("College", collegeSchema);