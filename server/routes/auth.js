// In this file we are writting a authentication or register code
const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const User = require("../models/User");
const Profile = require("../models/profile");


router.post("/register", async (req,res)=>{
    const {name, email, password } = req.body;
    try {
        if (mongoose.connection.readyState !== 1) {
            return res.status(503).json({
                message: "Database is not connected yet. Please try again in a moment.",
            });
        }

        const normalizedEmail = email?.trim().toLowerCase();
        const existingUser = await User.findOne({ email: normalizedEmail });
        if (existingUser) {
            return res.status(409).json({
                message: "Email already exists. Please use a different email.",
            });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const user = new User({ name, email: normalizedEmail, password: hashedPassword });
        await user.save();
        const profile = new Profile({
            user:user._id,
            bio:"",
            phone:"",
            gender:"",
            dob:"", 
            avtar:"",
            location:"",
        });
        await profile.save();

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || "secret_key", {
            expiresIn: "1d",
        });

        return res.status(201).json({
            message: "User registered successfully",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
            },
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "Email already exists. Please use a different email.",
            });
        }

        return res.status(500).json({
            message: "Registration failed",
            error: error.message,
        });
    }
})

router.post("/login", async (req, res) => {
    const { email, password } = req.body;

    try {
        if (mongoose.connection.readyState !== 1) {
            return res.status(503).json({
                message: "Database is not connected yet. Please try again in a moment.",
            });
        }

        const normalizedEmail = email?.trim().toLowerCase();
        const user = await User.findOne({ email: normalizedEmail });

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password.",
            });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({
                message: "Invalid email or password.",
            });
        }

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || "secret_key", {
            expiresIn: "1d",
        });

        return res.status(200).json({
            message: "Login successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
            },
        });
    } catch (error) {
        return res.status(500).json({
            message: "Login failed",
            error: error.message,
        });
    }
});

module.exports = router;