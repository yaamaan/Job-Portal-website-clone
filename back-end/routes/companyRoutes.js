const express = require("express");
const { registerCompany, getAllCompanies, getCompanyById, updateCompany } = require("../controllers/company-controller");
const { protectedRoute } = require("../middleWare/authMiddleware");
const router = express.Router();


router.post("/registerCompany",protectedRoute ,registerCompany);
router.get("/getAllCompanies", protectedRoute ,getAllCompanies); // Assuming you have a function to get all companies);
router.get("/getCompanyById/:id",protectedRoute ,getCompanyById);// Assuming you have a function to get company by ID
router.post("/updateCompany/:id", protectedRoute ,updateCompany); 

module.exports = router;
