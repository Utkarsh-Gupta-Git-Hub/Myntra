import React, { use } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useEffect } from 'react';
import { itemsAction } from '../store/itemSlice';
import { fetchStatusActions } from '../store/fetchStatusSlice';



const FetchItems = () => {
  
 const fetchingStatus = useSelector(store=>store.fetchStatus);
const dispatch = useDispatch();

useEffect(() => {

  if(fetchingStatus.fetchingDone ) return;

const controller = new AbortController();
const signal = controller.signal;


dispatch(fetchStatusActions.markFetchingStarted());
fetch('http://localhost:8080/items', { signal })
.then(res => res.json())
.then(data => {
  dispatch(itemsAction.addInitialItems(data.items[0]));
  dispatch(fetchStatusActions.markFetchingDone())
  dispatch(fetchStatusActions.markFetchingEnded())
  // Here you can dispatch an action to update the Redux store with the fetched data
})
.catch(error => {
});

return ()=>{
  controller.abort();
}

},[fetchingStatus])














 console.log("FetchingDone: " + fetchingStatus.fetchingDone);
  console.log("Current Fetching: " + fetchingStatus.currentFetching);
  return(<></>
  );
}

export default FetchItems
