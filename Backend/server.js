const express = require("express")
const cors = require("cors")
const connectDB = require("./config/db")
const dotenv = require("dotenv")

dotenv.config()
connectDB()

const userRoutes = require("./routes/userRoutes")
const authRoutes = require("./routes/authRoutes")
const taskRoutes = require("./routes/taskRoutes")
const teamRoutes = require("./routes/teamRoutes")
const projectRoutes = require("./routes/projectRoutes")
const errormiddleware = require("./middleware/errormiddleware")
const limiter = require("./middleware/ratelimitting")

const app = express()

app.set("trust proxy", 1)

const allowedorigins = [
    "http://localhost:5173",
    "https://full-stack-project-one-gamma.vercel.app"
]

const corsOption = {
    origin: function(origin, callback) {
        if (!origin || allowedorigins.includes(origin)) {
            callback(null, true)
        } else {
            callback(new Error("Not allowed by cors"))
        }
    },
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}

app.use(cors(corsOption))
app.use(express.json())

app.use(limiter)

app.use("/api/auth", authRoutes)
app.use("/api/user", userRoutes)
app.use("/api/tasks", taskRoutes)
app.use("/api/team", teamRoutes)
app.use("/api/projects", projectRoutes)
app.use(errormiddleware)

app.listen(5000, () => {
    console.log("Server is running on port 5000")
})