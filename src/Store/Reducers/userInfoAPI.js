import { createSlice } from "@reduxjs/toolkit";
import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const initialState={
    loading:false,
    user:[],
    error:""
};

export const getUserData=createAsyncThunk('user/getUserData',()=>{
    const data=axios.get("https://jsonplaceholder.typicode.com/users");
    console.log(data);
    const userData=data.then((responsedata)=>responsedata.data.map(userinfo=>userinfo.username));
    console.log(userData);
    return userData;
});

const userSlice=createSlice({
    name:"user",
    initialState,
    extraReducers:(builder)=>{
        builder.addCase(getUserData.pending,(state)=>{
            state.loading=true;
        })
        builder.addCase(getUserData.fulfilled,(state,action)=>{
            state.loading=false;
            state.user=action.payload
            state.error=''
        })
        builder.addCase(getUserData.rejected,(state,action)=>{
            state.loading=false
            state.user=[]
            state.error=action.error.message
        })
    }
})


export default userSlice.reducer;