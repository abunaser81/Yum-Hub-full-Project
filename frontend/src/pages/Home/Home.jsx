import React, { useState } from 'react'
import './Home.css'
import Header from '../../components/Header/Header'
import ExploreMenu from '../../components/ExploreMenu/ExploreMenu'
import FoodDisplay from '../../components/FoodDisplay/FoodDisplay'
import AppDownload from '../../components/AppDownload/AppDownload'
const Home = () => {
  const [category, setCategory] = useState("All")
  return (
    <div>
      <Header />
      <ExploreMenu category={category} setCategory={setCategory} />
      <FoodDisplay category={category} />
      <section id="developer-team" style={{padding:'60px 20px',textAlign:'center'}}><h2>Developer Team</h2><div style={{display:'flex',gap:'24px',justifyContent:'center',flexWrap:'wrap',marginTop:'30px'}}><div style={{border:'1px solid #ddd',borderRadius:'16px',padding:'24px',minWidth:'260px'}}><h3>Abu Bin Naser</h3><p>MERN Stack Developer</p><p>Chattogram</p><p><a href="mailto:abunaser50032@gmail.com">abunaser50032@gmail.com</a></p><p><a href="https://wa.me/8801832617081" target="_blank" rel="noreferrer">WhatsApp: 01832617081</a></p><p><a href="https://ab-naser.vercel.app" target="_blank" rel="noreferrer">Portfolio</a> | <a href="https://github.com/abunaser81" target="_blank" rel="noreferrer">GitHub</a></p></div><div style={{border:'1px solid #ddd',borderRadius:'16px',padding:'24px',minWidth:'260px'}}><h3>Fahamida Amin Tonni</h3><p>Developer Team Member</p><p><a href="https://github.com/FahamidaTonni" target="_blank" rel="noreferrer">GitHub</a></p></div></div></section>
      <AppDownload />
    </div>
  )
}
export default Home
