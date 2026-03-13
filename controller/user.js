const {v4: uuidv4} = require('uuid')  //importing the uuid package to generate the sessionId
const user = require("../models/user"); // to get the userSchema in order to get the data
const {setUser} = require("../service/auth") //importing the setUser function to map the user with its id separately
async function handleUserSignUp(req,res) {
    const {name,email,password} = req.body; // data fields requied at signup page
    await user.create({  
        name,
        email,
        password,
        createdBy: req.user._id //this is here to show only the data of particular person not the whole data
    }); // this creates the new user with the particular data
    return res.redirect("/test"); //redirect to the home page after successful signup
}

async function handleUserLogin(req,res) {
    const {email,password} = req.body;  // taking data from user at login page
    const foundUser = await user.findOne({email,password}); //finding and storing the user for particular email,pwd
    if(!foundUser) return res.render('login', {
        error: "Invalid Username or Password",
    }) // If user not founded then redirecting or rerendering login page --> render instead of redirect because we are already at the login page so if login is incorrect we will have to tell user to enter the detail again


    //since we are going without shortid because of generating tokens that's why we will  not use uuidv4 to generate shortid
    const token = setUser(foundUser);
    res.cookie('uid',token); // here uid is the name of the cookier and the token is the actual working of it 
    return res.redirect("/test");

    /*
    const sessionid = uuidv4(); //if login is correct then I will create the sessionId for the particular user
    setUser(sessionid,user); //mapping the user with its sessionID thats what auth.js in the service folder is doing there is getUser also where you can get the user by its sessionId
    res.cookie('uid',sessionid); //creating the cookie for particular sessionId 
    return res.redirect("/test"); //redirect to home page after succesfull signup*/
}
module.exports = {
    handleUserSignUp,
    handleUserLogin
}

