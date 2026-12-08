import {getDateAndTime} from "../services/system.services.js"


export const getstatus = (req,res)=>{
    const dateTime = getDateAndTime();
    res.status(200).json({
        status:"OK",
        message:"Server is running",
        date:dateTime,
    })
}


export const getAbout = (req,res)=>{
    res.status(200).json({
        status:"OK",
        name:"EventPay",
        description:"This is an event managemanet application. thank you!!!!"
    })
}