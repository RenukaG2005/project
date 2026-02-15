const User = require("../models/userModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");



const Signup = async (req, res) => {
    try {
        console.log('Signup request received:', req.body);
        const { name, email, password } = req.body;
        
        if (!name || !email || !password) {
            console.log('Missing required fields');
            return res.status(400).json({ message: "All fields are required" });
        }
        
        console.log('Checking if user exists...');
        const isuserExist = await User.findOne({ email });
        console.log('User exists check result:', isuserExist ? 'User found' : 'User not found');
        
        if (isuserExist) {
            console.log('User already exists with email:', email);
            return res.status(405).json({ message: "User already registered" });
        }
        
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        const newUser = new User({
            name,
            email,
            password: hashedPassword
        });
        
        const savedUser = await newUser.save();
        console.log('User saved successfully:', savedUser);
        
        // Return only non-sensitive user data
        const userResponse = {
            _id: savedUser._id,
            name: savedUser.name,
            email: savedUser.email
        };
        
        res.status(201).json({ 
            message: "Signup successful",
            user: userResponse 
        })
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" })
    }
}

const SignIn = async (req, res) => {
    try {
        console.log('SignIn request received:', { email: req.body.email });
        
        // Check if email and password are provided
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ 
                message: "Email and password are required" 
            });
        }

        // Find user by email
        const user = await User.findOne({ email });
        console.log('User search result:', user ? 'User found' : 'User not found');
        
        if (!user) {
            return res.status(400).json({ 
                message: "Invalid credentials",
                detail: "Email not found"
            });
        }

        // Compare password
        const isPasswordMatch = await bcrypt.compare(password, user.password);
        console.log('Password verification:', isPasswordMatch ? 'Success' : 'Failed');
        
        if (!isPasswordMatch) {
            return res.status(400).json({ 
                message: "Invalid credentials",
                detail: "Password incorrect"
            });
        }

        if (!process.env.JWTSECRET) {
            console.error("JWTSECRET is not defined in environment variables");
            return res.status(500).json({ message: "Server configuration error" });
        }

        const token = jwt.sign(
            {
                id: user._id,
                email: user.email
            },
            process.env.JWTSECRET,
            { expiresIn: "2h" }
        );

        // Send response with token and user info (excluding password)
        const userWithoutPassword = {
            _id: user._id,
            name: user.name,
            email: user.email
        };

        res.status(200).json({
            message: "Login successful",
            token: token,
            user: userWithoutPassword
        });

    } catch (error) {
        console.error(error)
        res.status(500).json({ message: "server error" })
    }
}

module.exports = { Signup, SignIn }