const express = require("express");
const router = express.Router();

const { createProject, getProjects, updateProject, deleteProject } = require("../controller/projectController");

router.post("/create", createProject);
router.get("/all", getProjects);
router.put("/update/:projectId", updateProject);
router.delete("/delete/:projectId", deleteProject);

module.exports = router;