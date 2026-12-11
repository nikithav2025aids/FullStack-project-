const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({
    projectId: {
        type: String,
        required: true,
        unique: true
    },
    projectName: {
        type: String,
        required: true
    },
    projectLeader: {
        type: String,
        required: true
    },
    teamId: {
        type: String,
        required: true
    }
});

module.exports = mongoose.model("Project", projectSchema);