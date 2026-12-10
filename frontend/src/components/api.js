import axios from "axios"

const API = axios.create({
    baseURL: window.location.hostname === "localhost"
        ? "http://localhost:5000"
        : "https://full-stack-project-8g8f.vercel.app"
})

export default API