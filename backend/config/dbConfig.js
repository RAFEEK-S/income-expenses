const mongoose = require("mongoose");

const connectDb = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("DATABASE CONNECTED");
  } catch {
    console.log("DATABASE WAS NOT CONNECTED");
  }
};

module.exports = connectDb;
