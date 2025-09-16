const express = require('express');
const dotenv = require('dotenv');
const authRoutes = require('./routes/authRoute');
const interviewRoutes = require('./routes/interviewRoute');

dotenv.config();

const app = express();

app.use(express.json());

app.use("/api/auth",authRoutes);
app.use("/api/interviews",interviewRoutes);

module.exports = app;