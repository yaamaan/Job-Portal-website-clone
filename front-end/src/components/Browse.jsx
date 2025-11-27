import React from 'react'
import Navbar from './shared/Navbar'
import JobCard from './shared/jobCard'

const Browse = () => {
  const randomJobs = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] // Sample data
  
  return (
    <div>
      <Navbar />
      <div className='max-w-7xl mx-auto my-5 p-4'>
        <h1 className='text-xl font-semibold mb-4'>Search Results ({randomJobs.length})</h1>
        
        {/* Scrollable container - ONLY this part will scroll */}
        <div id='BrowseScroller' className='border rounded-lg p-4' style={{ height: '500px', overflowY: 'auto' }}>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
            {randomJobs.map((item, index) => (
              <JobCard key={index} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Browse