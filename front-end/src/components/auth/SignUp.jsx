
import { toast } from "sonner";
import React, { useState } from "react";
import Navbar from "../shared/Navbar";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { USER_API_END_POINT } from "../../../utils/apies";
import { useDispatch, useSelector } from "react-redux";
import { store } from "../../../redux/store";
import { setLoading } from "../../../redux/authSlice";
import { Loader } from "lucide-react";


const SignUp = () => {
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    phone: "",
    password: "",
    role: "",
    profile:""
  });
  const navigate= useNavigate();
  const dispatch= useDispatch();
  const {loading}= useSelector(store=>store.auth)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    dispatch(setLoading(true));
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Add your form submission logic here
    const formDataa = new FormData();
    formDataa.append("fullname", formData.fullname);
    formDataa.append("email", formData.email);
    formDataa.append("phone", formData.phone);
    formDataa.append("password", formData.password);
    formDataa.append("role", formData.role);
    if (formData.file) {
      formDataa.append("file", formData.file);
    }

    try {
      const res = await axios.post(`${USER_API_END_POINT}/register`, formDataa,{
        headers:{
            "Content-Type": "multipart/form-data"
        },
        withCredentials: true, 
      });
      if(res.data.success){
        navigate('/login')
        toast.success(res.data.message)
      }
    } catch (error) {  // Fixed catch block
    console.error("Registration error:", error);
    toast.error(error.response?.data?.message || "Registration failed");
  } finally{
    dispatch(setLoading(false));
  }
    setFormData({
      fullname: "",
      email: "",
      phone: "",
      password: "",
      role: "",
      profile: "",
    });
  };
  const changeHandleFile = (e) => {
    setFormData({ ...formData, file: e.target.files?.[0] });
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Navbar />

      <div className="flex-1 flex items-center justify-center p-2">
        <form
          onSubmit={handleSubmit}
          className="flex flex-col w-1/3 bg-white  p-4 rounded-md space-y-6 shadow-lg hover:shadow-xl transition-shadow duration-300
              border border-gray-200 hover:border-[#6A38C2]/30"
        >
          <h1 className="font-bold text-2xl text-gray-800 text-center mb-2">
            Create Account
          </h1>

          {/* Profile Image Upload */}
          <div className="mb-2 flex items-center justify-between">
            <label className="block text-gray-700 font-medium">
              Profile Image
            </label>
            <div className="relative">
              <input
                name="profileName"
                onChange={changeHandleFile}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                type="file"
                accept="image/*"
              />
              <button
                type="button"
                className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-md text-sm font-medium transition-colors"
              >
                {formData.profileImage ? "Change" : "Upload"}
              </button>
            </div>
          </div>

          {/* Fullname */}
          <div className="mb-4">
            <label className="block text-gray-700 font-medium mb-1">
              Full Name
            </label>
            <input
              name="fullname"
              value={formData.fullname}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
              type="text"
              placeholder="John Doe"
              required
            />
          </div>

          {/* Email */}
          <div className="mb-4">
            <label className="block text-gray-700 font-medium mb-1">
              Email Address
            </label>
            <input
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
              type="email"
              placeholder="example@gmail.com"
              required
            />
          </div>

          {/* Phone Number */}
          <div className="mb-4">
            <label className="block text-gray-700 font-medium mb-1">
              Phone Number
            </label>
            <input
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
              type="tel"
              placeholder="92033xxxxx"
              required
            />
          </div>

          {/* Password */}
          <div className="mb-4">
            <label className="block text-gray-700 font-medium mb-1">
              Password
            </label>
            <input
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
              type="password"
              placeholder="At least 8 characters"
              required
            />
          </div>

          {/* Role Selection */}
          <div className="mb-2">
            <label className="block text-gray-700 font-medium mb-2">
              Account Type
            </label>
            <div className="flex gap-4">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="role"
                  value="user"
                  checked={formData.role === "user"}
                  onChange={handleChange}
                  className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300"
                />
                <span className="text-gray-700">Regular User</span>
              </label>
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="role"
                  value="admin"
                  checked={formData.role === "admin"}
                  onChange={handleChange}
                  className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300"
                />
                <span className="text-gray-700">Administrator</span>
              </label>
            </div>
          </div>

          {/* Submit Button */}
         {loading ? (
              <button className="w-full py-2 px-4">
                <Loader className="mr-2 h-4 w-4 animate-spin" />
                Please wait
              </button>
            ) : (
              <button
                type="submit"
                className="w-full bg-[#6A38C2] text-white py-2 px-4 rounded-md hover:bg-[#5b30a6] transition-colors font-medium cursor-pointer hover:cursor-black"
              >
                SignUp Account
              </button>
            )}

          {/* Login Link */}
          <div className="text-center text-sm text-gray-600">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-medium text-purple-600 hover:text-purple-500"
            >
              Login here
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SignUp;
