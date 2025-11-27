import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Search, Folder, User, Settings, LogOut } from "lucide-react"; // Removed User2
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { store } from "../../../redux/store";
import { toast } from "sonner";
import axios from "axios";
import { USER_API_END_POINT } from "../../../utils/apies";
import { setUser } from "../../../redux/authSlice";

const Navbar = () => {
  const { user } = useSelector((store) => store.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const logoutHandle = async () => {
    try {
      let res = await axios.get(`${USER_API_END_POINT}/logout`, {
        withCredentials: true,
      });
      if (res.data.success) {
        dispatch(setUser(null));
        navigate("/");
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message);
    }
  };

  return (
    <div className="bg-white  ">
      <div className="max-w-7xl mx-auto px-4 py-5 flex items-center justify-between">
        {/* Left - Logo */}
        <div className="text-2xl font-bold">
          Job<span className="text-[#F83001]">Portal</span>
        </div>

        {/* Right - Nav + Avatar */}
        <div className="flex items-center gap-8 font-medium">
          <ul className="flex gap-6 text-lg">
            <Link to="/">
              <li className="hover:text-[#F83001] cursor-pointer">Home</li>
            </Link>
            <Link to={`/jobs`}>
              {" "}
              <li className="hover:text-[#F83001] cursor-pointer">Job</li>
            </Link>
            <Link to={`/browse`}>
              <li className="hover:text-[#F83001] cursor-pointer">Browse</li>
            </Link>
          </ul>

          {!user ? (
            <div className="flex gap-2">
              <Link to="/login">
                <Button variant="outline">Login</Button>
              </Link>
              <Link to="/signup">
                <Button className="bg-[#6A38C2] hover:bg-[#5b30a6]" variant="">
                  SignUp
                </Button>
              </Link>
            </div>
          ) : (
            <Popover>
              <PopoverTrigger asChild>
                <Avatar className="cursor-pointer">
                  <AvatarImage src="https://github.com/shadcn.png" />
                  <AvatarFallback>CN</AvatarFallback>
                </Avatar>
              </PopoverTrigger>
              <PopoverContent className="w-72 p-4 space-y-4">
                {/* Avatar + Name */}
                <div className="flex items-center gap-3">
                  <Avatar className="w-10 h-10 cursor-pointer">
                    <AvatarImage src="https://github.com/shadcn.png" />
                    <AvatarFallback>CN</AvatarFallback>
                  </Avatar>
                  <div>
                    <h2 className="text-sm font-semibold">Muhammad Yaman</h2>
                    <p className="text-sm text-muted-foreground">
                      Lorem ipsum dolor sit amet{" "}
                    </p>
                  </div>
                </div>

                <hr />

                {/* Buttons with Icons */}
                <div className="flex flex-col space-y-1">
                  <Button
                    asChild
                    variant="link"
                    className="w-full justify-start"
                  >
                    <Link to="/profile" className="flex gap-2">
                      <User className="w-4 h-4" />
                      Profile
                    </Link>
                  </Button>
                  <Button
                    variant="link"
                    className="flex  gap-2 justify-start w-full cursor-pointer"
                  >
                    <Settings className="w-4 h-4" />
                    Settings
                  </Button>
                  <Button
                    variant="link"
                    className="flex  gap-2 justify-start w-full text-red-500 cursor-pointer"
                    onClick={logoutHandle}
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </Button>
                </div>
              </PopoverContent>
            </Popover>
          )}
          {/* Popover with Avatar */}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
