//all the routes of this file will be accessed only when the middleware auth.js verifies whether the user has logged in or not if not then you cant access these routes   tis is declared in the bottom of the index.js 

const express = require("express");
const {handlegenerateNewURL, handlegetanalytics} = require("../controller/controller")
const router  = express.Router();

router.post('/', handlegenerateNewURL);

router.get("/analytics/:shortID", handlegetanalytics);
module.exports =  router;