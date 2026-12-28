import React,{useState,useContext} from 'react';
import './Navbar.css';
import assets from '../../assets/assets';
import {Link,useNavigate} from 'react-router-dom';
import {StoreContext} from '../../context/StoreContext';
const Navbar=({setShowLogin})=>{
const [menu,setMenu]=useState('home');const {getTotalCartAmount,token,setToken}=useContext(StoreContext);const navigation=useNavigate();
const Logout=()=>{localStorage.removeItem('token');setToken('');navigation('/')};
return(<div className='navbar'><Link to='/'><img src={assets.logo_yum} alt='Logo' className='logo'/></Link>
<ul className='navbar-menu'><li><Link to='/' onClick={()=>setMenu('home')} className={menu==='home'?'active':''}>Home</Link></li><li><a href='/#explore-menu' onClick={()=>setMenu('menu')} className={menu==='menu'?'active':''}>Menu</a></li><li><a href='/#app-download' onClick={()=>setMenu('mobileApp')} className={menu==='mobileApp'?'active':''}>Mobile App</a></li><li><a href='/#footer' onClick={()=>setMenu('contact')} className={menu==='contact'?'active':''}>Contact Us</a></li><li><a href='/#developer-team' onClick={()=>setMenu('developerTeam')} className={menu==='developerTeam'?'active':''}>Developer Team</a></li><li><Link to='/myorders' onClick={()=>setMenu('orders')} className={menu==='orders'?'active':''}>My Orders</Link></li></ul>
<div className='navbar-right'><img src={assets.search_icon} alt='Search'/><div className='navbar-search-icon'><Link to='/cart'><img src={assets.basket_icon} alt='Basket'/></Link>{getTotalCartAmount()>0?<div className='dot'></div>:<></>}</div>
<div className='navbar-profile'><img src={assets.profile_icon} alt='Profile' onClick={()=>navigation('/myorders')}/><ul className='navbar-profile-dropdown'><li onClick={()=>navigation('/myorders')}><img src={assets.bag_icon} alt='Orders'/><p>Orders</p></li><hr/><li onClick={()=>navigation('/profile')}><img src={assets.profile_icon} alt='Profile'/><p>Profile</p></li><hr/>{token?<li onClick={Logout}><img src={assets.logout_icon} alt='Logout'/><p>Logout</p></li>:<li onClick={()=>setShowLogin(true)}><img src={assets.logout_icon} alt='Sign in'/><p>Sign in</p></li>}</ul></div>
{!token&&<button onClick={()=>setShowLogin(true)}>Sign in</button>}</div></div>)}
export default Navbar;
