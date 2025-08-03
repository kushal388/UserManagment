const mongoose = require("mongoose")

let connectDB = async () =>{
    await mongoose.connect(process.env.MONGO_URL)
    .then(()=> console.log("connected to mongo DB"))
    .catch(() => console.log("failed to connect DB"))
}

module.exports = connectDB