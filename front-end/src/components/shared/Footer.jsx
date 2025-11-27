import React from 'react';
import { FaLinkedin, FaTwitter, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gray-700 text-white mt-10">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Brand Column */}
        <div className="space-y-3">
          <h3 className="text-xl font-bold">JobHunt</h3>
          <p className="text-sm text-purple-100">
            The #1 platform for tech professionals to find their dream jobs.
          </p>
          <div className="flex space-x-3 pt-2">
            <a href="#" aria-label="LinkedIn"><FaLinkedin className="w-5 h-5 hover:text-purple-300" /></a>
            <a href="#" aria-label="Twitter"><FaTwitter className="w-5 h-5 hover:text-purple-300" /></a>
          </div>
        </div>

        {/* Links Column */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <h4 className="font-semibold pb-2">For Candidates</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-purple-300">Browse Jobs</a></li>
              <li><a href="#" className="hover:text-purple-300">Profile</a></li>
              <li><a href="#" className="hover:text-purple-300">Applications</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold pb-2">For Employers</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-purple-300">Post a Job</a></li>
              <li><a href="#" className="hover:text-purple-300">Browse Candidates</a></li>
              <li><a href="#" className="hover:text-purple-300">Pricing</a></li>
            </ul>
          </div>
        </div>

        {/* Contact Column */}
        <div className="space-y-3">
          <h4 className="font-semibold">Contact</h4>
          <div className="text-sm space-y-2">
            <div className="flex items-start">
              <FaMapMarkerAlt className="mt-1 mr-2 flex-shrink-0" />
              <span>San Francisco, CA</span>
            </div>
            <div className="flex items-center">
              <FaEnvelope className="mr-2" />
              <a href="mailto:contact@jobhunt.com" className="hover:text-purple-300">contact@jobhunt.com</a>
            </div>
            <div className="flex items-center">
              <FaPhone className="mr-2" />
              <a href="tel:+14151234567" className="hover:text-purple-300">(415) 123-4567</a>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="border-t border-purple-400 py-4">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-sm">
          <p>© {new Date().getFullYear()} JobHunt. All rights reserved.</p>
          <div className="flex space-x-4 mt-2 md:mt-0">
            <a href="#" className="hover:text-purple-300">Privacy</a>
            <a href="#" className="hover:text-purple-300">Terms</a>
            <a href="#" className="hover:text-purple-300">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;