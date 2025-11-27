const moongoose = require('mongoose');

const companySchema = new moongoose.Schema({

     companyName: {
         type: String,
         required: true,
         trim: true
     },
        description: {
            type: String,
            trim: true
        },
        location: {
            type: String,
            trim: true 
        },
        website: {
            type: String,
            trim: true
        },
        logo: {
            type: String, // URL to the company logo
            default: ""
        },
        userId: {
            type: moongoose.Schema.Types.ObjectId,
            ref: 'User', // Reference to the User model
            required: true
        }
}, { timestamps: true });

module.exports = moongoose.model('Company', companySchema);
// export const Company = moongoose.model('Company', companySchema); // IGNORE