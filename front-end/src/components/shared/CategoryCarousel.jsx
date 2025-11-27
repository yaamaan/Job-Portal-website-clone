import React from 'react';

const categories = [
  "Frontend Developer",
  "Backend Developer",
  "Data Science",
  "Full Stack Developer",
  "DevOps Engineer",
  "UI/UX Designer",
  "Mobile Developer",
  "Product Manager",
  "QA Engineer",
  "Cloud Architect"
];

const CategoryCarousel = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div id='categoryScroll'  className="flex space-x-4 overflow-x-auto py-2 ">
        {categories.map((category, index) => (
          <div 
            key={index}
            className="flex-shrink-0 px-6 py-3 bg-white rounded-lg shadow-sm border border-gray-200 hover:border-purple-500 hover:shadow-md transition-all cursor-pointer"
          >
            <span className="text-gray-800 font-medium">{category}</span>
            <span className="block text-xs text-gray-500 mt-1">1,234 jobs</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryCarousel;