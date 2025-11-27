const jobModel = require("../models/job");
const applicationModel = require("../models/application");
const application = require("../models/application");

module.exports.applyForJob = async (req, res) => {
  try {
    const userId = req.id;
    const jobId = req.params.id;

    if (!jobId) {
      return res.status(400).json({
        message: "Job ID is required",
        success: false,
      });
    }

    // Check if the user has already applied
    const existingApplication = await applicationModel.findOne({
      job: jobId,
      applicant: userId,
    });

    if (existingApplication) {
      return res.status(400).json({
        message: "You have already applied for this job",
        success: false,
      });
    }

    // Check if the job exists
    const job = await jobModel.findById(jobId);
    if (!job) {
      return res.status(404).json({
        message: "Job not found",
        success: false,
      });
    }

    // Create a new application
    const newApplication = await applicationModel.create({
      job: jobId,
      applicant: userId,
    });

    // Add application ID to job's applications array
    job.application.push(newApplication._id);
    await job.save();

    return res.status(201).json({
      message: "Application submitted successfully",
      success: true,
      application: newApplication,
    });
  } catch (error) {
    console.error("Error applying for job:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

module.exports.getApplicantJobs = async (req, res) => {
  try {
    const userId = req.id;

    const applications = await applicationModel
      .find({ applicant: userId })
      .populate({
        path: "job",
        options: { sort: { createdAt: -1 } }, // ✅ corrected 'options'
        populate: {
          path: "companyId",
          options: { sort: { createdAt: -1 } }, // ✅ corrected 'options'
        },
      })
      .sort({ createdAt: -1 }); // sort applications list too

    // Extract job info
    if (!applications) {
      return res.status(404).json({
        message: "No applications found for this user",
        success: false,
      });
    }

    return res.status(200).json({
      message: "Jobs applied by user fetched successfully",
      success: true,
      jobs: applications,
    });
  } catch (error) {
    console.error("Error fetching applicant jobs:", error);
    res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
};

module.exports.getJobApplications = async (req, res) => {
  try {
    const jobId = req.params.id;

    if (!jobId) {
      return res.status(400).json({
        message: "Job ID is required",
        success: false,
      });
    }

    // Find the job and populate its applications
    const job = await jobModel.findById(jobId).populate({
      path: "application",
      options: { sort: { createdAt: -1 } },
      populate: {
        path: "applicant",
        options: { sort: { createdAt: -1 } }, // Sort applications by creation date
      },
    });
    if (!job) {
      return res.status(404).json({
        message: "Job not found",
        success: false,
      });
    }
    return res.status(200).json({
      message: "Job applications fetched successfully",
      success: true,
      job: job,
    });
  } catch (error) {
    console.error("Error fetching job applications:", error);
    res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
};

module.exports.updateStatus = async (req, res) => {
  try {
    const applicationId = req.params.id;
    
    if (!req.body || !req.body.status) {
      return res.status(400).json({
        message: "Status is required in request body.",
        success: false,
      });
    }

    let status = req.body.status.toLowerCase();

    if (status !== "pending" && status !== "accepted" && status !== "rejected") {
      return res.status(400).json({
        message: "Status must be 'pending', 'accepted', or 'rejected'.",
        success: false,
      });
    }

    const updatedApplication = await applicationModel.findOneAndUpdate(
      { _id: applicationId },
      { status },
      { new: true }
    );

    if (!updatedApplication) {
      return res.status(404).json({
        message: "Application not found.",
        success: false,
      });
    }

    return res.status(200).json({
      message: "Application status updated successfully.",
      success: true,
      application: updatedApplication,
    });

  } catch (error) {
    console.error("Error updating status:", error);
    res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
};
