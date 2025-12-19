import { UserModel } from "../Models/user.js";
import jwt from 'jsonwebtoken'

const SECRET_KEY = "mysecretkey12"

export const createUser = async (req,res)=>{
    try {
        console.log("created",req.body);
        // find email
        // if exist 
        const user = await UserModel.create(req.body)
        console.log(user);
        
        res.status(200).json({message:"created successfully",user})
    } catch (error) {
        console.log(error);
        res.status(500).json({message:"server error"})
        
    }
}
export const signupUser = async (req, res) => {
  try {
    const { name, email } = req.body;

    if (!name || !email) {
      return res.status(400).json({ message: "All fields required" });
    }

    const existingUser = await UserModel.findOne({ email });

    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const user = await UserModel.create({ name, email });

    res.status(201).json({ message: "Signup successful", user });
  } catch (error) {
    console.error("SIGNUP ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};


export const loginUser = async (req, res) => {
  try {
    console.log("LOGIN BODY:", req.body);

    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    const user = await UserModel.findOne({ email });

    if (!user) {
      return res
        .status(404)
        .json({ message: "User not found. Please signup first" });
    }

    const token = jwt.sign(
      { id: user._id, email: user.email },
      SECRET_KEY,
      { expiresIn: "7d" }
    );

    res.status(200).json({
      message: "Login successful",
      token,
      user,
    });
  } catch (error) {
    console.error("LOGIN ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};


export const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(403).json({ message: "Token missing" });
  }

  const token = authHeader.split(" ")[1];

  jwt.verify(token, SECRET_KEY, (err, decoded) => {
    if (err) {
      return res.status(403).json({ message: "Invalid token" });
    }
    req.user = decoded;
    next();
  });
};


export const getProfile = (req, res) => {
  res.status(200).json({ user: req.user });
};