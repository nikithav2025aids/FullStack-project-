const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
    taskId: {
        type: String,
        required: true,
        unique: true
    },
    title: {
        type: String,
        required: true
    },
    description: {
        type: String
    },
    teamId: {
        type: String,
        required: true
    },
    projectId: {
        type: String,
        required: true
    },
    assignedMember: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ["Pending", "Ongoing", "Completed"],
        default: "Pending"
    }
});

module.exports = mongoose.model("Task", taskSchema);