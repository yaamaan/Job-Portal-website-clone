import React from "react";
import LatestJobCard from "./LatestJobCard";
import { useSelector } from "react-redux";

const LatestJobs = () => {
  const randomJobs = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  const { allJobs } = useSelector((store) => store.job);
  return (
    <div className="max-w-7xl mx-auto my-3">
      <h1 className="text-4xl font-bold text-[#5B30A6]">
        Latest & Top <span className="text-black">Job Opening</span>
      </h1>
      <div className="grid grid-cols-3 my-3 gap-3">
        {
          allJobs.length >=0 ? allJobs?.slice(0, 6).map((job) => (
          <LatestJobCard key={job._id} job={job} />
        )): <span>No job availble</span>
      } 
      </div>
    </div>
  );
};

export default LatestJobs;
