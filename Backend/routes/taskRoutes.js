const express = require("express");
const router = express.Router();

const { createTask, updateTask, deleteTask , getTasks} = require("../controller/taskController");

router.post("/create", createTask);
router.put("/update/:taskId", updateTask);
router.delete("/delete/:taskId", deleteTask);
router.get("/all", getTasks);

module.exports = router;