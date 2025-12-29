import { model, Schema } from "mongoose";
import { IBorrow } from "../interfaces/borrow.interface";

const BorrowSchema = new Schema<IBorrow>({
    book:{type:Schema.Types.ObjectId,ref:"Book",required:[true,"bookid is required"]},
    quantity:{type:Number,required:true,min:[1,"quantity must be at least 1"],validate:{
        validator:Number.isInteger,
        message:"quantity must be an integer"
    }},
    dueDate:{type:Date,required:true}

},{timestamps:false,versionKey:false})


export const Borrow = model<IBorrow>("Borrow",BorrowSchema);

