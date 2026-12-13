import { ApiError } from "../utils/ApiError.js"

export const routeError = (err,req,res,next)=>{
    res.status(404).json({
        status:"false",
        message:"Bad Gateway",
    })
    // next()
}