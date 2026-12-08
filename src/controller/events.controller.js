import { getEventByIdController, getEventController } from "../services/event.services.js";

export const getEvents = (req,res)=>{
    const result = getEventController(req,res);
    res.status(200).json({
        status:"OK",
        data:result
    })

}
export const getEventById = (req,res)=>{
    const result = getEventByIdController(req,res);
    res.status(200).json({
        status:"OK",
        data:result
    })
}