import app from "./app.js"




const PORT = process.env.PORT || 3000; //method to get sensitive data from .env file
// ||3000 is used as a fallback when port is not definede in .env file


app.listen(PORT,()=>{
    console.log(`Server is running in port ${PORT} of http://localhost:${PORT}`)
})