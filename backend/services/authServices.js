const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { createUser, findUserByEmail } = require('../models/User');

const registerUser = async ({name,email,password,role}) => {
    const existingUser = await findUserByEmail(email);
    if(existingUser) throw new Error("User Already Exists");

    const hashedPassword = await bcrypt.hash(password,10);
    const userId  = await createUser(name,email,hashedPassword,role || "Student");

    return userId;
}

const loginUser = async ({email,password}) =>{
    const user = await findUserByEmail(email);
    if(!user) throw new Error("Invalid credentials");

    const isMatch = await bcrypt.compare(password, user.password);;
    if(!isMatch) throw new Error("Invalid credentials");

    const token = jwt.sign({id:user.id, role: user.role}, process.env.JWT_SECRET,{
        expiresIn: "1d"
    })

    return {token, user: {id: user.id,name:user.name,role:user.role}};
}

module.exports = {registerUser,loginUser};