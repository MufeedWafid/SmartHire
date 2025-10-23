import React, { useEffect, useState } from "react";
import axios from "axios";

export default function StudentDashboard() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/jobs");
        setJobs(res.data);
      } catch (err) {
        console.error("❌ Error fetching jobs:", err);
      }
    };
    fetchJobs();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-6 text-blue-700 text-center">
        Available Jobs
      </h1>

      <div className="grid gap-4 max-w-4xl mx-auto">
        {jobs.length > 0 ? (
          jobs.map((job) => (
            <div key={job._id} className="bg-white shadow-md p-6 rounded-lg">
              <h2 className="text-xl font-semibold">{job.title}</h2>
              <p className="text-gray-600">{job.description}</p>
              <p className="text-gray-500 mt-1">
                📍 {job.location} | 🗂️ {job.category}
              </p>

              <button
                onClick={async () => {
                  try {
                    const token = localStorage.getItem("token");
                    await axios.post(
                      `http://localhost:5000/api/jobs/${job._id}/apply`,
                      {},
                      { headers: { Authorization: `Bearer ${token}` } }
                    );
                    alert("✅ Applied successfully!");
                  } catch (err) {
                    alert(
                      err.response?.data?.message || "❌ Failed to apply for job"
                    );
                  }
                }}
                className="mt-3 bg-blue-700 text-white px-4 py-2 rounded hover:bg-blue-800"
              >
                Apply
              </button>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500">
            No jobs available currently.
          </p>
        )}
      </div>
    </div>
  );
}
