const {createInterview,fetchUserInterviews} = require('../services/interviewService');

const addInterview = async (req,res) => {
    try{
        const userId = req.user.id;
        const {question,answer} = req.body;
        const interviewId = await createInterview({userId,question,answer});

        res.status(201).json({message:"Interview saved",interviewId});
    }catch(error){
        res.status(400).json({message:error.message})
    }
}

const getInterviews = async (req,res) => {
    try{
        const userId = req.user.id;
        const interviews = await fetchUserInterviews(userId);
        res.json(interviews);
    }catch(error){
        res.status(400).json({message:message})
    }
}

module.exports = {addInterview,getInterviews};