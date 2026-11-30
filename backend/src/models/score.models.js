const mongoose = require('mongoose')

const scoreSchema = new mongoose.Schema ({
    UserId: {
        type: mongoose.Schema.Types.ObjectId
    },
    GameId: {
        type: String

    },
    Score: {
        type: Number
    }
}, {
    timestamps: true
})

const ScoreModel= mongoose.model("Score", scoreSchema);


module.exports = ScoreModel;