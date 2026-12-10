const express = require("express");
const router = express.Router();

const { createTask, updateTask, deleteTask } = require("../controller/taskController");

router.post("/create", createTask);
router.put("/update/:taskId", updateTask);
router.delete("/delete/:taskId", deleteTask);

module.exports = router;