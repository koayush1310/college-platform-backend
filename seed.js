const mongoose = require("mongoose");
require("dotenv").config();

const College = require("./models/College");
const colleges = require("./data/colleges");

mongoose.connect(process.env.MONGO_URI);

const importData = async () => {
  try {
    await College.deleteMany();

    await College.insertMany(colleges);

    console.log("Data Imported");
    process.exit();
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

importData();