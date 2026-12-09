const express = require("express")
const cors = require("cors")
const connectDB = require("./config/db")
const dotenv = require("dotenv")
dotenv.config()
connectDB()
const userRoutes = require("./routes/userRoutes")
const authRoutes = require("./routes/authRoutes")
const errormiddleware = require("./middleware/errormiddleware")
const limiter = require("./middleware/ratelimitting")
const app = express()
app.set('trust proxy', 1);

const allowedorigins = [ "http://localhost:5173",
    "https://full-stack-project-2xz2.vercel.app" ]

const corsOption = {
    origin: function(origin,callback) {
        if(!origin) {
            return callback(null,true)
        }
        if(allowedorigins.includes(origin)) {
            callback(null,true);
        } else {
            callback(new Error("Not allowed by cors"))
        }
    },
    methods : ["GET","POST","PUT","DELETE","PATCH"],
    allowedHeaders: ["Content-Type", "Authorization"]
}
 
app.use(cors(corsOption))
app.use(express.json())

app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Backend is running successfully"
    })
})

app.use(limiter)
app.use("/api/auth",limiter, authRoutes)
app.use("/api/user",limiter, userRoutes)
app.use(errormiddleware)

app.listen(5000, () => {
    console.log("Server is running on port 5000")
})