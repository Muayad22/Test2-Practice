import express from "express"
import cors from "cors"
import "dotenv/config"
import mongoose from "mongoose";
import BookModel from "./models/Books";

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3002;
const conStr = "Database";

mongoose.connect(conStr)
        .then(()=>console.log("connected to Database"))
        .catch(err=>console.log(err));

app.listen(PORT,()=>{
    console.log("connected to Port " + PORT);
})

app.post("/addBook",async(req,res)=>{
    try{
        console.log(req.body);
        const newbook= new BookModel(req.body)
        await newbook.save()
        res.send({book:newbook,message:"book added"})
    }
    catch(error){
        res.send(error)
    }
})

app.get("/getBooks",async(req,res)=>{
    try{
        const books = await BookModel.find();
        res.send(books)
    }
    catch(error){
        res.send(error)
    }
})


app.put("/updateBook",async(req,res)=>{
    try{
        const {name,author,pubdate,_id}= req.body
        const book = await BookModel.findOne({_id:_id})
        book.name=name;
        book.author=author;
        book.pubdate=pubdate;
        await book.save()
        res.send({book:book,message:"Book Updated"})
    }
    catch(error){
        res.send(error);
    }
})

app.delete("/deleteBook/:bid",async(req,res)=>{
    try{
        const delbook = await BookModel.findOneAndDelete({_id:req.params.bid})
        res.send({book:delbook,message:"Book Deleted"});
    }
    catch(error){
        res.send(error);
    }
})