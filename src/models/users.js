const mongoose = require("mongoose")
const Users = mongoose.model("Users", {
    userName :{
        type : String,
        requireed : true,
        trim : true
    },
    password :{
        type : String,
        requireed : true,
        minlenght : 6 
    },
    email :{
        type : String , 
        unique : true,
        requireed : true,
        tolowercase : true, 
    },
    age : {
        type : Number,
        default : 18,
    }
})



module.exports = Users