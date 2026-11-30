const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
    {
    
    name: {
        type: String
    },
    password: {
        type: String
    },
    email: {
        type: String
    }
}, {
    timesstamps: true

})

const userModel = new mongoose.model("Users", userSchema);


module.exports = userModel;