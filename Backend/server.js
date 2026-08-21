const express = require('express');
const app = express();
const connectDB = require('./config/db')

require('dotenv').config();
connectDB();
app.get('/', (req,res) =>{
    res.send("This is Server Side");
});

app.get('/about', (req, res) => {
    res.send({message: "This is my About Page"});
});

const port = process.env.PORT;
app.listen(port,()=>{
    console.log(`http://localhost:${port}`);
});