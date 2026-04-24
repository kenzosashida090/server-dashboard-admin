import { CustomError } from "./customError";


export class NotFoundError extends CustomError {
    statusCode=404
    constructor(){
        super('Not Found')
        Object.setPrototypeOf(this, NotFoundError)
    }

    serializeErrors(): { message: string; field?: string; }[] {
        return[
            {message:'Not Found'}
        ]
    }
}