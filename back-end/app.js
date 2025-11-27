const express = require('express');
const app = express();
const path = require('path');
const dotenv = require('dotenv');
const cookieParser = require('cookie-parser');
const connectDB = require('./config/db');
const core= require('cors');
const bcrypt = require('bcrypt');
const router = express.Router();
const authRoutes = require('./routes/authRoutes');
const profileRoutes = require('./routes/profileRoutes');
const companyRoutes=require('./routes/companyRoutes')
const jobRoutes=require('./routes/jobRoutes');
const applicationRoutes=require('./routes/applicationRoutes');
// const upload= require('./utils/multerConfig');



dotenv.config();          // Load environment variables
connectDB();              // Connect to MongoDB


// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));  
app.use(cookieParser());
// CORS configuration
const corsOptions = {
  origin: 'http://localhost:5173',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
};

app.use(core(corsOptions)); // Enable CORS with options


app.use('/api/user', authRoutes);      // /api/user/register, /login, /logout
app.use('/api/profile', profileRoutes); // /api/profile/update
app.use('/api/company',companyRoutes); // /api/company/registerCompany, /getAllCompanies, /getCompanyById, /updateCompany
app.use('/api/job', jobRoutes); // /api/job/jobRegisteration, /getAllJobs, /getJobById, /getAllAdminJobs
app.use('/api/application', applicationRoutes); // /api/application/apply/:id, /getApplicantJobs, /:id/getJobApplications, /status/:id/update

// Routes
app.get('/', (req, res) => {
  res.send('API is running...');
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);

});

