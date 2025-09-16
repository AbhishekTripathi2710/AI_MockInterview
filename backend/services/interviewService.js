const {saveInterviewQA,getUserInterviews} = require('../models/Interview');

const createInterview = async ({userId,question,answer}) => {
    return await saveInterviewQA(userId,question,answer);
}

const fetchUserInterviews = async (userId) => {
    return await getUserInterviews(userId);
}

module.exports = {createInterview,fetchUserInterviews}