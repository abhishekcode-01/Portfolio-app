import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import { usermodel } from "../Models/usermodel.js"

export const testingApi = async (req, res) => {
    try {
        res.json({
            status: true,
            message: "health api is working fine and shine"
        })
    } catch (error) {
        console.log(error)
        return res.status(500).json({
            error: error.message
        })
    }
}

export const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body

        if (!name || !password || !email) {
            return res.status(400).json({
                success: false,
                message: "Please fill all the details"
            })
        }

        if (password.length < 6) {
            return res.status(400).json({
                success: false,
                message: "Password must be at least 6 character"
            })
        }

        const hashpassword = await bcrypt.hash(password, 15);

        const existinguser = await usermodel.findOne({ email });

        if (existinguser) {
            return res.status(400).json({
                success: false,
                message: "user already exist"
            })
        }

        const user = await usermodel.create({
            name,
            email,
            password: hashpassword
        })

        const token = await jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
            expiresIn: "1d"
        })

        return res.status(201).json({
            success: true,
            message: "user registered successfully",
            token,
        })


    } catch (error) {
        console.log(error)
        return res.status(500).json({
            success: false,
            error: error.message
        })
    }
}

export const userlogin = async (req, res) => {
    try {
        const { email, password } = req.body

        const user = await usermodel.findOne({email});

        if(!user){
            return res.status(500).json({
                success: false,
                message: 'user does not exist'
            })
        }

        const ispasswordMatch = await bcrypt.compare(password, user.password)

        if(!ispasswordMatch){
            return res.status(500).json({
                success: false,
                message: 'Incorrect password'
            })
        }

        const token = jwt.sign({id:user._id}, process.env.JWT_SECRET, {
            expiresIn:'1d'
        })

        return res.status(200).json({
            success: true,
            message: "User loggedin successfully", 
            token,
        })

    } catch (error) {
        console.log(error)
        return res.status(500).json({
            success: false,
            message: error.message,
        })
    }
}