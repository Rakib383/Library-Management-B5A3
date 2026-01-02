import { Request, Response, Router } from "express";
import { Borrow } from "../models/borrow.model";

export const BorrowRouter = Router();



BorrowRouter.post("/", async (req:Request,res:Response) => {

const body = req.body

const data = await Borrow.create(body)

res.json({

    "success":true,
    "message":"Book borrowed successfully",
    data

})

})




BorrowRouter.get("/",async (req:Request,res:Response) => {


    const data = await Borrow.aggregate([
    {
        $group:{_id:"$book",totalQuantity:{$sum:"$quantity"}}
    },
{
    $lookup:{
        from:"books",
        localField:"_id",
        foreignField:"_id", 
        as:"bookDetails"
    },
    
},
{
        $unwind:"$bookDetails"
    },
    {
        $project:{
            _id:0,
            book:{
                title:"$bookDetails.title",
                isbn:"$bookDetails.isbn"
            },
            totalQuantity:1
        }
    }
])


res.json({
  "success": true,
  "message": "Borrowed books summary retrieved successfully",
  "data": data
})



})


