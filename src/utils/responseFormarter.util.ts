import type { Response } from "express"
import chalk from "chalk"

export const successResponse = (res: Response, data: any, message: string = 'success', status: number = 200) => {
    console.log(chalk.cyanBright("Formatting success response..."))
    console.log(chalk.greenBright("Formatted success response."))
    return res.status(status).json({
        success: true,
        message,
        data
    })
}

export const errorResponse = (res: Response, message: string = "Something went wrong", status: number = 500) => {
    console.log(chalk.redBright("Formatting error response..."))
    return res.status(status).json({
        success: false,
        message
    })
}