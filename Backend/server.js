const express = require("express")
const cors = require("cors")
const connectDB = require("./config/db")
const dotenv = require("dotenv")
dotenv.config()
const userRoutes = require("./routes/userRoutes")
const userRoutes = require("./routes/authRoutes")
const app = express()
connectDB()
app.use(cors())
app.use(express.json())
app.use("/api/user", authRoutes)
app.use("/api/user", userRoutes)
app.get("/api/get", (req, res) => {
    res.status(200).json({
        success: true,
        message: "ok success"
    })
})
app.listen(5000, () => {
    console.log("Server is running on port 5000")
})