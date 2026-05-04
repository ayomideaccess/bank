import { User } from '../models/user.model.js';

const registerUser = async(req,res)=>{
    try {
        const { matricNo, username, email, password } = req.body;

        if (!username || !matricNo || !email || !password){
            return res.status(400).json({message:"All fields are required!!!"})
        }

        if ( typeof matricNo !== "number"){
            return res.status(400).json({message:"Matric Number must be a number!"})
        }

        const existing = await User.findOne({ email: email.toLowerCase() });
        if (existing){
            return res.status(400).json({ message:"User already exists!"})
        }

        const user = await User.create({
            matricNo,
            username,
            email: email.toLowerCase(),
            password,
            loggedIn: false
        });
        res.status(201).json({
            message: "User registered",
            user:{ id:user._id, email:user.email, username: user.username}
        })
    } catch (error) {
        res.status(500).json({message: "Internal server error", error: error.message})
    }
};


const loginUser = async(req,res)=>{
    try {
        const { matricNo, password } = req.body;

        const user = await User.findOne({
            matricNo: matricNo
        });

        if (!user) return res.status(400).json({
            message: "User not found!!"
        });
        
        const isMatch = await user.comparePassword(password);
        if (!isMatch) return res.status(400).json({
            message: "Invalid credentials!!"
        });

        res.status(200).json({
            message: "User logged in",
            user:{ id:user._id, matricNo:user.matricNo}
        });

    } catch (error) {
        res.status(500).json({message: "Internal server error", error: error.message})
    }
}

const logoutUser = async(req,res)=>{
    res.json({message:"Logged out successfully"})
}

export {
    registerUser,
    loginUser,
    logoutUser
};