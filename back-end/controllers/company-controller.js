const express = require("express");
const router = express.Router();
const CompanyModel = require("../models/company.js");

const { protectedRoute } = require("../middleWare/authMiddleware.js");

// ✅ Define the function before exporting it
const registerCompany = async (req, res) => {
  try {
    const { companyName, description, location, website } = req.body;

    if (!companyName) {
      return res.status(400).json({
        message: "Company name is required.",
        success: false,
      });
    }

    let existingCompany = await CompanyModel.findOne({ companyName: companyName });

    if (existingCompany) {
      return res.status(400).json({
        message: "You can't register the same company.",
        success: false,
      });
    }

    let newCompany = await CompanyModel.create({
      companyName, // Use the correct field name
      description,
      location,
      website,
      userId:  req.user?._id ||req.id,   //Use either from middleware
    });

    return res.status(201).json({
      message: "Company registered successfully.",
      company: newCompany,
      success: true,
    });

  } catch (error) {
    return res.status(500).json({
      message: "Something went wrong",
      error: error.message,
      success: false
    });
  }
};

// ✅ Now export it
module.exports = { registerCompany };

// This code defines a route for registering a company. It checks if the company name is provided,
//  ensures that the company is not already registered, and then creates a new company document in the database.
//  If successful, it returns a success message along with the newly created company data. If any errors occur,
// it returns an error message. The user ID is taken from the request object, which is populated by the authentication middleware.

module.exports.getAllCompanies = async (req, res) => {
  try {
    const userId = req.id; //  req.user?._id ||   Use either from middleware
    const companies = await CompanyModel.find().populate(
      "userId",
      "-password"
    );
    if (!companies) {
      return res.status(404).json({
        message: "No companies found",
        success: false,
      });
    }

    return res.status(200).json({
      message: "Companies fetched successfully",
      companies,
      success: true,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Something went wrong",
      error: error.message,
      success: false,
    });
  }
};

module.exports.getCompanyById = async (req, res) => {
  try {
    // const { id } = req.params;
    const companyId = req.params.id;

    const company = await CompanyModel.findById(companyId).populate(
      "userId",
      "-password"
    );

    if (!company) {
      return res.status(404).json({
        message: "Company not found",
        success: false,
      });
    }

    return res.status(200).json({
      message: "Company fetched successfully",
      company,
      success: true,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Something went wrong",
      error: error.message,
      success: false,
    });
  }
};

module.exports.updateCompany = async (req, res) => {
  try {
    const companyId = req.params.id;
    const { companyName, description, location, website, logo } = req.body;
    // Assuming logo is being uploaded as a file, you might need to handle it differently or cloudinary upload
    const file = req.file; // Assuming you're using multer for file uploads

    let update = { companyName, description, location, website };
    // Find company by ID
    let company = await CompanyModel.findByIdAndUpdate(companyId, update, {
      new: true,
    });
    if (!company) {
      return res.status(404).json({
        message: "Company not found",
        success: false,
      });
    }

    return res.status(200).json({
      message: "Company updated successfully",
      company,
      success: true,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Something went wrong",
      error: error.message,
      success: false,
    });
  }
};
