const Task = require("../models/Task");
const Team = require("../models/Team");
const Project = require("../models/Project");

// VALIDATE TEAM, PROJECT AND MEMBER
const validateAssignment = async (teamId, projectId, assignedMember) => {
    const team = await Team.findOne({ teamId });

    if (!team) {
        return "Team not found";
    }

    const project = await Project.findOne({ projectId, teamId });

    if (!project) {
        return "Selected project does not belong to this team";
    }

    if (!team.members.includes(assignedMember)) {
        return "Selected member does not belong to this team";
    }

    return null;
};

// CREATE TASK
const createTask = async (req, res) => {
    try {
        const { teamId, projectId, assignedMember } = req.body;

        const error = await validateAssignment(teamId, projectId, assignedMember);

        if (error) {
            return res.status(400).json({ message: error });
        }

        const task = await Task.create(req.body);

        res.status(201).json({
            message: "Task created successfully",
            task
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET ALL TASKS
const getTasks = async (req, res) => {
    try {
        const tasks = await Task.find();
        res.status(200).json(tasks);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// UPDATE TASK
const updateTask = async (req, res) => {
    try {
        const { teamId, projectId, assignedMember } = req.body;

        const error = await validateAssignment(teamId, projectId, assignedMember);

        if (error) {
            return res.status(400).json({ message: error });
        }

        const task = await Task.findOneAndUpdate(
            { taskId: req.params.taskId },
            req.body,
            { new: true, runValidators: true }
        );

        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }

        res.status(200).json({
            message: "Task updated successfully",
            task
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// DELETE TASK
const deleteTask = async (req, res) => {
    try {
        const task = await Task.findOneAndDelete({
            taskId: req.params.taskId
        });

        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }

        res.status(200).json({
            message: "Task deleted successfully"
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createTask,
    getTasks,
    updateTask,
    deleteTask
};