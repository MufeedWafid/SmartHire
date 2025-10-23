import React from 'react';

export default function JobCard({ job, onApply }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 border border-gray-200 hover:shadow-lg transition-shadow">
      <h3 className="text-xl font-semibold mb-1">{job.title}</h3>
      <p className="text-gray-600 mb-2">{job.company} • {job.location}</p>
      <div className="flex justify-between items-center mb-3">
        <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">
          {job.pay}
        </span>
        <span className="text-sm text-gray-500">{job.schedule}</span>
      </div>
      <p className="text-gray-700 mb-4">{job.description}</p>
      <button
        onClick={() => onApply(job)}
        className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition-colors"
      >
        Apply Now
      </button>
    </div>
  );
} 