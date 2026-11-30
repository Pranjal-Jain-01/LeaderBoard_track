const redisClient = require('../config/redis')
const userModel = require('../models/user.models');
const scoreModel = require('../models/score.models')
require('dotenv').config();


 async function submitScore(req, res) {
    try{
        const userid = req.user.id
        const{GameId, Score} = req.body;
        console.log("hi")

        if(GameId == undefined || Score == undefined) {
            return res.status(400).json({
                message: "Please provide all information"
            });
        }
            if(
                typeof GameId !=='string'||
                GameId.trim().length == 0||
                GameId.trim().length > 50
            ){
                return res.status(400).json({
                    message:"Invalid gameid"
                })
            
        
        }

         scoreModel.create({
            GameId: GameId,
            Score: Score,
            UserId: userid

        })
        return res.status(201).json({
            message: "Successfully created"
        })


    }
    catch(error){

        console.log(error)
        return res.status(500).json({
            message: "error updating Score",

        })
    }
 }

 module.exports = submitScore;
