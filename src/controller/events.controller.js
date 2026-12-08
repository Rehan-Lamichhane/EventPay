

export const getEvents = (req,res)=>{
    const location = req.query.location || "";
    const date = req.query.date || "";
    const result = eventData.filter((ev)=>ev.location.includes(location));
    res.status(200).json({
        status:"OK",
        data:result
    })

}
export const getEventById = (req,res)=>{
    console.log(req.params)
    const id =parseInt(req.params.id);
    const result = eventData.filter((ev)=>ev.id === id);
    res.status(200).json({
        status:"OK",
        data:result
    })
}