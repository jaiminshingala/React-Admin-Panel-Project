import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api";

export const loginUser = createAsyncThunk(
 "auth/loginUser",
 async(credentials)=>{
   const res = await api.post("/login", credentials);
   return res.data;
 }
);

const authSlice = createSlice({
 name:"auth",
 initialState:{
   user:null,
   token:localStorage.getItem("token"),
   loading:false
 },
 reducers:{
   logout:(state)=>{
     state.user=null;
     state.token=null;
     localStorage.removeItem("token");
   }
 },
 extraReducers:(builder)=>{
   builder
   .addCase(loginUser.pending,(state)=>{
     state.loading=true;
   })
   .addCase(loginUser.fulfilled,(state,action)=>{
     state.loading=false;
     state.user=action.payload.user;
     state.token=action.payload.token;
     localStorage.setItem("token",action.payload.token);
   })
 }
});

export const {logout} = authSlice.actions;
export default authSlice.reducer;