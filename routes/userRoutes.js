const express = require("express")

const router = express.Router()

const verify_token = require("../middleware/verification")



const {login, register , profile, transaction, wishlist } = require("../controllers/userController")

// moved to controllers -> userController.js
// let profile = (req, res) => { res.send("this is profile page")} 
// let register = (req, res) => { res.send("this is register page")} 
// let login = (req, res) => { res.send("this is login page")} 


//  this are get request
// router.get("/register", register)
// router.get("/login", login)
// router.get("/profile", profile)



router.post("/register", register)
router.get("/login", login)



router.get("/profile", verify_token ,profile)
router.get("/transaction", verify_token,  transaction)
router.get("/wishlist", verify_token ,wishlist)
// added middleware to profile , trancation ,whishlist


module.exports = router;


