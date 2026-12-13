
export const errorHandlerMiddleware = (err,req,res,next)=>{
    const message = err.message
    const statusCode = err.statusCode || 500;
    res.status(statusCode).json({
        status:"false",
        message:message,
    });

    // next();
    //we don't need to call next() as we are returning the value to user
}