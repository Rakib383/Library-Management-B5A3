import  express, { Response,Request }  from "express";
import { Book } from "../models/book.model";

export const booksRouter = express.Router()


booksRouter.post("/",async (req:Request,res:Response) => {

   try {

     const body = req.body


    const book = await Book.create(body)

    res.status(201).json({
        success:true,
        message: "Book created successfully",
        data:book
    })
    
   } catch (error) {
    res.status(400).json({
        "message": "book creation failed",
  "success": false,
  "error":error
    })

   }

})


booksRouter.get("/",async (req:Request,res:Response) => {

    const filter = req.query.filter as string;
    const sortBy = req.query.sortBy as string || 'copies'
    const limit = Number(req.query.limit) || 10;
    const sortOrder = req.query.sort === 'asc' ? 1 : -1;

    const query:any = {};

    if (filter) {
        query.genre = filter
    }

    const data = await Book.find(query).sort({[sortBy]:sortOrder}).limit(limit)

    res.status(200).json({
        success:true,
      message:'books retrived successfully',
      data:data
    }
    ) 


})


booksRouter.get("/:bookId", async(req:Request,res:Response) => {

    const bookId = req.params.bookId

    const data = await Book.findOne({_id:bookId})

res.send({
    "success":true,
    "message":"Book retrieved successfully",
    "data":data
})

})



booksRouter.put("/:bookId",async (req:Request,res:Response) => {
    const body = req.body

    const data = await Book.findOneAndUpdate({_id:req.params.bookId},body,{new:true,runValidators:true})

res.send({
    "success":true,
    "message":"Book updated successfully",
    "data":data
})

})


booksRouter.delete("/:bookId", async (req:Request,res:Response) => {

    const result = await Book.findByIdAndDelete(req.params.bookId)

    if(!result) {
        return res.status(404).json({
            success:false,
            message:"book not found",
            data:null
        })
    }

    res.status(200).json({
        success:true,
        message:"Book deleted successfully",
        data:null
    })

})










