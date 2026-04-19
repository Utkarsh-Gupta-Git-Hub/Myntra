import React from 'react'
import HomeItem from '../components/HomeItem'
import { useSelector } from 'react-redux'

const Home = () => {

  const items = useSelector(store=>store.items); // Accessing items from the Redux store

  return (
    <main>
        <div className="items-container">
          {items.map((item) => <HomeItem key={item.id} item={item}  />)}
        </div>
    </main>
  )
}

export default Home
