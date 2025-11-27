import React, { useState } from "react";
import Navbar from "./Navbar";
import logo from "../../img/i.png";
import { FaPen, FaRegEnvelope, FaFilePdf } from "react-icons/fa";
import { FiPhone } from "react-icons/fi";
import AppliedJobs from "./ApplidJobs";
import EditProfileDialog from "./EditProfileDialog";
import { useSelector } from "react-redux";

const Profile = () => {
  const isResume = true;
  const [open, setOpen] = useState(false);
  const { user } = useSelector((store) => store.auth);

  const handleChange = () => {
    setOpen(true);
  };

  // Safely get skills array with fallback to empty array
  const skills = user?.profile?.skills || [];

  return (
    <div className="">
      <Navbar />

      {/* Profile Card */}
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md border border-gray-200 mt-6 p-6">
        {/* Header Section */}
        <div className="flex justify-between items-start">
          <div className="flex gap-4 items-center">
            <div className="h-16 w-16 rounded-full border-2 border-purple-200 overflow-hidden">
              <img
                className="w-full h-full object-cover"
                src={logo}
                alt="Profile"
              />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">
                {user?.fullname || "No name provided"}
              </h1>
              <p className="text-gray-600">
                {user?.profile?.bio || "No title provided"}
              </p>
            </div>
          </div>
          <button
            onClick={handleChange}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
            aria-label="Edit profile"
          >
            <FaPen className="h-5 w-5 text-gray-500 hover:text-blue-600" />
          </button>
        </div>

        {/* Contact Info */}
        <div className="mt-6 space-y-3">
          <div className="flex items-center gap-3 text-gray-700">
            <FaRegEnvelope className="text-blue-500" size={18} />
            <span>{user?.email || "No email provided"}</span>
          </div>
          <div className="flex items-center gap-3 text-gray-700">
            <FiPhone className="text-green-500" size={18} />
            <span>{user?.phone || "No phone number provided"}</span>
          </div>
        </div>

        {/* Skills Section */}
        <div className="mt-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-3">Skills</h2>
          {skills.length > 0 ? (
            <div
              id="ProfileSkillScroller"
              className="flex gap-2 overflow-x-auto w-full p-3 rounded-lg"
            >
              {skills.map((skill, index) => (
                <span
                  key={index}
                  className="flex-shrink-0 px-4 py-2 bg-purple-100 text-purple-800 rounded-lg hover:bg-purple-200 transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 italic">No skills added yet</p>
          )}
        </div>

            {/* 7 hr 16 min */}
        {/* Resume Section */}
        <div className="mt-4">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">Resume</h2>
          {isResume ? (
            <a
              href="/"
              className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 hover:underline"
              download
            >
              <FaFilePdf className="text-red-500" />
              <span>Download Resume</span>
            </a>
          ) : (
            <p className="text-gray-500 italic">No resume uploaded yet.</p>
          )}
        </div>
      </div>

      <div className="max-w-4xl mx-auto mt-5">
        <AppliedJobs />
      </div>

      <EditProfileDialog open={open} setOpen={setOpen} />
    </div>
  );
};

export default Profile;
