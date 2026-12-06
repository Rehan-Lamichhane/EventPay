import express from "express"
import "dotenv/config.js" //importing dotenv to get sensitive data from .env file

const app = express();

app.get("/api/v1/status",(req,res)=>{
    res.status(200).json({
        status:"OK",
        message:"Server is running",
        date:`${new Date().toLocaleDateString()}-${ new Date().toLocaleTimeString()}`
    })
})

app.get("/api/v1/about",(req,res)=>{
    res.status(200).json({
        status:"OK",
        name:"EventPay",
        description:"This is an event managemanet application. thank you!!!!"
    })
})

const PORT = process.env.PORT || 3000; //method to get sensitive data from .env file
// ||3000 is used as a fallback when port is not definede in .env file


app.listen(PORT,()=>{
    console.log(`Server is running in port ${PORT} of http://localhost:${PORT}`)
})