import { randomBytes, scrypt } from "crypto";
import { promisify } from "util";


const scrtpyAsync = promisify(scrypt) // this allow us to generate the hash password

export class Password{
    static async toHash(password:string) {
        const salt = randomBytes(8).toString('hex')
        const buf = (await scrtpyAsync(password, salt, 64)) as Buffer
        return `${buf.toString('hex')}.${salt}`
    }

    static  async compare(storedPassword: string, supliedPassword: string) {
        const [hashedPassword, salt] = storedPassword.split('') as [string, string]
        const buf = (await scrtpyAsync(supliedPassword, salt, 64)) as Buffer

        return `${buf.toString('hex')}` === hashedPassword

    }
}