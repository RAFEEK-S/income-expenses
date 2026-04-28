const express = require("express");
const app = express();
const cors = require("cors");
const connectDB = require("./config/dbConfig");
const createRoutes = require("./routes/userRoutes");
require("dotenv").config();

// middleware
app.use(cors());
app.use(express.json());
//Routes
app.use("/api/create/", createRoutes);

//connectDB
connectDB();

const port = process.env.PORT || 5000;

app.listen(port, () => {
  console.log(`server running on ${port}`);
});
