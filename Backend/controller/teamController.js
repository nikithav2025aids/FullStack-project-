const Team = require("../models/Team");


const createTeam = async (req, res) => {
    try {
        const team = await Team.create(req.body);
        res.status(201).json({ message: "Team created successfully", team });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


const getTeams = async (req, res) => {
    try {
        const teams = await Team.find();
        res.status(200).json(teams);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateTeam = async (req, res) => {
    try {
        const team = await Team.findOneAndUpdate(
            { teamId: req.params.teamId },
            req.body,
            { new: true }
        );

        if (!team) {
            return res.status(404).json({ message: "Team not found" });
        }

        res.status(200).json({ message: "Team updated successfully", team });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteTeam = async (req, res) => {
    try {
        const team = await Team.findOneAndDelete({
            teamId: req.params.teamId
        });

        if (!team) {
            return res.status(404).json({ message: "Team not found" });
        }

        res.status(200).json({ message: "Team deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createTeam, getTeams, updateTeam, deleteTeam };