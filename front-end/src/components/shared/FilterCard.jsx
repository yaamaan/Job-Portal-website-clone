import React, { useState } from 'react';

const FilterCard = () => {
    const [selectedFilters, setSelectedFilters] = useState({
        Location: '',
        Industry: '',
        Salary: ''
    });

    const filterData = [
        {
            filterType: "Location",
            array: ["Islamabad", "Multan", "Karachi", "Lahore"]
        },
        {
            filterType: "Industry",
            array: ["Front-end", "Back-end", "Full-Stack"]
        },
        {
            filterType: "Salary",
            array: ["0-40k", "40k to 100k", "100k to 150k", "150k to 200k"]
        }
    ];

    const handleFilterChange = (filterType, value) => {
        setSelectedFilters(prev => ({
            ...prev,
            [filterType]: value
        }));
    };

    return (
        <div className='bg-white p-6 rounded-lg shadow-sm border border-gray-200'>
            <h1 className='font-semibold text-xl mb-2'>Filters</h1>
            
            {filterData.map((filter, index) => (
                <div key={index} className='mb-2'>
                    <h2 className='font-medium text-lg mb-3'>{filter.filterType}</h2>
                    <div className='space-y-2'>
                        {filter.array.map((item, itemIndex) => (
                            <div key={itemIndex} className='flex items-center'>
                                <input
                                    type="radio"
                                    id={`${filter.filterType}-${item}`}
                                    name={filter.filterType}
                                    value={item}
                                    checked={selectedFilters[filter.filterType] === item}
                                    onChange={() => handleFilterChange(filter.filterType, item)}
                                    className='h-4 w-4 text-blue-600 focus:ring-blue-500'
                                />
                                <label 
                                    htmlFor={`${filter.filterType}-${item}`}
                                    className='ml-2 text-gray-700'
                                >
                                    {item}
                                </label>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
            
            <div className='flex justify-between mt-2 gap-5'>
                <button 
                    onClick={() => setSelectedFilters({ Location: '', Industry: '', Salary: '' })}
                    className='px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50'
                >
                    Clear All
                </button>
                <button 
                    onClick={() => console.log('Applied Filters:', selectedFilters)}
                    className='px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700'
                >
                    Apply Filters
                </button>
            </div>
        </div>
    );
};

export default FilterCard;  