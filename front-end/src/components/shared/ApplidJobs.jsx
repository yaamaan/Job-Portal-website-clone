import React from "react";
import { FaCheckCircle, FaHourglassHalf, FaTimesCircle, FaChevronRight } from "react-icons/fa";

const AppliedJobs = () => {
  // Sample job data
  const appliedJobs = [
    {
      id: 1,
      date: "2023-10-15",
      role: "Frontend Developer",
      company: "TechCorp Inc.",
      location: "San Francisco, CA",
      status: "Accepted",
    },
    {
      id: 2,
      date: "2023-10-10",
      role: "UI/UX Designer",
      company: "DesignHub LLC",
      location: "Remote",
      status: "Pending",
    },
    {
      id: 3,
      date: "2023-10-05",
      role: "Fullstack Engineer",
      company: "WebSolutions Co.",
      location: "New York, NY",
      status: "Rejected",
    },
    {
      id: 4,
      date: "2023-10-05",
      role: "Fullstack Engineer",
      company: "WebSolutions Co.",
      location: "New York, NY",
      status: "Pending",
    },
    // Add more jobs as needed
  ];

  const StatusBadge = ({ status }) => {
    const statusConfig = {
      Accepted: {
        icon: <FaCheckCircle className="mr-1" />,
        style: "bg-green-100 text-green-800",
      },
      Pending: {
        icon: <FaHourglassHalf className="mr-1" />,
        style: "bg-yellow-100 text-yellow-800",
      },
      Rejected: {
        icon: <FaTimesCircle className="mr-1" />,
        style: "bg-red-100 text-red-800",
      },
    };

    return (
      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${statusConfig[status].style}`}>
        {statusConfig[status].icon}
        {status}
      </span>
    );
  };

  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200 h-[500px] flex flex-col">
      {/* Fixed Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-800">Applied Jobs</h2>
          <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
            View All
          </button>
        </div>
      </div>

      {/* Scrollable Content */}
      <div id="AppliedJobScroller" className="flex-1 overflow-y-auto p-6 space-y-4">
        {appliedJobs.map((job) => (
          <div key={job.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-semibold text-lg text-gray-800">{job.role}</h3>
                <p className="text-gray-600">{job.company} • {job.location}</p>
              </div>
              <StatusBadge status={job.status} />
            </div>

            <div className="flex justify-between items-center mt-4">
              <span className="text-sm text-gray-500">
                Applied on {new Date(job.date).toLocaleDateString()}
              </span>
              <button className="text-blue-600 hover:text-blue-800 flex items-center">
                Details <FaChevronRight className="ml-1" size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AppliedJobs;