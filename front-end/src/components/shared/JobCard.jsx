import React from "react";
import CustomButton from "./CustomButton";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import bookmarkIcon from "../../img/bookmark.png"; // Correct import
import { BookMarked } from "lucide-react";
import companyIcon from "../../img/i.png";
import { useNavigate } from "react-router-dom";

const JobCard = ({job}) => {
  const navigate= useNavigate();
  // const JobId='djasndkajsjdk';
  const time = (mongodbTime) => {
  if (!mongodbTime) return 'Recently'; // Handle undefined/null case
  
  const createdAt = new Date(mongodbTime);
  const currentTime = new Date();
  
  // Calculate difference in milliseconds
  const timeDiff = currentTime - createdAt;
  
  // Convert milliseconds to days
  const daysDiff = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
  
  if (daysDiff === 0) {
    // If less than 24 hours, show hours
    const hoursDiff = Math.floor(timeDiff / (1000 * 60 * 60));
    if (hoursDiff === 0) {
      // If less than 1 hour, show minutes
      const minutesDiff = Math.floor(timeDiff / (1000 * 60));
      return `${minutesDiff} minute${minutesDiff !== 1 ? 's' : ''} ago`;
    }
    return `${hoursDiff} hour${hoursDiff !== 1 ? 's' : ''} ago`;
  } else if (daysDiff === 1) {
    return 'Yesterday';
  } else {
    return `${daysDiff} days ago`;
  }
}
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-center">
        <span className="text-sm text-gray-500">{time(job?.createdAt)}</span>

        <CustomButton
          variant="outline"
          size="small"
          className=" hover:bg-gray-100 flex items-center gap-2"
        >
          <BookMarked />
        </CustomButton>
      </div>

      <div className="flex gap-2">
        <CustomButton variant="outline" className="h-12 w-12">
         
          {/* Adjusted size here */}
          <Avatar className="h-10 w-10">
          
            {/* Explicit size for Avatar */}
            <AvatarImage src={companyIcon} />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
        </CustomButton>
        <div className="mb-4">
          <p className="text-gray-900 font-bold">{job?.companyId?.name}</p>
          <h1 className="text-gray-400">Pakistan</h1>
        </div>
      </div>

      <div className="space-y-2">
        <div>
          <h3 className="font-semibold text-lg">{job?.jobTitle}</h3>
        </div>
        <p className="text-gray-700">
          {job?.description}
        </p>
        {/* <p className="text-sm text-gray-500 mt-2">Location / Remote</p> */}
        <div className="flex flex-wrap gap-2 pt-2">
          {/* Badge 1 - Positions */}
          <button className="bg-purple-100 hover:bg-purple-200 text-purple-800 text-xs px-3 py-1 rounded-full">
            {job?.position}-positions
          </button>
          {/* Badge 2 - Job Type */}
          <button className="bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs px-3 py-1 rounded-full">
            {job?.jobType}
          </button>
          {/* Badge 3 - Job Type */}
          <button className="bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs px-3 py-1 rounded-full">
            {job?.salary}
          </button>
        </div>
        <div className="flex gap-10 mt-4">
        <button onClick={()=>(navigate(`/jobs/description/${job?._id}`))} className="bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs px-3 py-3 rounded-md">
            details
          </button>
          <button className="bg-purple-400   hover:bg-purple-200 hover:text-black text-white text-xs px-3 py-3 rounded-md">
            Save for later
          </button>
      
      </div>
      </div>
      
       
    </div>
  );
};

export default JobCard;
