const express = require("express");
const path  = require("path");
const {connectMongoDB}= require("./connection")
const cookieParser = require("cookie-parser"); //this is the npm package to parser cookies
const {checkforAuthentication,restrictTo} = require('./middleware/auth') //this is the middleware/authentication we have written up to allow only existing users to use URLShorten service
const app = express();
const PORT = 8000;
const urlRoute = require("./routes/routes");
const staticRoute = require("./routes/staticrouter")
const userRoute = require("./routes/user")
const adminRoute = require("./routes/admin") // Admin routes
const URL = require("./models/models"); //so that I can fetch value from DB to write the GET request 

connectMongoDB('mongodb://localhost:27017/short-url').then( () => 
    console.log("MongoDB connected Successfully")
)

app.set("view engine", "ejs"); //to set the engine for server side rendering 
app.set("views", path.resolve("./views")) //to read the ejs file stored in the views folder 

//Middleware
app.use(express.json()); //--> this runs on every request
app.use(express.urlencoded({ extended: false})) // -- to support form data
app.use(cookieParser()); //--> the imported cookie npm is called here to parse the cookies
app.use(checkforAuthentication);

//routes --> specofic paths must come before general path like /user should come before /
app.use("/user", userRoute);
app.use("/admin", restrictTo(["Admin"]), adminRoute); // Admin routes - only accessible by Admin role

// Specific routes MUST come before wildcard routes
app.get("/test", async(req,res) => {  //this is our home page where all the urls are shown 
    try {
        const allURLs = await URL.find({});
       /*  return res.end(`
            <html>
            <head><title>All URLs</title></head>
            <body>
             <ol>
               ${allURLs.map(url => `<li>${url.shortID} - ${url.redirectURL} - Clicks: ${url.visithistory.length}</li>`).join('')}
             </ol>
            </body>
            </html>`)
        This is for -normal without ejs file working 
            */

        return res.render("home", {
            urls : allURLs, //this will give the access of URL file to home ejs file 
        }); // urls: allURLs are just used as the variable 
    }
    catch (err) {
        return res.status(500).json({message: "Internal Server Error"});
    }
})

// API endpoint to get all URLs (for the listing section)
app.get("/api/urls", async(req,res) => {
    try {
        const allURLs = await URL.find({}).sort({ createdAt: -1 });
        return res.json({
            urls: allURLs
        });
    }
    catch (err) {
        return res.status(500).json({ error: "Failed to fetch URLs" });
    }
})

/* app.use("/url",restrictToLoggedinUserOnly,urlRoute); //by adding restricttologgedIn function now only after login you can use any of the routes defined in the URL shortner
app.use("/",checkAuth,staticRoute); // Doubt point*/

app.use("/url",restrictTo(["Normal"]),urlRoute); // this is the new upgradation after refactoring the middleware now we dont need checkauth and restrictToLoggedInUser and here we are restricting the accesss of URL shorten to only normal users 
app.use("/",staticRoute); //this is the new version also 



// Reserved paths that should NOT be treated as shortIDs
const reservedPaths = ['login', 'signup', 'user', 'url', 'test', 'api', 'favicon.ico'];

// GET route for shortID redirect - MUST come AFTER static routes
// this routes acts as a catch-all route for any GET request that hasn’t matched a more specific route.  --> responsible for working of the link containing shortid 
app.get('/:shortID', async(req,res) => {
    try {
        const shortID = req.params.shortID;
        
        // Skip reserved paths - they should be handled by other routes
        if (reservedPaths.includes(shortID.toLowerCase())) {
            return res.status(404).send("Page not found");
        }
        
        console.log("Looking for shortID:", shortID);
        
        const entry = await URL.findOneAndUpdate({
            shortID,
        },{
            $push: {
            visithistory: {
                timestamp: Date.now(),
            },
        },
     },
        { new: true } // ADDED: Returns updated document and Returns the updated document (with the new visithistory entry)
    );
        console.log("Found entry:", entry);
        
        if (!entry) {
            return res.status(404).json({ error: "Short URL not found" });
        }
        res.redirect(entry.redirectURL);
    } catch (err) {
        console.log("Error in GET:", err.message);
        res.status(500).json({ error: "Server error: " + err.message });
    }
})

app.listen(PORT,() => {
    console.log("Server Started Successfully");
})

/****** 
 * 
 * this is the proper understanding of the index.js file of this project why somethings came after another 
// 1. PARSERS (prepare req.body, req.cookies)
app.use(express.json());           // Parse JSON
app.use(express.urlencoded());     // Parse forms
app.use(cookieParser());           // Parse cookies

// 2. AUTHENTICATION (needs cookies, so comes after)
app.use(checkforAuthentication);   // Set req.user

// 3. ROUTES (need req.user, so come after auth)
app.use("/user", userRoute);       // Auth routes
app.use("/admin", restrictTo(["Admin"]), adminRoute);  // Admin routes
app.use("/url", restrictTo(["Normal"]), urlRoute);     // URL routes
app.use("/", staticRoute);         // Static pages (LAST - catch-all)

// 4. DYNAMIC ROUTE (after everything else)
app.get("/:shortID", ...);         // Wildcard - must be last!



***/ 