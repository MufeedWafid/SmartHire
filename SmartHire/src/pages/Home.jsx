import React, { useState } from 'react';
import { jobs } from '../data/jobs';
import JobCard from '../components/Jobcard';
import ApplicationForm from '../components/ApplicationForm';
import CategoryFilter from '../components/CategoryFilter';

const categories = [
  { label: 'All Jobs', value: 'all' },
  { label: 'Mall Jobs', value: 'mall' },
  { label: 'Cafe Jobs', value: 'cafe' },
  { label: 'Shop Jobs', value: 'shop' },
];

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [applyingJob, setApplyingJob] = useState(null);

  const filteredJobs = selectedCategory === 'all'
    ? jobs
    : jobs.filter(job => job.category === selectedCategory);

  return (
    <main className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Available Positions</h2>

      <CategoryFilter
        categories={categories}
        selected={selectedCategory}
        onSelect={setSelectedCategory}
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredJobs.map(job => (
          <JobCard key={job.id} job={job} onApply={setApplyingJob} />
        ))}
      </div>

      {filteredJobs.length === 0 && (
        <p className="text-center text-gray-500 mt-8">No jobs found in this category.</p>
      )}

      {applyingJob && (
        <ApplicationForm
          job={applyingJob}
          onClose={() => setApplyingJob(null)}
        />
      )}
    </main>
  );
}