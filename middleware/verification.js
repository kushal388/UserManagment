const JWT = require("jsonwebtoken")

const User = require("../model/user")
const { route } = require("../routes/userRoutes")


const verify_token = async (req, res, next ) =>{

    let token = req.header("Authorization")

    if(token){
        
        try {
            let payload = JWT.verify(token , process.env.JWT_SECRET)
            // console.log(payload);
            // console.log(payload.id);

            // to fetch from DB
            user = await User.findById(payload.id)
            // console.log(user);
            
            req.user = user

            next()
        }
        catch{
             res.send("INvalid Tokenn!!!")
        }
    

    }else{
        res.send("NO ACcess!!!")
    }
}


module.exports = verify_token