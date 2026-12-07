const express = require("express")
const router = express.Router();


const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");

const { getusers , getuserbyId, updateuserprofile } = require("../controller/userController");


router.get("/getUsers",
    authmiddleware,
    authorizedrole("admin"),
    getusers
)

router.get("/getuserbyId",
    authmiddleware,
    getuserbyId
)

router.patch("/updateuser",authmiddleware,authorizedrole("admin"),updateuserprofile)
module.exports = router;