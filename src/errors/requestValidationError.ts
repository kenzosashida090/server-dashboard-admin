import { $ZodIssue } from "zod/v4/core";
import { CustomError } from "./customError";



export class RequestValidationError extends CustomError {
    statusCode = 400;
    constructor(public errors:$ZodIssue[]){
        super('invalid Request')
        Object.setPrototypeOf(this, RequestValidationError.prototype)
    }
    serializeErrors(): { message: string; field?: string; }[] {
        return this.errors.map((error)=>{
            return {
                message:error.message,
                field: String(error.path[0])
            }
        })
    }
}