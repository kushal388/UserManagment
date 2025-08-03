const express = require("express")
const dotenv = require("dotenv")
const useRoutes = require("./routes/userRoutes")
const connectDB = require("./config/database")

const app = express()

dotenv.config()
const PORT = process.env.PORT || 3000;

app.use(express.json()) // to handle req body

connectDB()

app.use(`/api/users` , useRoutes)




app.listen(PORT , ()=> {console.log(`server running on http://localhost:${PORT}`)})