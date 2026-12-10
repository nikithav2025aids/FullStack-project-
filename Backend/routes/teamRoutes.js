const express = require("express");
const router = express.Router();

const { createTeam, getTeams, updateTeam, deleteTeam } = require("../controller/teamController");

router.post("/create", createTeam);
router.get("/all", getTeams);
router.put("/update/:teamId", updateTeam);
router.delete("/delete/:teamId", deleteTeam);

module.exports = router;