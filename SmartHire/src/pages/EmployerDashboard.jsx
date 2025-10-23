import React, { useState, useEffect } from "react";
import axios from "axios";

export default function EmployerDashboard() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    location: "",
  });

  const [jobs, setJobs] = useState([]);
  const [activeTab, setActiveTab] = useState("post");

  // ✅ Fetch employer’s posted jobs with applicants
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:5000/api/jobs/my-jobs", {
          headers: { Authorization: `Bearer ${token}` },
        });
        console.log("✅ Jobs loaded:", res.data);
        setJobs(res.data);
      } catch (err) {
        console.error("❌ Failed to load jobs:", err.response?.data || err.message);
        alert("Failed to load jobs. Check console for details.");
      }
    };

    if (activeTab === "view") fetchJobs();
  }, [activeTab]);

  // ✅ Handle form changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ Handle job posting
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      await axios.post("http://localhost:5000/api/jobs/post", formData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("✅ Job posted successfully!");
      setFormData({ title: "", description: "", category: "", location: "" });
    } catch (err) {
      console.error("❌ Failed to post job:", err);
      alert("❌ Failed to post job. Check console for details.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      {/* Navigation Tabs */}
      <div className="flex justify-center space-x-4 mb-6">
        <button
          onClick={() => setActiveTab("post")}
          className={`px-6 py-2 font-bold rounded ${
            activeTab === "post" ? "bg-blue-700 text-white" : "bg-gray-200"
          }`}
        >
          Post Job
        </button>
        <button
          onClick={() => setActiveTab("view")}
          className={`px-6 py-2 font-bold rounded ${
            activeTab === "view" ? "bg-blue-700 text-white" : "bg-gray-200"
          }`}
        >
          View Applications
        </button>
      </div>

      {/* ===========================
          POST JOB SECTION
      ============================ */}
      {activeTab === "post" ? (
        <>
          <h1 className="text-3xl font-bold mb-6 text-blue-700 text-center">
            Post a New Job
          </h1>
          <form
            onSubmit={handleSubmit}
            className="bg-white p-6 rounded-lg shadow-lg max-w-2xl mx-auto space-y-5"
          >
            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Job Title
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Job Title"
                className="w-full border border-gray-300 rounded-md p-3"
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Job Description"
                className="w-full border border-gray-300 rounded-md p-3"
                rows="4"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 font-medium mb-1">
                  Category
                </label>
                <input
                  type="text"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  placeholder="e.g. Software, Sales, Design"
                  className="w-full border border-gray-300 rounded-md p-3"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-1">
                  Location
                </label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="e.g. Mumbai, Remote"
                  className="w-full border border-gray-300 rounded-md p-3"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-700 text-white font-bold py-3 rounded-md hover:bg-blue-800 transition"
            >
              Post Job
            </button>
          </form>
        </>
      ) : (
        <>
          {/* ===========================
              VIEW JOB APPLICATIONS SECTION
          ============================ */}
          <h1 className="text-3xl font-bold mb-6 text-blue-700 text-center">
            My Posted Jobs & Applications
          </h1>

          <div className="grid gap-6 max-w-4xl mx-auto">
            {jobs.length > 0 ? (
              jobs.map((job) => (
                <div key={job._id} className="bg-white shadow-lg rounded-lg p-6">
                  <h2 className="text-xl font-semibold text-gray-800">
                    {job.title}
                  </h2>
                  <p className="text-gray-600">{job.description}</p>
                  <p className="text-gray-500 text-sm mt-1">
                    📍 {job.location} | 🗂️ {job.category}
                  </p>

                  <div className="mt-4 border-t pt-3">
                    <h3 className="font-bold text-gray-700 mb-2">Applicants:</h3>
                    {job.applicants?.length > 0 ? (
                      <ul className="space-y-2">
                        {job.applicants.map((a, i) => (
                          <li
                            key={i}
                            className="border rounded-md p-3 bg-gray-50 text-gray-700"
                          >
                            <p className="font-semibold">
                              👤 {a.student?.name || "Unknown"}
                            </p>
                            <p className="text-sm text-gray-600">
                              ✉️ {a.student?.email || "Email unavailable"}
                            </p>
                            <p className="text-sm text-gray-500">
                              📅 Applied on{" "}
                              {new Date(a.appliedAt).toLocaleDateString()}
                            </p>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-gray-500 italic">No applicants yet.</p>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center text-gray-500">
                You haven’t posted any jobs yet.
              </p>
            )}
          </div>
        </>
      )}
    </div>
  );
}
