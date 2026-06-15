const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: String,

    email: {
        type:String, 
        unique: true,
        trim: true,
        lowercase: true,
    },

    password:String,
    
    isHost:{
        type: Boolean, 
        default:false,
    },
});

module.exports = mongoose.model("User", userSchema); 