import React from "react";

const LatestJobCard = ({job}) => {
  return (
    <div className="bg-zinc-50 p-6 rounded-lg shadow-sm border border-zinc-200 hover:shadow-md transition-shadow">
      <div className="space-y-4">
        <div>
          <h1 className="font-bold text-lg">{job?.companyId?.name}</h1>
          <p className="text-zinc-600 text-sm">Pakistan</p>
        </div>
        <div>
          <h1 className="font-semibold text-zinc-800">{job?.jobTitle}</h1>
          <p className="text-zinc-500 mt-1">
            {job?.description}
          </p>
        </div>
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
      </div>
    </div>
  );
};

export default LatestJobCard;