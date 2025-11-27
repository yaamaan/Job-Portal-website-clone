const express = require("express");
const router = express.Router();
const { registerUser, loginUser, logoutUser } = require("../controllers/user-controller.js");
const upload = require("../middleware/multer.js");

router.post("/register",upload.single("file") ,registerUser);
router.post("/login", loginUser);
router.get("/logout", logoutUser);

module.exports = router;
