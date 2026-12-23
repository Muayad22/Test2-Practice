import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";


export const addBook = createAsyncThunk("book/addBook",async(bdata,{rejectWithValue})=>{
    try{
        const response = await axios.post("http://localhost:3003/addBook",bdata);
        return response.data.message;
    }
    catch(error){
        return rejectWithValue(error.rejectWithValue?.data?.message || "Unable to add book")
    }
});
export const getBooks=createAsyncThunk("book/getbooks",async(_,{rejectWithValue})=>{
    try{
        const response=await axios.get("http://localhost:3003/getbooks");
            return response.data;
    }
    catch(error){
        return rejectWithValue(error.response?.data?.message||"Unable to load the books");
    }
});
export const updateBook=createAsyncThunk("book/updateBook",async(bdata,{rejectWithValue})=>{
    try{
        const response=await axios.put("http://localhost:3003/updateBook",bdata);
            return response.data;
    }
    catch(error){
        return rejectWithValue(error.response?.data?.message||"Unable to update the book");
    }
});

export const delBook=createAsyncThunk("book/delBook",async(bid,{rejectWithValue})=>{
    try{
        const response=await axios.delete(`http://localhost:3003/delBook/${bid}`);
            return response.data;
    }
    catch(error){
        return rejectWithValue(error.response?.data?.message||"Unable to delete the book");
    }
});

const initialState={
    books:[],
    isLoading:false,
    isSaving:false,
    isSuccess:false,
    isError:false,
    message:""
}

export const BookSlice= createSlice({
    name:book,
    initialState,
    reducers:{
        resetBookStatus:(state)=>{
            state.books=[]
            state.isLoading=false;
            state.isSaving=false;
            state.isSuccess=false;
            state.isError=false;
            state.message=""
        }
    },
    extraReducers:(builder)=>{
        builder.addCase(addBook.pending,(state,action)=>{
            state.isSaving=true;
        })
        .addCase(addBook.fulfilled,(state,action)=>{
            state.isSaving=false;
            state.isSuccess=true;
            state.message=action.payload
        })
        .addCase(addBook.rejected,(state,action)=>{
            state.isSaving=false;
            state.isError=true;
            state.message=action.payload
        })
        .addCase(updateBook.pending,(state,action)=>{
            state.isSaving= true;
        })
        .addCase(updateBook.fulfilled,(state,action)=>{
            state.isSaving= false;
            state.isSuccess=true;
            state.message=action.payload.message
            const book = state.books.find((b)=>b._id===action.payload.book._id)
            if (book)
                book.name= action.payload.book.name;
                book.author= action.payload.book.author;
                book.pubdate= action.payload.book.pubdate;

        })
        .addCase(updateBook.fulfilled,(state,action)=>{
            state.isSaving= false;
            state.isError=true;
            state.message=action.payload.message

        })
        .addCase(delBook.pending,(state,action)=>{
            state.isSaving= true;
        })
        .addCase(delBook.fulfilled,(state,action)=>{
            state.isSaving= false;
            state.isSuccess= true;
            state.message=action.payload.message
            state.books = state.books.filter((b)=>b._id!==action.payload.book._id)
        })
        .addCase(delBook.fulfilled,(state,action)=>{
            state.isSaving= false;
            state.isSuccess= true;
            state.message=action.payload.message
            state.books = state.books.filter((b)=>b._id!==action.payload.book._id)
        })
    }
})

export const {resetBookStatus} = BookSlice.actions
export default BookSlice.reducer