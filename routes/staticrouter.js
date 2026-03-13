const express = require("express");
const router = express.Router();
const {restrictTo} = require("../middleware/auth"); // Import restrictTo middleware

const URL = require("../models/models");

router.get("/", restrictTo(["Normal"]),async (req,res) => {
    if(!req.user) return res.redirect('/login');
    const urls = await URL.find({createdBy: req.user._id});
    return res.render("home",{urls});
})

router.get('/signup', (req,res) => {
    return res.render("signup");
})
router.get('/login', (req,res) => {
    return res.render("login");
})
module.exports = router;