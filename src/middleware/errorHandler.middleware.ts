import type { Request, Response, NextFunction } from "express"
import { HttpError } from "../errors/http.error.js"
import { errorResponse } from "../utils/responseFormarter.util.js"
import chalk from "chalk"

export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
    console.error(chalk.redBright(`An error was caught by the error handler: ${err}`))
    if(err instanceof HttpError) {
        return errorResponse(res, err.message, err.status)
    }
    errorResponse(res, 'Internal server error', 500)
}