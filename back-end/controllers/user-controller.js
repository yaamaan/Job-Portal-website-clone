const express = require("express");
const router = express.Router();
const userModel = require("../models/user");
const bcrypt = require("bcrypt");
const { generateToken } = require("../utils/generateToken");
const cloudinary = require('cloudinary').v2;

module.exports.registerUser = async (req, res) => {
  try {
    const { fullname, email, password, phone, role } = req.body;
    console.log(fullname, email, password, phone, role);
    if (!fullname || !email || !password || !phone || !role) {
      return res.status(400).json({
        message: "Some fileds are missing",
        success: false,
      });
    }
    let existingUser = await userModel.findOne({
      $or: [{ email }, { phone }],
    });

    if (existingUser) {
      return res.status(400).json({
        message: "User with this email or phone already exists",
        success: false,
      });
    }
    bcrypt.genSalt(10, async (err, salt) => {
      if (err) {
        return res.status(500).json({
          message: "Error generating salt",
          success: false,
        });
      }
      bcrypt.hash(password, salt, async (err, hash) => {
        if (err) {
          return res.status(500).json({
            message: "Error hashing password",
            success: false,
          });
        }
        let newUser = new userModel({
          fullname,
          email,
          password: hash,
          phone,
          role: role.toLowerCase(),
        });
        await newUser.save();
        let token = generateToken(newUser);
        res.status(201).cookie("token", token, {
          maxAge: 24 * 60 * 60 * 1000, // 1 day
          httpOnly: true,
          sameSite: "strict",
        }).json({
          message: "User created successfully",
          success: true,
        });
      });
    });
  } catch (error) {
    console.error("Error in registerUser:", error);
    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
};

module.exports.loginUser = async (req, res) => {
  try {
    const { email, password, role } = req.body;

    if (!email || !password || !role) {
      return res.status(400).json({
        message: "Something went wrong Email ,password and role  are required",
        success: false,
      });
    }

    const user = await userModel.findOne({ email });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
        success: false,
      });
    }
    // Optional: restrict login to only "user" role
    // 3. Check role match
    if (user.role !== role.toLowerCase()) {
      return res.status(403).json({
        message: `Access denied. You are registered as a "${user.role}", not "${role}"`,
        success: false,
      });
    }

    // Compare passwords
    bcrypt.compare(password, user.password, (err, result) => {
      if (err || !result) {
        return res.status(401).json({
          message: "Someething went wrong Invalid email or password",
          success: false,
        });
      }

      const token = generateToken(user);

      res
        .status(200)
        .cookie("token", token, {
          maxAge: 24 * 60 * 60 * 1000, // 1 day
          httpOnly: true,
          sameSite: "strict",
        })
        .json({
          message: `Login successful, welcome ${user.fullname}`,
          success: true,
          user: {
            _id: user._id,
            fullname: user.fullname,
            email: user.email,
            phone: user.phone,
            role: user.role,
            profile: user.profile,
          },
        });
    });
  } catch (error) {
    console.error("Error in loginUser:", error);
    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
};

module.exports.logoutUser = async (req, res) => {
  try {
    // Option 1: Send JSON response (for API logout)
    res
      .status(200)
      .clearCookie("token") // Better to use clearCookie than setting maxAge
      .json({
        message: "Logout Successful",
        success: true,
      });
    
    // OR Option 2: Redirect (for web page logout)
    // res
    //   .status(200)
    //   .clearCookie("token")
    //   .redirect("/");
    
  } catch (err) {
    console.error("Logout error:", err);
    res.status(500).json({
      message: "Logout failed",
      error: err.message,
      success: false
    });
  }
};

// module.exports.updateUserProfile = async (req, res) => {
//   try {
//     // const { id } = req.params; // User ID from route
//     const { fullname, email, phone, bio, skills } = req.body;
//     const file = req.file; // File uploaded via multer
//     // const id = req.user._id; // Assuming user ID is stored in req.user after

//     //Cloudinary upload logic here...

//     // Find the user
//     let skillsArray;
//     if (skills) {
//       skillsArray = skills.split(",").map((skill) => skill.trim());
//     }
//     // const userId = req.user?._id || req.id; // Assuming user ID is passed in the request body or as a parameter/middleware auth
//     let userId;
//     if (req.user && req.user._id) {
//       userId = req.user._id; // Get user ID from authenticated user (via middleware)
//     } else {
//       userId = req.id; // If not found, try using req.id as a fallback
//     }

//     let user = await userModel.findById(userId);
//     if (!user)
//       return res
//         .status(404)
//         .json({ message: "User not found", success: false });

//     // Update profile fields
//     if (fullname) user.fullname = fullname;
//     // user.fullname = fullname || user.fullname;
//     if (email) user.email = email;
//     // user.email = email || user.email;
//     if (phone) user.phone = phone;
//     // user.phone = phone || user.phone;
//     if (bio) user.profile.bio = bio;
//     // user.profile.bio = bio || user.profile.bio;
//     if (skills) user.profile.skills = skillsArray;
//     // user.profile.skills = skillsArray || user.profile.skills;

//     //resume comes late here..

//     await user.save();
//     user = {
//       _id: user._id,
//       fullname: user.fullname,
//       email: user.email,
//       phone: user.phone,
//       role: user.role,
//       profile: user.profile,
//     };

//     return res.status(200).json({
//       message: "Profile updated successfully",
//       //   profile: user.profile,
//       user: user,
//       success: true,
//     });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };






module.exports.updateUserProfile = async (req, res) => {
  try {
    const { fullname, email, phone, bio, skills } = req.body;
    const file = req.file;
    
    // Validate required fields
    if (!fullname || !email) {
      return res.status(400).json({
        message: "Fullname and email are required",
        success: false,
      });
    }

    const userId = req.user?._id;
    if (!userId) {
      return res.status(401).json({
        message: "Unauthorized",
        success: false,
      });
    }

    // Handle skills
    let skillsArray = [];
    if (skills) {
      skillsArray = Array.isArray(skills) 
        ? skills 
        : skills.split(",").map(skill => skill.trim());
    }

    // Prepare update object
    const update = {
      fullname,
      email,
      phone,
      "profile.bio": bio,
      "profile.skills": skillsArray,
    };


  
    // Update user
    const updatedUser = await userModel.findByIdAndUpdate(
      userId, 
      { $set: update },
      { new: true, runValidators: true }
    ).select('-password');

    if (!updatedUser) {
      return res.status(404).json({
        message: "User not found",
        success: false,
      });
    }

    return res.status(200).json({
      message: "Profile updated successfully",
      user: updatedUser,
      success: true,
    });
  } catch (error) {
    console.error("Update error:", error);
    res.status(500).json({
      message: "Profile update failed",
      error: error.message,
      success: false,
    });
  }
};