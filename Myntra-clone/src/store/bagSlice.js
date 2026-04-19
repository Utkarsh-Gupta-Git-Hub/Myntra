
import {  createSlice } from "@reduxjs/toolkit";
import { DEFAULT_ITEMS } from "../data/items";  
import { use, useEffect } from "react";

const bagSlice =createSlice({
  name:"bag",
  initialState: [],
  reducers:{
    addTobag:(state,action)=>{
      state.push(action.payload);
    },
    removeFromBag:(state,action)=>{
      return state.filter(itemId=>itemId !== action.payload);
    }
  }
});




export const bagAction = bagSlice.actions;
export default bagSlice;

