const Project = require("../models/Project");
const Team = require("../models/Team");

const createProject = async (req, res) => {
    try {
        const { teamId } = req.body;

        const team = await Team.findOne({ teamId });

        if (!team) {
            return res.status(404).json({
                message: "Selected team does not exist"
            });
        }

        const project = await Project.create(req.body);

        res.status(201).json({
            message: "Project created successfully",
            project
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getProjects = async (req, res) => {
    try {
        const projects = await Project.find();

        res.status(200).json(projects);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateProject = async (req, res) => {
    try {
        const { teamId } = req.body;

        const team = await Team.findOne({ teamId });

        if (!team) {
            return res.status(404).json({
                message: "Selected team does not exist"
            });
        }

        const project = await Project.findOneAndUpdate(
            { projectId: req.params.projectId },
            req.body,
            { new: true, runValidators: true }
        );

        if (!project) {
            return res.status(404).json({
                message: "Project not found"
            });
        }

        res.status(200).json({
            message: "Project updated successfully",
            project
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteProject = async (req, res) => {
    try {
        const project = await Project.findOneAndDelete({
            projectId: req.params.projectId
        });

        if (!project) {
            return res.status(404).json({
                message: "Project not found"
            });
        }

        res.status(200).json({
            message: "Project deleted successfully"
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createProject,
    getProjects,
    updateProject,
    deleteProject
};