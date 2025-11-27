import axios from "axios";
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { setAllJobs } from "../../redux/jobSlice";
import { jOB_API_END_POINT } from "../../utils/apies";

const UseGetAllJobs = () => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  

  useEffect(() => {
    const fetchAllJobs = async () => {
      try {
        const { data } = await axios.get(`${jOB_API_END_POINT}/getAllJobs`, {
          withCredentials: true,
        });

        if (data.success) {
          dispatch(setAllJobs(data.jobs));
        } else {
          setError("API request succeeded but data.success was false");
        }
      } catch (error) {
        setError(error.response?.data?.message || "Error fetching jobs");
      } finally {
        setLoading(false);
      }
    };

    fetchAllJobs();
  }, []);

  return { loading, error };
};

export default UseGetAllJobs;
