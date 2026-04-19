import { createSlice } from "@reduxjs/toolkit";

const fetchStatusSlice = createSlice({
  name : "fetchStatus",
  initialState : {
    fetchingDone : false,  // false means no fetching is not done , true means fetching is going on
    currentFetching : false,
  },
  reducers : {
    markFetchingDone : (state)=>{
       state.fetchingDone = true;
    },
    markFetchingStarted : (state)=>{
       state.currentFetching = true;
    },
    markFetchingEnded : (state)=>{
       state.currentFetching = false;
    },
  }
});
export const fetchStatusActions = fetchStatusSlice.actions;
export default fetchStatusSlice;