const express = require("express");
const router = express.Router();
const { updateUserProfile } = require("../controllers/user-controller.js");
const { protectedRoute } = require("../middleWare/authMiddleware.js");
const multer = require('multer');
const upload = multer(); // Fo
// You can add middleware here to protect route
router.post("/update", protectedRoute , upload.single('file'),updateUserProfile); // Assuming user ID is extracted from token

module.exports = router;
