
import { configureStore } from "@reduxjs/toolkit";
import itemSlice from "./itemSlice";
import fetchStatusSlice from "./fetchStatusSlice";
import bagSllice from "./bagSlice";

const myntrastore = configureStore({
  reducer :{
    items : itemSlice.reducer,
    fetchStatus : fetchStatusSlice.reducer,
    bag: bagSllice.reducer,
  }
});


export default myntrastore;