const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({

    fullname: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },
    password: {
        type: String,
        required: true,
        minlength: 6
    },
    phone: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    role:{
        type: String,
        enum: ['user', 'admin'],
        default: 'user',
        required: true
    },
    profile:{
        bio: {
            type: String,
            trim: true
        },
        skills: {
            type: [String],
            default: []
        },
        resume: {
            type: String, //Url to resume file
            trim: true
        },
        resumeOrginalName: {
            type: String, //Original name of the resume file
            trim: true
        },
        company:{
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Company' // Reference to the Company model
        },
        profilePicture: {
            type: String, //Url to profile picture
            default:""
        }
    }
},{timestamps: true});  

module.exports = mongoose.model('User', userSchema);