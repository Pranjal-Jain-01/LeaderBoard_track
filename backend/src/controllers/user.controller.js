const userModel = require('../models/user.models')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

async function registerUser(req, res){
    try {

        const {name , email, password} = req.body;

        if(!((name && password) || (email && password))){
            res.status(404).json({
                message: "please provide all informations"
            })
        }

        const isUserExist = await userModel.findOne({
            email: email.toLowerCase()

        });

        if(isUserExist){
            return res.status(401).json({
                message: "User already exixts"
            })
        }

        const hashedPass = await bcrypt.hash(password, 10);

        const user = await userModel.create({
            name,
            email: email.toLowerCase(),
            password : hashedPass
        })

        const token = jwt.sign({
            id: user._id,
            email: user.email
        }, process.env.JWT_SECRET);

        res.status(201).json({
            message: "User created Successfully",
                user,
                token
        })
        console.log("REGISTERED USER:", user.email);
        console.log("DATABASE:", userModel.db.name);
        console.log("COLLECTION:", userModel.collection.name);
    }
    catch(error) {
        return res.status(500).json({
            message: "error creating user",
            error: error.message
        })
    }
}


async function loginUser(req, res){

    try{
    const {name , email, password} = req.body;

    if(!email|| !password){
        return res.status(401).json({
            message: "Please provide all information"
        })
    }
    const isUserExist = await userModel.findOne({
        email: email.toLowerCase()
    })

    if(!isUserExist){
        return res.status(401).json({
            message: "User not registered"
        })
    }
    const isPasswordValid = await bcrypt.compare(password, isUserExist.password)

    if(!isPasswordValid){
        return res.status(401).json({
            message: "Invalid password"
        })
    }

    const token = jwt.sign({
        id: isUserExist._id
    }, process.env.JWT_SECRET)

    return res.status(200).json({
        message: "User logged in Successfully", 
        token
    })

}
catch(error) {
    res.status(500).json({
        message: "Error logging In",
        error : error.message
    })
}

}




module.exports = {
    registerUser, loginUser
}
