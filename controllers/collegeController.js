const College = require("../models/College");

const getColleges = async (req, res) => {
  try {
    const search = req.query.search || "";
    const location = req.query.location || "";
    const maxFees = req.query.maxFees || "";

    let query = {};

    if (search) {
      query.name = {
        $regex: search,
        $options: "i"
      };
    }

    if (location) {
      query.location = location;
    }

    if (maxFees) {
      query.fees = { $lte: Number(maxFees) };
    }

    const colleges = await College.find(query);

    res.json(colleges);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

const getCollegeById = async (req, res) => {
  try {
    const college = await College.findById(
      req.params.id
    );

    res.json(college);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

const predictColleges = async (req, res) => {
  try {
    const rank = Number(req.query.rank);

    const colleges = await College.find({
      minRank: { $lte: rank },
      maxRank: { $gte: rank }
    });

    res.json(colleges);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = { getColleges, getCollegeById, predictColleges };