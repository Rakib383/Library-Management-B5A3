import { model, Schema } from "mongoose";
import { IBook } from "../interfaces/book.interface";


const BookSchema = new Schema<IBook>({
     title:{type:String,required:[true,'title is required']},
     author:{type:String,required:[true,'author is required']},
     genre :{type:String,enum:["FICTION" , "NON_FICTION" , "SCIENCE" , "HISTORY" , "BIOGRAPHY" , "FANTASY"],required:[true,'genre is required']},
     isbn :{type:String,unique:true,required:[true,'isbn is required']},
     description :{type:String},
     copies :{type:Number,min:[0,"copies cannot be negative"],required:true},
     available :{type:Boolean,default:true},    

},{timestamps:true})



export const Book = model<IBook>("Book",BookSchema)