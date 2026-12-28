import React,{useContext,useEffect,useState} from 'react'
import './MyOrders.css'
import axios from 'axios'
import {StoreContext} from '../../context/StoreContext'
import {assets} from '../../assets/assets'
import {useNavigate} from 'react-router-dom'
const localOrders=()=>{try{return JSON.parse(localStorage.getItem('yumhub-orders')||'[]')}catch{return[]}}
const idOf=o=>String(o.orderId||o._id||'')
const MyOrders=()=>{
const {url,token}=useContext(StoreContext);const navigate=useNavigate()
const [orders,setOrders]=useState(localOrders);const [loading,setLoading]=useState(true);const [note,setNote]=useState('')
const load=async()=>{setLoading(true);const local=localOrders();try{const r=await axios.get(url+'/api/order/list',{headers:token?{token}:{},timeout:10000});const server=Array.isArray(r.data?.data)?r.data.data:[];const localIds=new Set(local.map(idOf));const matched=server.filter(o=>localIds.has(idOf(o)));const merged=[...local];matched.forEach(s=>{const i=merged.findIndex(o=>idOf(o)===idOf(s));if(i>=0)merged[i]={...merged[i],...s,orderId:idOf(s)}});if(!local.length&&server.length){setOrders(server);setNote('Showing recent orders from the server.')}else{setOrders(merged);setNote('')}}catch{setOrders(local);setNote(local.length?'Showing orders saved on this device.':'')}finally{setLoading(false)}}
useEffect(()=>{load()},[])
const profileName=orders[0]?.address?`${orders[0].address.firstName||''} ${orders[0].address.lastName||''}`.trim():''
return(<div className='my-orders'><div className='profile-card'><img src={assets.profile_icon} alt='Profile'/><div><h1>My Profile</h1><p>{profileName||(token?'Signed in':'Guest user')}</p><p>{orders.length} order{orders.length===1?'':'s'} placed</p></div><button onClick={load}>{loading?'Refreshing...':'Track / Refresh'}</button></div>
<h2>My Orders</h2>{note&&<p className='orders-note'>{note}</p>}{loading&&!orders.length&&<p>Loading your orders...</p>}
{!loading&&orders.length===0&&(<div className='orders-empty'><p>You have not placed any orders yet.</p><button onClick={()=>navigate('/')}>Order food</button></div>)}
<div className='orders-list'>{orders.map(order=>{const items=order.items||[];const date=order.date||order.placedAt;return(<div className='order-card' key={idOf(order)||Math.random()}><img src={assets.parcel_icon} alt='Order'/><div className='order-main'><p className='order-items'>{items.map(i=>`${i.name} x ${i.quantity||1}`).join(', ')||'Order items'}</p><p><strong>Order ID:</strong> {idOf(order)}</p>{date&&<p><strong>Date:</strong> {new Date(date).toLocaleString()}</p>}{order.address&&<p><strong>Delivery:</strong> {order.address.firstName} {order.address.lastName}, {order.address.street}, {order.address.city} - {order.address.phone}</p>}<p><strong>Payment:</strong> {order.paymentLabel||order.paymentMethod||'Cash on Delivery'} ({order.paymentStatus||'pending'})</p></div><div className='order-side'><p className='order-amount'>${order.amount}</p><p><span className='status-dot'></span>{order.status||'Food Processing'}</p><button onClick={load}>Track Order</button></div></div>)})}</div></div>)}
export default MyOrders
