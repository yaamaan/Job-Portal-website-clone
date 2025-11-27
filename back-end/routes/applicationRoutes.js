const express = require("express");
const { applyForJob, getApplicantJobs, getJobApplications, updateStatus } = require("../controllers/application-controller");
const { protectedRoute } = require("../middleWare/authMiddleware");
const router = express.Router();


router.post("/apply/:id",protectedRoute, applyForJob);
router.get("/getApplicantJobs",protectedRoute, getApplicantJobs);
router.get("/:id/getJobApplications",protectedRoute, getJobApplications);
router.post('/status/:id/update',protectedRoute,updateStatus)

module.exports = router;