const shortid= require("shortid");
const URL = require("../models/models"); // because we have to insert the short id generarted in this logic into the database

async function handlegenerateNewURL(req,res){
    try {
        const body = req.body;
        if(!body.url) return res.status(400).json({error: "Url is required"});
        
        // Ensure URL has protocol
        let url = body.url;
        if (!url.startsWith('http://') && !url.startsWith('https://')) {
            url = 'https://' + url;
        }
        
        const shortID = shortid();
        console.log("Creating URL with shortID:", shortID);
        
        const savedDoc = await URL.create({
            shortID: shortID,
            redirectURL: url,
            visithistory: [],
        });
        
        console.log("Document saved:", savedDoc);
        return res.json({id: shortID});
    } catch (err) {
        console.log("Error in POST:", err.message);
        return res.status(500).json({error: err.message});
    }
}

async function handlegetanalytics(req,res) {
    try {
        const shortID = req.params.shortID;
        
        if (!shortID) {
            return res.status(400).json({error: "shortID is required"});
        }
        
        const result = await URL.findOne({shortID});

        if (!result) {
            return res.status(404).json({error: "Short URL not found"});
        }

        return res.json({
            shortID: result.shortID,
            redirectURL: result.redirectURL,
            totalClicks: result.visithistory.length,
            analytics: result.visithistory,
            createdAt: result.createdAt
        });
    }
    catch (err) {
        console.log("Error in fetching the ShortID", err.message);
        return res.status(500).json({error: err.message});
    }
}
module.exports = {
    handlegenerateNewURL,
    handlegetanalytics
}