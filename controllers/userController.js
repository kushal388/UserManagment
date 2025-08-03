// first demo
// let register = (req, res) => { res.send("this is register page")} 
// let profile = (req, res) => { res.send("this is profile page")} 
// let login = (req, res) => { res.send("this is LOgin page")} 


let User = require('../model/user')
const bcrypt = require('bcrypt');
const JWT = require('jsonwebtoken');


// register with hashed password (check for madhu in db) and register JWT
let register = async (req, res) => { 
    
    let {email,name,password} = req.body // destrctruing

    const salt =  await bcrypt.genSalt(10);
    password = await bcrypt.hash(password, salt);

    let user = new User ({email, name, password})  // imported and using schema from model 

    await user.save()

    // res.send(user) before token was sending user now just send JWT
    //  written inside jWT 

    let payload = {id :user.id}

    // syntax = > jwt.sign(payload , secret key , expeisesin  ,callbck)
    //jwt 
    JWT.sign(
        payload,
        process.env.JWT_SECRET,
        {
            expiresIn:"1h"
        }, (err,token) => {
            if(err){
                throw err
            }
            else{ 
                 res.send(token)
                 //res.send(user) // if wanted to send a user insted of token 
            }

        })
        // .catch(()=>{
        //     console.log("Error signing JWT!!");
            
        // })
           
    } 


/* // register with try and catch
let register = async (req, res) => { 
    try {
        let { email, name, password } = req.body;

        const salt = await bcrypt.genSalt(10);
        password = await bcrypt.hash(password, salt);

        let user = new User({ email, name, password });

        await user.save();

        let payload = { id: user.id };

        // ✅ CORRECT: handle JWT errors inside the callback
        JWT.sign(
            payload,
            process.env.JWT_SECRET,
            { expiresIn: "1h" },
            (err, token) => {
                if (err) {
                    console.log("❌ Error signing JWT:", err);
                    return res.status(500).send("Token generation failed.");
                } else {
                    res.send(token); // ✅ Token successfully generated
                }
            }
        );
    } catch (error) {
        console.log("❌ Registration error:", error);
        res.status(500).send("Something went wrong during registration.");
    }
};

*/


//login comapre with hash password
let login = async (req, res) => { 

     let {inp_email,inp_password} = req.body 

     let user = await User.findOne({email : inp_email })

     let isValidPSSWD = await bcrypt.compare(inp_password    , user.password)

    
    if(!isValidPSSWD){
        res.status(400).send("user Not found!!")
    }
    else{
            // res.status(200).send(user)
           
            let payload = {id :user.id}

            //jwt 
            JWT.sign(
                payload,
                process.env.JWT_SECRET,
                {
                    expiresIn:"1h"
                }, (err,token) => {
                    if(err){
                        throw err
                    }
                    else{ 
                        res.send(token)
                    }

                })
                // .catch(()=>{
                //     console.log("Error signing JWT!!");
                    
                // })

        }  

} 

// profile // need token
let profile = async (req, res) => { 

         res.status(200).send(req.user)  // req.user from validation
        // res.status(200).send("this is profile page")
  

}


// transcation // need token
let transaction = async (req, res) => { 

        res.status(200).send("this is transaction")
   

}

// whishlist // need token 
let wishlist = async (req, res) => { 

        res.status(200).send("this is wishlist")
 
}


module.exports = {
    login,
    profile,
    register,
    transaction,
    wishlist
}