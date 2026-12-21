const jwt = require("jsonwebtoken")
const tokenBlacklistModel = require("../models/blacklist.model.js")

async function authUser(req,res,next){
    console.log("Origin:", req.headers.origin)
    console.log("Cookie header:", req.headers.cookie)
    const token = req.cookies.token
    console.log(token)

    if(!token){
        return res.status(401).json({
            message: "Unauthorized: Token not Provided"
        })
    }

    const isTokenBlacklisted = await tokenBlacklistModel.findOne({token})
    if(isTokenBlacklisted){
        return res.status(401).json({
            message:"Token is Invalid"
        })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        req.user = decoded
        next()
    } catch (error) {
        return res.status(401).json({
            message: "Invalid Token"
        })
    }
}

module.exports = {authUser}