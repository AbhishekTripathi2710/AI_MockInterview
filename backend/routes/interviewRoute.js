const express = require('express');
const router = express.Router();
const {addInterview,getInterviews} = require('../controller/interviewController')
const authMiddleware = require('../middleware/authMiddleware');

router.post("/",authMiddleware,addInterview);

router.get("/",authMiddleware,getInterviews)

module.exports = router;