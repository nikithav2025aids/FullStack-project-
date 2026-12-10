const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
    taskId: {
        type: String,
        required: true,
        unique: true
    },
    userId: {
        type: String,
        required: true

    },
     title: {
        type: String,
        required: true
    },
    description: {
        type: String
    },
    status: {
        type: String,
        default: "Pending"
    }
});

module.exports = mongoose.model("Task",taskSchema);