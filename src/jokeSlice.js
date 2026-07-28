import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";


//   function fetchJoke (state,action) {
//             axios.get(`https://api.chucknorris.io/jokes/random?category=${category}`)
//                 .then(function (result) {
//                     console.log(result.data.value)
//                     setJoke(result.data.value)
//                 })
//         }

const fetchJoke = createAsyncThunk("jokes/jokecategory", async function (category) {
    return axios.get(`https://api.chucknorris.io/jokes/random?category=${category}`)
        .then(function (result) {
            console.log(result.data.value)
           return result.data.value
        })
})

export const fetchCategories = createAsyncThunk(
  "joke/fetchCategories",
  async () => {
    const result = await axios.get(
      "https://api.chucknorris.io/jokes/categories"
    );
    return result.data;
  }
);


const initialState = {
    joke: "No joke",
    error:"",
    categories:[],
}

const jokeSlice = createSlice({
    name: "joke",
    initialState,
    reducers: {
        

    },
    extraReducers:(builder)=>{
        builder.addCase(fetchJoke.pending,()=>{
            console.log("Loding...");
        })
        .addCase(fetchJoke.fulfilled,(state,action)=>{
            state.joke = action.payload;
            state.error = "";
        }).addCase(fetchCategories.fulfilled, (state, action) => {
      state.categories = action.payload;
    });
        

       builder.addCase(fetchJoke.rejected,(state)=>{
        state.error = "Invalid category ! please choose one the categories below.";
       })
    }
})



export { fetchJoke }
export default jokeSlice