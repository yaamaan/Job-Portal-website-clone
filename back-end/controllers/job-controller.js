const express = require("express");
const router = express.Router();
const jobModel = require("../models/job");
const { generateToken } = require("../utils/generateToken");

//Admin create jobs
module.exports.jobRegisteration = async (req, res) => {
  try {
    const {
      jobTitle,
      description,
      location,
      salary,
      companyId,
      experience,
      requirements,
      position,
      jobType,
    } = req.body;
    const userID = req.id; // Assuming user ID is available in req.id

    if (
      !jobTitle ||
      !description ||
      !location ||
      !salary ||
      !companyId ||
      !experience ||
      !requirements ||
      !position ||
      !jobType
    ) {
      return res.status(400).json({
        message: "All fields are required.",
        success: false,
      });
    }

    let existingJob = await jobModel.findOne({
      jobTitle: jobTitle,
      companyId: companyId,
    });

    if (existingJob) {
      return res.status(400).json({
        message: "Job already exists for this company.",
        success: false,
      });
    }

    let newJob = await jobModel.create({
      jobTitle: jobTitle, // Changed from 'title' to 'jobTitle'
      description: description,
      location: location,
      salary: Number(salary), // Ensure salary is a number
      experience: experience,
      requirements: Array.isArray(requirements)
        ? requirements.map((req) => req.trim())
        : requirements.split(",").map((req) => req.trim()), // Assuming requirements are comma-separated
      position: position,
      jobType: jobType, // Assuming jobType is provided in the request body
      // jobType: jobType, // Assuming jobType is provided in the request body
      createdBy: userID, // Assuming user ID is available in req.id
      companyId: companyId, // Assuming companyId is provided in the request body
    });

    return res.status(201).json({
      message: "Job registered successfully.",
      job: newJob,
      success: true,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Something went wrong",
      success: false,
    });
  }
};

//users/student
module.exports.getAllJobs = async (req, res) => {
  try {
    const keywords = req.query.keywords || "";
    const query = {
      $or: [
        { jobTitle: { $regex: keywords, $options: "i" } }, // Case-insensitive search
        { description: { $regex: keywords, $options: "i" } }, // Case-insensitive search
        // { location: { $regex: keywords, $options: 'i' } } // Case-insensitive search
      ],
    };
    const jobs = await jobModel.find(query).populate("companyId", "name"); // Populate company name
    if (!jobs || jobs.length === 0) {
      return res.status(404).json({
        message: "No jobs found.",
        success: false,
      });
    }
    return res.status(200).json({
      message: "Jobs retrieved successfully.",
      jobs: jobs,
      success: true,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Something went wrong",
      success: false,
    });
  }
};

//users
module.exports.getJobById = async (req, res) => {
  try {
    const jobId = req.params.id;
    const jobs = await jobModel
      .findById(jobId)
      .populate("companyId", "name") // Populates only the name of the company
      .sort({ createdAt: -1 });
   
    if (!jobs) {
      return res.status(404).json({
        message: "Job not found.",
        success: false,
      });
    }
    return res.status(200).json({
      message: "Job retrieved successfully.",
      job: jobs,
      success: true,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Something went wrong",
      success: false,
    });
  }
};

//how much jobs are created by admin
//admin
module,
  (exports.getAllAdminJobs = async (req, res) => {
    try {
      const adminId = req.id; // Assuming admin ID is available in req.id
      const jobs = await jobModel
        .find({ createdBy: adminId })
        .populate("companyId", "name"); // Populate company name
      if (!jobs || jobs.length === 0) {
        return res.status(404).json({
          message: "No jobs found.",
          success: false,
        });
      }
      return res.status(200).json({
        message: "Jobs retrieved successfully.",
        jobs: jobs,
        success: true,
      });
    } catch (error) {
      return res.status(500).json({
        message: "Something went wrong",
        success: false,
      });
    }
  });
