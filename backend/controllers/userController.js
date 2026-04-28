const User = require("../models/userModel");

const addDetails = async (req, res) => {
  try {
    const { name, rupees, purpose } = req.body;

    await User.create({ name, rupees, purpose });
    res.status(200).json({ message: "user added successfully" });
  } catch (error) {
    console.log("error:" + error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

const getDetails = async (req, res) => {
  try {
    const users = await User.find();
    res.status(201).json(users);
  } catch (error) {
    console.log("error:"+ error)
    res.status(500).json({ error: "Internal server error" });
  }
};

module.exports = { addDetails,getDetails };
