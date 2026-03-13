const express = require("express"); //importing express to write routes
const routes = express.Router(); //importing routes via express
const {handleUserSignUp,handleUserLogin} = require("../controller/user") // to import the functions from the controller folder which will work on particular route

routes.get('/login', (req, res) => {
    res.render("login");
});
routes.get('/signup', (req, res) => {
    res.render("signup");
});

routes.post('/', handleUserSignUp); //call SignUp function in this route
routes.post('/login',handleUserLogin);  //call Login function in this route
module.exports = routes //exporting routes

/**
 const express = require("express");
 const routes = express.Router();
 const {handleUserSignup,handleUserLogin} = require("../controller/user");

 routes.get('/login', (req,res) => {
    res.render("login");
});
routes.get('/signup',(req,res) => {
    res.render("signup");
});

routes.post('/',handleUserSignUp);
routes.post('/login',handleUserLogin);

module.exports = routes;

 */