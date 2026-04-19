import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import "bootstrap/dist/css/bootstrap.min.css";
import { bagAction } from '../store/bagSlice';
const HomeItem = ({ item }) => {


const bag = useSelector(store=>store.bag);
const dispatch = useDispatch();
const isInBag = bag.includes(item.id);
const handleAddToBag = () => {
dispatch(bagAction.addTobag(item.id));
}

const handleRemoveFromBag = () => {
dispatch(bagAction.removeFromBag(item.id));
}
  
  return (
<div className="item-container">
      <img className="item-image" src={item.image} alt="item image"/>
      <div className="rating">
          {item.rating.stars} ⭐ | {item.rating.count}
      </div>
      <div className="company-name">{item.company}</div>
      <div className="item-name">{item.item_name}</div>
      <div className="price">
          <span className="current-price">Rs {item.current_price}</span>
          <span className="original-price">Rs {item.original_price}</span>
          <span className="discount">({item.discount_percentage}% OFF)</span>
      </div>
      {!isInBag ? <button type="button" className="btn btn-add-bag btn-success" onClick={handleAddToBag} >Add to Bag</button>:<button type="button" className="btn btn-add-bag btn-danger" onClick={handleRemoveFromBag}>Remove from Bag</button>}

    </div>
  )
}

export default HomeItem
