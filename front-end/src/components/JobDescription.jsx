import React, { useEffect, useState } from 'react';
import { 
  FaMapMarkerAlt, 
  FaClock, 
  FaUserFriends, 
  FaCalendarAlt, 
  FaCheck,
  FaUserTie
} from 'react-icons/fa';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { APPLYJOB_API_END_POINT, jOB_API_END_POINT } from '../../utils/apies';
import { setSingleJob } from '../../redux/jobSlice';

const JobDescription = () => {
  const [loading, setLoading] = useState(true);
  const [applyLoading, setApplyLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isApplied, setIsApplied] = useState(false);
  
  const params = useParams();
  const jobId = params.id;
  
  const dispatch = useDispatch();
  const { singleJob } = useSelector(store => store.job);
  const { user } = useSelector(store => store.auth);

  useEffect(() => {
    const checkApplicationStatus = () => {
      if (singleJob?.application && user?._id) {
        const applied = singleJob.application.some(app => app.applicant === user._id);
        setIsApplied(applied);
      }
    };
    checkApplicationStatus();
  }, [singleJob, user]);

  useEffect(() => {
    const fetchSingleJob = async () => {
      try {
        setLoading(true);
        setError(null);
        const { data } = await axios.get(
          `${jOB_API_END_POINT}/getJobById/${jobId}`,
          { withCredentials: true }
        );

        if (data.success) {
          dispatch(setSingleJob(data.job));
        } else {
          setError(data.message || "Failed to fetch job details");
        }
      } catch (error) {
        setError(error.response?.data?.message || "Error fetching job details");
      } finally {
        setLoading(false);
      }
    };

    if (jobId) fetchSingleJob();
  }, [jobId, dispatch]);

  const handleApply = async () => {
    try {
      if (!user) {
        setError("Please login to apply for this job");
        return;
      }

      setApplyLoading(true);
      setError(null);

      const { data } = await axios.post(
        `${APPLYJOB_API_END_POINT}/apply/${jobId}`,
        {},
        { 
          withCredentials: true,
          headers: {
            'Content-Type': 'application/json'
          }
        }
      );

      if (data.success) {
        setIsApplied(true);
        // Refresh job data
        const { data: jobData } = await axios.get(
          `${jOB_API_END_POINT}/getJobById/${jobId}`,
          { withCredentials: true }
        );
        dispatch(setSingleJob(jobData.job));
      } else {
        setError(data.message || "Failed to apply for job");
      }
    } catch (error) {
      console.error("Application error:", error);
      setError(
        error.response?.data?.message || 
        error.message || 
        "An error occurred while applying. Please try again."
      );
    } finally {
      setApplyLoading(false);
    }
  };

  if (loading) return <div className="flex justify-center items-center h-64">Loading job details...</div>;
  if (error) return <div className="text-red-500 p-4 text-center">Error: {error}</div>;

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden transition-all hover:shadow-xl max-w-9xl mx-auto">
      {/* Header with Gradient */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-500 p-6 text-white">
        <h1 className="text-2xl font-bold">{singleJob?.jobTitle || 'Job Title'}</h1>
        <p className="text-sm opacity-90 mt-1">{singleJob?.companyId?.name}</p>
      </div>

      {/* Main Content */}
      <div className="p-6">
        {/* Interactive Badges */}
        <div className="flex flex-wrap gap-3 mb-6">
          <div className="flex items-center gap-2 px-4 py-2 bg-indigo-100 text-indigo-800 rounded-full text-sm font-semibold">
            <FaUserTie className="text-indigo-600" />
            {singleJob?.position || 'N/A'}
          </div>
          
          <div className={`px-4 py-2 rounded-full text-sm font-semibold ${
            singleJob?.jobType === 'Full Time' 
              ? 'bg-emerald-100 text-emerald-800' 
              : 'bg-amber-100 text-amber-800'
          }`}>
            {singleJob?.jobType || 'N/A'}
          </div>
          
          <div className="px-4 py-2 bg-rose-100 text-rose-800 rounded-full text-sm font-semibold">
            {singleJob?.salary ? `$${singleJob.salary.toLocaleString()}` : 'N/A'}
          </div>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-50 rounded-full">
              <FaMapMarkerAlt className="text-blue-600" />
            </div>
            <div>
              <p className="text-xs text-gray-500">Location</p>
              <p className="font-medium">{singleJob?.location || 'N/A'}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-50 rounded-full">
              <FaClock className="text-purple-600" />
            </div>
            <div>
              <p className="text-xs text-gray-500">Experience</p>
              <p className="font-medium">{singleJob?.experience || 'N/A'}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-50 rounded-full">
              <FaUserFriends className="text-green-600" />
            </div>
            <div>
              <p className="text-xs text-gray-500">Applicants</p>
              <p className="font-medium">{singleJob?.application?.length || 0}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-50 rounded-full">
              <FaCalendarAlt className="text-amber-600" />
            </div>
            <div>
              <p className="text-xs text-gray-500">Posted</p>
              <p className="font-medium">
                {singleJob?.createdAt ? new Date(singleJob.createdAt).toLocaleDateString() : 'N/A'}
              </p>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">About the Role</h3>
          <p className="text-gray-600 leading-relaxed whitespace-pre-line">
            {singleJob?.description || 'No description available'}
          </p>
        </div>

        {/* Requirements */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Requirements</h3>
          <ul className="space-y-2">
            {singleJob?.requirements?.length > 0 ? (
              singleJob.requirements.map((req, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-emerald-500 mr-2">•</span>
                  <span className="text-gray-600">{req}</span>
                </li>
              ))
            ) : (
              <li className="text-gray-600">No requirements specified</li>
            )}
          </ul>
        </div>

        {/* Apply Button */}
        <div className="flex justify-end">
          {isApplied ? (
            <button 
              className="flex items-center gap-2 px-6 py-3 bg-gray-100 text-gray-600 rounded-lg font-medium"
              disabled
            >
              <FaCheck className="text-green-500" />
              Application Submitted
            </button>
          ) : (
            <button 
              onClick={handleApply}
              className={`px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-500 text-white rounded-lg font-medium hover:shadow-lg transition-all hover:from-purple-700 hover:to-blue-600 disabled:opacity-50 ${
                applyLoading ? 'opacity-70 cursor-not-allowed' : ''
              }`}
              disabled={!user || applyLoading}
            >
              {applyLoading ? 'Applying...' : (user ? 'Apply Now' : 'Login to Apply')}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default JobDescription;