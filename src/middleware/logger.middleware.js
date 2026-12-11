import path from "path" //
import fs from "fs" //file system

const requestLogFilePath = path.resolve("src/logs/request-log.txt")


export const loggerMiddleware = (req, res, next) => {
    const originalUrl = req.originalUrl
    const method = req.method
    const time = new Date().toLocaleTimeString()
    const date  = new Date().toLocaleDateString()
    
    console.log(`${time} ${date} ${method} ${originalUrl}`)
    const logMessage = `Date and Time: ${date}-${time} \t Method: ${method} \t URL:${originalUrl}\n`
    fs.appendFile(requestLogFilePath, logMessage, (err) => {
        if (err) {
            console.error("Error writing to log file:", err);
        }
    });
    // (path, file name, callback fxn)
    next();
};