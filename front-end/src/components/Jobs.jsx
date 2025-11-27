import React from "react";
import Navbar from "./shared/Navbar";
import FilterCard from "./shared/FilterCard";
import JobCard from "./shared/JobCard";
import { SpaceIcon } from "lucide-react";
import { useSelector } from "react-redux";
import { store } from "../../redux/store";

const Jobs = () => {
  const randomJobs = [1, 2, 3, 4, 5, 6, 3,];
  const {allJobs}= useSelector(store=> store.job)
  return (
    <div>
      <Navbar />
      <div className="max-w-7xl mx-auto">
        <div className="flex gap-5 rounded-md ">
          <div className="w-20%">
            <FilterCard />
          </div>

          {randomJobs.length <= 0 ? (
            <span>No job found</span>
          ) : (
            <div
              id="jobScroller"
              className="flex-1  h-[88vh] rounded-md overflow-y-auto pb-5"
            >
              <div className="grid grid-cols-3 gap-4">
                {allJobs?.map((job) => (
                  <JobCard  job={job} key={job._id}/>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Jobs;
