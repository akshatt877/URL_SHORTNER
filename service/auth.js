 //  -->  now this is not required cause we are now using jwt so in stateless server we dont need to generate id for every new entry      -->   const sessionIdToUserMap = new Map(); //Hashmap function to store and map the sessionId with the userid
const jwt = require("jsonwebtoken");
const secret = "Akshat1111";
//jwt authentication(stateless authentication);
function setUser(user){

    return jwt.sign({
        _id:user._id,
        email: user.email,
        role: user.role,  // Include role in the token for authorization
    },secret); //--> this is the secret key which is used to identify whether the entry is legal or not basically this key is the guarantee that the entry is legal
}
function getUser(token){
    if(!token)  return null;
    return jwt.verify(token,secret); // --> this will verify whether the entry is valid or not 
}

/*
                         this was used when we were relying on the statefull auth
function setUser(id,user){
    sessionIdToUserMap.set(id,user); //mapping the user with its sessionId
}
function getUser(id){
    return sessionIdToUserMap.get(id); //finding the user from its sessionId
}
*/
module.exports = {
    setUser,
    getUser,
}