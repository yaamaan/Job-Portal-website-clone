import React, { useState } from "react";
import Navbar from "../shared/Navbar";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import axios from "axios";
import { USER_API_END_POINT } from "../../../utils/apies";
import { useDispatch, useSelector } from "react-redux";
import { setLoading, setUser } from "../../../redux/authSlice";
import { store } from "../../../redux/store";
import { Loader2 } from "lucide-react";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    role: "", // default role
  });
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading } = useSelector((store) => store.auth);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    dispatch(setLoading(true));
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Add your form submission logic here

    try {
      const res = await axios.post(`${USER_API_END_POINT}/login`, formData, {
        headers: {
          "Content-Type": "application/json",
        },
        withCredentials: true,
      });
      if (res.data.success) {
        dispatch(setUser(res.data.user))
        navigate("/");
        toast.success(res.data.message);
      }
    } catch (error) {
      // Fixed catch block
      console.error("Login error:", error);
      toast.error(error.response?.data?.message || "Login failed");
    } finally {
      dispatch(setLoading(false));
    }
    setFormData({
      email: "",
      password: "",
      role: "",
    });
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <div className="flex-1 flex items-center justify-center p-4 bg-gray-50  ">
        <form
          onSubmit={handleSubmit}
          className="flex flex-col w-1/3 bg-white  p-4 rounded-md space-y-6 shadow-lg hover:shadow-xl transition-shadow duration-300
              border border-gray-200 hover:border-[#6A38C2]/30"
        >
          <h1 className="font-bold text-2xl text-gray-800 text-center">
            Login
          </h1>

          {/* Email */}
          <div className="space-y-1">
            <label className="block text-gray-700 font-medium">
              Email Address
            </label>
            <input
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full border-2 border-[#6b5c86] p-2 rounded-md focus:border-[#5b30a6] focus:ring-1 focus:ring-[#5b30a6] transition-colors cursor-text hover:cursor-black"
              type="email"
              placeholder="email"
              required
            />
          </div>

          {/* Password */}
          <div className="space-y-1">
            <label className="block text-gray-700 font-medium">Password</label>
            <input
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full border-2 border-[#6b5c86] p-2 rounded-md focus:border-[#5b30a6] focus:ring-1 focus:ring-[#5b30a6] transition-colors cursor-text hover:cursor-black"
              type="password"
              placeholder="password"
              required
            />
          </div>

          {/* Role Selection */}
          <div className="space-y-2">
            <label className="block text-gray-700 font-medium">
              Account Type
            </label>
            <div className="flex gap-10 items-center">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="role"
                  value="user"
                  checked={formData.role === "user"}
                  onChange={handleChange}
                  className="h-4 w-4 text-[#6A38C2] focus:ring-[#5b30a6] border-gray-300 cursor-pointer hover:cursor-black"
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
                  className="h-4 w-4 text-[#6A38C2] focus:ring-[#5b30a6] border-gray-300 cursor-pointer hover:cursor-black"
                />
                <span className="text-gray-700">Administrator</span>
              </label>
            </div>
          </div>

          {/* Submit Button and Login Link */}
          <div className="flex flex-col items-center space-y-2">
            {loading ? (
              <button className="w-full py-2 px-4">
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Please wait
              </button>
            ) : (
              <button
                type="submit"
                className="w-full bg-[#6A38C2] text-white py-2 px-4 rounded-md hover:bg-[#5b30a6] transition-colors font-medium cursor-pointer hover:cursor-black"
              >
                Login Account
              </button>
            )}

            <span className="text-sm text-gray-600">
              Dont have an account?{" "}
              <Link
                to="/signup"
                className="text-[#6A38C2] hover:text-[#5b30a6] font-medium cursor-pointer hover:cursor-black"
              >
                sign up
              </Link>
            </span>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
