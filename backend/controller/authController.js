const {registerUser,loginUser} = require("../services/authServices");

const register = async (req,res) => {
    try{
        const userId = await registerUser(req.body);
        res.status(201).json({message:"User registered",userId});
    }catch(error){
        res.status(400).json({message: error.message})
    }
}

const login = async (req,res)=>{
    try{
        const data = await loginUser(req.body);
        res.json(data);
    }catch(error){
        res.status(401).json({message:error.message});
    }
}

module.exports = {login,register}