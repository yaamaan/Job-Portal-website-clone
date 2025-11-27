const mongoose = require('mongoose');   

const applicationSchema = new mongoose.Schema({

    job:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Job', // Reference to the Job model
        required: true  
    },
    applicant:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User', // Reference to the User model
        required: true
    },
    status: {
        type: String,
        enum: ['pending',  'accepted', 'rejected'],
        default: 'pending' // Default status when an application is created
    },
},{timestamps: true});

module.exports = mongoose.model('Application', applicationSchema);
// export const Application = mongoose.model('Application', applicationSchema); // IGNORE