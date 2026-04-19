import React from 'react'
import BagSummary from '../components/BagSummary'
import BagItem from '../components/BagItem'
import { useSelector } from 'react-redux'
const Bag = () => {

const bagItems = useSelector(store=>store.bag);
const items = useSelector(store=>store.items);
const filteredBagItems = items.filter(item=>{
  const isInBag = bagItems.indexOf(item.id);
  return isInBag >=0;
});

  return (
   <>
    <main>
      <div className="bag-page">
        <div className="bag-items-container">
        {filteredBagItems.map(item => (
          <BagItem key={item.id} item={item} />
        ))}
        </div>
        <BagSummary/>
      </div>
    </main>
    
    </>
  )
}

export default Bag
