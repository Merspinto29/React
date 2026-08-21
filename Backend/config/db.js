const mongoose = require('mongoose')

const connectDB = async () => {
    try{    
        const response = await mongoose.connect(process.env.MONGODB_URI)
        console.log('MongoDB Connected')
    } catch (error) {
        console.log('MongoDB not Connected')
    }
}

module.exports = connectDB;

//landing pges(h,a,s,c submit)(complete app dev oer here) egs, asg- write abt node js,appln,adv,working of nodejs
//express js, restful apis, mongodb(diff btn str n unstr, abt mongodb working,format store n work , commands used ,adv,)