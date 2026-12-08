import { getEventByIdService, getEventService } from "../services/event.services.js";

export const getEvents = (req,res)=>{
    const location = req.query.location || "";
    const date = req.query.date || "";
    const result = getEventService(location,date);
    res.status(200).json({
        status:"OK",
        data:result
    })

}
export const getEventById = (req,res)=>{
    console.log(req.params)
    const id =parseInt(req.params.id);
    const result = getEventByIdService(id);
    res.status(200).json({
        status:"OK",
        data:result
    })
}