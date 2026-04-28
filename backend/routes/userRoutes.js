const {addDetails,getDetails}  = require("../controllers/userController")
const express = require("express")

const router = express.Router();

router.post("/addUser",addDetails)
router.get("/getUser",getDetails)

module.exports = router;