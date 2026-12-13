import { getEventByIdService, getEventService } from "../services/event.services.js";
import {ApiError} from "../utils/ApiError.js"

export const getEvents = (req,res)=>{
    const location = req.query.location || "";
    const date = req.query.date || "";
    const result = getEventService(location,date);
    
    if(!location){
        throw new ApiError(404,"Location not found")
    }
    if(!date){
        throw new ApiError(404,"Date not found")
    }
    if(!result){
        throw new ApiError(500,"Server Error")
    }
    res.status(200).json({
        status:"OK",
        data:result
    })

}
export const getEventById = (req,res)=>{
    const id =parseInt(req.params.id);
    const result = getEventByIdService(id);
    res.status(200).json({
        status:"OK",
        data:result
    })
}