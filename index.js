import express from "express"
import "dotenv/config.js" //importing dotenv to get sensitive data from .env file

const eventData = [
  {
    id: 1,
    name: "purchase shoes",
    description: "A place where we can purchase shoes",
    date: "2026-12-18",
    location: "Putalisadak",
  },
  {
    id: 2,
    name: "singing event",
    description: "A place where we can listen to song",
    date: "2026-12-19",
    location: "koteshwor",
  },
  {
    id: 3,
    name: "Dance event",
    description: "A place where we can dance",
    date: "2026-12-16",
    location: "koteshwor",
  },
  {
    id: 4,
    name: "Gaming Event",
    description: "A place where we can play games",
    date: "2026-12-15",
    location: "banseshwor",
  },
];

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
app.get("/api/v1/events",(req,res)=>{
    const location = req.query.location || "";
    const date = req.query.date || "";
    const result = eventData.filter((ev)=>ev.location.includes(location));
    res.status(200).json({
        status:"OK",
        data:result
    })
})

app.get("/api/v1/events/:id",(req,res)=>{
    console.log(req.params)
    const location = req.query.location || "";
    const id =parseInt(req.params.id);
    const result = eventData.filter((ev)=>ev.id === id);
    res.status(200).json({
        status:"OK",
        data:result
    })
})
const PORT = process.env.PORT || 3000; //method to get sensitive data from .env file
// ||3000 is used as a fallback when port is not definede in .env file


app.listen(PORT,()=>{
    console.log(`Server is running in port ${PORT} of http://localhost:${PORT}`)
})