const mongoose = require("mongoose");

const teamSchema = new mongoose.Schema({
    teamId: {
        type: String,
        required: true,
        unique: true
    },
    teamName: {
        type: String,
        required: true
    },
    teamLeader: {
        type: String,
        required: true
    },
    members: {
        type: [String],
        default: []
    }
});

module.exports = mongoose.model("Team", teamSchema);