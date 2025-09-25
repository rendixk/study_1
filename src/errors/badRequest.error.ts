import { HttpError } from "./http.error.js"

export class BadRequestError extends HttpError {
    constructor(message: string = "Bad Request.") {
        super(message, 404)
        this.name = "BadRequestError"
    }
}