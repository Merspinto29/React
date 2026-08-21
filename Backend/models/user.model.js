const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    username:{
        type:String,
        required:true,
    },
    email:{
        type : String,
        required : true,
        unique : true,
    },
    password:{
        type : String,
        required : true,
    },
},

{
        timeStamps: true,
})

const user = mongoose.model("Users", userSchema);

module.exports = user

//download postman, design cards, mvc archi- models view controllers