import {createContext,useState,useEffect} from 'react';
import {food_list} from '../assets/assets';
import axios from 'axios';
export const StoreContext=createContext(null);
export const StoreContextProvider=(props)=>{
const [cartItems,setCartItems]=useState(()=>{try{return JSON.parse(localStorage.getItem('yumhub-cart')||'{}')}catch{return{}}});
const url=import.meta.env.VITE_API_URL||'http://localhost:4000';
const [token,setToken]=useState('');
const [foodList,setFoodList]=useState([]);
useEffect(()=>{try{localStorage.setItem('yumhub-cart',JSON.stringify(cartItems))}catch{}},[cartItems]);
const addToCart=async(itemId)=>{setCartItems(prev=>({...prev,[itemId]:(prev[itemId]||0)+1}));if(token){try{await axios.post(`${url}/api/cart/add`,{itemId},{headers:{token}})}catch{}}};
const removeFromCart=(itemId)=>{setCartItems(prev=>({...prev,[itemId]:Math.max(0,(prev[itemId]||0)-1)}))};
const catalogue=[...foodList,...food_list];
const getTotalCartAmount=()=>{let total=0;for(const id in cartItems){if(cartItems[id]>0){const item=catalogue.find(p=>String(p._id)===String(id));if(item)total+=Number(item.price||0)*cartItems[id]}}return total};
const fetchFoodList=async()=>{try{const r=await axios.get(`${url}/api/food/list`,{timeout:10000});if(Array.isArray(r.data?.data))setFoodList(r.data.data)}catch{setFoodList([])}};
useEffect(()=>{fetchFoodList();const saved=localStorage.getItem('token');if(saved)setToken(saved)},[]);
const contextValue={food_list,cartItems,setCartItems,addToCart,removeFromCart,getTotalCartAmount,url,token,setToken,foodList};
return(<StoreContext.Provider value={contextValue}>{props.children}</StoreContext.Provider>)};
export default StoreContextProvider;
