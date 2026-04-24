
import { productZodSchema } from '@/models/Product';
import { productStatZodSchema } from '@/models/ProductStat';
import { userZodSchema } from '@/models/Users';
import type { Request, Response, NextFunction } from 'express';
import { Model } from 'mongoose';

type Req = {}
declare global {
  namespace Express {
    interface Request {
      currentUser?: UserPayload
      session:  Session
    }
  }

 
   var signin: () => Promise<string[]>

  
  type Req<
    P = any,
    ResBody = any,
    ReqBody = any,
    ReqQuery = any,
    

  > = Request<P, ResBody, ReqBody, ReqQuery>
  type Res = Response;
  type Next = NextFunction;
  type UserPayload = {
    email:string;
    id:string
  }
  type Session =  {
    jwt:any
  }
  export type IUser = z.infer<typeof userZodSchema>;
  export type Product = z.infer<typeof productZodSchema>
  export type ProductStat = z.infer<typeof productStatZodSchema>
  interface UserModelType extends Model<any> {
      build(attrs:IUser): any
  }
  interface ProductModelType extends Model<any> {}
  interface ProductStatModelType extends Model<any> {}
  interface TransactionModelType extends Model<any>{}

}
export {};