import { CustomError } from "./customError";

export class BadRequestError extends CustomError {
    statusCode = 403;
    constructor(public message:string){
        super(message)
        Object.setPrototypeOf(this,BadRequestError.prototype)
    }
    serializeErrors(): { message: string; field?: string; }[] {
        return[{message:this.message}]
    }
}