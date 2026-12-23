import {createSlice,createAsyncThunk} from '@reduxjs/toolkit';
import axios from 'axios';
 
export const addBook=createAsyncThunk("book/addBook",async(bdata,{rejectWithValue})=>{
    try{
        const response=await axios.post("http://localhost:3003/addBook",bdata);
            return response.data.message;
    }
    catch(error){
        return rejectWithValue(error.response?.data?.message||"Unable to add book");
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
    isSucess:false,
    isError:false,
    isSaving:false,
    message:""
}
export const BookSlice=createSlice({
    name:"book",
    initialState,
    reducers:{
        resetBookStatus:(state)=>{
            //state.posts=[];
            state.isLoading=false;
            state.isSucess=false;
            state.isError=false;
            state.isSaving=false;
            state.message="";
        }
    },
    extraReducers:(builder)=>{
        builder.addCase(addBook.pending,(state)=>{
            state.isSaving=true;
        })
        .addCase(addBook.fulfilled,(state,action)=>{
            state.isSaving=false;
            state.message=action.payload;
            state.isSucess=true;
        })
        .addCase(addBook.rejected,(state,action)=>{
            state.isSaving=false;
            state.isError=true;
            state.message=action.payload;
        })
        .addCase(getBooks.pending,(state)=>{
            state.isLoading=true;
        })
        .addCase(getBooks.fulfilled,(state,action)=>{
            state.isLoading=false;
            state.books=action.payload;
            state.isSucess=true;
        })
        .addCase(getBooks.rejected,(state,action)=>{
            state.isLoading=false;
            state.isError=true;
            state.message=action.payload;
        })
        .addCase(updateBook.pending,(state)=>{
            state.isSaving=true;
        })
        .addCase(updateBook.fulfilled,(state,action)=>{
            state.isSaving=false;
            state.message=action.payload.message;
            state.isSucess=true;
            const book=state.books.find((b)=>b._id===action.payload.book._id);
            console.log(action.payload)
            if(book) 
                book.name=action.payload.book.name;
                book.author=action.payload.book.author;
                book.pubdate=action.payload.book.pubdate;
        })
        .addCase(updateBook.rejected,(state,action)=>{
            state.isSaving=false;
            state.isError=true;
            state.message=action.payload.message;
        })
        .addCase(delBook.pending,(state)=>{
            state.isSaving=true;
        })
        .addCase(delBook.fulfilled,(state,action)=>{
            state.isSaving=false;
            state.message=action.payload.message;
            state.isSucess=true;
            state.books=state.books.filter((p)=>p._id !== action.payload.book._id);
        })
        .addCase(delBook.rejected,(state,action)=>{
            state.isSaving=false;
            state.isError=true;
            state.message=action.payload.message;
        })
    }
});
export const {resetBookStatus}=BookSlice.actions;
export default BookSlice.reducer;