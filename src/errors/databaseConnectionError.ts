import { CustomError } from "./customError";

export class DatabaseConnectionError extends CustomError {
    reason = 'Database error conection'
    statusCode = 500;
    constructor(){
        super('Database Error')
        Object.setPrototypeOf(this,DatabaseConnectionError.prototype)
    }
    serializeErrors(): { message: string; field?: string; }[] {
        return [{message:this.reason}]
    }
}