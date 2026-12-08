const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        minlength: [3, "Name must contain at least 3 characters"]
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: true,
        minlength: [8, "Password must contain at least 8 characters"]
    },
    age: {
        type: Number,
        required: true,
        min: [18, "Age must be at least 18"]
    },
    role: {
        type: String,
        default: "user"
    },
    profilePhotoKey: {
        type: String,
        default: null
}
    
});

module.exports = mongoose.model("User",userSchema);
