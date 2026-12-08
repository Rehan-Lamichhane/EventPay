import {eventData} from "../data/event.js"
export const getEventController = (req,res)=>{
    const location = req.query.location || "";
    const date = req.query.date || "";
    const result = eventData.filter((ev)=>ev.location.includes(location));
    return result;
}

export const getEventByIdController = ()=>{
    console.log(req.params)
    const id =parseInt(req.params.id);
    const result = eventData.filter((ev)=>ev.id === id);
    return result;
}