import React from "react";
import { FiSearch } from "react-icons/fi"; // Importing a search icon from react-icons

const HeroSection = () => {
  return (
    <div className="">
      <div className="flex flex-col gap-3 items-center">
        <span className="bg-zinc-100 text-red-400 font-medium rounded-full px-4 py-1">
          No.1 Job Hunt Website
        </span>
        <h1 className="text-5xl font-bold text-center">
          Search, Apply & <br /> Get Your{" "}
          <span className="text-[#5B30A6]">Dream Job</span>
        </h1>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Est, natus
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Corporis,
          nulla?.
        </p>
      </div>
      <div className="mx-auto flex justify-center mt-5 w-1/3 bg-white rounded-full border border-zinc-300 focus-within:border-[#5B30A6] focus-within:ring-1 focus-within:ring-purple-400 transition-all duration-200">
        <input
          className="w-full rounded-full px-4 py-2 border-none focus:outline-none focus:ring-0 cursor-pointer"
          type="text"
          placeholder="Find your dream job here..."
        />
        <button className="cursor-pointer px-4 text-gray-100 hover:text-black transition-colors bg-[#5B30A6] rounded-r-full  ">
          <FiSearch className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default HeroSection;
