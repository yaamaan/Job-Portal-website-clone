import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useDispatch, useSelector } from "react-redux";
import { USERPROFILE_API_END_POINT } from "../../../utils/apies";
import { toast } from "sonner";
import axios from "axios";
import { setUser } from "../../../redux/authSlice";
// import { CloudDownload } from "lucide-react";

const EditProfileDialog = ({ open, setOpen }) => {
  const [loading, setLoading] = useState(false);
  const { user } = useSelector((store) => store.auth);
  const dispatch = useDispatch();

  const [input, setInput] = useState({
    fullname: user?.fullname,
    email: user?.email,
    phone: user?.phone,
    bio: user?.profile?.bio,
    skills: user?.profile?.skills || [],
    file: user?.profile?.resume,
  });

  const changeEventHandle = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const fileChangeHandle = (e) => {
    const file = e.target.files?.[0];
    setInput({ ...input, file });
  };

  const submitHandle = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();
    // Ensure all fields are added, even if empty
    formData.append("fullname", input.fullname || "");
    formData.append("email", input.email || "");
    formData.append("bio", input.bio || "");
    formData.append("skills", input.skills?.join(",") || "");
    formData.append("phone", input.phone || "");

    if (input.file) {
      formData.append("file", input.file);
    }

    try {
      const res = await axios.post(
        `${USERPROFILE_API_END_POINT}/update`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
          withCredentials: true,
        }
      );

      if (res.data.success) {
        dispatch(setUser(res.data.user));
        toast.success(res.data.message);
      }
    } catch (error) {
      console.error("Update error:", error.response?.data || error);
      toast.error(error.response?.data?.message || "Profile update failed");
    } finally {
      console.log(input);
      setLoading(false);
      setOpen(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">Edit Profile</Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Update Your Profile</DialogTitle>
          <DialogDescription>
            Change your name, contact info, skills, and upload resume.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={submitHandle} className="space-y-4">
          {/* Full Name */}
          <div className="grid grid-cols-4 items-center gap-4">
            <label htmlFor="fullname" className="text-right font-medium">
              Name
            </label>
            <input
              id="fullname"
              name="fullname"
              type="text"
              value={input.fullname}
              onChange={changeEventHandle}
              className="col-span-3 border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your full name"
            />
          </div>

          {/* Email */}
          <div className="grid grid-cols-4 items-center gap-4">
            <label htmlFor="email" className="text-right font-medium">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={input.email}
              onChange={changeEventHandle}
              className="col-span-3 border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="you@example.com"
            />
          </div>

          {/* Skills */}
          <div className="grid grid-cols-4 items-center gap-4">
            <label htmlFor="skills" className="text-right font-medium">
              Skills
            </label>
            <input
              id="skills"
              name="skills"
              type="text"
              value={input.skills.join(", ")}
              onChange={(e) =>
                setInput({
                  ...input,
                  skills: e.target.value.split(",").map((s) => s.trim()),
                })
              }
              className="col-span-3 border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g. React, Node.js"
            />
          </div>

          {/* Phone Number */}
          <div className="grid grid-cols-4 items-center gap-4">
            <label htmlFor="phone" className="text-right font-medium">
              Number
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              value={input.phone}
              onChange={changeEventHandle}
              className="col-span-3 border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="+92 123 4567890"
            />
          </div>

          {/* Bio */}
          <div className="grid grid-cols-4 items-center gap-4">
            <label htmlFor="bio" className="text-right font-medium">
              Bio
            </label>
            <input
              id="bio"
              name="bio"
              type="text"
              value={input.bio}
              onChange={changeEventHandle}
              className="col-span-3 border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Brief intro about yourself"
            />
          </div>

          {/* Resume Upload */}
          <div className="grid grid-cols-4 items-center gap-4">
            <label htmlFor="file" className="text-right font-medium">
              Resume
            </label>
            <input
              id="file"
              name="file"
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={fileChangeHandle}
              className="col-span-3"
            />
          </div>

          {/* Submit Button */}
          <DialogFooter>
            <button
              type="submit"
              className={`w-full py-2 px-4 rounded-md font-medium ${
                loading
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-[#6A38C2] text-white hover:bg-[#5b30a6] transition-colors"
              }`}
              disabled={loading}
            >
              {loading ? "Please wait..." : "Save Changes"}
            </button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EditProfileDialog;
