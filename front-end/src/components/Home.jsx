import React from 'react'
import Navbar from './shared/Navbar'
import HeroSection from './shared/HeroSection'
import CategoryCarousel from './shared/CategoryCarousel'
import LatestJobs from './shared/LatestJobs'
import Footer from './shared/Footer'
import useGetAllJobs from '../hook/UseGetAllJobs'

const Home = () => {
  // Correct way to call the hook
  useGetAllJobs();
  
  return (
    <div className=''>
      <Navbar/>
      <HeroSection/>
      <CategoryCarousel/>
      <LatestJobs/>
      <Footer/>
    </div>
  )
}

export default Home