
import {  createSlice } from "@reduxjs/toolkit";
import { DEFAULT_ITEMS } from "../data/items";  
import { use, useEffect } from "react";

const itemSlice =createSlice({
  name:"items",
  initialState: [],
  reducers:{
    addInitialItems:(state,action)=>{
      return action.payload;
    }
  }
});




export const itemsAction = itemSlice.actions;
export default itemSlice;

