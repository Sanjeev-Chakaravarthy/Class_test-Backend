const User = require('../models/userModel')
const { randomBytes, scryptSync } = require('crypto')

const signUp = async (req, res) =>{
    try {
        if (!req.body) {
            return res.status(400).json({success: false, msg: "Request body is missing"})
        }
        const {username, email, password, dateOfBirth} = req.body
        if (typeof username !== 'string' || username.trim() === ""){
            return res.status(400).json({success: false, msg: "Username Cannot be Empty"})
        }
        if (typeof email !== 'string' || email.trim() === ""){
            return res.status(400).json({success: false, msg: "Email Cannot be Empty"})
        }
        if (typeof password !== 'string' || password.length < 8 || password.length > 128){
            return res.status(400).json({success: false, msg: "Password length should be greater than 8 or less than or equal to 16"})
        }
        const salt = randomBytes(16).toString('hex')
        const passwordHash = `${salt}:${scryptSync(password, salt, 64).toString('hex')}`
        const newUser = new User({username: username.trim(), email: email.trim().toLowerCase(), password: passwordHash, dateOfBirth})
        await newUser.save()
        return res.status(201).json({success: true, msg: "User Created Successfully"})
    } catch (error) {
        return res.status(500).json({success: false, msg: "Internal Server Error", desc: error.message})
    }
}

module.exports = signUp