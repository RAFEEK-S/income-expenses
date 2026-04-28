const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    rupees:{
        type:Number,
        required:true,
    },
    purpose:{
        type:String,
        required:true,
    },
})

const User = mongoose.model("user",userSchema)

module.exports = User;