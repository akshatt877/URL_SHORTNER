const mongoose = require("mongoose");

const userschema = new mongoose.Schema({
    name: {
        type:String,
        required:true,
    },
    email: {
        type:String,
        required:true,
        unique:true,
    },
    role: {
        type:String,
        required:true,
        default: "Normal",
    },
    password:{
        type:String,
        required:true,
    }
},{timestamps:true});

const User = mongoose.model("user",userschema);
module.exports = User;
