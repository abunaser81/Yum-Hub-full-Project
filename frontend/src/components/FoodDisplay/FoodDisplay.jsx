import React,{useContext} from 'react'
import './FoodDisplay.css'
import {StoreContext} from '../../context/StoreContext'
import FoodItem from '../FoodItem/FoodItem'
const FoodDisplay=({category})=>{const {food_list,foodList}=useContext(StoreContext);const dishes=foodList&&foodList.length?foodList:food_list;return(<div className='food-display' id='food-display'><h2>Top Dishes near you</h2><div className="food-display-list">{dishes.map(item=>{if(category==='All'||item.category===category){return(<FoodItem key={item._id} id={item._id} name={item.name} price={item.price} description={item.description} image={item.image}/>)}})}</div></div>)}
export default FoodDisplay;
