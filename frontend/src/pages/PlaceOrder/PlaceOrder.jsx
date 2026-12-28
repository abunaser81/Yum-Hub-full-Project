import React, { useContext, useState } from 'react'
import './Placeorder.css'
import { StoreContext } from '../../context/StoreContext'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
const methods=[{id:'cod',label:'Cash on Delivery',hint:'Pay when your food arrives'},{id:'card',label:'Card (Demo)',hint:'Use 4242 4242 4242 4242'},{id:'bkash',label:'bKash (Demo)',hint:'Demo mobile wallet payment'},{id:'nagad',label:'Nagad (Demo)',hint:'Demo mobile wallet payment'}]
const PlaceOrder=()=>{
const {getTotalCartAmount,cartItems,setCartItems,food_list,foodList,url,token}=useContext(StoreContext)
const navigate=useNavigate()
const [data,setData]=useState({firstName:'',lastName:'',email:'',street:'',city:'',state:'',zipcode:'',country:'Bangladesh',phone:''})
const [payment,setPayment]=useState({method:'cod',cardNumber:'',expiry:'',cvc:'',walletNumber:'',pin:''})
const [status,setStatus]=useState('');const [error,setError]=useState('');const [placed,setPlaced]=useState(null)
const subtotal=getTotalCartAmount()||0;const deliveryFee=subtotal===0?0:2;const total=subtotal+deliveryFee
const onChange=e=>setData(p=>({...p,[e.target.name]:e.target.value}))
const onPaymentChange=e=>setPayment(p=>({...p,[e.target.name]:e.target.value}))
const validatePayment=()=>{
 if(payment.method==='card'){const d=payment.cardNumber.replace(/\D/g,'');if(d.length<15||d.length>16)return 'Enter a valid demo card number (try 4242 4242 4242 4242).';if(!/^\d{2}\/\d{2}$/.test(payment.expiry))return 'Enter card expiry as MM/YY.';if(!/^\d{3,4}$/.test(payment.cvc))return 'Enter the 3-digit demo CVC.'}
 if(payment.method==='bkash'||payment.method==='nagad'){if(!/^01\d{9}$/.test(payment.walletNumber.replace(/\s/g,'')))return 'Enter an 11-digit wallet number starting with 01.';if(!/^\d{4,6}$/.test(payment.pin))return 'Enter a 4-6 digit demo PIN.'}
 return ''}
const placeOrder=async e=>{
 e.preventDefault();setError('')
 if(subtotal===0){setError('Your cart is empty. Add an item before placing an order.');return}
 const pe=validatePayment();if(pe){setError(pe);return}
 const catalogue=(foodList&&foodList.length?foodList:food_list)||[]
 const items=catalogue.filter(i=>cartItems[i._id]>0).map(i=>({...i,quantity:cartItems[i._id]}))
 if(!items.length){setError('Your cart items could not be found. Please add them again.');return}
 const label=methods.find(m=>m.id===payment.method)?.label||payment.method
 const order={items,amount:total,address:data,paymentMethod:payment.method,paymentLabel:label,paymentStatus:payment.method==='cod'?'pending':'demo-paid',paymentReference:payment.method==='card'?'card ****'+payment.cardNumber.replace(/\D/g,'').slice(-4):(payment.method==='bkash'||payment.method==='nagad')?payment.method+' ****'+payment.walletNumber.slice(-4):'cod'}
 setStatus('Placing your order...')
 let orderId='YH-'+Date.now().toString(36).toUpperCase();let savedToServer=false
 try{const r=await axios.post(url+'/api/order/place',order,{headers:token?{token}:{},timeout:10000});if(r.data?.success){savedToServer=true;orderId=r.data.orderId||orderId}}catch(err){console.warn('Order API unavailable, saving demo order locally',err?.message)}
 const record={...order,orderId,savedToServer,placedAt:new Date().toISOString(),status:'Food Processing'}
 try{const prev=JSON.parse(localStorage.getItem('yumhub-orders')||'[]');localStorage.setItem('yumhub-orders',JSON.stringify([record,...prev]))}catch{}
 setCartItems({});setPlaced(record);setStatus('')}
if(placed)return(<div className='place-order-success'><h1>Order placed successfully</h1><p>Thank you, {placed.address.firstName}. Your food is being prepared.</p><p><strong>Order ID:</strong> {placed.orderId}</p><p><strong>Payment:</strong> {placed.paymentLabel} ({placed.paymentStatus})</p><p><strong>Total:</strong> ${placed.amount}</p><button type='button' onClick={()=>navigate('/')}>Back to home</button></div>)
return(<form className='place-order' onSubmit={placeOrder}>
<div className='place-order-left'><p className='title'>Delivery Information</p>
<div className='multi-fields'><input required name='firstName' value={data.firstName} onChange={onChange} type='text' placeholder='First Name'/><input required name='lastName' value={data.lastName} onChange={onChange} type='text' placeholder='Last Name'/></div>
<input required name='email' value={data.email} onChange={onChange} type='email' placeholder='Email address'/>
<input required name='street' value={data.street} onChange={onChange} type='text' placeholder='Street'/>
<div className='multi-fields'><input required name='city' value={data.city} onChange={onChange} type='text' placeholder='City'/><input required name='state' value={data.state} onChange={onChange} type='text' placeholder='State'/></div>
<div className='multi-fields'><input required name='zipcode' value={data.zipcode} onChange={onChange} type='text' placeholder='Zip code'/><input required name='country' value={data.country} onChange={onChange} type='text' placeholder='Country'/></div>
<input required name='phone' value={data.phone} onChange={onChange} type='tel' placeholder='Phone'/>
<p className='title payment-title'>Payment Method</p>
<div className='payment-options'>{methods.map(m=>(<label key={m.id} className={payment.method===m.id?'payment-option selected':'payment-option'}><input type='radio' name='method' value={m.id} checked={payment.method===m.id} onChange={onPaymentChange}/><span><strong>{m.label}</strong><small>{m.hint}</small></span></label>))}</div>
{payment.method==='card'&&(<div className='payment-fields'><input name='cardNumber' value={payment.cardNumber} onChange={onPaymentChange} inputMode='numeric' placeholder='4242 4242 4242 4242' autoComplete='off'/><div className='multi-fields'><input name='expiry' value={payment.expiry} onChange={onPaymentChange} placeholder='MM/YY' autoComplete='off'/><input name='cvc' value={payment.cvc} onChange={onPaymentChange} inputMode='numeric' placeholder='CVC' autoComplete='off'/></div><p className='demo-note'>Demo only - no real card is charged and the number is not stored.</p></div>)}
{(payment.method==='bkash'||payment.method==='nagad')&&(<div className='payment-fields'><input name='walletNumber' value={payment.walletNumber} onChange={onPaymentChange} inputMode='numeric' placeholder={payment.method==='bkash'?'bKash number (01XXXXXXXXX)':'Nagad number (01XXXXXXXXX)'} autoComplete='off'/><input name='pin' value={payment.pin} onChange={onPaymentChange} type='password' inputMode='numeric' placeholder='Demo PIN' autoComplete='off'/><p className='demo-note'>Demo only - no real payment is taken and the PIN is not stored.</p></div>)}
{error&&<p className='place-order-error' role='alert'>{error}</p>}</div>
<div className='place-order-right'><div className='cart-total'><h2>Cart Totals</h2><div><div className='cart-total-details'><p>Subtotal</p><p>${subtotal}</p></div><hr/><div className='cart-total-details'><p>Delivery Fee</p><p>${deliveryFee}</p></div><hr/><div className='cart-total-details'><b>Total</b><b>${total}</b></div></div><button type='submit' disabled={!!status}>{status||'PROCEED TO PAYMENT'}</button></div></div>
</form>)}
export default PlaceOrder
