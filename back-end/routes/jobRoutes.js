const express = require("express");
const {
  jobRegisteration,
  getAllJobs,
  getJobById,
  getAllAdminJobs,
} = require("../controllers/job-controller");

const { protectedRoute } = require("../middleWare/authMiddleware");

const router = express.Router();

router.post("/jobRegisteration", protectedRoute, jobRegisteration);
router.get("/getAllJobs", protectedRoute, getAllJobs);
router.get("/getJobById/:id", protectedRoute, getJobById);
router.get("/getAllAdminJobs", protectedRoute, getAllAdminJobs);
// router.put("/updateJob/:id", updateJob);
// router.delete("/deleteJob/:id", deleteJob);

module.exports = router; // ✅ correct
