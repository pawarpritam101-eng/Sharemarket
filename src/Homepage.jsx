import React from 'react'
import Navbar from './components/Navbar'
import Header from './components/Header'
import Companies from './components/Companies'
import Bento from './components/Bento'
import Feature from './components/Feature'
import Clients from './components/Clients'
import Pricing from './components/Pricing'
import Footer from './components/Footer'


function Homepage() {
  return (
  <>
   <div className='bg-black text-white'>
  <Navbar/>
  <Header/>
  <Companies/>
  <Bento/>
  <Feature/>
  <Clients/>
  <Pricing/>
  <Footer/>
  </div>
  </>
  )
}

export default Homepage