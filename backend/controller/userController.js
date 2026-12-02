const User = require("../model/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
dotenv.config();

const registerUser = async(req, res) => {
    try {
        const { name, email, password } = req.body;

        const existinguser = await User.findOne({ email });

        if(existinguser) {
            return res.status(409).json({
                success: false,
                message: "User already exists"
            });
        }

        const hashedpassword = await bcrypt.hash(password, 10);

        const data = new User({
            name,
            email,
            password: hashedpassword
        });

        await data.save();

        res.status(200).json({
            success: true,
            message: "Data stored successfully",
            data: data
        });

    } catch(error) {
        console.log(error);

        res.status(500).json({
            success: false,
            message: "Registration failed",
            data: error
        });
    }
};

const loginUser = async(req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if(!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        const validpassword = await bcrypt.compare(password, user.password);

        if(!validpassword) {
            return res.status(400).json({
                success: false,
                message: "Password Incorrect"
            });
        }
        const token = jwt.sign(
            {
                id: user._id
            },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRES
            }
        )

        res.status(200).json({
            success: true,
            message: "Login successful",
            token: token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email
            }
        });

    } catch(error) {
        console.log(error);

        res.status(500).json({
            success: false,
            message: "Login failed"
        });
    }
};

const getusers = async(req, res) => {
    try {
        const users = await User.find().select("-password");

        res.status(200).json({
            success: true,
            message: "Data fetched",
            data: users
        });

    } catch(error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = { registerUser, loginUser, getusers };