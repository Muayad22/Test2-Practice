import mongoose from 'mongoose';

const BookSchema=mongoose.Schema({
    name:{type:String,required:true,unique:true},
    author:{type:String,required:true},
    pubdate:{type:String,required:true},
    lat:{type:Number,default:null},
    lng:{type:Number,default:null},
    },
    {timestamps:{createdAt:true,updatedAt:false}}
);

const BookModel=mongoose.model("Books",BookSchema,"Books");
export default BookModel;