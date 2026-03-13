const mongoose = require("mongoose");

const urlschema = new mongoose.Schema({
    shortID: {
        type: String,
        required: true,
        unique: true
    },
    redirectURL : {
        type: String,
        required: true,
    },
    visithistory : [{timestamp: {type: Number}}],
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref:"users", //this shows we will give you the Id which will give reference to the user
    }
},{timestamps: true});

const URL = mongoose.model("url", urlschema);
module.exports = URL;