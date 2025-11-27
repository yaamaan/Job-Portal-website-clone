const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({ 

    jobTitle: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true,
        trim: true
    },
    salary: {
        type: Number,
        required: true,
        min: 0 // Ensure salary is a positive number
    },
    experience: {
        type: String, // e.g., "1-2 years", "3-5 years"
        required: true, 
        trim: true
    },
    companyId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Company',
        required: true
    },
    location: {
        type: String,
        required: true, 
        trim: true
    },
    requirements:[ {
        type: String, // e.g., "Bachelor's degree in Computer Science", "Proficiency in Python"
        trim: true
    }],
    jobType: {
        type: String, // e.g., "Software Engineer", "Data Scientist"
        required: true,
        trim: true
    },
    position:{
        type: String, // e.g., "Junior", "Senior", "Intern"
        required: true,
        trim: true
    },
    application:[
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Application' // Reference to the Application model
        }
    ],
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User', // Reference to the User model
        required: true
    }
}, { timestamps: true });       

module.exports = mongoose.model('Job', jobSchema);