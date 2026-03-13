//Here will be creating the middleware which will allow the user to url shorten if his cookie or the sessionId matched from the database 

const {getUser} = require("../service/auth");

//--> This function is the complete replacement of 2 functions (restrictToLoggedinUserOnly and checkAuth) --> but we are not removing it for education purposes we are just pushing them into the commented section for future reference

//--> Responsible for Authentication
function checkforAuthentication(req,res,next) {
    // Check for cookie token first
    const tokenFromCookie = req.cookies?.uid;
    
    // Then check for Authorization header
    const authorizationheadervalue = req.headers["authorization"];
    
    req.user = null;
    
    // Try cookie first
    if(tokenFromCookie) {
        const user = getUser(tokenFromCookie);
        req.user = user;
        return next();
    }
    
    // Then try Authorization header
    if(authorizationheadervalue && authorizationheadervalue.startsWith('Bearer')) {
        const token = authorizationheadervalue.split("Bearer ")[1];
        const user = getUser(token);
        req.user = user;
    }
    
    return next();
}

//Responsible for the Authorization
function restrictTo(roles = []){
    return function(req,res,next) {
        if(!req.user) return res.redirect("/user/login");

        // If role is not in token (old tokens), treat as unauthorized - user needs to re-login
        if(!req.user.role) {
            return res.status(401).json({ error: "Please login again to refresh your session" });
        }

        if(!roles.includes(req.user.role)) {
            return res.status(403).json({ error: "UnAuthorized - You don't have permission to access this resource" });
        }

        return next();
    }
}

/*
async function restrictToLoggedinUserOnly(req,res,next) {
    const userUid = req.cookies?.uid;
    if(!userUid) return res.redirect("/login");
    const user = getUser(userUid);

    if(!user) return res.redirect("/login");
    req.user = user;
    next();
}

async function checkAuth(req,res,next) {
    const userUId = req.headers["authorization"]; // Note: headers are lowercase in Express
    const token = userUId?.split("Bearer ")[1]; // Use optional chaining to prevent error if header is undefined

    console.log(token);
     const userUid = req.cookies?.uid; // ---> as I know that there are two ways of authorization via cookies and another is industry standard which is inside header Authorization in the name of bearer <token>
   //this token is such powerful that if someone gets this token it will login without any problem 
    const user = getUser(userUid);

    
    req.user = user;
    next();
}
*/

module.exports= {
   checkforAuthentication,
   restrictTo,
}
